import type { Metadata } from "next";
import { ShopMain } from "@/components/shop-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop all — Aurelle",
  description: "Every piece in the house: rings, necklaces, earrings and bracelets in yellow and rose gold-tone.",
};

export default function Shop() {
  return (
    <>
      <SiteHeader />
      <ShopMain
        title={
          <>
            Every <em>piece</em>
          </>
        }
        intro={`All ${getProducts().length} pieces in yellow and rose gold-tone, each one made by hand in our atelier and kept for life.`}
      />
      <SiteFooter />
    </>
  );
}
