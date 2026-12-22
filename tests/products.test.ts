import { test } from "node:test";
import assert from "node:assert/strict";
import prompts from "../data/image-prompts.json" with { type: "json" };
import {
  applyFilters,
  getCategory,
  getProduct,
  getProducts,
  metalLabel,
  metalVariants,
  parseFilters,
  relatedProducts,
} from "../lib/products.ts";

test("catalogue has exactly 150 products", () => {
  assert.equal(getProducts().length, 150);
});

test("category counts are rings 42, necklaces 38, earrings 36, bracelets 34", () => {
  assert.equal(getCategory("rings").length, 42);
  assert.equal(getCategory("necklaces").length, 38);
  assert.equal(getCategory("earrings").length, 36);
  assert.equal(getCategory("bracelets").length, 34);
});

test("slugs and numbers are unique", () => {
  const all = getProducts();
  assert.equal(new Set(all.map((p) => p.slug)).size, 150);
  assert.equal(new Set(all.map((p) => p.no)).size, 150);
});

test("every product points at its own photo", () => {
  for (const p of getProducts()) assert.equal(p.image, `/products/${p.slug}.jpg`);
});

test("sizes follow the category rules", () => {
  for (const p of getCategory("earrings")) assert.deepEqual(p.sizes, []);
  for (const p of getCategory("rings")) assert.ok(p.sizes.includes("6.5"), p.slug);
  for (const p of getCategory("necklaces")) assert.deepEqual(p.sizes, ['16"', '18"', '20"']);
  for (const p of getCategory("bracelets")) assert.deepEqual(p.sizes, ["S", "M", "L"]);
});

test("getProduct finds by slug and returns undefined for unknown slugs", () => {
  const first = getProducts()[0];
  assert.equal(getProduct(first.slug)?.slug, first.slug);
  assert.equal(getProduct("does-not-exist"), undefined);
});

test("parseFilters drops unknown and malformed values", () => {
  assert.deepEqual(parseFilters(new URLSearchParams("metal=banana&max=abc&sort=weird&category=hats")), {});
});

test("parseFilters keeps valid repeated values and numbers", () => {
  assert.deepEqual(parseFilters(new URLSearchParams("metal=rose&metal=white&min=500")), {
    metal: ["rose", "white"],
    min: 500,
  });
});

test("applyFilters narrows by category and metal", () => {
  const out = applyFilters(getProducts(), { category: "rings", metal: ["platinum"] });
  assert.ok(out.length > 0);
  for (const p of out) {
    assert.equal(p.category, "rings");
    assert.equal(p.metal, "platinum");
  }
});

test("applyFilters price-asc sorts by non-decreasing price", () => {
  const out = applyFilters(getProducts(), { sort: "price-asc" });
  for (let i = 1; i < out.length; i++) assert.ok(out[i - 1].price <= out[i].price);
});

test("an impossible filter returns an empty list", () => {
  assert.deepEqual(applyFilters(getProducts(), { min: 1_000_000 }), []);
});

test("relatedProducts returns 4 others from the same category", () => {
  const p = getCategory("necklaces")[0];
  const rel = relatedProducts(p);
  assert.equal(rel.length, 4);
  for (const r of rel) {
    assert.equal(r.category, p.category);
    assert.notEqual(r.slug, p.slug);
  }
});

test("every product has an image prompt that names its metal", () => {
  const bySlug = new Map(prompts.map((x: { slug: string; prompt: string }) => [x.slug, x.prompt]));
  assert.equal(bySlug.size, 150);
  for (const p of getProducts()) {
    const prompt = bySlug.get(p.slug);
    assert.ok(prompt, `missing prompt for ${p.slug}`);
    assert.ok(prompt!.toLowerCase().includes(metalLabel(p.metal).toLowerCase()), p.slug);
  }
});

test("the newest products are the ones tagged new", () => {
  const newest = applyFilters(getProducts(), { sort: "newest" });
  const newCount = getProducts().filter((p) => p.tags.includes("new")).length;
  assert.ok(newCount > 0);
  for (const p of newest.slice(0, newCount)) assert.ok(p.tags.includes("new"), p.slug);
});

test("metalVariants lists every metal of the same design, this one included, in metal order", () => {
  const p = getProduct("lumen-solitaire-rose")!;
  assert.deepEqual(
    metalVariants(p).map((v) => v.metal),
    ["yellow", "rose", "white", "platinum"],
  );
  const single = getProducts().find((x) => metalVariants(x).length === 2)!;
  assert.ok(metalVariants(single).every((v) => v.name === single.name && v.category === single.category));
});
