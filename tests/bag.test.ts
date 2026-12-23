import { test } from "node:test";
import assert from "node:assert/strict";
import { addLine, bagCount, bagTotal, parseStoredBag, pruneUnknown, removeLine, setQty, type BagLine } from "../lib/bag.ts";

test("adding the same product and size twice makes one line with quantity 2", () => {
  let lines: BagLine[] = [];
  lines = addLine(lines, "strata-band-yellow", "6.5");
  lines = addLine(lines, "strata-band-yellow", "6.5");
  assert.deepEqual(lines, [{ slug: "strata-band-yellow", size: "6.5", qty: 2 }]);
});

test("the same product in another size is a separate line", () => {
  let lines: BagLine[] = [];
  lines = addLine(lines, "strata-band-yellow", "6.5");
  lines = addLine(lines, "strata-band-yellow", "7");
  assert.equal(lines.length, 2);
});

test("a product without sizes uses a null size", () => {
  const lines = addLine([], "halo-solitaire-studs-yellow", null);
  assert.deepEqual(lines, [{ slug: "halo-solitaire-studs-yellow", size: null, qty: 1 }]);
});

test("setQty to zero removes the line", () => {
  const lines = setQty([{ slug: "a", size: null, qty: 3 }], "a", null, 0);
  assert.deepEqual(lines, []);
});

test("setQty changes only the matching line", () => {
  const start: BagLine[] = [
    { slug: "a", size: "S", qty: 1 },
    { slug: "a", size: "M", qty: 1 },
  ];
  assert.deepEqual(setQty(start, "a", "M", 4), [
    { slug: "a", size: "S", qty: 1 },
    { slug: "a", size: "M", qty: 4 },
  ]);
});

test("removeLine removes only the matching line", () => {
  const start: BagLine[] = [
    { slug: "a", size: "S", qty: 1 },
    { slug: "b", size: null, qty: 2 },
  ];
  assert.deepEqual(removeLine(start, "a", "S"), [{ slug: "b", size: null, qty: 2 }]);
});

test("bagCount sums quantities and bagTotal sums price times quantity", () => {
  const lines: BagLine[] = [
    { slug: "a", size: null, qty: 2 },
    { slug: "b", size: "S", qty: 1 },
  ];
  assert.equal(bagCount(lines), 3);
  assert.equal(bagTotal(lines, (s) => (s === "a" ? 100 : 250)), 450);
});

test("parseStoredBag returns an empty bag for missing or corrupt data", () => {
  assert.deepEqual(parseStoredBag(null), []);
  assert.deepEqual(parseStoredBag("{oops"), []);
  assert.deepEqual(parseStoredBag('{"not":"a list"}'), []);
  assert.deepEqual(parseStoredBag('[{"slug":1}]'), []);
});

test("parseStoredBag keeps valid lines", () => {
  const raw = JSON.stringify([{ slug: "a", size: "S", qty: 2 }]);
  assert.deepEqual(parseStoredBag(raw), [{ slug: "a", size: "S", qty: 2 }]);
});

test("pruneUnknown drops lines whose product no longer exists, so the count matches the drawer", () => {
  const lines: BagLine[] = [
    { slug: "gone", size: null, qty: 3 },
    { slug: "kept", size: "S", qty: 1 },
  ];
  const pruned = pruneUnknown(lines, (slug) => slug === "kept");
  assert.deepEqual(pruned, [{ slug: "kept", size: "S", qty: 1 }]);
  assert.equal(bagCount(pruned), 1);
});
