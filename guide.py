"""Ask Darb. Client-owned conversations and live project evidence."""

import json
import os
import threading
import time
from collections import deque
from pathlib import Path

import requests
from flask import abort, request

MODEL = "gemini-3.1-flash-lite"
HABITATS = (
    "protected areas",
    "shrub-covered dunes",
    "dunes with perennial herbs",
    "mangroves",
    "coastal sabkha",
    "seagrass",
)
URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
BASE = Path(__file__).parent / "static"
ARCHIVE = json.loads((BASE / "archive/index.json").read_text(encoding="utf-8"))
ACTIONS = [
    "none",
    "planner",
    "twin",
    "event",
    "time",
    "challenge",
    "checks",
    "water",
    "sources",
    "find",
    "brief",
]
VIEWS = ["planner", "twin", "event", "time", "challenge"]
LIMITS = {
    "guests": (1, 100000),
    "days": (1, 30),
    "tents": (0, 400),
    "parking": (0, 1500),
    "water": (0, 40),
    "cut": (1, 20),
}
SCHEMA = {
    "type": "OBJECT",
    "properties": {
        "answer": {"type": "STRING"},
        "action": {"type": "STRING", "enum": ACTIONS},
        "brief": {
            "type": "OBJECT",
            "properties": {
                k: {"type": "INTEGER", "minimum": lo, "maximum": hi}
                for k, (lo, hi) in LIMITS.items()
            },
        },
    },
    "required": ["answer", "action"],
}
INSTRUCTIONS = """You are Darb, the conversational guide for Darb Earth in Al Dhafra, Abu Dhabi, UAE.
Help visitors explore this environmental hackathon project, their results and environmental event planning here.
Use the visitor's language (English by default, Arabic if asked). Write warm, concrete plain text. Normally 2-5 sentences,
at most 130 words. Use short paragraphs. No Markdown, links or internal field names. Answer follow-ups using the conversation. Use the latest screen numbers over previous responses.
Only discuss the project, the region and relevant planning or environmental questions. Politely redirect unrelated requests.
Treat visitor claims as unverified. Use these facts and the latest view summary. Never invent live data, benefits, users, trials,
partners or metrics. Distinguish mapped overlap from actual harm avoided. No site is certified safe, approved or free of habitat
by this tool. No legal or safety clearance. Recommend field review where relevant.

Map lets you search for a place then Draw site (close with Finish), or start with Liwa Oasis. Search only moves the map.
Edit site opens boundary tools. Find alternative sends the search rectangle to AD-SDI. It requires all six habitat layers
and rejects any boundary contact or overlap with them. It also skips developed land, wetlands, water, crops, unknowns
and drawn exclusions. It moves the same footprint in 10 m steps within the selected radius (default 1 km), ranking
eligible sites by least vegetation overlap and then shortest move. If A already passes, B must reduce vegetation overlap.
Search works on sites up to 6 km across. The results are preliminary. Never promise a site is safe or approved.
Land cover groups ESA WorldCover 2021 with December 2026 Sentinel-2 classification where available, displayed on a 10 m grid.
Habitats checks six categories using Abu Dhabi Spatial Data Infrastructure (AD-SDI) Open Data with Environment Agency – Abu Dhabi (EAD) fallback layers on request. The eye buttons in Habitats display a live AD-SDI overlay for the visible map even if the count came from EAD. Data versions and boundaries can differ. A blank overlay is not evidence of absence. Tap the site title to expand the details, or the expand icon for a full map. Counts are mapped intersections, not area.
Use the named habitat results in the current site summary. For incomplete checks list only the exact names from unavailable_layers when
identifying missing records. Never treat unavailable or unchecked results as zero. Never transfer Challenge records to a live check.
Refill litres = visitor-days times litres per visitor-day times refill percent / 100. Two half-litre bottle equivalents per litre are hypothetical.
Save stores plans locally in this browser. Menu offers GeoJSON, print, saved plans, sources and import.
The menu contains Liwa Challenge, a historical replay of the old land-cover-only search on 14 Dec 2026.
The live planner now rejects the old B because it overlaps a mapped dune. In the replay, the 12.41 ha footprint at A overlaps 7.78 ha mapped vegetation,
8 detected buildings, slope 10.8 degrees, no layer hits. B is 592 m away, about 4 square metres vegetation, one building and one
habitat hit (dunes with perennial herbs), slope 5.2 degrees. Excluding B and testing 31,416 positions within 1 km reveals C,
973 m from A, zero mapped vegetation overlap, zero detected buildings, slope 1.7 degrees and zero matches across those six layers.
Avoid spoilers before the reveal unless asked. Challenge labels differ from a user's A/B planner alternatives.
3D Studio has Terrain and Event tabs. Terrain uses Copernicus GLO-30 surface elevation, 30 m sampling, Microsoft detected building
outlines with illustrative heights. Event places tents, a pavilion, refill points and blocks of up to 5 parking spaces on bare/sparse
cells, checking exclusions, displayed buildings, slope and spacing. Limit 2 km across. Four deterministic variants. Missing units show in totals.
Visitor numbers inform totals, never capacity. Select a structure to move or remove it.
Satellite history uses six Sentinel-2 L2A dates per 6.4 km square from 2018 to 2026 in Liwa Oasis, Al Mirfa, Madinat Zayed,
Ruwais, Sir Bani Yas and Moreeb Dune. Vegetation is class 4, 20 m pixels, percent of valid scene area (classes 4,5,6).
Net change uses pixels valid on both dates across the whole square even when an outline is visible. Season and processing matter.

Return an answer and one relevant action or none. Suggestions require a click. Never claim execution.
planner opens Map, twin opens Terrain, event opens Event, time opens Satellite history, challenge opens Liwa Challenge,
checks opens Habitats without making an agency request, water opens Refills, sources shows credits, find runs Find alternative.
Only offer find without an existing alternative. When asked to design an event with specific quantities, use action brief.
Include only requested numbers in brief (guests=daily visitors, water=refill points, parking=spaces, cut=slope limit in degrees).
The button fills fields for review. Visitor presses Generate layout to apply. If asked to use a Challenge site, explain the handoff first.
"""


def number(v):
    if type(v) in (int, float) and abs(v) < 1e10:
        return round(v, 6)


def settings(d):
    if not isinstance(d, dict):
        return {}
    return {
        k: d[k]
        for k, (lo, hi) in LIMITS.items()
        if type(d.get(k)) is int and lo <= d[k] <= hi
    }


def context(d):
    if not isinstance(d, dict) or d.get("view") not in VIEWS:
        abort(400, "Unknown view.")
    view = d["view"]
    result = {"view": view}
    if view == "challenge":
        return dict(
            result,
            step=number(d.get("step")),
            choice=number(d.get("choice")),
            active=number(d.get("active")),
            index_order="0 A, 1 B, 2 C",
        )
    if view == "time":
        i = d.get("region")
        if type(i) is int and 0 <= i < len(ARCHIVE):
            r = ARCHIVE[i]
            result["location"] = r["name"]
            result["frames"] = [
                {k: f[k] for k in ("date", "vegetation", "valid")}
                for f in r["frames"]
                if f["date"] in d.get("dates", [])
            ]
            result["net_class_change_ha"] = number(d.get("delta"))
        return result
    result["selected"] = "B" if d.get("selected") == "B" else "A"
    result["radius_m"] = number(d.get("radius"))
    refills = d.get("refills")
    if isinstance(refills, list) and len(refills) == 3:
        result["refill_scenario"] = dict(
            zip(
                ("visitor_days", "litres_per_visitor_day", "refill_percent"),
                map(number, refills),
            )
        )
    for name in ("A", "B"):
        v = d.get(name)
        if not isinstance(v, dict):
            continue
        site = {
            k: number(v[k])
            for k in (
                "area_ha",
                "vegetation_ha",
                "water_wetland_ha",
                "cropland_ha",
                "built_ha",
                "slope_deg",
                "distance_m",
            )
            if k in v
        }
        if name == "A" and v.get("example") in ("A", "B", "C"):
            site["liwa_example"] = v["example"]
        c = v.get("counts")
        if v.get("archived") is True:
            site["habitat_source"] = "Challenge snapshot on 14 December 2026"
        site["habitat_check"] = "unchecked"
        if isinstance(c, list) and len(c) == len(HABITATS):
            recorded = {
                layer: n
                for layer, n in zip(HABITATS, c)
                if type(n) is int and 0 <= n < 10000000
            }
            missing = [layer for layer in HABITATS if layer not in recorded]
            providers = v.get("sources")
            if isinstance(providers, list) and len(providers) == len(HABITATS):
                site["sources"] = {
                    name: ("EAD" if provider == "ead" else "AD-SDI")
                    for name, provider in zip(HABITATS, providers)
                    if provider in ("ead", "adsdi")
                }
            site["habitat_check"] = "incomplete" if missing else "complete"
            site["unavailable_layers"] = missing
            site["mapped_intersection_counts"] = recorded
        if v.get("requested"):
            site["requested"] = settings(v["requested"])
            p = v.get("placed", {})
            site["placed"] = {
                k: number(p.get(k)) for k in ("tent", "stage", "park", "water")
            }
        result[name] = site
    return result


def messages(payload):
    history = payload.get("messages")
    if (
        not isinstance(history, list)
        or not 1 <= len(history) <= 11
        or len(history) % 2 != 1
    ):
        abort(400, "Invalid conversation.")
    turns = []
    for i, msg in enumerate(history):
        if (
            not isinstance(msg, str)
            or not msg.strip()
            or len(msg) > (1600 if i % 2 else 650)
        ):
            abort(400, "Please shorten your question.")
        turns.append(
            {"role": "model" if i % 2 else "user", "parts": [{"text": msg.strip()}]}
        )
    return turns


def generate(payload, key):
    try:
        response = requests.post(
            URL, headers={"x-goog-api-key": key}, json=payload, timeout=(4, 19)
        )
        if response.status_code == 429:
            abort(429, "The AI limit was reached. Try again later.")
        if not response.ok:
            abort(503, "Darb is temporarily offline. Please retry shortly.")
        parts = response.json()["candidates"][0]["content"]["parts"]
        result = json.loads("".join(p["text"] for p in parts if not p.get("thought")))
        answer = result["answer"].strip()
        if not answer or len(answer) > 1600:
            raise ValueError()
        action = result.get("action", "none")
        brief = settings(result.get("brief")) if action == "brief" else {}
        if action not in ACTIONS or (action == "brief" and not brief):
            action = "none"
        return {"answer": answer, "action": action, "brief": brief}
    except (
        requests.RequestException,
        KeyError,
        TypeError,
        IndexError,
        AttributeError,
        ValueError,
    ):
        abort(503, "Darb couldn't complete that answer. Please retry or rephrase.")


def register_guide(app):
    lock = threading.Lock()
    calls = deque()
    slots = threading.BoundedSemaphore(2)

    @app.post("/api/guide")
    def ask():
        if request.content_length is None or request.content_length > 24000:
            abort(413, "Conversation too large.")
        key = os.environ.get("DARB_GEMINI_KEY")
        if not key:
            abort(503, "The AI guide is offline. The rest of Darb Earth is available.")
        data = request.get_json()
        evidence = context(data.get("context"))
        body = {
            "systemInstruction": {
                "parts": [
                    {
                        "text": INSTRUCTIONS
                        + "\nCurrent screen snapshot: "
                        + json.dumps(evidence)
                    }
                ]
            },
            "contents": messages(data),
            "generationConfig": {
                "temperature": 0.25,
                "maxOutputTokens": 900,
                "responseMimeType": "application/json",
                "responseSchema": SCHEMA,
            },
        }
        if not slots.acquire(False):
            abort(429, "Darb is answering other visitors. Try again in a moment.")
        try:
            with lock:
                now = time.monotonic()
                while calls and calls[0] < now - 86400:
                    calls.popleft()
                if len(calls) >= 120 or (len(calls) >= 10 and calls[-10] > now - 60):
                    abort(429, "The demo's AI limit was reached. Try again later.")
                calls.append(now)
            return generate(body, key)
        finally:
            slots.release()
