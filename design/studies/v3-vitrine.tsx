import type { Metadata } from "next";
import Image from "next/image";
import { hanken, italiana } from "./fonts";
import { Reveal, SplitReveal } from "@/components/reveal";
import { StudyBar } from "@/components/study-bar";
import { Spotlight, WorksIndex } from "@/components/vitrine";
import { brand, collections, featured, formatPrice, promises } from "@/lib/catalog";

export const metadata: Metadata = { title: "Aurelle — Vitrine (v3)" };

// Bone paper, gallery-black case room, a single oxidised-brass accent.
const Caps = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span className={`text-[11px] uppercase tracking-[0.22em] ${className}`}>{children}</span>
);

/** Museum wall label */
const WallLabel = ({ no, title, lines, price }: { no: string; title: string; lines: string[]; price?: string }) => (
  <div className="max-w-[17rem] border-l border-current/30 pl-4">
    <Caps className="opacity-55">No. {no}</Caps>
    <p className="mt-2 font-italiana text-2xl leading-tight">{title}</p>
    {lines.map((l) => (
      <p key={l} className="text-[13px] leading-relaxed opacity-65">
        {l}
      </p>
    ))}
    {price && <p className="mt-2 text-[13px] tabular-nums">{price}</p>}
  </div>
);

export default function VitrinePage() {
  const piece = featured[0];
  return (
    <main className={`${italiana.variable} ${hanken.variable} bg-[#ece7de] font-hanken text-[#161513]`}>
      <StudyBar current={3} />

      {/* ---------- Hero: the case room ---------- */}
      <section className="relative min-h-[100svh] overflow-hidden bg-[#11100e] text-[#ece7de]">
        <header className="relative z-20 flex items-center justify-between px-5 py-5 md:px-10">
          <a href="/v3" className="font-italiana text-2xl tracking-[0.18em]">
            AURELLE
          </a>
          <Caps className="hidden opacity-50 md:block">Catalogue · Season XII · 150 works</Caps>
          <nav className="flex gap-6">
            {["Index", "Rooms", "Visit"].map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="hidden opacity-70 hover:opacity-100 sm:inline">
                <Caps>{n}</Caps>
              </a>
            ))}
            <a href="#">
              <Caps>Bag 0</Caps>
            </a>
          </nav>
        </header>

        <div className="relative mx-auto grid max-w-[90rem] items-center gap-10 px-5 pb-16 pt-6 md:grid-cols-[1fr_minmax(0,30rem)_1fr] md:px-10 md:pt-2">
          <h1 className="font-italiana text-[clamp(3.6rem,8.5vw,8.5rem)] leading-[0.92] md:self-start md:pt-16">
            <SplitReveal text="Objects" stagger={60} delay={300} />
          </h1>

          {/* the vitrine */}
          <div className="anim-fade relative mx-auto w-full max-w-[30rem]" style={{ animationDelay: "0.2s" }}>
            {/* overhead light cone */}
            <div className="pointer-events-none absolute -top-40 left-1/2 h-64 w-[140%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(255,236,200,0.16),transparent_65%)]" />
            <div className="border border-white/15 p-2.5">
              <Spotlight className="aspect-[4/5] overflow-hidden">
                <Image src={piece.image} alt={piece.name} fill priority sizes="(min-width: 768px) 30rem, 100vw" className="object-cover" />
              </Spotlight>
            </div>
            {/* plinth */}
            <div className="mx-auto h-3 w-[86%] bg-gradient-to-b from-white/10 to-transparent" />
          </div>

          <p className="text-right font-italiana text-[clamp(3.6rem,8.5vw,8.5rem)] leading-[0.92] md:self-end md:pb-24">
            <SplitReveal text="of light" stagger={60} delay={700} />
          </p>
        </div>

        <div className="relative z-10 mx-auto flex max-w-[90rem] flex-wrap items-end justify-between gap-8 px-5 pb-10 md:px-10">
          <WallLabel
            no={piece.no}
            title={piece.name}
            lines={[`${piece.material}, ${piece.stone}`, "Cast and set by hand, 2026"]}
            price={formatPrice(piece.price)}
          />
          <p className="max-w-xs text-sm leading-relaxed text-[#ece7de]/60">
            A catalogue of 150 works in recycled gold and traceable stones. Move your cursor across the case to light
            the piece.
          </p>
          <a href="#index" className="group flex items-center gap-3 opacity-80 hover:opacity-100">
            <Caps>Index of works</Caps>
            <span className="transition-transform group-hover:translate-y-1">↓</span>
          </a>
        </div>
      </section>

      {/* ---------- Index of works ---------- */}
      <section id="index" className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[90rem]">
          <div className="mb-12 grid gap-6 md:grid-cols-[1fr_2fr]">
            <h2 className="font-italiana text-6xl md:text-8xl">Index</h2>
            <p className="max-w-lg self-end text-[15px] leading-relaxed text-[#161513]/65">
              Every piece in the house is numbered, like a work in a collection. Six from this season are shown here;
              hover a line to see it.
            </p>
          </div>
          <WorksIndex works={featured} rooms={collections} />
          <a href="#" className="group mt-8 inline-flex items-center gap-3">
            <Caps>Continue to all 150 works</Caps>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </section>

      {/* ---------- Rooms ---------- */}
      <section id="rooms" className="border-t border-[#161513]/15 bg-[#f4f1eb] px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[90rem]">
          <div className="mb-14 flex items-end justify-between">
            <h2 className="font-italiana text-6xl md:text-8xl">Rooms</h2>
            <Caps className="text-[#161513]/50">Four rooms · 150 works</Caps>
          </div>
          <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
            {collections.map((col, i) => (
              <Reveal key={col.slug} delay={i * 100} className="w-[75vw] shrink-0 snap-start md:w-auto">
                <a href="#" className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#e3ddd2]">
                    <Image
                      src={col.image}
                      alt={col.name}
                      fill
                      sizes="(min-width: 768px) 25vw, 75vw"
                      className="object-cover grayscale-[35%] transition-all duration-[1.2s] ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between border-t border-[#161513]/25 pt-3">
                    <Caps className="text-[#8a6a3b]">Room {col.roman}</Caps>
                    <Caps className="text-[#161513]/45">{col.count} works</Caps>
                  </div>
                  <p className="mt-2 font-italiana text-4xl">{col.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#161513]/60">{col.blurb}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Maker's note ---------- */}
      <section className="px-5 py-28 md:px-10 md:py-40">
        <div className="mx-auto grid max-w-[90rem] items-end gap-14 md:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <Caps className="text-[#8a6a3b]">A note from the bench</Caps>
            <blockquote className="mt-8 font-italiana text-[clamp(2.4rem,5vw,5rem)] leading-[1.05]">
              “We make fewer things, and we make them to outlast us.”
            </blockquote>
            <p className="mt-8 text-sm text-[#161513]/60">Head of atelier, {brand.name}</p>
          </Reveal>
          <Reveal delay={150}>
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src="/images/craft-1.jpg" alt="A jeweler at work" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-xs text-[#161513]/55">Fig. 1 — At the bench. Every piece passes through one pair of hands.</figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="mx-auto mt-24 grid max-w-[90rem] gap-10 border-t border-[#161513]/20 pt-10 md:grid-cols-3">
          {promises.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <Caps className="text-[#161513]/45">Note {i + 1}</Caps>
              <p className="mt-3 font-italiana text-3xl">{p.title}</p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#161513]/65">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Visit ---------- */}
      <section id="visit" className="bg-[#11100e] text-[#ece7de]">
        <div className="mx-auto grid max-w-[90rem] md:grid-cols-2">
          <div className="relative min-h-[60svh]">
            <Image src="/images/editorial-ear.jpg" alt="Earrings worn in soft light" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_18%] opacity-90" />
          </div>
          <div className="flex flex-col justify-center px-5 py-20 md:px-16">
            <Caps className="text-[#c4a273]">Visit</Caps>
            <h2 className="mt-6 font-italiana text-6xl leading-[0.95] md:text-7xl">
              Viewings by
              <br />
              appointment
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#ece7de]/65">
              Take an hour in the salon with a jeweler. Every piece in the catalogue can be brought out of its case for
              you, and bespoke work starts here.
            </p>
            <dl className="mt-10 grid max-w-sm grid-cols-2 gap-y-3 border-t border-white/15 pt-6 text-sm">
              <dt className="text-[#ece7de]/50">Tuesday – Friday</dt>
              <dd className="text-right tabular-nums">11:00 – 19:00</dd>
              <dt className="text-[#ece7de]/50">Saturday</dt>
              <dd className="text-right tabular-nums">10:00 – 17:00</dd>
              <dt className="text-[#ece7de]/50">Telephone</dt>
              <dd className="text-right tabular-nums">{brand.phone}</dd>
            </dl>
            <a
              href="#"
              className="mt-10 inline-flex w-fit items-center gap-4 border border-white/30 px-7 py-3.5 transition-colors hover:bg-[#ece7de] hover:text-[#11100e]"
            >
              <Caps>Request a viewing</Caps>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Colophon ---------- */}
      <footer className="px-5 pb-24 pt-20 md:px-10">
        <div className="mx-auto grid max-w-[90rem] gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <p className="font-italiana text-4xl tracking-[0.14em]">AURELLE</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#161513]/60">
              Fine jewelry in recycled gold and traceable stones, made by hand since {brand.founded}.
            </p>
            <form className="mt-8 flex max-w-sm border-b border-[#161513]/40 pb-2">
              <input
                type="email"
                placeholder="Receive the new catalogue"
                aria-label="Email address"
                className="min-w-0 flex-1 bg-transparent text-sm placeholder:text-[#161513]/45 focus:outline-none"
              />
              <button className="text-[11px] uppercase tracking-[0.22em]">Send</button>
            </form>
          </div>
          {[
            ["Catalogue", ["Rings", "Necklaces", "Earrings", "Bracelets"]],
            ["Service", ["Shipping", "Returns", "Sizing", "Care & repair"]],
            ["House", ["Atelier", "Materials", "Appointments", "Contact"]],
          ].map(([h, links]) => (
            <div key={h as string}>
              <Caps className="text-[#161513]/45">{h}</Caps>
              <ul className="mt-4 space-y-2 text-sm">
                {(links as string[]).map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-[#8a6a3b]">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-16 flex max-w-[90rem] justify-between border-t border-[#161513]/15 pt-6 text-xs text-[#161513]/45">
          <span>© 2026 {brand.name}</span>
          <span>Privacy · Terms</span>
        </div>
      </footer>
    </main>
  );
}
