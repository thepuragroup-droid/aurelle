// One contact sheet per category, for eyeballing the product photos side by side.
//   node scripts/contact-sheet.mjs <outDir>
import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const out = process.argv[2];
if (!out) {
  console.error("usage: node scripts/contact-sheet.mjs <outDir>");
  process.exit(2);
}
mkdirSync(out, { recursive: true });

const products = JSON.parse(readFileSync(new URL("../data/products.json", import.meta.url), "utf8"));
const W = 200, H = 250, LABEL = 34, COLS = 8;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

for (const cat of ["rings", "necklaces", "earrings", "bracelets"]) {
  const list = products.filter((p) => p.category === cat);
  const rows = Math.ceil(list.length / COLS);
  const tiles = await Promise.all(
    list.map(async (p, i) => {
      const file = fileURLToPath(new URL(`../public${p.image}`, import.meta.url));
      const img = await sharp(file).resize(W, H).toBuffer();
      const label = Buffer.from(
        `<svg width="${W}" height="${LABEL}"><rect width="100%" height="100%" fill="#fff"/><text x="4" y="14" font-size="11" font-family="Arial">${esc(p.no + " " + p.name)}</text><text x="4" y="28" font-size="11" font-family="Arial" fill="#666">${esc(p.metal + " · " + p.stone)}</text></svg>`,
      );
      const x = (i % COLS) * W, y = Math.floor(i / COLS) * (H + LABEL);
      return [
        { input: img, left: x, top: y },
        { input: label, left: x, top: y + H },
      ];
    }),
  );
  await sharp({ create: { width: COLS * W, height: rows * (H + LABEL), channels: 3, background: "#ffffff" } })
    .composite(tiles.flat())
    .jpeg({ quality: 80 })
    .toFile(`${out}/sheet-${cat}.jpg`);
  console.log(`sheet-${cat}.jpg ${list.length} photos`);
}
