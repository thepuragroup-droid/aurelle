import Link from "next/link";

const studies = [
  { n: 1, name: "Couture Catalogue" },
  { n: 2, name: "Ghosted Wordmark" },
  { n: 3, name: "Vitrine" },
];

/** Floating switcher between the homepage studies. Remove once a direction is picked. */
export function StudyBar({ current }: { current: 1 | 2 | 3 }) {
  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <nav className="flex items-center gap-1 rounded-full border border-black/10 bg-white/85 p-1 font-sans text-[11px] text-neutral-800 shadow-lg shadow-black/10 backdrop-blur">
        <Link href="/" className="px-3 py-1.5 text-neutral-500 hover:text-neutral-900">
          Studies
        </Link>
        {studies.map((s) => (
          <Link
            key={s.n}
            href={`/v${s.n}`}
            className={`rounded-full px-3 py-1.5 transition-colors ${
              s.n === current ? "bg-neutral-900 text-white" : "hover:bg-black/5"
            }`}
          >
            <span className="tabular-nums">v{s.n}</span>
            <span className="ml-1.5 hidden sm:inline">{s.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
