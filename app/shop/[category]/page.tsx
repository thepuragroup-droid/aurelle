import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ShopMain, ShopSkeleton } from "@/components/shop-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CATEGORIES, categoryLabel, type Category } from "@/lib/products";

const INTROS: Record<Category, string> = {
  rings: "Solitaires, bands, signets and stacking rings. Every ring is sized by hand, and resized free for as long as you own it.",
  necklaces: "Pendants, chains and strands, each cut to fall exactly where it should.",
  earrings: "Studs, hoops and drops, from the pair you never take out to the rare evening.",
  bracelets: "Tennis bracelets, bangles, cuffs and fine chains, finished to sit flat on the wrist.",
};

const isCategory = (v: string): v is Category => (CATEGORIES as readonly string[]).includes(v);

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) return {};
  return { title: `${categoryLabel(category)} — Aurelle`, description: INTROS[category] };
}

// params are read inside Suspense so header and footer stay in the shared navigation shell
async function CategoryContent({ params }: { params: PageProps<"/shop/[category]">["params"] }) {
  const { category } = await params;
  if (!isCategory(category)) notFound();
  return <ShopMain title={categoryLabel(category)} intro={INTROS[category]} category={category} />;
}

export default function CategoryPage({ params }: PageProps<"/shop/[category]">) {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<ShopSkeleton />}>
        <CategoryContent params={params} />
      </Suspense>
      <SiteFooter />
    </>
  );
}
