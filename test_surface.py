"""Offline regression tests for Darb Earth's site twin."""

import unittest
import numpy as np
from unittest.mock import patch
from terrain import terrain, summarize, slope, weather
from geo import validate
from test_geo import LIWA


class SurfaceTests(unittest.TestCase):
    def test_slope(self):
        # Gradients operate in metres. A 30 m rise in a 30 m cell is 45 degrees.
        a = np.arange(9, dtype=float)[None, :].repeat(9, axis=0) * 30
        np.testing.assert_allclose(slope(a, 30), 45)
        np.testing.assert_allclose(slope(a * 0, 30), 0)

    def test_liwa(self):
        b = [[lon - 0.003, lat] for lon, lat in LIWA]
        twin = terrain(dict(sites=[LIWA, b], exclude=[LIWA]))
        self.assertEqual(len(twin["sites"]), 2)
        self.assertEqual(len(twin["z"]), twin["n"] ** 2)
        self.assertTrue(np.isfinite(twin["z"]).all())
        self.assertEqual(twin["exclude"][0], twin["sites"][0]["points"])
        for s in twin["sites"]:
            self.assertTrue(all(0 < x < 1 and 0 < y < 1 for x, y in s["points"]))
            self.assertLess(s["metrics"]["minimum"], s["metrics"]["mean"])
            self.assertLess(s["metrics"]["mean"], s["metrics"]["maximum"])
        self.assertAlmostEqual(twin["sites"][0]["metrics"]["mean"], 120.73, places=1)
        self.assertEqual(twin["sites"][0]["metrics"], summarize(validate(LIWA)))

    def test_mirfa(self):
        poly = [[53.49, 24.095], [53.494, 24.096], [53.494, 24.094]]
        self.assertIsNotNone(terrain(dict(sites=[poly]))["sites"][0]["metrics"])

    def test_overextent(self):
        q = [[54.12, 23.11], [54.124, 23.115], [54.121, 23.114]]
        with self.assertRaises(ValueError):
            terrain(dict(sites=[LIWA, q]))

    def test_remote_failure(self):
        with patch("terrain.requests.get", side_effect=TimeoutError):
            with self.assertRaises(ValueError):
                weather(dict(center=[53.777, 23.14]))

    def test_unmapped(self):
        with self.assertRaises(ValueError):
            terrain(dict(sites=[[[53.15, 25.2], [53.16, 25.21], [53.16, 25.2]]]))


if __name__ == "__main__":
    unittest.main()
