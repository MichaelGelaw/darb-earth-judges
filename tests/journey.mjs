import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
const root = process.env.DARB_URL || "http://127.0.0.1:10000";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1380, height: 875 } });
const errors = [];
page.on("pageerror", (err) => {
  errors.push(err.message);
  console.error(err.message);
});
page.on("dialog", (d) => d.accept());
page.setDefaultTimeout(root.startsWith("https") ? 40000 : 9000);
const click = (k) => page.click(k);
const studio = (k) => click('[data-studio="' + k + '"]');
const act = (k) =>
  page
    .locator('[data-act="' + k + '"]:visible')
    .first()
    .click();
async function file(button) {
  const event = page.waitForEvent("download");
  await click(button);
  const json = JSON.parse(fs.readFileSync(await (await event).path(), "utf8"));
  assert.equal(json.type, "FeatureCollection");
  return json.features;
}
try {
  await page.goto(root + "/#challenge", { waitUntil: "domcontentloaded" });
  await click('[data-site="0"]');
  await click("#primary");
  await click("#primary");
  const sites = await file("[data-action=export]");
  assert.equal(sites.length, 3);
  assert.equal(sites[2].properties.vegetation_m2, 0);
  await click("#primary");
  await page.waitForSelector("[data-studio=detail]");
  await studio("prompt");
  await page.fill(
    "#brief",
    "4 days, 1,100 people with 63 tents, 142 parking spaces and 6 refill points",
  );
  await studio("parse");
  const values = await page
    .locator("#eventForm")
    .evaluate((el) => Object.fromEntries(new FormData(el)));
  assert.deepEqual(values, {
    guests: "1100",
    days: "4",
    tents: "63",
    parking: "142",
    water: "6",
    cut: "8",
  });
  await studio("generate");
  assert.match(await page.innerText("#studioTotals"), /4,400/);
  const units = await file("[data-studio=export]");
  assert.equal(units.filter((u) => u.properties.kind === "tent").length, 63);
  assert.equal(
    units.reduce((n, u) => n + (u.properties.spaces || 0), 0),
    142,
  );
  for (const u of units)
    for (const [x, y] of u.geometry.type === "Polygon"
      ? u.geometry.coordinates[0]
      : u.geometry.coordinates) {
      assert(Math.abs(x - 53.777) < 0.025 && Math.abs(y - 23.14) < 0.025);
    }
  console.log("Brief parsed, evidence and footprint exports verified");
  await studio("detail");
  await page.waitForTimeout(800);
  const rect = await page.locator("#mesh").boundingBox();
  const x = rect.x + rect.width / 2,
    y = rect.y + rect.height / 2;
  await page.mouse.click(x, y - 10);
  await page.waitForSelector("[data-studio=delete]");
  await page.mouse.click(x + 32, y + 8);
  if (await page.isVisible("[data-studio=done]")) {
    await studio("done");
    console.log("Blocked move");
  } else {
    console.log("Moved");
    await studio("undo");
  }
  await page.mouse.click(x, y - 10);
  await studio("delete");
  assert.match(await page.innerText("#studioTotals"), /Partial/);
  await studio("undo");
  assert.match(await page.innerText("#studioTotals"), /All placed/);
  const north = () => page.locator("#north").evaluate((e) => e.style.transform);
  const angle = await north();
  await studio("orbit");
  await page.waitForTimeout(1100);
  assert.notEqual(await north(), angle);
  await studio("orbit");
  await studio("visibility");
  await studio("visibility");
  await act("save");
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForSelector("[data-studio=detail]");
  await act("menu");
  await act("plans");
  await act("load0");
  await act("twin");
  await act("event");
  await page.waitForSelector("[data-studio=detail]");
  assert.deepEqual(await file("[data-studio=export]"), units);
  await studio("remove");
  assert(await page.isDisabled("[data-studio=export]"));
  await studio("undo");
  console.log("3D selection, deletion, undo, orbit, save, restore verified");
  await act("time");
  const loaded = () =>
    page.waitForSelector("#timeWait[hidden]", { state: "attached" });
  await loaded();
  for (const [a, b] of [
    [0, 1],
    [3, 2],
    [5, 4],
    [1, 4],
  ]) {
    for (const index of [a, b]) await click('[data-year="' + index + '"]');
    await loaded();
    const years = [2018, 2020, 2022, 2024, 2025, 2026];
    assert(
      (await page.innerText(".timeStamp.left")).includes(
        String(years[Math.min(a, b)]),
      ),
    );
    assert(
      (await page.innerText(".timeStamp.right")).includes(
        String(years[Math.max(a, b)]),
      ),
    );
  }
  await click("[data-tm=green]");
  await loaded();
  assert.match(await page.innerText(".timeStamp.left"), /%/);
  assert.match(await page.innerText(".vegDelta"), /ha/);
  const before = Number(await page.getAttribute("#separator", "aria-valuenow"));
  await page.press("#separator", "ArrowLeft");
  assert.equal(
    await page.getAttribute("#separator", "aria-valuenow"),
    String(before - 3),
  );
  await click("[data-tm=in]");
  for (let i = 1; i < 6; i++) {
    await page.selectOption("#region", String(i));
    await loaded();
    assert.match(await page.innerText(".timeStamp.right"), /2026/);
  }
  assert.deepEqual(errors, []);
  console.log("Timeline pairs, classification, slider, six regions verified");
} catch (e) {
  await page.screenshot({ path: "journey-error.png" });
  throw e;
} finally {
  await browser.close();
}
