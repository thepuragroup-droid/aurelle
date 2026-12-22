// Exits 1 and lists every product that has no photo in public/products/.
//   node scripts/check-photos.mjs
import { existsSync, readFileSync } from "node:fs";

const products = JSON.parse(readFileSync(new URL("../data/products.json", import.meta.url), "utf8"));
const missing = products.filter((p) => !existsSync(new URL(`../public${p.image}`, import.meta.url)));

if (missing.length) {
  console.error(`missing ${missing.length}/${products.length} photos:`);
  for (const p of missing) console.error(`  ${p.slug}`);
  process.exit(1);
}
console.log(`${products.length}/${products.length} photos`);
