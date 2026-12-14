"""Generate a georeferenced surface and separate native-scale site indicators."""

import io, base64, math, gzip, json, sqlite3
import numpy as np
from PIL import Image
import rasterio as rio
from rasterio.transform import from_origin
from rasterio.warp import reproject, transform_bounds, Resampling
from pyproj import Transformer
from shapely.geometry import MultiPolygon, Polygon
from shapely.prepared import prep
import requests
from geo import DATA, transform, validate, weights, grid, COLORS

DEM = DATA / "dem"
N = 257
WORLD = 40075016.68557849


def elevations(crs, t, n, m):
    l, b, r, u = transform_bounds(crs, 4326, *rio.transform.array_bounds(n, m, t))
    values = np.full((n, m), np.nan, "float32")
    for y in range(math.floor(b), math.ceil(u)):
        for x in range(math.floor(l), math.ceil(r)):
            f = DEM / f"{y}-{x}.tif"
            if x not in range(51, 55) or y not in range(22, 26):
                continue
            if x == 53 and y == 25:  # No GLO-30 ocean tile in this part of the Gulf.
                continue
            if not f.exists():
                raise ValueError("Missing elevation tile. Restore the data/dem folder.")
            with rio.open(f) as src:
                reproject(
                    rio.band(src, 1),
                    values,
                    dst_crs=crs,
                    dst_transform=t,
                    resampling=Resampling.bilinear,
                    init_dest_nodata=False,
                )
    return values * 0.5


def slope(a, step):
    gy, gx = np.gradient(a.astype(float), step)
    return np.degrees(np.arctan(np.hypot(gx, gy)))


def summarize(p):
    crs = 32639 if p.centroid.x < 54 else 32640
    q = transform(p, 4326, crs)
    l, b, r, u = q.bounds
    step = 30 * max(1, math.ceil(max(r - l, u - b) / 15000))
    x = math.floor(l / step) * step - step
    y = math.ceil(u / step) * step + step
    h = math.ceil((y - b) / step) + 1
    w = math.ceil((r - x) / step) + 1
    t = from_origin(x, y, step, step)
    wt = weights(q, t, h, w, step)
    a = elevations(crs, t, h, w)
    grad = slope(a, step)
    ok = (wt > 0.0001) & np.isfinite(a) & np.isfinite(grad)
    if not ok.any() or wt[ok].sum() < 0.995 * wt.sum():
        return None
    vals = a[ok]
    return dict(
        minimum=float(vals.min()),
        maximum=float(vals.max()),
        mean=float(np.average(vals, weights=wt[ok])),
        slope=float(np.average(grad[ok], weights=wt[ok])),
        step=step,
        small=q.area < step * step,
    )


def structures(west, north, span):
    # A compact index by 0.01 degree cells. Query a one-cell buffer around the scene.
    l, b, r, t = transform_bounds(3857, 4326, west, north - span, west + span, north)
    tr = Transformer.from_crs(4326, 3857, always_xy=True)
    groups = []
    db = sqlite3.connect(
        (DATA / "buildings.db").as_uri() + "?mode=ro&immutable=1", uri=True
    )
    try:
        for (block,) in db.execute(
            "SELECT coords FROM blocks WHERE x BETWEEN ? AND ? AND y BETWEEN ? AND ?",
            (int(l * 100) - 1, int(r * 100) + 1, int(b * 100) - 1, int(t * 100) + 1),
        ):
            for ring in json.loads(gzip.decompress(block)):
                x, y = ring[0]
                if l * 1e6 < x < r * 1e6 and b * 1e6 < y < t * 1e6:
                    groups.append(
                        (abs(x / 1e6 - (l + r) / 2) + abs(y / 1e6 - (t + b) / 2), ring)
                    )
    finally:
        db.close()
    result = []
    for _, ring in sorted(groups, key=lambda item: item[0])[:3500]:
        x, y = tr.transform(*zip(*((i / 1e6, j / 1e6) for i, j in ring)))
        points = [
            [round((i - west) / span, 7), round((north - j) / span, 7)]
            for i, j in zip(x, y)
        ]
        if all(0 < u < 1 and 0 < v < 1 for u, v in points):
            result.append(points)
    return result, len(groups) > 3500


def terrain(body):
    if not isinstance(body["sites"], list) or not 1 <= len(body["sites"]) <= 2:
        raise ValueError("Select one or two sites.")
    sites = [validate(x) for x in body["sites"]]
    ex = body.get("exclude", [])
    if not isinstance(ex, list) or len(ex) > 25:
        raise ValueError("Too many exclusions.")
    projected = [transform(p, 4326, 3857) for p in sites]
    l, b, r, u = MultiPolygon(projected).bounds
    cx = (l + r) / 2
    cy = (b + u) / 2
    coslat = 1 / math.cosh(cy / 6378137)
    footprint = max(r - l, u - b) * coslat
    width = max(6400, min(55000, footprint * 5), 2.15 * footprint)
    if width > 55000:
        raise ValueError(
            "The selected sites span too much ground for this view. Choose sites within 25 km of each other."
        )
    span = width / coslat
    west = cx - span / 2
    north = cy + span / 2
    st = span / (N - 1)
    t = from_origin(west - st / 2, north + st / 2, st, st)
    a = elevations(3857, t, N, N)
    if not np.isfinite(a).any():
        raise ValueError(
            "No land elevation is available here. Try a different footprint."
        )
    # Clip only the context outside the bundled geographic extent, never infer site elevations.
    if not np.isfinite(a).all():
        raise ValueError(
            "This surface reaches beyond the bundled elevation tiles. Choose a site farther inland or a smaller outline."
        )
    size = 1024
    c, _ = grid(
        "EPSG:3857", from_origin(west, north, span / size, span / size), size, size
    )
    out = io.BytesIO()
    Image.fromarray(COLORS[c]).save(out, format="PNG")

    def norm(coords):
        return [[(x - west) / span, (north - y) / span] for x, y in coords]

    def outline(q):
        return norm(list(q.exterior.coords)[:-1])

    buildings, cropped = (
        structures(west, north, span) if width <= 16000 else ([], False)
    )
    footprints = [Polygon(ring) for ring in buildings]

    def overlaps(q):
        target = prep(Polygon(outline(q)))
        return [i for i, shape in enumerate(footprints) if target.intersects(shape)]

    return dict(
        buildings=buildings,
        cropped=cropped,
        footprint=footprint,
        sites=[
            dict(
                points=outline(q),
                hits=overlaps(q),
                center=norm(q.representative_point().coords)[0],
                metrics=summarize(p),
            )
            for p, q in zip(sites, projected)
        ],
        exclude=[outline(transform(validate(ring), 4326, 3857)) for ring in ex],
        width=width,
        n=N,
        z=a.round(2).astype(float).round(2).ravel().tolist(),
        cover=base64.b64encode(out.getvalue()).decode(),
        merc=[0.5 + west / WORLD, 0.5 - north / WORLD, span / WORLD],
    )


def weather(body):
    try:
        lon, lat = [round(float(v), 2) for v in body["center"]]
        if not 51 <= lon <= 54.65 or not 22.5 <= lat <= 25.35:
            raise ValueError("Out of bounds")
        cols = [
            "temperature_2m",
            "wind_speed_10m",
            "wind_direction_10m",
            "relative_humidity_2m",
        ]
        r = requests.get(
            "https://api.open-meteo.com/v1/forecast",
            params=dict(
                latitude=lat,
                longitude=lon,
                current=",".join(cols),
                timezone="Asia/Dubai",
            ),
            timeout=(4, 8),
        )
        r.raise_for_status()
        data = r.json()["current"]
        vals = {k: float(data[k]) for k in cols}
        if not all(map(math.isfinite, vals.values())):
            raise ValueError("Incomplete data")
        return dict(time=data["time"], **vals)
    except Exception:
        raise ValueError("Weather service unavailable. Try again later.") from None
