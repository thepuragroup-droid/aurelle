// Renders app/icon.svg into app/favicon.ico (16, 32, 48 px) and app/apple-icon.png (180 px).
//   node scripts/build-icons.mjs
// Re-run after changing the SVG. The .ico holds PNG images, which every current browser reads.
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const svg = readFileSync(new URL("../app/icon.svg", import.meta.url));
const png = (size, opts = {}) => sharp(svg, { density: 72 * (size / 64) * 4 }).resize(size, size, opts).png().toBuffer();

// apple-icon: iOS adds its own rounded mask, so square the corners off with the ink colour behind
const apple = await sharp({ create: { width: 180, height: 180, channels: 4, background: "#1d1b18" } })
  .composite([{ input: await png(180) }])
  .png()
  .toBuffer();
writeFileSync(new URL("../app/apple-icon.png", import.meta.url), apple);

// favicon.ico: ICONDIR header, one ICONDIRENTRY per size, then the PNG data
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(s)));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0); // width
  e.writeUInt8(s, 1); // height
  e.writeUInt8(0, 2); // palette
  e.writeUInt8(0, 3); // reserved
  e.writeUInt16LE(1, 4); // colour planes
  e.writeUInt16LE(32, 6); // bits per pixel
  e.writeUInt32LE(images[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += images[i].length;
  return e;
});
writeFileSync(new URL("../app/favicon.ico", import.meta.url), Buffer.concat([header, ...entries, ...images]));
console.log(`favicon.ico (${sizes.join(", ")} px), apple-icon.png (180 px)`);
