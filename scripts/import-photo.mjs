// Saves one Runway output as a product photo.
//   node scripts/import-photo.mjs <slug> <url>
// Downloads the image and writes public/products/<slug>.jpg (4:5, JPEG quality 82).

import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const [slug, url] = process.argv.slice(2);
if (!slug || !url) {
  console.error("usage: node scripts/import-photo.mjs <slug> <url>");
  process.exit(2);
}

const known = JSON.parse(readFileSync(new URL("../data/products.json", import.meta.url), "utf8"));
if (!known.some((p) => p.slug === slug)) {
  console.error(`unknown slug: ${slug}`);
  process.exit(2);
}

const res = await fetch(url);
if (!res.ok) {
  console.error(`download failed: HTTP ${res.status}`);
  process.exit(1);
}
const input = Buffer.from(await res.arrayBuffer());

mkdirSync(new URL("../public/products/", import.meta.url), { recursive: true });
const out = new URL(`../public/products/${slug}.jpg`, import.meta.url);
const meta = await sharp(input)
  // centre-crop to exactly 4:5 in case the model framed it slightly off
  .resize({ width: 1600, height: 2000, fit: "cover", position: "centre" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(fileURLToPath(out));
console.log(`${slug}.jpg ${meta.width}x${meta.height} ${Math.round(meta.size / 1024)} KB`);
