import Link from "next/link";
import { SplitReveal } from "@/components/reveal";
import { brand } from "@/lib/catalog";

// Pages that don't exist yet stay as plain text links to "#" until they are built.
const COLUMNS: [string, [string, string][]][] = [
  [
    "Shop",
    [
      ["Rings", "/shop/rings"],
      ["Necklaces", "/shop/necklaces"],
      ["Earrings", "/shop/earrings"],
      ["Bracelets", "/shop/bracelets"],
    ],
  ],
  [
    "Help",
    [
      ["Shipping", "#"],
      ["Returns", "#"],
      ["Sizing", "#"],
      ["Care & repair", "#"],
    ],
  ],
  [
    "House",
    [
      ["Atelier", "#"],
      ["Materials", "#"],
      ["Appointments", "#"],
      [brand.phone, `tel:${brand.phone.replace(/\s/g, "")}`],
    ],
  ],
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#1d1b18] px-5 pt-24 text-[#f3eee6] md:px-10">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-garamond text-3xl font-light leading-tight">
            Visit the atelier, <em>or let us come to you.</em>
          </p>
          <form className="mt-8 flex max-w-sm gap-2 rounded-full bg-white/10 p-1.5">
            <input
              type="email"
              placeholder="Email for new pieces"
              aria-label="Email address"
              className="min-w-0 flex-1 bg-transparent px-4 text-sm placeholder:text-white/45 focus:outline-none"
            />
            <button className="rounded-full bg-[#f3eee6] px-5 py-2.5 text-xs font-medium text-[#1d1b18]">Join</button>
          </form>
        </div>
        {COLUMNS.map(([heading, links]) => (
          <div key={heading}>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">{heading}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-white/80 hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-20 flex max-w-7xl justify-between border-t border-white/15 py-6 text-xs text-white/45">
        <span>© 2026 {brand.name}</span>
        <span>Privacy · Terms</span>
      </div>
      <p className="pointer-events-none -mb-[4vw] select-none whitespace-nowrap text-center font-garamond text-[23vw] font-light leading-none tracking-[-0.04em] text-white/[0.06]">
        <SplitReveal text="AURELLE" stagger={60} />
      </p>
    </footer>
  );
}
