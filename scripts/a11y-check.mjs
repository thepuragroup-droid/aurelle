// Browser checks for the bag drawer, phone menu, 404 page and font preloads.
// Needs the dev server on port 3077. Exits 1 if any check fails.
//   node scripts/a11y-check.mjs
import { chromium } from "playwright";

const base = "http://localhost:3077";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ??
    `${process.env.LOCALAPPDATA}/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-win64/chrome-headless-shell.exe`,
});
const results = [];
const check = (name, ok, detail = "") => results.push({ name, ok, detail });
const inside = (page, selector) => page.evaluate((sel) => !!document.activeElement?.closest(sel), selector);

// --- desktop: ghost items and the bag drawer ---
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(base + "/shop", { waitUntil: "networkidle" });
await page.evaluate(() =>
  localStorage.setItem("aurelle:bag", JSON.stringify([{ slug: "no-longer-sold", size: null, qty: 3 }])),
);
await page.reload({ waitUntil: "networkidle" });
const bagButton = page.getByRole("button", { name: /^Bag \(/ }).first();
check("ghost items are not counted", (await bagButton.textContent()) === "Bag (0)", await bagButton.textContent());

await bagButton.focus();
await page.keyboard.press("Enter");
await page.waitForTimeout(600);
check("opening the bag moves focus into it", await inside(page, '[aria-label="Your bag"]'));
for (let i = 0; i < 8; i++) await page.keyboard.press("Tab");
check("Tab stays inside the open bag", await inside(page, '[aria-label="Your bag"]'));
await page.keyboard.press("Escape");
await page.waitForTimeout(600);
check(
  "closing the bag returns focus to the Bag button",
  await page.evaluate(() => /^Bag \(/.test(document.activeElement?.textContent ?? "")),
);
await page.keyboard.press("Tab");
check("closed bag is not reachable by Tab", !(await inside(page, '[aria-label="Your bag"]')));

// --- phone: the menu ---
const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
await phone.goto(base + "/shop", { waitUntil: "networkidle" });
const menu = phone.getByRole("button", { name: "Menu" });
check("Menu button reports aria-expanded=false", (await menu.getAttribute("aria-expanded")) === "false");
await menu.focus();
await phone.keyboard.press("Enter");
await phone.waitForTimeout(600);
check("Menu button reports aria-expanded=true when open", (await menu.getAttribute("aria-expanded")) === "true");
check("opening the menu moves focus into it", await inside(phone, '[aria-label="Menu"]'));
for (let i = 0; i < 9; i++) await phone.keyboard.press("Tab");
check("Tab stays inside the open menu", await inside(phone, '[aria-label="Menu"]'));
await phone.keyboard.press("Escape");
await phone.waitForTimeout(600);
check("closing the menu returns focus to Menu", await phone.evaluate(() => document.activeElement?.textContent === "Menu"));

// --- 404 keeps the site around it ---
const nf = await browser.newPage();
await nf.goto(base + "/products/does-not-exist", { waitUntil: "networkidle" });
check("unknown product shows a branded 404 with a way back", (await nf.getByRole("link", { name: /back to the shop/i }).count()) > 0);
await nf.goto(base + "/shop/hats", { waitUntil: "networkidle" });
check("unknown category shows a branded 404 with a way back", (await nf.getByRole("link", { name: /back to the shop/i }).count()) > 0);

// --- only the two fonts in use are preloaded ---
const res = await fetch(base + "/");
const html = await res.text();
const preloads = (html.match(/<link[^>]+as="font"[^>]*>/g) ?? []).length + ((res.headers.get("link") ?? "").match(/as="font"/g) ?? []).length;
check("at most 3 font preloads on the homepage", preloads <= 3, `${preloads} preloads`);

await browser.close();
for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.detail ? `  (${r.detail})` : ""}`);
process.exit(results.every((r) => r.ok) ? 0 : 1);
