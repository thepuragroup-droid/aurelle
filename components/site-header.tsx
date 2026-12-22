"use client";

import Link from "next/link";
import { useState } from "react";
import { useBag } from "@/components/bag";
import { useDialog } from "@/components/use-dialog";

const NAV = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop/rings", label: "Rings" },
  { href: "/shop/necklaces", label: "Necklaces" },
  { href: "/shop/earrings", label: "Earrings" },
  { href: "/shop/bracelets", label: "Bracelets" },
];

/**
 * `overlay` sits transparently on top of the homepage hero; otherwise the header is a solid sticky bar.
 */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const { count, open } = useBag();
  const [menu, setMenu] = useState(false);
  const sheet = useDialog<HTMLElement>(menu, () => setMenu(false));

  return (
    <>
      <header
        className={`z-40 grid grid-cols-3 items-center px-5 py-5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1d1b18] md:px-10 ${
          overlay ? "relative" : "sticky top-0 border-b border-[#1d1b18]/10 bg-[#f3eee6]/90 backdrop-blur"
        }`}
      >
        <button
          onClick={() => setMenu(true)}
          aria-expanded={menu}
          aria-controls="site-menu"
          className="justify-self-start uppercase md:hidden"
        >
          Menu
        </button>
        <nav className="hidden gap-7 md:flex">
          {NAV.slice(0, 4).map((n) => (
            <Link key={n.href} href={n.href} className="transition-opacity hover:opacity-60">
              {n.href === "/shop" ? "Shop" : n.label}
            </Link>
          ))}
        </nav>
        <Link href="/" className="col-start-2 justify-self-center font-garamond text-2xl font-medium normal-case tracking-[0.3em]">
          AURELLE
        </Link>
        <nav className="flex justify-end gap-7">
          <Link href="/shop/bracelets" className="hidden transition-opacity hover:opacity-60 lg:inline">
            Bracelets
          </Link>
          <button onClick={open} className="uppercase transition-opacity hover:opacity-60">
            Bag ({count})
          </button>
        </nav>
      </header>

      {/* phone menu */}
      <div className={`fixed inset-0 z-50 md:hidden ${menu ? "" : "pointer-events-none"}`} inert={!menu}>
        <div
          onClick={() => setMenu(false)}
          className={`absolute inset-0 bg-[#1d1b18]/40 transition-opacity duration-500 ${menu ? "opacity-100" : "opacity-0"}`}
        />
        <nav
          ref={sheet}
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 left-0 flex w-[82%] max-w-sm flex-col bg-[#f3eee6] px-6 py-6 text-[#1d1b18] transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.1,1)] ${
            menu ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            onClick={() => setMenu(false)}
            tabIndex={menu ? 0 : -1}
            className="self-start text-[11px] font-medium uppercase tracking-[0.18em]"
          >
            Close
          </button>
          <ul className="mt-10 space-y-4">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1} className="font-garamond text-4xl font-light">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
