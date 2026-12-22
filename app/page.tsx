import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { collections, featured, formatPrice, newest, promises } from "@/lib/catalog";
import { metalLabel, stoneLabel } from "@/lib/products";

export const metadata: Metadata = {
  title: "Aurelle — Fine Jewelry in Recycled Gold",
  description: "Fine jewelry in recycled 18k gold and traceable stones, finished by hand in our atelier.",
};

// Warm sand and bone, near-black ink, cedar as the one warm accent.
const Pill = ({ children, dark = false, href }: { children: React.ReactNode; dark?: boolean; href: string }) => (
  <Link
    href={href}
    className={`inline-flex items-center gap-3 rounded-full px-6 py-3 text-[13px] font-medium transition-all duration-300 ${
      dark ? "bg-[#1d1b18] text-[#f3eee6] hover:bg-[#3a342d]" : "bg-[#f7f3ec] text-[#1d1b18] hover:bg-white"
    }`}
  >
    {children}
    <span aria-hidden>→</span>
  </Link>
);

export default function HomePage() {
  return (
    <main>
      {/* ---------- Hero ---------- */}
      <section className="relative h-[100svh] min-h-[680px] overflow-hidden bg-[#e6ddcf] text-[#1d1b18]">
        {/*
          Depth masking without a cut-out: the photo is drawn twice in the same 3:2 box. The wordmark sits
          between the two copies, and the top copy is masked to the ring, so the ring reads as standing in
          front of the letters. The box is sized like object-cover by hand so the mask stays on the ring at
          every viewport. Ring sits at roughly x 20–61%, y 28–74% of hero-2.jpg.
        */}
        <div className="absolute left-1/2 top-1/2 aspect-[3/2] w-[max(100%,150svh,1020px)] -translate-x-[41%] -translate-y-1/2 md:-translate-x-1/2">
          <Image src="/images/hero-2.jpg" alt="Gold cluster ring with pale pink stones on linen" fill priority sizes="150vw" className="anim-zoom object-cover" />
        </div>

        <SiteHeader overlay />

        {/* ghosted wordmark, behind the piece */}
        <div className="pointer-events-none absolute inset-x-0 top-[17%] z-0 select-none text-center md:top-[13%]">
          <span
            className="anim-fade block font-garamond text-[25vw] font-light leading-none tracking-[-0.04em] text-[#fbf8f2]/85"
            style={{ animationDelay: "0.4s" }}
          >
            AURELLE
          </span>
        </div>

        {/* the ring again, masked to its silhouette, in front of the wordmark */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-[3/2] w-[max(100%,150svh,1020px)] -translate-x-[41%] -translate-y-1/2 md:-translate-x-1/2">
          <Image
            src="/images/hero-2.jpg"
            alt=""
            fill
            sizes="150vw"
            className="anim-zoom object-cover [mask-image:radial-gradient(ellipse_14.5%_24%_at_47%_51%,black_88%,transparent_100%),radial-gradient(ellipse_13%_17%_at_32%_63%,black_85%,transparent_100%)]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#efe8dc]/80 via-transparent to-[#efe8dc]/50" />

        {/* headline lower-left */}
        <div className="absolute bottom-8 left-5 z-20 max-w-sm md:bottom-12 md:left-10">
          <h1 className="text-[clamp(1.9rem,3.2vw,2.8rem)] font-medium leading-[1.02] tracking-[-0.03em]">
            Quiet gold,
            <br />
            made to be kept.
          </h1>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#1d1b18]/70">
            Fine jewelry in recycled 18k gold and traceable stones, finished by hand in our atelier.
          </p>
          <div className="mt-6">
            <Pill dark href="/shop">
              Shop the collection
            </Pill>
          </div>
        </div>

        {/* floating card lower-right */}
        <Link
          href={`/products/${newest.slug}`}
          className="anim-rise group absolute bottom-8 right-5 z-20 hidden w-72 items-center gap-4 rounded-md bg-[#1d1b18] p-3 pr-5 text-[#f3eee6] md:bottom-12 md:right-10 md:flex"
          style={{ animationDelay: "1s" }}
        >
          <div className="relative size-20 shrink-0 overflow-hidden rounded-sm bg-[#efe8dc]">
            <Image src={newest.image} alt={newest.name} fill sizes="80px" className="object-cover" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#cfa47d]">New in</p>
            <p className="mt-1 font-garamond text-xl leading-tight">{newest.name}</p>
            <p className="mt-1 text-xs text-[#f3eee6]/60">{formatPrice(newest.price)}</p>
          </div>
          <span className="ml-auto transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </section>

      {/* ---------- Statement ---------- */}
      <section className="px-5 py-28 md:px-10 md:py-40">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[14rem_1fr]">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1d1b18]/50">(01) The house</p>
          <Reveal>
            <h2 className="font-garamond text-[clamp(2.4rem,5.4vw,5.2rem)] font-light leading-[1.02] tracking-[-0.02em]">
              Jewelry made <em className="font-normal text-[#a8744a]">slowly,</em> in recycled gold, for the moments{" "}
              <em className="font-normal text-[#a8744a]">you mean to keep.</em>
            </h2>
            <div className="mt-14 grid gap-8 border-t border-[#1d1b18]/15 pt-8 sm:grid-cols-3">
              {promises.map((p) => (
                <div key={p.title}>
                  <h3 className="text-sm font-medium">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1d1b18]/60">{p.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Collections ---------- */}
      <section className="px-5 pb-28 md:px-10 md:pb-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <h2 className="font-garamond text-5xl font-light tracking-[-0.02em] md:text-6xl">
              Shop by <em>piece</em>
            </h2>
            <Link href="/shop" className="text-[11px] font-medium uppercase tracking-[0.2em] underline-offset-4 hover:underline">
              All 150 pieces
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {collections.map((col, i) => (
              <Reveal key={col.slug} delay={i * 90}>
                <Link href={`/shop/${col.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-md bg-[#e6ddcf]">
                  <Image
                    src={col.image}
                    alt={col.name}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-[#f7f3ec] md:p-5">
                    <p className="font-garamond text-3xl md:text-4xl">{col.name}</p>
                    <p className="mt-1 max-h-0 overflow-hidden text-xs leading-relaxed opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-90">
                      {col.blurb}
                    </p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.2em] opacity-70">{col.count} pieces</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Editorial ---------- */}
      <section className="relative h-[90svh] min-h-[560px] overflow-hidden">
        <Image src="/images/editorial-hand.jpg" alt="Gold rings worn on a hand" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
        <div className="relative z-10 flex h-full max-w-7xl flex-col justify-end px-5 pb-16 text-[#f7f3ec] md:mx-auto md:px-10 md:pb-24">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] opacity-70">(02) The stacking edit</p>
            <p className="mt-6 font-garamond text-[clamp(2.2rem,4.6vw,4.4rem)] font-light leading-[1.04]">
              Built to be worn <em>together</em>, and every day.
            </p>
            <div className="mt-8">
              <Pill href="/shop/rings">Shop rings</Pill>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Best sellers ---------- */}
      <section className="px-5 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <h2 className="font-garamond text-5xl font-light tracking-[-0.02em] md:text-6xl">
              Most <em>loved</em>
            </h2>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1d1b18]/50">(03) Best sellers</p>
          </div>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-4">
            {featured.map((p, i) => (
              <Reveal as="li" key={p.no} delay={(i % 3) * 90}>
                <Link href={`/products/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#e9e2d6]">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(min-width: 768px) 33vw, 50vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 right-3 translate-y-2 rounded-full bg-[#f7f3ec]/95 py-2.5 text-center text-xs font-medium opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      View piece
                    </span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-garamond text-2xl leading-tight">{p.name}</h3>
                      <p className="mt-1 text-xs text-[#1d1b18]/55">
                        {metalLabel(p.metal)}
                        {p.stone !== "none" ? `, ${stoneLabel(p.stone)}` : ""}
                      </p>
                    </div>
                    <p className="text-sm">{formatPrice(p.price)}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Craft ---------- */}
      <section className="bg-[#e6ddcf] px-5 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl font-garamond text-[clamp(2.4rem,5vw,4.8rem)] font-light leading-[1.02] tracking-[-0.02em]">
            From wax to gold, <em>in forty hours</em> of handwork.
          </h2>
          <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
            {[
              ["Carved", "Each design starts as a model carved in wax at the bench.", "/images/craft-1.jpg"],
              ["Cast", "Recycled 18k gold is poured and cooled, then cut from the tree.", "/images/craft-2.jpg"],
              ["Set & finished", "Stones are set under the loupe and every edge is polished by hand.", "/images/craft-3.jpg"],
            ].map(([t, b, img], i) => (
              <Reveal key={t} delay={i * 120}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                  <Image src={img} alt={t} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="mt-5 flex gap-5">
                  <span className="font-garamond text-2xl italic text-[#a8744a]">0{i + 1}</span>
                  <div>
                    <h3 className="font-garamond text-2xl">{t}</h3>
                    <p className="mt-1 max-w-xs text-sm leading-relaxed text-[#1d1b18]/65">{b}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
