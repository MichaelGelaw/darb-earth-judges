"""Darb Earth WSGI application."""

from pathlib import Path
import concurrent.futures as cf
import sys, os, json, threading
from urllib.parse import urlparse
import requests
from shapely.geometry.polygon import orient
from geo import tile, analyze, validate
from terrain import terrain, weather
from guide import register_guide

STATIC = Path(__file__).resolve().parent / "static"
BASE = "https://edp.ead.ae/server/rest/services/Enviroportal/"
LAYERS = [
    "ProtectedArea/MapServer/2",
    "Critical_Habitats/MapServer/10",
    "EnvironmentallySensitiveHabitats/MapServer/6",
    "Critical_Habitats/MapServer/2",
    "EnvironmentallySensitiveHabitats/MapServer/1",
    "Critical_Habitats/MapServer/1",
]
WORKERS = cf.ThreadPoolExecutor(max_workers=4)
LIMIT = threading.BoundedSemaphore(1)


def check(payload):
    p = orient(validate(payload["coords"]), sign=-1)
    geometry = json.dumps(
        dict(rings=[list(p.exterior.coords)], spatialReference={"wkid": 4326}),
        separators=(",", ":"),
    )
    params = dict(
        geometry=geometry,
        geometryType="esriGeometryPolygon",
        inSR="4326",
        where="1=1",
        spatialRel="esriSpatialRelIntersects",
        returnCountOnly="true",
        f="json",
    )

    def count(layer):
        url = BASE + layer + "/query"
        try:
            r = (requests.get if len(geometry) < 1150 else requests.post)(
                url,
                **({"params": params} if len(geometry) < 1150 else {"data": params}),
                timeout=(4, 8),
            )
            r.raise_for_status()
            n = r.json().get("count")
            return n if type(n) == int and n >= 0 else None
        except Exception:
            return None

    return {"counts": list(WORKERS.map(count, LAYERS))}


from collections import OrderedDict, deque
from flask import Flask, request, abort, send_from_directory, Response, jsonify
from werkzeug.exceptions import HTTPException

import time, gzip, logging


def create_app(config=None):
    app = Flask(__name__, static_folder=None)
    host = os.environ.get("RENDER_EXTERNAL_HOSTNAME")
    app.config.update(
        PRIVATE=bool(host),
        TRUSTED_HOSTS=[host] if host else ["localhost", "127.0.0.1"],
        MAX_CONTENT_LENGTH=350000,
    )
    if config:
        app.config.update(config)
    app.json.sort_keys = False
    register_guide(app)
    lock = threading.Lock()
    recent = OrderedDict()

    @app.before_request
    def guard():
        if request.method not in ("GET", "HEAD", "POST"):
            abort(405)
        if request.method == "POST":
            origin = request.headers.get("Origin")
            if (
                origin
                and origin
                != ("https://" if app.config["PRIVATE"] else "http://") + request.host
            ):
                abort(403)
            if request.mimetype != "application/json":
                abort(415)
            if not isinstance(request.get_json(), dict):
                abort(400, "Expected a JSON object.")
            category = (
                "auth"
                if request.path in ("/api/login", "/api/register")
                else (
                    "provider"
                    if request.path in ("/api/ead", "/api/weather")
                    else "analysis"
                )
            )
            if request.path == "/api/guide":
                category = "chat"
            key = (request.remote_addr, category)
            with lock:
                now = time.monotonic()
                hits = recent.pop(key, deque())
                recent[key] = hits
                if len(recent) > 5000:
                    recent.popitem(last=False)
                while hits and hits[0] < now - 60:
                    hits.popleft()
                if len(hits) >= {"auth": 10, "provider": 20, "analysis": 90, "chat": 8}[category]:
                    abort(429, "Too many requests. Try again in one minute.")
                hits.append(now)

    @app.after_request
    def response(r):
        if request.path.startswith("/api/"):
            r.headers["Cache-Control"] = "no-store"
            if (
                r.content_length
                and r.content_length > 4096
                and request.accept_encodings["gzip"] > 0
            ):
                r.set_data(gzip.compress(r.get_data(), compresslevel=4))
                r.headers["Content-Encoding"] = "gzip"
                r.vary.add("Accept-Encoding")
        r.headers.update(
            {
                "X-Content-Type-Options": "nosniff",
                "Referrer-Policy": "strict-origin-when-cross-origin",
                "Permissions-Policy": "geolocation=(), camera=(), microphone=()",
                "Content-Security-Policy": "default-src 'self'; img-src 'self' data: blob: https://server.arcgisonline.com https://tile.openstreetmap.org; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'",
            }
        )
        r.headers["X-Robots-Tag"] = "noindex, nofollow"
        if app.config["PRIVATE"]:
            r.headers["Strict-Transport-Security"] = "max-age=31536000"
        return r

    @app.errorhandler(Exception)
    def handle(e):
        if isinstance(e, HTTPException):
            return jsonify(error=e.description), e.code
        if isinstance(
            e,
            (
                KeyError,
                IndexError,
                TypeError,
                AttributeError,
                OverflowError,
                RecursionError,
            ),
        ):
            return jsonify(error="Invalid request data."), 400
        if isinstance(e, ValueError):
            return jsonify(error=str(e)[:200]), 400
        app.logger.error("Request failed (%s)", type(e).__name__)
        return jsonify(
            error="Service unavailable. Retry or contact your administrator."
        ), 500

    @app.get("/api/health")
    def health():
        return dict(name="Darb Earth", version=4)

    @app.get("/api/ready")
    def ready():

        from geo import SOURCES, DATA

        if (
            not all(
                f.is_file()
                for f in [
                    *(f for _, _, f in SOURCES),
                    DATA / "buildings.db",
                    STATIC / "bundle.js",
                    STATIC / "bundle.css",
                ]
            )
            or len(list((DATA / "dem").glob("*.tif"))) < 15
        ):
            abort(503, "Missing data or frontend.")
        return dict(ready=True)

    @app.get("/tiles/<int:z>/<int:x>/<int:y>.png")
    def png(z, x, y):
        with LIMIT:
            image = tile(z, x, y)
        return Response(
            image,
            mimetype="image/png",
            headers={"Cache-Control": "public,max-age=86400"},
        )

    @app.post("/api/<name>")
    def process(name):
        func = dict(analyze=analyze, terrain=terrain, weather=weather, ead=check).get(
            name
        )
        if not func:
            abort(404)
        if name in ("weather", "ead"):
            return func(request.get_json())
        body = request.get_json()
        if name == "analyze" and body.get("radius"):
            from geo import transform

            poly = validate(body["coords"])
            l, b, r, t = transform(poly, 4326, 32639).bounds
            if max(r - l, t - b) > 6000:
                abort(
                    400,
                    "In the public demo, search for alternatives on sites up to 6 km across.",
                )
        with LIMIT:
            return func(body)

    @app.get("/")
    @app.get("/<path:asset>")
    def static_file(asset="index.html"):
        if asset.startswith("api/"):
            abort(404)
        return send_from_directory(STATIC, asset, conditional=True)

    return app


if __name__ == "__main__":
    from waitress import serve

    logging.basicConfig(level=logging.INFO)
    app = create_app()
    port = int(os.environ.get("PORT", "10000"))
    host = "0.0.0.0" if app.config["PRIVATE"] else "127.0.0.1"
    print(f"Darb Earth demo on {host}:{port}", flush=True)
    serve(
        app,
        host=host,
        port=port,
        threads=5,
        connection_limit=120,
        max_request_body_size=400000,
        channel_timeout=40,
    )
