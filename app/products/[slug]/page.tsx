import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductBuy } from "@/components/product-buy";
import { ProductCard } from "@/components/product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatPrice } from "@/lib/catalog";
import {
  categoryLabel,
  getProduct,
  getProducts,
  metalLabel,
  metalVariants,
  relatedProducts,
  stoneLabel,
  type Metal,
  type Product,
} from "@/lib/products";

const SWATCH: Record<Metal, string> = {
  yellow: "#d8b46a",
  rose: "#d9a088",
  white: "#dcdcda",
  platinum: "#c6c8cb",
};

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name}, ${metalLabel(p.metal)} — Aurelle`,
    description: p.description,
    openGraph: { images: [p.image] },
  };
}

function Disclosure({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-t border-[#1d1b18]/12 py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
        {title}
        <span className="text-lg leading-none transition-transform group-open:rotate-45" aria-hidden>
          +
        </span>
      </summary>
      <div className="mt-3 text-sm leading-relaxed text-[#1d1b18]/65">{children}</div>
    </details>
  );
}

function ProductDetail({ p }: { p: Product }) {
  const variants = metalVariants(p);
  const related = relatedProducts(p);
  return (
    <main className="px-5 pb-28 pt-8 md:px-10 md:pt-12">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-14">
        {/* gallery: the photo, then a closer crop of the same photo */}
        <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:gap-4 md:overflow-visible md:px-0">
          <div className="relative aspect-[4/5] w-[88%] shrink-0 snap-start overflow-hidden rounded-md bg-[#e6ddcf] md:w-auto">
            <Image src={p.image} alt={`${p.name} in ${metalLabel(p.metal).toLowerCase()}`} fill priority sizes="(min-width: 768px) 55vw, 88vw" className="object-cover" />
          </div>
          <div className="relative aspect-[4/5] w-[88%] shrink-0 snap-start overflow-hidden rounded-md bg-[#e6ddcf] md:aspect-[4/3] md:w-auto">
            <Image src={p.image} alt={`${p.name}, detail`} fill sizes="(min-width: 768px) 55vw, 88vw" className="scale-[1.7] object-cover object-[50%_55%]" />
          </div>
        </div>

        {/* buying column */}
        <div className="md:sticky md:top-24 md:self-start">
          <nav aria-label="Breadcrumb" className="text-xs text-[#1d1b18]/55">
            <Link href="/shop" className="hover:text-[#1d1b18]">
              Shop
            </Link>
            <span className="mx-2">/</span>
            <Link href={`/shop/${p.category}`} className="hover:text-[#1d1b18]">
              {categoryLabel(p.category)}
            </Link>
          </nav>
          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.2em] text-[#a8744a]">
            No. {p.no}
            {p.tags.includes("new") ? " · New" : p.tags.includes("bestseller") ? " · Best seller" : ""}
          </p>
          <h1 className="mt-3 font-garamond text-[clamp(2.6rem,5vw,4rem)] font-light leading-[1] tracking-[-0.02em]">{p.name}</h1>
          <p className="mt-3 text-sm text-[#1d1b18]/65">
            {metalLabel(p.metal)}
            {p.stone !== "none" ? ` · ${stoneLabel(p.stone)}` : ""}
          </p>
          <p className="mt-5 font-garamond text-3xl tabular-nums">{formatPrice(p.price)}</p>

          {variants.length > 1 && (
            <div className="mt-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#1d1b18]/55">Metal</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {variants.map((v) => (
                  <li key={v.slug}>
                    <Link
                      href={`/products/${v.slug}`}
                      aria-current={v.slug === p.slug ? "page" : undefined}
                      className={`flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 text-xs transition-colors ${
                        v.slug === p.slug ? "border-[#1d1b18]" : "border-[#1d1b18]/15 hover:border-[#1d1b18]/50"
                      }`}
                    >
                      <span className="size-5 rounded-full border border-black/10" style={{ background: SWATCH[v.metal] }} />
                      {metalLabel(v.metal).replace("18k ", "")}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8">
            <ProductBuy slug={p.slug} sizes={p.sizes} category={p.category} />
          </div>
          <p className="mt-4 text-center text-xs text-[#1d1b18]/55">Complimentary insured shipping · 30-day returns</p>

          <p className="mt-10 text-[15px] leading-relaxed">{p.description}</p>
          <ul className="mt-6 space-y-1.5 text-sm text-[#1d1b18]/70">
            {p.details.map((d) => (
              <li key={d} className="flex gap-3">
                <span className="text-[#a8744a]" aria-hidden>
                  —
                </span>
                {d}
              </li>
            ))}
          </ul>

          <div className="mt-10 border-b border-[#1d1b18]/12">
            <Disclosure title="Materials & care">
              Cast in 100% recycled {p.metal === "platinum" ? "platinum" : "18k gold"}
              {p.stone !== "none" ? `, set with ${stoneLabel(p.stone).toLowerCase()}s of known origin` : ""}. Store it on its own in
              the pouch it arrives in, and bring it back to us any time for a free clean and polish.
            </Disclosure>
            <Disclosure title="Shipping & returns">
              Every order ships insured and signed for, at no charge. If it isn&apos;t right, send it back within 30 days for a full
              refund. Resizing is free for as long as you own the piece.
            </Disclosure>
          </div>
        </div>
      </div>

      {/* related */}
      <section className="mx-auto mt-28 max-w-7xl">
        <h2 className="font-garamond text-4xl font-light tracking-[-0.02em] md:text-5xl">
          You may also <em>like</em>
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-4">
          {related.map((r) => (
            <li key={r.slug}>
              <ProductCard product={r} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

function ProductSkeleton() {
  return (
    <main className="px-5 pb-28 pt-8 md:px-10 md:pt-12" aria-busy="true">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-14">
        <div className="aspect-[4/5] rounded-md bg-[#e6ddcf]/70" />
        <div className="space-y-4 pt-16">
          <div className="h-12 w-3/4 rounded-md bg-[#e6ddcf]/70" />
          <div className="h-5 w-1/2 rounded-md bg-[#e6ddcf]/70" />
          <div className="h-12 w-full rounded-full bg-[#e6ddcf]/70" />
        </div>
      </div>
    </main>
  );
}

// params are read inside Suspense so header and footer stay in the shared navigation shell
async function ProductContent({ params }: { params: PageProps<"/products/[slug]">["params"] }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  return <ProductDetail p={p} />;
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<ProductSkeleton />}>
        <ProductContent params={params} />
      </Suspense>
      <SiteFooter />
    </>
  );
}
