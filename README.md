# Aurelle

A premium jewelry storefront for a generic (not real) brand, part of the Pura workspace. Static Next.js site:
homepage, shop with filters, four category pages and 150 product pages. The bag works but checkout is not built yet.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # catalogue, filters and bag logic
npm run build      # every page should come out static (○)
```

## Where things are

| Path | What it is |
|---|---|
| `app/page.tsx` | Homepage (the "Ghosted Wordmark" direction) |
| `app/shop/`, `app/products/[slug]/` | Shop, category and product pages |
| `components/` | Header, footer, bag drawer, product card, shop filters, buy box |
| `lib/products.ts` | The only reader of the catalogue: queries, filters, sorting, labels |
| `lib/bag.ts` | Pure bag logic (stored in the browser's localStorage) |
| `data/products.json` | 150 products, generated, do not edit by hand |
| `data/image-prompts.json` | The Runway prompt behind each product photo |
| `public/products/<slug>.jpg` | Product photos, 1600×2000 |
| `design/studies/` | The two homepage directions that were not picked (not built or routed) |
| `docs/superpowers/` | Design and build plan for the shop |

## Changing the catalogue

Products are written in `scripts/build-catalog.mjs` as designs, each offered in one or more metals. Every metal
version is its own product with its own photo. After editing it:

```bash
npm run catalog                     # regenerates data/*.json
npm test
node scripts/check-photos.mjs       # lists any product without a photo
```

A new product needs a photo: generate its prompt from `data/image-prompts.json` in Runway (Nano Banana 3, 4:5, 2K),
then `node scripts/import-photo.mjs <slug> "<image url>"`. `node scripts/contact-sheet.mjs <folder>` makes one sheet
per category to check that the photos still look like one shoot.

## Other scripts

- `scripts/shots.mjs <folder> [paths]` screenshots pages at desktop and phone width (dev server on port 3077).
- `scripts/bag-check.mjs <folder> [products/<slug>]` checks the bag in a headless browser.
- `scripts/a11y-check.mjs` checks keyboard focus in the bag and menu, the 404 page and font preloads.
- `scripts/build-icons.mjs` turns `app/icon.svg` into `app/favicon.ico` and `app/apple-icon.png`; re-run after editing the SVG.
