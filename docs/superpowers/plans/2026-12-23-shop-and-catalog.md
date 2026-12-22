# Aurelle Shop and Catalog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a 150-product catalogue (with its own Runway photo per product), a shop page with filters, category pages, product pages and a display-only bag to the existing v2 homepage.

**Architecture:** One generator script turns curated design lists into `data/products.json` and `data/image-prompts.json`; `lib/products.ts` is the only reader of that JSON and exposes pure query helpers. Pages are server components prerendered with `generateStaticParams`; filtering, sorting and the bag are small client components. Shared header and footer are lifted out of the homepage.

**Tech Stack:** Next.js 16.5 App Router (`cacheComponents` on), React 19.3, Tailwind 4, TypeScript; tests on Node 24's built-in runner (`node --test`, native type stripping); `sharp` (already installed) for PNG→JPEG; Runway `generate_image` (nano-banana-3, 2K, 4:5) for photos.

**Spec:** `docs/superpowers/specs/2026-12-23-shop-and-catalog-design.md`

## Global Constraints

- Exactly 150 products: Rings 42, Necklaces 38, Earrings 36, Bracelets 34.
- Metal is part of the product, not an option. Size is the only option: rings US 4–9 (half sizes), necklaces 16" / 18" / 20", bracelets S / M / L, earrings none.
- Metals: `yellow` (18k yellow gold), `rose` (18k rose gold), `white` (18k white gold), `platinum`. Stones: `diamond`, `pearl`, `sapphire`, `emerald`, `opal`, `none`.
- Product photo: `public/products/<slug>.jpg`, 4:5, generated with nano-banana-3 at 2K. Every prompt ends with the shared studio suffix (oatmeal linen, sand-beige seamless background, soft daylight from upper left, shallow depth of field, no text/logos/hands/props) used in the approved tests.
- Look: v2 homepage system only (Cormorant Garamond roman + italic via `garamond`, Inter Tight via `grotesk` from `app/fonts.ts`; grounds `#f3eee6` / `#e6ddcf`; ink `#1d1b18`; accent `#a8744a`).
- Copy: plain and premium, no superlatives, no lorem ipsum, no real brand names. Prices in USD, whole dollars.
- Every page is static (`○` in `next build` output). Uncached client reads (`useSearchParams`, `localStorage`) sit behind `<Suspense>` or in effects.
- Placeholder emails, if any appear: `name@example.com` (Pura rule).
- Do not commit unless the owner asks.

## Review Focus

- Bad filter values in the URL (`?metal=banana&max=abc`) → ignored, the shop still renders the unfiltered list.
- A filter combination with no matches → an empty state with a "Clear filters" link, not a blank grid.
- Unknown `/products/<slug>` or `/shop/<category>` → the 404 page (`dynamicParams = false`), never a crash.
- `localStorage` missing, blocked or holding corrupt JSON → the bag starts empty and the page works.
- Adding the same product and size twice → one line with quantity 2; a different size → a separate line.

---

### Task 1: Catalogue data and query helpers

**Files:**
- Create: `scripts/build-catalog.mjs`, `data/products.json` (generated), `data/image-prompts.json` (generated), `lib/products.ts`
- Modify: `lib/catalog.ts` (keep `brand`, `promises`, `formatPrice`; `collections` counts and images now come from products; drop `featured`)
- Test: `tests/products.test.ts`

**Interfaces:**
- Produces (`lib/products.ts`, relative imports only so `node --test` can load it):
  - `type Category = "rings" | "necklaces" | "earrings" | "bracelets"`, `type Metal = "yellow" | "rose" | "white" | "platinum"`, `type Stone = "diamond" | "pearl" | "sapphire" | "emerald" | "opal" | "none"`
  - `type Product = { slug; no: string /* "001".."150" */; name; category: Category; type: string /* e.g. "Solitaire" */; metal: Metal; stone: Stone; price: number; description: string; details: string[]; sizes: string[]; tags: ("new" | "bestseller" | "bridal")[]; image: string; addedAt: string /* ISO date */ }`
  - `getProducts(): Product[]`, `getProduct(slug: string): Product | undefined`, `getCategory(cat: Category): Product[]`
  - `type Filters = { category?: Category; metal?: Metal[]; stone?: Stone[]; min?: number; max?: number; sort?: "featured" | "newest" | "price-asc" | "price-desc" }`
  - `parseFilters(params: URLSearchParams): Filters` (drops unknown values), `filtersToQuery(f: Filters): string`
  - `applyFilters(list: Product[], f: Filters): Product[]` (filter then sort; "featured" = bestsellers first, then `no`)
  - `relatedProducts(p: Product, n = 4): Product[]` (same category, excluding `p`, prefer same metal)
  - `metalLabel(m: Metal): string`, `stoneLabel(s: Stone): string`, `categoryLabel(c: Category): string`
- `data/image-prompts.json`: `{ slug: string; prompt: string }[]`

- [ ] **Step 1: Write the failing tests** in `tests/products.test.ts`: `getProducts().length === 150`; per-category counts 42/38/36/34; slugs and `no` unique; every `image === "/products/" + slug + ".jpg"`; earrings have `sizes.length === 0`, rings include `"6.5"`, necklaces equal `['16"','18"','20"']`; `parseFilters(new URLSearchParams("metal=banana&max=abc"))` deep-equals `{}`; `parseFilters(new URLSearchParams("metal=rose&metal=white&min=500"))` deep-equals `{ metal: ["rose","white"], min: 500 }`; `applyFilters` with `{ category: "rings", metal: ["platinum"] }` returns only platinum rings; `sort: "price-asc"` is non-decreasing; an impossible filter returns `[]`; `relatedProducts` returns 4 of the same category excluding itself; every image prompt names the product's metal in words.
- [ ] **Step 2: Run** `node --test tests/` — expected FAIL (module not found).
- [ ] **Step 3: Write `scripts/build-catalog.mjs`.** Curated arrays per category of designs `{ type, name, prompt, metals: Metal[], stone, basePrice, details }`; each design × its metals yields products, trimmed/extended so counts hit 42/38/36/34 exactly. Names are evocative single words + type ("Meridian Pendant", "Strata Band"); the metal variant keeps the name and adds the metal to the slug (`strata-band-rose`). Price = basePrice × metal factor (yellow/rose 1, white 1.05, platinum 1.35), rounded to tens. About 10% tagged `new`, 12% `bestseller`, bridal on solitaires/bands. Deterministic (no `Math.random`). Writes both JSON files, pretty-printed.
- [ ] **Step 4: Implement `lib/products.ts`** importing `../data/products.json` (`with { type: "json" }`).
- [ ] **Step 5: Run** `node scripts/build-catalog.mjs && node --test tests/` — expected PASS.

### Task 2: Product photos

**Files:**
- Create: `scripts/import-photo.mjs`, `scripts/check-photos.mjs`, `public/products/*.jpg` (150)
- Delete when done: `public/products/_tests/`

**Interfaces:**
- Consumes: `data/image-prompts.json` from Task 1.
- Produces: `public/products/<slug>.jpg` for every product. `node scripts/import-photo.mjs <slug> <url>` downloads a Runway output and writes a 4:5 JPEG (quality 82, mozjpeg) with sharp. `node scripts/check-photos.mjs` exits 1 listing any product without a photo.

- [ ] **Step 1: Write `check-photos.mjs`; run it** — expected FAIL listing 150 slugs.
- [ ] **Step 2: Generate** each prompt with `generate_image` (`model: "nano-banana-3"`, `ratio: "4:5"`, `imageSize: "2K"`, prompt verbatim), then `import-photo.mjs`. Look at every result: right piece, right metal colour, one item, no text or hands. Re-roll a failure once with `confirmRepeat: true`; note any still wrong. Budget: ~900 credits; stop and report if the balance falls under 1,100.
- [ ] **Step 3: Run** `node scripts/check-photos.mjs` — expected "150/150 photos".

### Task 3: Site chrome and bag

**Files:**
- Create: `components/site-header.tsx`, `components/site-footer.tsx`, `components/bag.tsx`, `lib/bag.ts`
- Modify: `app/layout.tsx` (fonts on `<html>`, `BagProvider`), `app/page.tsx` (use header/footer; real links; featured and "New in" from the catalogue)
- Test: `tests/bag.test.ts`

**Interfaces:**
- Produces:
  - `lib/bag.ts` (pure): `type BagLine = { slug: string; size: string | null; qty: number }`; `addLine(lines, slug, size): BagLine[]`, `removeLine(lines, slug, size)`, `setQty(lines, slug, size, qty)` (qty ≤ 0 removes), `bagCount(lines): number`, `bagTotal(lines, getPrice: (slug) => number): number`, `parseStoredBag(raw: string | null): BagLine[]` (returns `[]` for null/invalid).
  - `components/bag.tsx` (client): `BagProvider`, `useBag(): { lines; add(slug, size); remove(slug, size); setQty(...); open(); close(); isOpen }`, `BagDrawer` (lines with photo, name, size, qty stepper, total, disabled "Checkout coming soon" button). Persists to `localStorage["aurelle:bag"]` inside try/catch.
  - `SiteHeader({ overlay?: boolean })` — transparent over the homepage hero, solid sand elsewhere; links Shop `/shop`, Rings/Necklaces/Earrings/Bracelets `/shop/<cat>`, Bag (count) opens drawer; phones get a Menu sheet. `SiteFooter()` — the homepage footer.

- [ ] **Step 1: Write failing tests** in `tests/bag.test.ts`: adding same slug+size twice → one line qty 2; same slug, other size → two lines; `setQty(...,0)` removes; `bagTotal` sums price × qty; `parseStoredBag("{oops")` and `parseStoredBag(null)` → `[]`.
- [ ] **Step 2: Run** `node --test tests/` — expected FAIL.
- [ ] **Step 3: Implement** `lib/bag.ts`, then the components, then refactor `app/page.tsx` onto them.
- [ ] **Step 4: Run** `node --test tests/ && npx tsc --noEmit && npx eslint .` — expected PASS, homepage looks unchanged in a screenshot apart from real links.

### Task 4: Shop and category pages

**Files:**
- Create: `app/shop/page.tsx`, `app/shop/[category]/page.tsx`, `components/shop-view.tsx`, `components/product-card.tsx`

**Interfaces:**
- Consumes: `getProducts`, `getCategory`, `parseFilters`, `filtersToQuery`, `applyFilters`, labels (Task 1); `SiteHeader`, `SiteFooter` (Task 3).
- Produces: `ProductCard({ product, priority? })` (4:5 photo, name in garamond, metal · stone line, price; hover lifts the image). `ShopView({ products, lockedCategory? })` (client; reads/writes filters with `useSearchParams` + `router.replace`, wrapped in `<Suspense>` by the page; filter bar: category chips unless locked, metal and stone checkboxes, price bands Under $1,000 / $1,000–3,000 / $3,000+, sort select; result count; empty state with "Clear filters").
- `app/shop/[category]/page.tsx`: `generateStaticParams` over the four categories, `export const dynamicParams = false`, `notFound()` for anything else; title like "Rings — Aurelle" and a short intro line per category.

- [ ] **Step 1:** Build both pages. **Step 2: Verify** `npx next build` lists `/shop` and 4 `/shop/[category]` routes as static; screenshot `/shop?metal=rose` and `/shop?metal=banana` (unfiltered) and an impossible combination (empty state) at 1440 and 390 wide with `scripts/shots.mjs`, no console errors, no horizontal overflow.

### Task 5: Product pages

**Files:**
- Create: `app/products/[slug]/page.tsx`, `components/product-buy.tsx`

**Interfaces:**
- Consumes: `getProducts`, `getProduct`, `relatedProducts`, labels (Task 1); `useBag` (Task 3); `ProductCard` (Task 4).
- Produces: static page per product (`generateStaticParams` over 150 slugs, `dynamicParams = false`, `notFound()` otherwise, `generateMetadata` with name + description). Layout: large 4:5 photo (with a second, zoomed crop of the same photo as a detail view), breadcrumb, `No. 014` label, name, metal and stone, price, `ProductBuy` (client: size buttons when `sizes.length`, "Add to bag" disabled until a size is chosen, opens the drawer on add), description, details list, a "Materials & care" and a "Shipping & returns" disclosure, related products row (4).

- [ ] **Step 1:** Build the page. **Step 2: Verify** `npx next build` shows 150 prerendered product paths; `/products/does-not-exist` returns 404; screenshots of a ring (sizes), earrings (no sizes) and the bag drawer after adding twice, at both widths.

### Task 6: Wire-up and final check

**Files:**
- Modify: `app/page.tsx` (all `#` links that have a destination now point at it), `README.md` (what the project is, `npm run dev`, how to regenerate the catalogue and photos), `public/images/CREDITS.md` (note product photos are Runway-generated)

- [ ] **Step 1:** Replace placeholder links; remove `public/products/_tests/`.
- [ ] **Step 2: Verify** `node --test tests/ && node scripts/check-photos.mjs && npx tsc --noEmit && npx eslint . && npx next build` all pass, and a full-page screenshot pass over `/`, `/shop`, one category and one product shows no console errors.
