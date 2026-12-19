"""Habitat filters and failure handling, without external requests."""

import json
import unittest
from unittest.mock import patch

from shapely.geometry import Polygon, box
import geo
import server
from habitat_search import decode, IncompleteSearch, screen_region, LAYERS
from test_geo import LIWA


def empty_layers():
    return [[] for _ in LAYERS]


class SearchTests(unittest.TestCase):
    @patch("geo.screen_region")
    def test_each_category_removes_the_first_choice(self, lookup):
        lookup.return_value = empty_layers()
        opts = dict(coords=LIWA, radius=600)
        old = geo.analyze(opts)["best"]
        # A tiny mapped patch near the old winner, even smaller than a grid cell.
        x, y = old["center"]
        habitat = box(x - 0.000001, y - 0.000001, x + 0.000001, y + 0.000001)
        for i, layer in enumerate(LAYERS):
            with self.subTest(layer=layer["name"]):
                groups = empty_layers()
                groups[i].append(habitat)
                lookup.return_value = groups
                r = geo.analyze(opts)
                self.assertGreater(r["screening"]["skipped"], 0)
                self.assertFalse(Polygon(r["best"]["coords"]).intersects(habitat))
                self.assertEqual(r["screening"]["alternative"], [0] * 6)

    @patch("geo.screen_region")
    def test_no_recommendation_when_region_is_protected(self, lookup):
        groups = empty_layers()
        groups[0] = [box(53, 23, 54, 24)]
        lookup.return_value = groups
        r = geo.analyze(dict(coords=LIWA, radius=600))
        self.assertEqual(r["screening"]["original"], [1, 0, 0, 0, 0, 0])
        self.assertGreater(r["screening"]["skipped"], 0)
        self.assertIsNone(r["screening"]["alternative"])
        self.assertIsNone(r["best"])

    @patch("geo.screen_region")
    def test_escape_habitat_even_with_zero_vegetation_to_begin(self, lookup):
        lookup.return_value = empty_layers()
        clear = geo.analyze(dict(coords=LIWA, radius=1000))["best"]
        self.assertAlmostEqual(clear["cover"][1], 0)
        payload = dict(coords=clear["coords"], radius=600)
        self.assertIsNone(geo.analyze(payload)["best"])
        x, y = clear["center"]
        groups = empty_layers()
        groups[1] = [box(x - 0.00003, y - 0.00003, x + 0.00003, y + 0.00003)]
        lookup.return_value = groups
        result = geo.analyze(payload)
        self.assertIsNotNone(result["best"])
        self.assertFalse(Polygon(result["best"]["coords"]).intersects(groups[1][0]))

    @patch("habitat_search._fetch")
    def test_one_outage_blocks_search_but_not_drawing(self, fetch):
        fetch.side_effect = lambda layer, *args: None if layer["id"] == 150 else []
        client = server.create_app().test_client()
        self.assertEqual(
            client.post("/api/analyze", json={"coords": LIWA}).status_code, 200
        )
        fetch.assert_not_called()
        r = client.post("/api/analyze", json={"coords": LIWA, "radius": 600})
        self.assertEqual(fetch.call_count, 6)
        self.assertEqual(r.status_code, 503)
        self.assertIn("perennial herbs", r.json["error"])
        self.assertNotIn("best", r.json)

    def test_reject_malformed_truncated_or_missing_geometry(self):
        empty = dict(type="FeatureCollection", features=[])
        self.assertEqual(decode(json.dumps(empty)), [])
        for value in (
            {},
            {"error": {"code": 400}},
            dict(empty, exceededTransferLimit=True),
            dict(empty, properties={"exceededTransferLimit": True}),
            dict(empty, features=[{"geometry": None}]),
        ):
            with self.assertRaises((TypeError, ValueError)):
                decode(json.dumps(value))

    @patch("habitat_search._fetch", return_value=[])
    def test_query_uses_only_the_rectangle(self, fetch):
        self.assertEqual(screen_region((53, 23, 54, 24)), empty_layers())
        self.assertEqual(fetch.call_count, 6)
        for call in fetch.call_args_list:
            params = call.args[1]
            self.assertEqual(params["geometryType"], "esriGeometryEnvelope")
            self.assertEqual(params["geometry"], "53,23,54,24")
