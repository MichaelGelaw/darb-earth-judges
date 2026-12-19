"""Fetch live AD-SDI features for a search window, never for individual grid cells."""

from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import time

import requests
import shapely as sh

HABITAT = json.loads(
    (Path(__file__).parent / "static/habitats.json").read_text(encoding="utf-8")
)
LAYERS = HABITAT["layers"]
WORKERS = ThreadPoolExecutor(max_workers=6)
MAX_BYTES = 4 * 1024 * 1024


class IncompleteSearch(Exception):
    """A recommendation requires a complete response from every category."""


def decode(raw):
    data = json.loads(raw)
    if (
        not isinstance(data, dict)
        or data.get("type") != "FeatureCollection"
        or "error" in data
        or data.get("exceededTransferLimit")
        or (data.get("properties") or {}).get("exceededTransferLimit")
        or not isinstance(data.get("features"), list)
        or len(data["features"]) >= 500
    ):
        raise ValueError("Missing or truncated habitat layer")
    if not data["features"]:
        return []
    # Keep one geometry per feature so the planner can show feature counts.
    result = []
    for feature in data["features"]:
        geometry = feature["geometry"]
        if geometry["type"] not in ("Polygon", "MultiPolygon"):
            raise ValueError("Unexpected geometry")
        g = sh.from_geojson(json.dumps(geometry))
        if g.is_empty or not sh.box(45, 15, 65, 35).covers(g):
            raise ValueError("Invalid feature coordinates")
        if not g.is_valid:
            g = sh.make_valid(g)
        if not g.area > 0:
            raise ValueError("Invalid polygon")
        result.append(g)
    return result


def _fetch(layer, params, deadline):
    for _ in range(2):
        if time.monotonic() >= deadline:
            break
        try:
            url = f"{HABITAT['atlas']}/{layer['id']}/query"
            with requests.get(
                url, params=params, timeout=(3, 7), stream=True
            ) as response:
                response.raise_for_status()
                raw = bytearray()
                for chunk in response.iter_content(65536):
                    raw.extend(chunk)
                    if len(raw) > MAX_BYTES or time.monotonic() > deadline:
                        return None
            return decode(raw)
        except (
            requests.RequestException,
            ValueError,
            TypeError,
            KeyError,
            AttributeError,
            sh.errors.GEOSException,
        ):
            continue
    return None


def screen_region(bounds):
    params = dict(
        geometry=",".join(map(str, bounds)),
        geometryType="esriGeometryEnvelope",
        spatialRel="esriSpatialRelIntersects",
        inSR=4326,
        outSR=4326,
        outFields="OBJECTID",
        returnGeometry="true",
        f="geojson",
    )
    deadline = time.monotonic() + 19
    groups = list(WORKERS.map(lambda layer: _fetch(layer, params, deadline), LAYERS))
    missing = [layer["name"] for layer, group in zip(LAYERS, groups) if group is None]
    if missing:
        raise IncompleteSearch(", ".join(missing))
    return groups
