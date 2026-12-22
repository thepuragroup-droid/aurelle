import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { didone, label, script } from "./fonts";
import { Reveal, SplitReveal } from "@/components/reveal";
import { RimText } from "@/components/rim-text";
import { StudyBar } from "@/components/study-bar";
import { brand, collections, featured, formatPrice, promises } from "@/lib/catalog";

export const metadata: Metadata = { title: "Aurelle — Couture Catalogue (v1)" };

// Cream, pale sky and deep plum grounds; navy type; champagne only as a hairline accent.
const c = {
  cream: "#f1efe6",
  sky: "#c7d5dc",
  plum: "#330a21",
  navy: "#1f2747",
  gold: "#b8935a",
};

const Label = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span className={`font-label text-[10px] font-medium uppercase tracking-[0.32em] ${className}`}>
    {children}
  </span>
);

const HairlinePill = ({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) => (
  <Link
    href={href}
    className={`group inline-flex items-center gap-4 rounded-full border px-7 py-3 transition-colors duration-500 ${
      light ? "border-white/50 hover:bg-white hover:text-[#330a21]" : "border-[#1f2747]/40 hover:bg-[#1f2747] hover:text-[#f1efe6]"
    }`}
  >
    <Label>{children}</Label>
    <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
  </Link>
);

export default function CouturePage() {
  return (
    <main
      className={`${didone.variable} ${label.variable} ${script.variable} font-label`}
      style={{ background: c.cream, color: c.navy }}
    >
      <StudyBar current={1} />

      {/* ---------- Hero ---------- */}
      <section className="relative h-[100svh] min-h-[640px] overflow-hidden text-[#f6f3ec]">
        <Image
          src="/images/hero-1.jpg"
          alt="Gold jewelry in soft evening light"
          fill
          priority
          sizes="100vw"
          className="anim-zoom object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1b0812]/70 via-[#1b0812]/10 to-[#1b0812]/55" />

        {/* badge + nav */}
        <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between p-5 md:p-8">
          <Link href="/v1" className="relative grid place-items-center" aria-label={`${brand.name} home`}>
            <RimText text="AURELLE · FINE JEWELRY · SINCE 1998 · " size={104} fontSize={8.6} />
            <span className="absolute font-didone text-3xl leading-none">A</span>
          </Link>
          <nav className="flex flex-col items-end gap-1.5 text-right">
            {["High Jewelry", "Collections", "Bridal", "The Atelier", "Appointments"].map((n) => (
              <a key={n} href="#" className="hidden font-label text-[11px] uppercase tracking-[0.28em] opacity-90 transition-opacity hover:opacity-100 md:inline">
                {n}
              </a>
            ))}
            <a href="#" className="font-label text-[11px] uppercase tracking-[0.28em] md:hidden">
              Menu
            </a>
            <a href="#" className="font-label text-[11px] uppercase tracking-[0.28em] md:mt-3">
              Bag (0)
            </a>
          </nav>
        </div>

        {/* scroll counter */}
        <div className="absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
          <Label>01</Label>
          <span className="h-24 w-px bg-white/40" />
          <Label className="opacity-60">06</Label>
        </div>

        {/* name lockup */}
        <div className="absolute inset-x-0 top-[24%] z-10 flex flex-col items-center px-4 md:top-[17%]">
          <h1 className="relative text-center font-didone uppercase leading-[0.84] tracking-normal">
            <span className="block text-[clamp(5.5rem,21vw,21rem)]">
              <SplitReveal text="AURELLE" stagger={70} delay={200} />
            </span>
            <span
              className="anim-fade absolute -bottom-[0.18em] right-[2%] font-script text-[clamp(3rem,9vw,8.5rem)] normal-case text-[#f3e3c3]"
              style={{ animationDelay: "1.1s" }}
            >
              Joaillerie
            </span>
          </h1>
        </div>

        {/* split tagline */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-5 md:p-8">
          <div className="flex items-end justify-between gap-6 border-t border-white/30 pt-5">
            <p className="max-w-[19rem] font-didone text-lg leading-snug md:text-2xl">Recycled gold, traceable stones.</p>
            <Label className="hidden opacity-80 md:block">Scroll to discover</Label>
            <p className="max-w-[19rem] text-right font-didone text-lg leading-snug md:text-2xl">Made by hand, kept for life.</p>
          </div>
        </div>
      </section>

      {/* ---------- Interlude ---------- */}
      <section className="px-5 py-28 md:px-10 md:py-40">
        <Reveal className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <Label className="text-[#b8935a]">The Winter Collection · 2026</Label>
          <h2 className="relative mt-8 font-didone text-[clamp(3.6rem,11vw,10rem)] uppercase leading-[0.84]">
            <SplitReveal text="Light, Kept" stagger={50} />
            <span className="absolute -bottom-[0.32em] left-1/2 -translate-x-1/4 font-script text-[0.55em] normal-case text-[#b8935a]">
              forever
            </span>
          </h2>
          <p className="mt-20 max-w-xl font-didone text-xl leading-relaxed md:text-2xl">
            Twelve new pieces in warm 18k gold, each cast, set and polished in our atelier by the same pair of hands from
            start to finish.
          </p>
        </Reveal>

        <div className="mx-auto mt-24 grid max-w-6xl border-t border-[#1f2747]/25 md:grid-cols-3">
          {promises.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 120}
              className="border-b border-[#1f2747]/25 py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
            >
              <Label className="text-[#b8935a]">0{i + 1}</Label>
              <h3 className="mt-4 font-didone text-3xl uppercase">{p.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed opacity-75">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Collections ---------- */}
      <section style={{ background: c.sky }} className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex items-end justify-between">
            <h2 className="font-didone text-[clamp(3rem,7vw,6.5rem)] uppercase leading-[0.84]">
              The <span className="font-script normal-case">Collections</span>
            </h2>
            <Label className="hidden md:block">150 pieces · 4 rooms</Label>
          </div>
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {collections.map((col, i) => (
              <Reveal key={col.slug} delay={(i % 2) * 150} className={i % 2 ? "md:mt-32" : ""}>
                <a href="#" className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={col.image}
                      alt={col.name}
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between border-b border-[#1f2747]/30 pb-4">
                    <h3 className="font-didone text-5xl uppercase leading-none md:text-6xl">{col.name}</h3>
                    <Label>
                      {col.roman} · {col.count} pieces
                    </Label>
                  </div>
                  <p className="mt-3 max-w-sm text-sm opacity-75">{col.blurb}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Atelier (plum) ---------- */}
      <section style={{ background: c.plum }} className="px-5 py-24 text-[#f1efe6] md:px-10 md:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1fr_1.1fr]">
          <Reveal className="relative aspect-[3/4] overflow-hidden">
            <Image src="/images/editorial-neck.jpg" alt="A pendant worn at the collarbone" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
            <span className="absolute inset-3 border border-white/30" />
          </Reveal>
          <Reveal delay={150}>
            <Label className="text-[#d7b98a]">The Atelier</Label>
            <h2 className="relative mt-6 font-didone text-[clamp(3.4rem,8vw,7.5rem)] uppercase leading-[0.84]">
              One pair
              <br />
              of hands
              <span className="absolute -bottom-[0.3em] right-0 font-script text-[0.6em] normal-case text-[#d7b98a] md:right-12">
                per piece
              </span>
            </h2>
            <p className="mt-16 max-w-md font-didone text-xl leading-relaxed text-[#f1efe6]/85">
              Our jewelers carve every model in wax, cast it in recycled gold and set each stone under the loupe. Nothing is
              outsourced, and nothing leaves until it is right.
            </p>
            <dl className="mt-12 grid max-w-md grid-cols-3 border-t border-white/25 pt-6">
              {[
                ["28", "years"],
                ["11", "jewelers"],
                ["40h", "per piece"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-didone text-4xl">{n}</dt>
                  <dd className="mt-1">
                    <Label className="opacity-70">{l}</Label>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-12">
              <HairlinePill href="#" light>
                Visit the atelier
              </HairlinePill>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Best sellers ---------- */}
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-didone text-[clamp(3rem,7vw,6.5rem)] uppercase leading-[0.84]">
              Most <span className="font-script normal-case text-[#b8935a]">Treasured</span>
            </h2>
            <HairlinePill href="#">View all pieces</HairlinePill>
          </div>
          <ul className="grid border-l border-t border-[#1f2747]/25 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal as="li" key={p.no} delay={(i % 3) * 110} className="border-b border-r border-[#1f2747]/25">
                <a href="#" className="group block p-5 md:p-7">
                  <div className="flex justify-between">
                    <Label>No. {p.no}</Label>
                    <Label className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">Add to bag +</Label>
                  </div>
                  <div className="relative my-6 aspect-square overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-didone text-3xl uppercase leading-none">{p.name}</h3>
                      <p className="mt-2 text-xs opacity-70">
                        {p.material}
                        {p.stone ? ` · ${p.stone}` : ""}
                      </p>
                    </div>
                    <span className="font-didone text-xl">{formatPrice(p.price)}</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Appointment disc ---------- */}
      <section style={{ background: c.sky }} className="relative overflow-hidden px-5 py-28 md:py-36">
        <Reveal className="mx-auto grid aspect-square w-full max-w-[38rem] place-items-center rounded-full" >
          <div className="relative grid aspect-square w-full place-items-center rounded-full" style={{ background: c.cream }}>
            <RimText
              text="PRIVATE VIEWINGS · BRIDAL CONSULTATIONS · BESPOKE COMMISSIONS · "
              size={600}
              fontSize={3.4}
              className="absolute inset-0 h-full w-full p-3 text-[#1f2747]/70"
            />
            <div className="flex flex-col items-center px-14 text-center">
              <Label className="text-[#b8935a]">By appointment</Label>
              <h2 className="relative mt-5 font-didone text-[clamp(2.8rem,7vw,5.5rem)] uppercase leading-[0.84]">
                Sit with
                <br />a jeweler
              </h2>
              <p className="mt-6 max-w-xs text-sm leading-relaxed opacity-75">
                An hour in the salon, a glass of something cold and every piece you want to try, out of the case.
              </p>
              <div className="mt-8">
                <HairlinePill href="#">Book a viewing</HairlinePill>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- Footer ---------- */}
      <footer style={{ background: c.plum }} className="px-5 pb-8 pt-24 text-[#f1efe6] md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <Label className="text-[#d7b98a]">Letters from the atelier</Label>
              <p className="mt-5 max-w-sm font-didone text-2xl leading-snug">
                New pieces, private sales and the occasional story from the bench.
              </p>
              <form className="mt-8 flex max-w-md items-end gap-4 border-b border-white/40 pb-3">
                <input
                  type="email"
                  placeholder="Email address"
                  aria-label="Email address"
                  className="w-full bg-transparent font-label text-sm tracking-wide placeholder:text-white/50 focus:outline-none"
                />
                <button type="submit" className="font-label text-[10px] uppercase tracking-[0.3em]">
                  Subscribe
                </button>
              </form>
            </div>
            <div className="grid grid-cols-2 gap-8 md:justify-self-end">
              {[
                ["Shop", ["Rings", "Necklaces", "Earrings", "Bracelets", "Gift cards"]],
                ["Maison", ["The Atelier", "Materials", "Care & repair", "Appointments", "Contact"]],
              ].map(([h, links]) => (
                <div key={h as string}>
                  <Label className="opacity-60">{h}</Label>
                  <ul className="mt-4 space-y-2 font-didone text-lg">
                    {(links as string[]).map((l) => (
                      <li key={l}>
                        <a href="#" className="hover:text-[#d7b98a]">
                          {l}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <a
            href={`tel:${brand.phone.replace(/\s/g, "")}`}
            className="mt-24 block font-didone text-[clamp(2.6rem,10.5vw,10rem)] leading-none tracking-tight hover:text-[#d7b98a]"
          >
            {brand.phone}
          </a>
          <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-white/20 pt-6">
            <Label className="opacity-60">© 2026 {brand.name}</Label>
            <Label className="opacity-60">Privacy · Terms · Shipping & returns</Label>
          </div>
        </div>
      </footer>
    </main>
  );
}
