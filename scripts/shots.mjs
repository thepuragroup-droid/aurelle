// Usage: node shots.mjs <outDir> [paths...]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const out = process.argv[2];
// paths may be passed without a leading slash (Git Bash rewrites "/v2" into a Windows path)
const args = process.argv.slice(3).map((p) => (p.startsWith("/") ? p : `/${p}`));
const paths = args.length ? args : ["/"];
mkdirSync(out, { recursive: true });
// uses whichever headless Chromium is already installed (override with CHROME_PATH)
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ??
    `${process.env.LOCALAPPDATA}/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-win64/chrome-headless-shell.exe`,
});
const errors = [];
for (const [vw, vh, tag] of [
  [1440, 900, "desk"],
  [390, 844, "mob"],
]) {
  const page = await browser.newPage({ viewport: { width: vw, height: vh } });
  page.on("console", (m) => m.type() === "error" && errors.push(`${tag} ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`${tag} ${e.message}`));
  for (const p of paths) {
    await page.goto(`http://localhost:3077${p}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(3500);
    const name = p === "/" ? "index" : p.slice(1).replace(/[^a-z0-9-]+/gi, "_");
    await page.screenshot({ path: `${out}/${name}-${tag}-hero.png` });
    // scroll through so reveals fire, then capture the full page
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += vh / 2) {
      await page.evaluate((y) => window.scrollTo(0, y), y);
      await page.waitForTimeout(120);
    }
    await page.waitForTimeout(1500);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `${out}/${name}-${tag}-full.png`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 0) errors.push(`${tag} ${p} horizontal overflow ${overflow}px`);
  }
  await page.close();
}
await browser.close();
console.log(errors.length ? errors.join("\n") : "no console errors");
