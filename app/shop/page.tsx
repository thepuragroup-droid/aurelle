import type { Metadata } from "next";
import { ShopMain } from "@/components/shop-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Shop all — Aurelle",
  description: "Every piece in the house: rings, necklaces, earrings and bracelets in recycled 18k gold and platinum.",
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
        intro="All 150 pieces in recycled 18k gold and platinum, each one made by hand in our atelier and kept for life."
      />
      <SiteFooter />
    </>
  );
}
