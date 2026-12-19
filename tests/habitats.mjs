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
    assert.equal(
      await p
        .locator(
          'nav [data-act="challenge"],#mobileViews [data-act="challenge"]',
        )
        .count(),
      0,
    );
    await act("menu");
    await act("challenge");
    await p.waitForSelector('[data-site="0"]');
    await act("planner");
    const analysis = p.waitForResponse(
      (r) =>
        r.url().endsWith("/api/analyze") && r.request().postDataJSON()?.radius,
    );
    await act("find");
    const { screening, best } = await (await analysis).json();
    assert(best && screening.skipped > 0);
    assert.deepEqual(screening.alternative, [0, 0, 0, 0, 0, 0]);
    await p.waitForSelector(".screenSummary");
    await act("reviewB");
    const screen = p.waitForResponse((r) => r.url().endsWith("/api/ead"));
    await act("runChecks");
    const result = await (await screen).json();
    assert.equal(result.counts.length, 6);
    assert(result.counts.every(Number.isInteger));
    assert(result.sources.every((s) => ["adsdi", "ead"].includes(s)));
    assert.deepEqual(result.counts, screening.alternative);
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
    assert.equal(
      json.features[1].properties.habitat_search.skipped,
      screening.skipped,
    );
    assert.deepEqual(
      json.features[0].properties.checks.counts,
      screening.original,
    );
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
