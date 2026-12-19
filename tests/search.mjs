import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({
    viewport: { width: 390, height: 850 },
    isMobile: true,
    hasTouch: true,
  });
  const act = (a) =>
    p
      .locator('[data-act="' + a + '"]:visible')
      .first()
      .click();
  p.setDefaultTimeout(15000);
  await p.goto(process.env.DARB_URL || "http://127.0.0.1:10000", {
    waitUntil: "domcontentloaded",
  });
  await p.waitForSelector("[data-act=find]");
  let step = 0;
  await p.route("**/api/analyze", async (route) => {
    const data = route.request().postDataJSON();
    if (!data?.radius) return route.continue();
    const payload = {
      best: null,
      total: 31416,
      radius: data.radius,
      screening: {
        original: [0, 0, 0, 0, 0, 0],
        sources: Array(6).fill("adsdi"),
        alternative: null,
        skipped: 50,
      },
    };
    ++step;
    if (step === 1)
      return route.fulfill({
        status: 503,
        json: { error: "Could not verify Mangroves" },
      });
    if (step === 2) {
      payload.best = {};
      payload.screening.alternative = [0, 0, 0, null, 0, 0];
    }
    return route.fulfill({ json: payload });
  });
  await act("find");
  await p.waitForSelector("text=Could not verify Mangroves");
  await act("retrySearch");
  await p.waitForSelector("text=Six-layer screening is unavailable.");
  await act("retrySearch");
  await p.waitForSelector("text=No lower-impact move found");
  await p.click("#dialog [data-act=settings]");
  await p.selectOption("#radius", "2000");
  await act("applyRadius");
  await p.waitForSelector("text=No lower-impact move found");
  assert.equal(await p.locator("[data-act=reject]").count(), 0);
  await act("close");
  await act("checks");
  await p.waitForSelector("text=6 of 6 checked");
  console.log(
    "PASS missing layer, incomplete suggestion, retry, no match and radius change",
  );
} finally {
  await browser.close();
}
