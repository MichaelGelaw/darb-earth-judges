"""Offline coverage of ArcGIS counts and independent failover."""

import json
import math
import unittest
from unittest.mock import patch
import server


class HabitatTests(unittest.TestCase):
    sample = {"coords": [[53.77, 23.13], [53.78, 23.13], [53.78, 23.14]]}

    @patch("server.requests.get")
    def test_bad_responses_never_indicate_absence(self, get):
        for value in (
            None,
            [],
            {"error": {"code": 400}, "count": 0},
            {"exceededTransferLimit": True, "count": 1},
            {},
            {"count": -1},
            {"count": False},
            {"count": "0"},
            {"count": 1.5},
        ):
            get.return_value.json.return_value = value
            self.assertIsNone(server._query_count("url", {"geometry": "ring"}))
        get.side_effect = server.requests.Timeout()
        self.assertIsNone(server._query_count("url", {"geometry": "ring"}))

    @patch("server._query_count")
    def test_zero_is_final(self, query):
        query.return_value = 0
        self.assertEqual(
            server.check(self.sample), dict(counts=[0] * 6, sources=["adsdi"] * 6)
        )
        self.assertEqual(query.call_count, 6)
        self.assertEqual(
            {c.args[0].rsplit("/", 1)[-1] for c in query.call_args_list},
            {"127", "147", "150", "140", "133", "149"},
        )

    @patch("server._query_count")
    def test_mixed_results_and_filters(self, query):
        def count(url, p):
            if url.startswith(server.HABITAT["atlas"]):
                return None if url.endswith(("/127", "/150", "/133")) else 0
            if url.endswith("FeatureServer/90"):
                return None
            self.assertTrue(url.endswith("HabitatMap2020/MapServer/1"))
            return {"HabitatSubtypeNo=4140": 1, "HabitatSubtypeNo=3100": 2}[p["where"]]

        query.side_effect = count
        self.assertEqual(
            server.check(self.sample),
            dict(
                counts=[None, 0, 1, 0, 2, 0],
                sources=[None, "adsdi", "ead", "adsdi", "ead", "adsdi"],
            ),
        )
        self.assertEqual(query.call_count, 10)

    @patch("server._query_count", side_effect=[None, None, 0])
    def test_transient_backup_failure(self, query):
        self.assertEqual(server._screen(server.LAYERS[0], {}), (0, "ead"))

    @patch("server.requests.post")
    @patch("server.requests.get")
    def test_large_polygon_sent_by_post(self, get, post):
        post.return_value.json.return_value = {"count": 1}
        points = [
            [
                53.49 + 0.01 * math.cos(i * math.tau / 100),
                24.07 + 0.01 * math.sin(i * math.tau / 100),
            ]
            for i in range(100)
        ]
        self.assertEqual(
            server.check(dict(coords=points, name="private"))["counts"], [1] * 6
        )
        get.assert_not_called()
        data = post.call_args.kwargs["data"]
        self.assertNotIn("name", data)
        ring = json.loads(data["geometry"])["rings"][0]
        self.assertEqual(ring[0], ring[-1])
        self.assertEqual(len(ring), 101)
        self.assertEqual(data["returnCountOnly"], "true")

    @patch("server._query_count")
    def test_outside_region_rejected_before_query(self, query):
        with self.assertRaises(ValueError):
            server.check({"coords": [[0, 0], [0, 1], [1, 1]]})
        query.assert_not_called()
