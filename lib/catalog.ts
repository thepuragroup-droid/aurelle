// Brand facts and homepage groupings. Product data lives in lib/products.ts.
import { applyFilters, CATEGORIES, categoryLabel, getCategory, getProducts, type Category, type Product } from "./products.ts";

export const brand = {
  name: "Aurelle",
  tagline: "Fine jewelry, made by hand",
  founded: 1998,
  phone: "+1 800 287 3553",
};

export type Collection = {
  slug: Category;
  name: string;
  roman: string;
  count: number;
  image: string;
  blurb: string;
};

const COLLECTION_COPY: Record<Category, { roman: string; image: string; blurb: string }> = {
  rings: { roman: "I", image: "/products/lumen-solitaire-yellow.jpg", blurb: "Solitaires, stacking bands and signet rings, sized by hand." },
  necklaces: { roman: "II", image: "/products/meridian-pendant-yellow.jpg", blurb: "Fine chains and pendants, cut to fall exactly where they should." },
  earrings: { roman: "III", image: "/products/lune-pearl-drops-yellow.jpg", blurb: "Studs, hoops and drops for every day and the rare evening." },
  bracelets: { roman: "IV", image: "/products/ostra-toggle-bracelet-yellow.jpg", blurb: "Cuffs and tennis bracelets, finished to sit flat on the wrist." },
};

export const collections: Collection[] = CATEGORIES.map((slug) => ({
  slug,
  name: categoryLabel(slug),
  count: getCategory(slug).length,
  ...COLLECTION_COPY[slug],
}));

/** Best sellers, one per design, in featured order. */
export const featured: Product[] = applyFilters(getProducts(), {})
  .filter((p) => p.tags.includes("bestseller"))
  .slice(0, 6);

/** The newest arrival, for the homepage "New in" card. */
export const newest: Product = applyFilters(getProducts(), { sort: "newest" })[0];

export const promises = [
  { title: "Recycled gold", body: "Every piece is cast in 100% recycled 18k gold or platinum." },
  { title: "Traceable stones", body: "Diamonds and gems with a known origin, certified on request." },
  { title: "Kept for life", body: "Free cleaning, resizing and repair for as long as you own it." },
];

export function formatPrice(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}
