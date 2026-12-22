import Link from "next/link";
import { italiana } from "./fonts";

const studies = [
  {
    href: "/v1",
    n: "01",
    name: "Couture Catalogue",
    from: "Taste library · ERA Residence + Lifestyle Real Estate",
    note: "Towering condensed didone with a script word crossing it, cream, pale sky and plum grounds, hairlines instead of boxes.",
  },
  {
    href: "/v2",
    n: "02",
    name: "Ghosted Wordmark",
    from: "Taste library · Trevana",
    note: "A giant pale wordmark with the piece set in front of it, a quiet grotesk headline and large serif lines mixing roman and italic.",
  },
  {
    href: "/v3",
    n: "03",
    name: "Vitrine",
    from: "Original",
    note: "A museum display: one piece lit in its case, exhibit-label captions, and the catalogue read as an index of numbered works.",
  },
];

export default function Studies() {
  return (
    <main className={`${italiana.variable} min-h-screen bg-[#f4f1ec] px-6 py-16 font-sans text-[#1b1917] md:px-12 md:py-24`}>
      <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Aurelle · homepage studies</p>
      <h1 className="mt-6 font-italiana text-5xl md:text-7xl">Three directions</h1>
      <ul className="mt-16 divide-y divide-black/15 border-y border-black/15">
        {studies.map((s) => (
          <li key={s.href}>
            <Link href={s.href} className="group grid gap-2 py-8 md:grid-cols-[6rem_1fr_1.4fr_2rem] md:items-baseline md:gap-8">
              <span className="font-italiana text-2xl text-neutral-400">{s.n}</span>
              <span>
                <span className="block font-italiana text-4xl transition-colors group-hover:text-[#9a7440]">{s.name}</span>
                <span className="mt-1 block text-xs uppercase tracking-[0.2em] text-neutral-500">{s.from}</span>
              </span>
              <span className="text-sm leading-relaxed text-neutral-600">{s.note}</span>
              <span className="hidden text-xl transition-transform group-hover:translate-x-1 md:block">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
