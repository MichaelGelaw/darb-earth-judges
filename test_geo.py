"""Offline tests. Run python -m unittest -v."""

import unittest
from unittest.mock import patch
import numpy as np
from rasterio.transform import from_origin
from shapely.geometry import Polygon
from geo import analyze, tile, transform, validate, weights

LIWA = [
    [53.77536, 23.14125],
    [53.77696, 23.14193],
    [53.77933, 23.14097],
    [53.77965, 23.13972],
    [53.77774, 23.13849],
    [53.77517, 23.1391],
]


class SpatialTests(unittest.TestCase):
    def test_triangle(self):
        p = Polygon([(0, 0), (20, 0), (20, 20)])
        w = weights(p, from_origin(0, 20, 10, 10), 2, 2, 10)
        np.testing.assert_allclose(w, [[0, 0.5], [0.5, 1]])

    def test_concave(self):
        p = Polygon([(0, 0), (30, 0), (30, 20), (11, 9), (1, 19)])
        w = weights(p, from_origin(0, 20, 10, 10), 2, 3, 10)
        self.assertAlmostEqual(p.area, w.sum() * 100)

    def test_invalid(self):
        for bad in [
            [],
            [[53, 23], [54, 24], [53, 24], [54, 23]],
            [[20, 20], [20, 21], [21, 21]],
        ]:
            with self.assertRaises(ValueError):
                validate(bad)

    def test_multiple_sources(self):
        for lon, lat in [
            (53.77, 23.14),
            (52.5, 24.2),
            (54.12, 23.3),
            (54.1, 24.22),
            (53.999, 23.999),
        ]:
            v = analyze(
                dict(
                    coords=[
                        [lon, lat],
                        [lon + 0.003, lat],
                        [lon + 0.003, lat + 0.002],
                        [lon, lat + 0.002],
                    ]
                )
            )
            self.assertAlmostEqual(sum(v["cover"]), v["area"], places=3)
            self.assertEqual(v["epsg"], 32639 if lon + 0.0015 < 54 else 32640)
            self.assertLess(v["cover"][-1], v["area"])

    @patch("geo.screen_region", return_value=[[] for _ in range(6)])
    def test_alternative(self, lookup):
        original = analyze(dict(coords=LIWA))
        result = analyze(dict(coords=LIWA, radius=600))
        b = result["best"]
        self.assertEqual(result["total"], 11288)
        self.assertAlmostEqual(original["area"], b["area"])
        self.assertLess(b["cover"][1], original["cover"][1])
        self.assertLessEqual(b["distance"], 600)
        self.assertAlmostEqual(sum(b["cover"][2:]), 0, places=3)
        check = analyze(dict(coords=b["coords"]))
        np.testing.assert_allclose(check["cover"], b["cover"], atol=0.001)
        next_b = analyze(dict(coords=LIWA, radius=600, exclude=[b["coords"]]))["best"]
        self.assertFalse(Polygon(next_b["coords"]).intersects(Polygon(b["coords"])))

    @patch("geo.screen_region", return_value=[[] for _ in range(6)])
    def test_exclusion(self, lookup):
        ex = [[53.75, 23.11], [53.81, 23.11], [53.81, 23.17], [53.75, 23.17]]
        self.assertIsNone(analyze(dict(coords=LIWA, radius=300, exclude=[ex]))["best"])

    def test_raster_tile(self):
        self.assertTrue(tile(9, 332, 220).startswith(b"\x89PNG"))


if __name__ == "__main__":
    unittest.main()
