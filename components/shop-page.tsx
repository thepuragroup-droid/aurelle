import { Suspense } from "react";
import { ProductGrid } from "@/components/product-card";
import { ShopView } from "@/components/shop-view";
import { applyFilters, getProducts, type Category } from "@/lib/products";

/** The body of /shop and /shop/[category]. The unfiltered grid is the prerendered fallback for the filters. */
export function ShopMain({ title, intro, category }: { title: React.ReactNode; intro: string; category?: Category }) {
  const initial = applyFilters(getProducts(), { category });
  return (
    <main className="px-5 pb-28 pt-14 md:px-10 md:pt-20">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 grid gap-4 md:grid-cols-[1fr_minmax(0,26rem)] md:items-end">
          <h1 className="font-garamond text-[clamp(3rem,7vw,6rem)] font-light leading-[0.95] tracking-[-0.02em]">{title}</h1>
          <p className="text-sm leading-relaxed text-[#1d1b18]/65">{intro}</p>
        </header>
        <Suspense fallback={<ProductGrid products={initial} />}>
          <ShopView lockedCategory={category} />
        </Suspense>
      </div>
    </main>
  );
}

/** Shown only while a client navigation streams in a category; every page itself is prerendered. */
export function ShopSkeleton() {
  return (
    <main className="px-5 pb-28 pt-14 md:px-10 md:pt-20" aria-busy="true">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 h-20 w-64 rounded-md bg-[#e6ddcf]/70" />
        <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => (
            <li key={i} className="aspect-[4/5] rounded-md bg-[#e6ddcf]/70" />
          ))}
        </ul>
      </div>
    </main>
  );
}
