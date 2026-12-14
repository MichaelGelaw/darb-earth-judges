"""Darb Earth • projected polygon analysis and map tiles."""

from pathlib import Path
from functools import lru_cache
import io, math
import numpy as np
from PIL import Image
import rasterio as rio
from rasterio.transform import from_origin, from_bounds
from rasterio.warp import reproject, transform_bounds
from rasterio.features import rasterize
from rasterio.enums import Resampling
from pyproj import Transformer
import shapely as sh
from shapely.geometry import Polygon, box
from shapely.affinity import translate

DATA = Path(__file__).resolve().parent / "data"
LIMIT = box(51, 22.5, 54.65, 25.35)
SOURCES = [(x, y, DATA / f"N{y}E0{x}.tif") for x in (51, 54) for y in (21, 24)]
SITES = [("Liwa", 782580, 2562360), ("Mirfa", 751020, 2668400)]
SCL = [
    (name, x, y, np.fromfile(DATA / (name + ".bin"), dtype="uint8").reshape(280, 420))
    for name, x, y in SITES
]
LUT = np.full(256, 5, dtype=np.uint8)
for idx, code in enumerate([[60], [10, 20, 30], [80, 90, 95], [50], [40]]):
    LUT[code] = idx
COLORS = np.array(
    [
        [239, 206, 151],
        [77, 145, 88],
        [67, 157, 184],
        [174, 120, 103],
        [177, 186, 87],
        [151, 154, 171],
    ],
    dtype=np.uint8,
)


def transform(poly, src, dst):
    return sh.transform(
        poly,
        Transformer.from_crs(src, dst, always_xy=True).transform,
        interleaved=False,
    )


def validate(coords):
    if not isinstance(coords, list) or not 3 <= len(coords) <= 201:
        raise ValueError("Use 3 to 200 vertices.")
    a = np.asarray(coords, dtype="float64")
    if a.shape != (len(coords), 2) or not np.isfinite(a).all():
        raise ValueError("Use valid longitude and latitude pairs.")
    p = Polygon(a)
    if not p.is_valid or p.area == 0:
        raise ValueError(
            "The outline crosses itself or has no area. Adjust its vertices."
        )
    if not LIMIT.covers(p):
        raise ValueError(
            "Draw within the Al Dhafra study window (51–54.65° E, 22.5–25.35° N)."
        )
    return p


def grid(crs, t, h, w, visual=False):
    # Use local GeoTIFF overviews for map tiles and large analyses.
    l, b, r, u = transform_bounds(crs, 4326, *rio.transform.array_bounds(h, w, t))
    a = np.zeros((h, w), dtype="uint8")
    for x, y, f in SOURCES:
        if x + 3 <= l or x >= r or y + 3 <= b or y >= u:
            continue
        factor = min((r - l) * 12000 / w, (u - b) * 12000 / h)
        overview = max(-1, min(5, int(math.floor(math.log2(max(1, factor)))) - 1))
        with rio.open(
            f, **({"overview_level": overview} if overview >= 0 else {})
        ) as ds:
            reproject(
                rio.band(ds, 1),
                a,
                dst_crs=crs,
                dst_transform=t,
                resampling=Resampling.nearest,
                init_dest_nodata=False,
            )
    c = LUT[a]
    s = np.zeros_like(a)
    if l < 53.84 and r > 53.44 and b < 24.15 and u > 23.08:
        for name, x, y, src in SCL:
            reproject(
                src,
                s,
                src_crs="EPSG:32639",
                src_transform=from_origin(x, y, 10, 10),
                dst_transform=t,
                dst_crs=crs,
                resampling=Resampling.nearest,
                init_dest_nodata=False,
            )
        c[(s == 4) & (c == 0)] = 1
        c[(s == 6) & (c != 5)] = 2
        c[(s != 0) & ~np.isin(s, (4, 5, 6))] = 5
    return c, s


@lru_cache(maxsize=192)
def tile(z, x, y):
    if not 6 <= z <= 16 or not 0 <= x < 2**z or not 0 <= y < 2**z:
        raise ValueError("Invalid tile")
    m = 20037508.342789244
    size = m * 2 / (2**z)
    t = from_origin(x * size - m, m - y * size, size / 256, size / 256)
    c, _ = grid("EPSG:3857", t, 256, 256, True)
    img = Image.fromarray(COLORS[c])
    stream = io.BytesIO()
    img.save(stream, format="PNG")
    return stream.getvalue()


def weights(p, t, h, w, step):
    """Exact planar area fractions for touched edge cells. Interior cells count fully."""
    wt = rasterize([(p, 1)], out_shape=(h, w), transform=t, dtype="float64")
    yy, xx = np.where(
        rasterize(
            [(p.boundary, 1)],
            out_shape=(h, w),
            transform=t,
            all_touched=True,
            dtype="uint8",
        )
    )
    for chunk in range(0, len(yy), 2500):
        rows, cols = yy[chunk : chunk + 2500], xx[chunk : chunk + 2500]
        x = t.c + cols * step
        y = t.f - rows * step
        bins = sh.box(x, y - step, x + step, y)
        wt[rows, cols] = sh.area(sh.intersection(p, bins)) / (step * step)
    if abs(wt.sum() * step**2 - p.area) > max(1, p.area * 1e-5):
        raise ValueError("Could not resolve boundary. Try a simpler shape.")
    return wt


def analyze(payload):
    p = validate(payload["coords"])
    radius = int(payload.get("radius", 0))
    if radius not in (0, 300, 600, 1000, 2000):
        raise ValueError("Invalid search radius.")
    crs = 32639 if p.centroid.x < 54 else 32640
    q = transform(p, 4326, crs)
    if q.area < 100:
        raise ValueError("Draw at least 100 m² to match the source grid.")
    ex = payload.get("exclude", [])
    if len(ex) > 25:
        raise ValueError("Limit exclusions to 25.")
    avoid = [transform(validate(poly), 4326, crs) for poly in ex]
    l, b, r, u = q.bounds
    step = 10 * max(1, math.ceil(max(r - l, u - b) / 10000))
    if radius and step > 10:
        raise ValueError("For alternatives, use a site under 10 km across.")
    l = math.floor(l / step) * step
    u = math.ceil(u / step) * step
    w = math.ceil((r - l) / step)
    h = math.ceil((u - b) / step)
    wt = weights(q, from_origin(l, u, step, step), h, w, step)
    pad = radius // step
    c, s = grid(
        crs, from_origin(l - radius, u + radius, step, step), h + pad * 2, w + pad * 2
    )

    def result(dx, dy):
        v = c[pad + dy : pad + dy + h, pad + dx : pad + dx + w]
        samples = s[pad + dy : pad + dy + h, pad + dx : pad + dx + w]
        amounts = np.bincount(v.ravel(), wt.ravel(), minlength=6) * step**2
        relocated = translate(q, dx * step, -dy * step)
        lonlat = transform(relocated, crs, 4326)
        return dict(
            area=q.area,
            perimeter=q.length,
            cover=amounts.tolist(),
            resolution=step,
            sentinel=float(wt[samples != 0].sum() / wt.sum()),
            center=list(lonlat.centroid.coords[0]),
            coords=list(lonlat.exterior.coords)[:-1],
            distance=math.hypot(dx, dy) * step,
            epsg=crs,
            excluded=any(a.intersects(relocated) for a in avoid),
        )

    original = result(0, 0)
    if not radius:
        return original
    # FFT cross-correlation computes coverage at each whole-pixel translation.
    kernel = np.fft.rfft2(wt, s=c.shape).conj()

    def over(mask):
        a = np.fft.irfft2(np.fft.rfft2(mask) * kernel, s=c.shape)
        return a[: 2 * pad + 1, : 2 * pad + 1].round(7)

    obstacles = over(c >= 2)
    greens = over(c == 1)
    yy, xx = np.mgrid[-pad : pad + 1, -pad : pad + 1]
    sq = xx * xx + yy * yy
    inside = (sq > 0) & (sq <= pad * pad)
    allowed = inside & (obstacles < 1e-6)
    if not original["excluded"] and sum(original["cover"][2:]) < 0.001:
        allowed &= greens < original["cover"][1] / step**2 - 1e-6
    # Rapidly remove candidates crossing user exclusions, then verify exactly.
    if avoid:
        bounds = from_origin(l - radius, u + radius, step, step)
        mask = rasterize([(g, 1) for g in avoid], out_shape=c.shape, transform=bounds)
        allowed &= over(mask) < 1e-6
    ix = np.where(allowed)
    ranked = np.lexsort((sq[ix], greens[ix]))
    best = None
    for pos in ranked:
        dy = int(ix[0][pos]) - pad
        dx = int(ix[1][pos]) - pad
        rr = result(dx, dy)
        if not rr["excluded"] and LIMIT.covers(Polygon(rr["coords"])):
            best = rr
            break
    return dict(best=best, total=int(inside.sum()), radius=radius)
