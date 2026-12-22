"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import type { Collection, Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/catalog";

/** A display case: the piece sits in darkness and a soft spotlight follows the pointer. */
export function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--y", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <div
      ref={ref}
      onPointerMove={move}
      className={`relative ${className}`}
      style={{ "--x": "50%", "--y": "38%" } as React.CSSProperties}
    >
      {children}
      {/* darkness with a moving pool of light */}
      <div
        className="pointer-events-none absolute inset-0 transition-[background] duration-300"
        style={{
          background:
            "radial-gradient(circle at var(--x) var(--y), rgba(17,16,14,0) 0%, rgba(17,16,14,0.15) 22%, rgba(17,16,14,0.78) 52%, rgba(17,16,14,0.96) 80%)",
        }}
      />
      {/* glass sheen */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_38%,rgba(255,255,255,0.07)_44%,transparent_52%)]" />
    </div>
  );
}

const roomName: Record<string, string> = {
  rings: "Rings",
  necklaces: "Necklaces",
  earrings: "Earrings",
  bracelets: "Bracelets",
};

/** The catalogue as a list of numbered works, with a photo that follows the pointer on hover. */
export function WorksIndex({ works, rooms }: { works: Product[]; rooms: Collection[] }) {
  const [room, setRoom] = useState<string>("all");
  const [hover, setHover] = useState<Product | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const listRef = useRef<HTMLUListElement>(null);

  const shown = room === "all" ? works : works.filter((w) => w.collection === room);

  return (
    <div>
      <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[#161513]/20 pb-4 text-[11px] uppercase tracking-[0.22em]">
        {[{ slug: "all", name: "All works" }, ...rooms].map((r) => (
          <button
            key={r.slug}
            onClick={() => setRoom(r.slug)}
            className={`transition-colors ${room === r.slug ? "text-[#161513]" : "text-[#161513]/40 hover:text-[#161513]/70"}`}
          >
            {r.name}
            {room === r.slug && <span className="ml-1.5 text-[#8a6a3b]">●</span>}
          </button>
        ))}
      </div>

      <ul
        ref={listRef}
        className="relative"
        onPointerMove={(e) => {
          const r = listRef.current?.getBoundingClientRect();
          if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
        }}
        onPointerLeave={() => setHover(null)}
      >
        {shown.map((w) => (
          <li key={w.no} onPointerEnter={() => setHover(w)}>
            <a
              href="#"
              className="group grid grid-cols-[3.5rem_1fr_auto] items-baseline gap-4 border-b border-[#161513]/15 py-5 transition-colors hover:bg-[#161513]/[0.03] md:grid-cols-[5rem_1.3fr_1.4fr_8rem_6rem] md:py-6"
            >
              <span className="font-hanken text-xs tabular-nums text-[#161513]/45">No. {w.no}</span>
              <span className="font-italiana text-3xl leading-none transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                {w.name}
              </span>
              <span className="hidden text-sm text-[#161513]/60 md:block">
                {w.material}
                {w.stone ? `, ${w.stone}` : ""}
              </span>
              <span className="hidden text-[11px] uppercase tracking-[0.2em] text-[#161513]/45 md:block">
                {roomName[w.collection]}
              </span>
              <span className="text-right text-sm tabular-nums">{formatPrice(w.price)}</span>
            </a>
          </li>
        ))}

        {/* floating preview (pointer devices only) */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-10 hidden aspect-[4/5] w-56 overflow-hidden bg-[#e3ddd2] shadow-2xl shadow-black/20 transition-opacity duration-300 md:block"
          style={{
            opacity: hover ? 1 : 0,
            transform: `translate(${pos.x + 28}px, ${pos.y - 140}px)`,
          }}
        >
          {works.map((w) => (
            <Image
              key={w.no}
              src={w.image}
              alt=""
              fill
              sizes="224px"
              className={`object-cover transition-opacity duration-300 ${hover?.no === w.no ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </ul>
    </div>
  );
}
