// Live smoke test with the public Liwa example and official agency services.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
const url = process.env.DARB_URL || "http://127.0.0.1:10000";
const b = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1380, 390]) {
    const p = await b.newPage({
      viewport: { width, height: 820 },
      isMobile: width < 500,
      hasTouch: width < 500,
    });
    p.setDefaultTimeout(45000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("dialog", (d) => d.accept());
    const act = (k) =>
      p
        .locator('[data-act="' + k + '"]:visible')
        .first()
        .click();
    await p.goto(url, { waitUntil: "domcontentloaded" });
    await p.waitForSelector("[data-act=find]");
    const map = p.locator("#map");
    assert.equal((await map.boundingBox()).width, width);
    await act("expandMap");
    assert.equal((await map.boundingBox()).height, 820);
    await p.keyboard.press("Escape");
    await act("find");
    await act("reviewB");
    const screen = p.waitForResponse((r) => r.url().endsWith("/api/ead"));
    await act("runChecks");
    const result = await (await screen).json();
    assert.equal(result.counts.length, 6);
    assert(result.counts.every(Number.isInteger));
    assert(result.sources.every((s) => ["adsdi", "ead"].includes(s)));
    assert(
      result.counts[2] > 0,
      "Check Liwa B against the published herb dune layer",
    );
    await p.waitForSelector("[data-act=runChecks]");
    await act("habitat2");
    const ready = () =>
      p.waitForFunction(() =>
        document.querySelector("#habitatStatus").innerText.includes("AD-SDI"),
      );
    await ready();
    await act("expandMap");
    await ready();
    await act("plus");
    await ready();
    await p.click("#hideHabitat");
    await act("expandMap");
    await act("save");
    await act("menu");
    await act("exports");
    const dl = p.waitForEvent("download");
    await act("download");
    const file = await dl;
    const json = JSON.parse(fs.readFileSync(await file.path(), "utf8"));
    assert(
      json.features[1].properties.layer_sources[2].url.startsWith("https:"),
    );
    assert.deepEqual(errors, []);
    console.log("Map, checks, overlay and export passed at", width, result);
    await p.close();
  }
} finally {
  await b.close();
}
