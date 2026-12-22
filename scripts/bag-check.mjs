// Drives the bag in a headless browser: opens the drawer from the header, then checks that a
// corrupt saved bag doesn't break the page. Usage: node scripts/bag-check.mjs <outDir> [productPath]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const out = process.argv[2];
const productPath = process.argv[3]; // e.g. products/strata-band-yellow (no leading slash: Git Bash rewrites it)
mkdirSync(out, { recursive: true });
const base = "http://localhost:3077";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ??
    `${process.env.LOCALAPPDATA}/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-win64/chrome-headless-shell.exe`,
});
const errors = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

// 1. corrupt storage must not break the page
await page.goto(base + "/", { waitUntil: "networkidle" });
await page.evaluate(() => localStorage.setItem("aurelle:bag", "{oops"));
await page.reload({ waitUntil: "networkidle" });
const label = await page.getByRole("button", { name: /^Bag \(/ }).first().textContent();
console.log("header with corrupt storage:", label);

// 2. add to bag from a product page, twice with the same size, then open the drawer
if (productPath) {
  await page.goto(`${base}/${productPath}`, { waitUntil: "networkidle" });
  const size = page.locator("[data-size]").first();
  if (await size.count()) await size.click();
  const add = page.getByRole("button", { name: /add to bag/i });
  await add.click();
  await page.waitForTimeout(400);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  await add.click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}/bag-drawer.png` });
  console.log("stored bag:", await page.evaluate(() => localStorage.getItem("aurelle:bag")));
} else {
  await page.getByRole("button", { name: /^Bag \(/ }).first().click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}/bag-drawer-empty.png` });
}

await browser.close();
console.log(errors.length ? "ERRORS:\n" + errors.join("\n") : "no console errors");
