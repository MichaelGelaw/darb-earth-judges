"""Offline integrity checks for the judge demo."""
import json
import unittest
from pathlib import Path

from PIL import Image

STATIC = Path(__file__).resolve().parent / "static"


class ExperienceTests(unittest.TestCase):
    def test_liwa_screening(self):
        scene = json.loads((STATIC / "liwa.json").read_text(encoding="utf8"))
        self.assertEqual(len(scene["sources"]), 6)
        self.assertEqual(len(scene["sites"]), 3)
        a, b, c = scene["facts"]
        for site in (a, b, c):
            self.assertEqual(len(site["counts"]), len(scene["sources"]))
            self.assertAlmostEqual(site["area"], a["area"], places=2)
            self.assertAlmostEqual(sum(site["cover"]), site["area"], places=2)
        self.assertEqual(round(a["cover"][1] / 10000, 2), 7.78)
        self.assertEqual(round(b["cover"][1]), 4)
        self.assertEqual(sum(b["counts"]), 1)
        self.assertEqual(c["tested"], 31416)
        self.assertEqual(round(c["distance"]), 973)
        self.assertEqual(c["cover"][1], 0)
        self.assertEqual(sum(c["counts"]), 0)
        self.assertLess(c["terrain"]["slope"], b["terrain"]["slope"])

    def test_archive(self):
        base = STATIC / "archive"
        regions = json.loads((base / "index.json").read_text(encoding="utf8"))
        self.assertEqual(len(regions), 6)
        keys = set()
        for region in regions:
            frames = region["frames"]
            self.assertEqual([int(f["date"][:4]) for f in frames],
                             [2018, 2020, 2022, 2024, 2025, 2026])
            for f in frames:
                with self.subTest(scene=f["scene"]):
                    key = f["key"]
                    self.assertNotIn(key, keys)
                    keys.add(key)
                    self.assertIn(f["date"].replace("-", ""), f["scene"])
                    with Image.open(base / (key + ".webp")) as im:
                        self.assertEqual(im.size, (640, 640))
                        self.assertGreater(im.convert("L").getextrema()[1], 70)
                    with Image.open(base / (key + ".png")) as im:
                        self.assertEqual(im.size, (320, 320))
                        hist = im.histogram()
                        valid = sum(hist[4:7])
                        self.assertGreaterEqual(valid, 320 * 320 * .94)
                        self.assertAlmostEqual(f["valid"], valid / 1024, delta=.00501)
                        self.assertAlmostEqual(f["vegetation"], 100 * hist[4] / valid,
                                               delta=.00501)
