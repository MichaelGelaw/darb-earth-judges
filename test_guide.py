import json
import os
import unittest
from unittest.mock import patch

import guide
from server import create_app


class GuideTests(unittest.TestCase):
    def setUp(self):
        self.client = create_app({"TESTING": True}).test_client()
        self.body = {
            "messages": ["What does this site protect?"],
            "context": {"view": "planner"},
        }
        self.env = patch.dict(os.environ, {"DARB_GEMINI_KEY": "placeholder"})
        self.env.start()
        self.addCleanup(self.env.stop)

    def post(self):
        return self.client.post("/api/guide", json=self.body)

    @patch("guide.requests.post")
    def test_chat_limits_and_data_minimisation(self, send):
        self.body["context"]["A"] = {
            "name": "private plan",
            "coords": [[51.12345, 22.0]],
            "vegetation_ha": 0.000413,
            "counts": [0, 0, 1, 0, None, 0],
        }
        self.body["messages"] = ["Hi", "Hello", "And the habitats?"]
        reply = {"answer": "One recorded match.", "action": "checks"}
        send.return_value.json.return_value = {
            "candidates": [{"content": {"parts": [{"text": json.dumps(reply)}]}}]
        }
        self.assertEqual(self.post().json["action"], "checks")
        data = send.call_args.kwargs["json"]
        self.assertEqual(
            [t["role"] for t in data["contents"]], ["user", "model", "user"]
        )
        raw = json.dumps(data)
        for private in ("private plan", "51.12345", "placeholder"):
            self.assertNotIn(private, raw)
        self.assertIn("0.000413", raw)
        for _ in range(7):
            self.assertEqual(self.post().status_code, 200)
        self.assertEqual(self.post().status_code, 429)
        self.assertEqual(send.call_count, 8)

    @patch("guide.requests.post")
    def test_untrusted_responses(self, send):
        reply = {
            "answer": "Review the fields.",
            "action": "brief",
            "brief": {"guests": 300, "cut": -2, "tents": 9999, "path": "/other"},
        }

        def simulate():
            send.return_value.json.return_value = {
                "candidates": [{"content": {"parts": [{"text": json.dumps(reply)}]}}]
            }
            return self.post().json

        self.assertEqual(simulate()["brief"], {"guests": 300})
        reply["action"] = "https://invalid.example"
        self.assertEqual(simulate()["action"], "none")
        send.return_value.json.return_value = {"candidates": []}
        self.assertEqual(self.post().status_code, 503)
        send.return_value.status_code = 429
        self.assertEqual(self.post().status_code, 429)

    @patch("guide.requests.post")
    def test_invalid_chat(self, send):
        for bad in ([], [" "], ["a", "b"], ["x" * 651], ["a"] * 13):
            self.body["messages"] = bad
            self.assertEqual(self.post().status_code, 400)
        self.assertEqual(
            self.client.post(
                "/api/guide",
                json=self.body,
                headers={"Origin": "https://invalid.example"},
            ).status_code,
            403,
        )
        self.env.stop()
        with patch.dict(os.environ, {"DARB_GEMINI_KEY": ""}):
            self.assertEqual(self.post().status_code, 503)
        send.assert_not_called()

    def test_source_selection(self):
        site = guide.context(
            {"view": "planner", "A": {"counts": [None, 0, None, 0, None, 0]}}
        )["A"]
        self.assertEqual(site["habitat_check"], "incomplete")
        self.assertEqual(
            site["unavailable_layers"],
            ["protected areas", "dunes with perennial herbs", "coastal sabkha"],
        )
        self.assertEqual(site["mapped_intersection_counts"]["mangroves"], 0)
        date = guide.ARCHIVE[1]["frames"][0]["date"]
        c = guide.context(
            {"view": "time", "region": 1, "dates": [date], "A": {"name": "other"}}
        )
        self.assertEqual(c["location"], "Al Mirfa")
        self.assertEqual(c["frames"][0]["date"], date)
        self.assertNotIn("A", c)
        self.assertEqual(
            guide.context({"view": "planner", "refills": [1000, 1.5, 60]})[
                "refill_scenario"
            ]["refill_percent"],
            60,
        )
