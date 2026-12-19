// Exercise the client with deterministic responses and no provider quota.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const url = process.env.DARB_URL || "http://127.0.0.1:10000";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({
    viewport: { width: 390, height: 850 },
    hasTouch: true,
    isMobile: true,
  });
  const errors = [],
    payloads = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.route("**/api/guide", async (route) => {
    const body = route.request().postDataJSON();
    payloads.push(body);
    if (body.messages.at(-1) === "limit")
      return route.fulfill({ status: 429, json: { error: "Test quota" } });
    const json = body.messages.at(-1).includes("tents")
      ? {
          answer: "Check these settings.",
          action: "brief",
          brief: { tents: 12, water: 0 },
        }
      : { answer: "Check <b>the area</b>.", action: "checks" };
    return route.fulfill({ json });
  });
  await p.goto(url, { waitUntil: "domcontentloaded" });
  const act = (k) =>
    p
      .locator('[data-act="' + k + '"]:visible')
      .first()
      .click();
  const ask = async (text) => {
    await p.fill("#question", text);
    await p.tap("#sendQuestion");
    await p.waitForSelector(".thinking", { state: "hidden" });
  };
  await p.waitForSelector("[data-act=find]");
  await p.tap("#ask");
  await ask("Describe this site");
  assert.equal(await p.locator("#thread .reply b").count(), 0);
  assert.equal(JSON.stringify(payloads[0]).includes("coords"), false);
  assert.equal(JSON.stringify(payloads[0]).includes("Liwa Oasis"), false);
  await p.tap(".nextStep");
  await p.waitForSelector("[data-act=runChecks]");
  await p.tap("#ask");
  await ask("What about habitats?");
  assert.equal(payloads[1].messages.length, 3);
  await p.tap("#resetChat");
  await ask("limit");
  assert.match(await p.innerText(".chatError"), /Test quota/);
  await ask("Plan 4 days, 64 tents and 250 daily visitors");
  await p.getByText("Review in studio", { exact: true }).tap();
  await p.waitForFunction(
    () => document.querySelector("input[name=tents]")?.value === "64",
  );
  assert.equal(await p.inputValue("input[name=water]"), "4");
  assert.equal(await p.inputValue("input[name=days]"), "4");
  assert.equal(await p.inputValue("input[name=guests]"), "250");
  await act("time");
  await p.waitForSelector("#timeWait[hidden]", { state: "attached" });
  await p.tap("#ask");
  await ask("Explain the change");
  assert.equal(payloads.at(-1).context.dates.length, 2);
  assert.equal(payloads.at(-1).context.A, undefined);
  await p.keyboard.press("Escape");
  assert.equal(await p.isVisible("#darbChat"), false);
  assert.equal(await p.isVisible("#timeStage"), true);
  assert.deepEqual(errors, []);
  console.log(
    "Guide passed. Mobile chat, context, privacy, retry, reset, safe rendering and brief handoff.",
  );
} finally {
  await browser.close();
}
