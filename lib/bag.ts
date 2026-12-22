// Pure bag operations. The client provider in components/bag.tsx stores the result in localStorage.

export type BagLine = { slug: string; size: string | null; qty: number };

const same = (l: BagLine, slug: string, size: string | null) => l.slug === slug && l.size === size;

export function addLine(lines: BagLine[], slug: string, size: string | null): BagLine[] {
  return lines.some((l) => same(l, slug, size))
    ? lines.map((l) => (same(l, slug, size) ? { ...l, qty: l.qty + 1 } : l))
    : [...lines, { slug, size, qty: 1 }];
}

export function removeLine(lines: BagLine[], slug: string, size: string | null): BagLine[] {
  return lines.filter((l) => !same(l, slug, size));
}

/** Sets a line's quantity; zero or less removes it. */
export function setQty(lines: BagLine[], slug: string, size: string | null, qty: number): BagLine[] {
  if (qty <= 0) return removeLine(lines, slug, size);
  return lines.map((l) => (same(l, slug, size) ? { ...l, qty } : l));
}

export function bagCount(lines: BagLine[]): number {
  return lines.reduce((n, l) => n + l.qty, 0);
}

export function bagTotal(lines: BagLine[], getPrice: (slug: string) => number): number {
  return lines.reduce((sum, l) => sum + getPrice(l.slug) * l.qty, 0);
}

/** Drops lines for products that are no longer in the catalogue (e.g. after it is regenerated). */
export function pruneUnknown(lines: BagLine[], isKnown: (slug: string) => boolean): BagLine[] {
  return lines.filter((l) => isKnown(l.slug));
}

const isLine = (v: unknown): v is BagLine => {
  if (!v || typeof v !== "object") return false;
  const l = v as Record<string, unknown>;
  return (
    typeof l.slug === "string" &&
    (l.size === null || typeof l.size === "string") &&
    typeof l.qty === "number" &&
    Number.isInteger(l.qty) &&
    l.qty > 0
  );
};

/** Reads a stored bag; anything missing, corrupt or malformed gives an empty bag. */
export function parseStoredBag(raw: string | null): BagLine[] {
  if (!raw) return [];
  try {
    const v: unknown = JSON.parse(raw);
    return Array.isArray(v) && v.every(isLine) ? v : [];
  } catch {
    return [];
  }
}
