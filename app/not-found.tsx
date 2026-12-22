import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex min-h-[70svh] flex-col items-center justify-center px-5 py-28 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#a8744a]">Page not found</p>
        <h1 className="mt-5 font-garamond text-[clamp(2.8rem,6vw,5rem)] font-light leading-[1] tracking-[-0.02em]">
          This piece has <em>moved on.</em>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-[#1d1b18]/65">
          The page you were looking for isn&apos;t here any more. Everything we make is still in the shop.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#1d1b18] px-6 py-3 text-[13px] font-medium text-[#f3eee6] transition-colors hover:bg-[#3a342d]"
        >
          Back to the shop <span aria-hidden>→</span>
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
