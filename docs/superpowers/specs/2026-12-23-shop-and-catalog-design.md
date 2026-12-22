# Aurelle: shop and 150-product catalog (design)

Approved by the owner on 2026-12-23 ("sure use runway"), building on the v2 Ghosted Wordmark homepage.

## Intent

A premium, generic (not a real brand) jewelry store. The homepage exists; this adds the catalogue behind it:
about 150 products, browsable and convincing enough to read as a real high-end jeweler. Static for now.

## Goals

- About 150 products across the four categories the homepage already names: Rings 42, Necklaces 38,
  Earrings 36, Bracelets 34.
- Every product has its own photo, generated in Runway in one consistent studio look (warm oatmeal linen,
  soft daylight from the upper left, shallow depth of field), so the catalogue reads as one shoot.
- Pages: a shop page with filters and sorting, one page per category, one page per product.
- Everything prerendered as static pages.

## Non-goals (for now)

- Checkout, payments, accounts, stock levels. The bag is display only: it shows what was added and a total,
  and its button says checkout is coming.
- A CMS or database. Products are data in the repo.

## Anti-goals

- Anything that looks like stock filler: mismatched photos, repeated photos across products, lorem ipsum.
- A real brand's name, look or copy.

## Approaches considered

1. **Runway product photos, one per product (picked).** Consistent and premium; costs credits
   (about 4 per image at 1K, 6 at 2K on Nano Banana 3).
2. More free stock photos: free, but mismatched lighting and backgrounds across 150 products.
3. Neutral placeholders until real photos exist: fast, but looks unfinished.

The owner picked 1.

## Decided

- **Metal is part of the product, not an option.** A white gold version is a separate product with its own
  photo, so the picture always matches what is sold. Size is the only option (ring size, chain length,
  bracelet size; earrings have none).
- **Product data** lives in `lib/products.ts`, generated once by a script from curated design lists
  (name, type, metal, stone, price, description, details, sizes, tags such as New, Bestseller, Bridal),
  then committed. The same data produces each product's image prompt, so photo and listing never disagree.
- **Images** go to `public/products/<slug>.jpg`, 4:5.
- **Routes:** `/shop` (all, with filters: category, metal, stone, price; sort: featured, newest, price),
  `/shop/[category]`, `/products/[slug]`. Filters live in the URL so views can be shared.
- **Look:** the v2 homepage system (Cormorant Garamond roman and italic, Inter Tight, sand and bone grounds,
  near-black ink, one cedar accent).
- Homepage links point at the new pages.

## Left to the builder

- Exact product names and copy (premium, plain, no superlatives), price bands per category.
- Filter UI details, empty states, related products on the product page.
