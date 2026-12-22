"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ProductGrid } from "@/components/product-card";
import {
  applyFilters,
  CATEGORIES,
  categoryLabel,
  filtersToQuery,
  getProducts,
  METALS,
  metalLabel,
  parseFilters,
  STONES,
  stoneLabel,
  type Category,
  type Filters,
  type Sort,
} from "@/lib/products";

const PRICE_BANDS = [
  { id: "any", label: "Any price", min: undefined, max: undefined },
  { id: "under-1000", label: "Under $1,000", min: undefined, max: 999 },
  { id: "1000-3000", label: "$1,000 – $3,000", min: 1000, max: 2999 },
  { id: "over-3000", label: "$3,000 and over", min: 3000, max: undefined },
] as const;

const SORT_LABELS: Record<Sort, string> = {
  featured: "Featured",
  newest: "Newest",
  "price-asc": "Price, low to high",
  "price-desc": "Price, high to low",
};

const bandOf = (f: Filters) =>
  PRICE_BANDS.find((b) => b.min === f.min && b.max === f.max)?.id ?? (f.min !== undefined || f.max !== undefined ? "custom" : "any");

/** The product list with filters and sorting, all kept in the URL. `lockedCategory` is set on category pages. */
export function ShopView({ lockedCategory }: { lockedCategory?: Category }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [panel, setPanel] = useState(false);

  // the category comes from the route on category pages, never from the query
  const parsed = parseFilters(new URLSearchParams(params.toString()));
  const filters: Filters = { ...parsed, category: lockedCategory };
  const base = lockedCategory ? { ...filters, category: undefined } : filters;

  const scope = lockedCategory ? getProducts().filter((p) => p.category === lockedCategory) : getProducts();
  const results = applyFilters(scope, { ...filters, category: lockedCategory ?? filters.category });

  const go = (next: Filters) => router.replace(`${pathname}${filtersToQuery({ ...next, category: lockedCategory ? undefined : next.category })}`, { scroll: false });
  const toggle = <K extends "metal" | "stone">(key: K, value: NonNullable<Filters[K]>[number]) => {
    const list = (base[key] ?? []) as string[];
    const nextList = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
    go({ ...base, [key]: nextList.length ? nextList : undefined });
  };

  const activeCount = (base.metal?.length ?? 0) + (base.stone?.length ?? 0) + (base.min !== undefined || base.max !== undefined ? 1 : 0);
  const clear = () => go({ sort: base.sort });
  // keep metal/stone/price/sort when switching category
  const keep = filtersToQuery({ ...base, category: undefined });

  return (
    <div>
      {/* category chips */}
      <nav aria-label="Categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
        {[{ slug: undefined, label: "All" }, ...CATEGORIES.map((c) => ({ slug: c, label: categoryLabel(c) }))].map((c) => {
          const current = (lockedCategory ?? filters.category) === c.slug;
          return (
            <Link
              key={c.label}
              href={`${c.slug ? `/shop/${c.slug}` : "/shop"}${keep}`}
              aria-current={current ? "page" : undefined}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                current ? "border-[#1d1b18] bg-[#1d1b18] text-[#f3eee6]" : "border-[#1d1b18]/20 hover:border-[#1d1b18]/60"
              }`}
            >
              {c.label}
            </Link>
          );
        })}
      </nav>

      {/* filter bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#1d1b18]/12 py-3">
        <div className="flex items-center gap-5">
          <button
            onClick={() => setPanel((v) => !v)}
            aria-expanded={panel}
            className="text-[11px] font-medium uppercase tracking-[0.18em]"
          >
            Filters{activeCount ? ` (${activeCount})` : ""} <span aria-hidden>{panel ? "−" : "+"}</span>
          </button>
          <p className="text-xs text-[#1d1b18]/55" aria-live="polite">
            {results.length} {results.length === 1 ? "piece" : "pieces"}
          </p>
        </div>
        <label className="flex items-center gap-2 text-xs">
          <span className="text-[#1d1b18]/55">Sort</span>
          <select
            value={base.sort ?? "featured"}
            onChange={(e) => go({ ...base, sort: e.target.value as Sort })}
            className="cursor-pointer bg-transparent text-xs font-medium focus:outline-none"
          >
            {(Object.keys(SORT_LABELS) as Sort[]).map((s) => (
              <option key={s} value={s}>
                {SORT_LABELS[s]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* filter panel */}
      {panel && (
        <div className="grid gap-8 border-b border-[#1d1b18]/12 py-6 sm:grid-cols-3">
          <fieldset>
            <legend className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#1d1b18]/55">Metal</legend>
            <div className="mt-3 space-y-2">
              {METALS.map((m) => (
                <label key={m} className="flex cursor-pointer items-center gap-3 text-sm">
                  <input type="checkbox" checked={!!base.metal?.includes(m)} onChange={() => toggle("metal", m)} className="size-4 accent-[#1d1b18]" />
                  {metalLabel(m)}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#1d1b18]/55">Stone</legend>
            <div className="mt-3 space-y-2">
              {STONES.map((s) => (
                <label key={s} className="flex cursor-pointer items-center gap-3 text-sm">
                  <input type="checkbox" checked={!!base.stone?.includes(s)} onChange={() => toggle("stone", s)} className="size-4 accent-[#1d1b18]" />
                  {stoneLabel(s)}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#1d1b18]/55">Price</legend>
            <div className="mt-3 space-y-2">
              {PRICE_BANDS.map((b) => (
                <label key={b.id} className="flex cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="radio"
                    name="price"
                    checked={bandOf(base) === b.id}
                    onChange={() => go({ ...base, min: b.min, max: b.max })}
                    className="size-4 accent-[#1d1b18]"
                  />
                  {b.label}
                </label>
              ))}
            </div>
            {activeCount > 0 && (
              <button onClick={clear} className="mt-6 text-xs underline underline-offset-4">
                Clear filters
              </button>
            )}
          </fieldset>
        </div>
      )}

      {/* results */}
      <div className="mt-8">
        {results.length ? (
          <ProductGrid products={results} />
        ) : (
          <div className="flex flex-col items-center py-24 text-center">
            <p className="font-garamond text-3xl font-light">
              Nothing matches <em>those filters.</em>
            </p>
            <p className="mt-3 max-w-sm text-sm text-[#1d1b18]/60">Try another metal or price, or clear the filters to see every piece.</p>
            <button onClick={clear} className="mt-6 rounded-full bg-[#1d1b18] px-6 py-3 text-[13px] font-medium text-[#f3eee6]">
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
