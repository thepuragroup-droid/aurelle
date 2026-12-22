"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { useDialog } from "@/components/use-dialog";
import { addLine, bagCount, bagTotal, parseStoredBag, pruneUnknown, removeLine, setQty, type BagLine } from "@/lib/bag";
import { formatPrice } from "@/lib/catalog";
import { getProduct, metalLabel } from "@/lib/products";

// ---------- storage-backed store (one per tab, shared across components) ----------

const KEY = "aurelle:bag";
const EMPTY: BagLine[] = [];
const listeners = new Set<() => void>();
let cache: BagLine[] | null = null;

function read(): BagLine[] {
  if (cache) return cache;
  try {
    // products can disappear when the catalogue is regenerated; never count what the drawer cannot show
    cache = pruneUnknown(parseStoredBag(window.localStorage.getItem(KEY)), (slug) => !!getProduct(slug));
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: BagLine[]) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage blocked (private mode, quota): the bag still works for this visit
  }
  listeners.forEach((l) => l());
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

// ---------- context ----------

type BagApi = {
  lines: BagLine[];
  count: number;
  add: (slug: string, size: string | null) => void;
  remove: (slug: string, size: string | null) => void;
  setQty: (slug: string, size: string | null, qty: number) => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const BagContext = createContext<BagApi | null>(null);

export function useBag(): BagApi {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside <BagProvider>");
  return ctx;
}

export function BagProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY);
  const [isOpen, setOpen] = useState(false);

  const api = useMemo<BagApi>(
    () => ({
      lines,
      count: bagCount(lines),
      add: (slug, size) => write(addLine(read(), slug, size)),
      remove: (slug, size) => write(removeLine(read(), slug, size)),
      setQty: (slug, size, qty) => write(setQty(read(), slug, size, qty)),
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
    }),
    [lines, isOpen],
  );

  return (
    <BagContext.Provider value={api}>
      {children}
      <BagDrawer />
    </BagContext.Provider>
  );
}

// ---------- drawer ----------

const priceOf = (slug: string) => getProduct(slug)?.price ?? 0;

function BagDrawer() {
  const { lines, isOpen, close, setQty: changeQty, remove } = useBag();
  const panel = useDialog<HTMLElement>(isOpen, close);

  // drop lines whose product no longer exists in the catalogue
  const known = lines.filter((l) => getProduct(l.slug));

  return (
    <div className={`fixed inset-0 z-[60] ${isOpen ? "" : "pointer-events-none"}`} inert={!isOpen}>
      <div
        onClick={close}
        className={`absolute inset-0 bg-[#1d1b18]/40 transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-[#f3eee6] font-grotesk text-[#1d1b18] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.2,0.7,0.1,1)] ${
          isOpen ? "translate-x-0 shadow-2xl" : "translate-x-full shadow-none"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#1d1b18]/10 px-6 py-5">
          <p className="font-garamond text-2xl">Your bag</p>
          <button onClick={close} className="text-[11px] font-medium uppercase tracking-[0.18em]" tabIndex={isOpen ? 0 : -1}>
            Close
          </button>
        </div>

        {known.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <p className="font-garamond text-3xl font-light">
              Your bag is <em>empty.</em>
            </p>
            <Link
              href="/shop"
              onClick={close}
              tabIndex={isOpen ? 0 : -1}
              className="rounded-full bg-[#1d1b18] px-6 py-3 text-[13px] font-medium text-[#f3eee6]"
            >
              Browse the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-[#1d1b18]/10 overflow-y-auto px-6">
              {known.map((l) => {
                const p = getProduct(l.slug)!;
                return (
                  <li key={`${l.slug}:${l.size}`} className="flex gap-4 py-5">
                    <Link href={`/products/${p.slug}`} onClick={close} tabIndex={isOpen ? 0 : -1} className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-sm bg-[#e6ddcf]">
                      <Image src={p.image} alt={p.name} fill sizes="80px" className="object-cover" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex justify-between gap-3">
                        <p className="font-garamond text-xl leading-tight">{p.name}</p>
                        <p className="text-sm tabular-nums">{formatPrice(p.price * l.qty)}</p>
                      </div>
                      <p className="mt-1 text-xs text-[#1d1b18]/55">
                        {metalLabel(p.metal)}
                        {l.size ? ` · Size ${l.size}` : ""}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center rounded-full border border-[#1d1b18]/20 text-sm">
                          <button
                            aria-label="One fewer"
                            tabIndex={isOpen ? 0 : -1}
                            onClick={() => changeQty(l.slug, l.size, l.qty - 1)}
                            className="px-3 py-1"
                          >
                            −
                          </button>
                          <span className="w-6 text-center tabular-nums">{l.qty}</span>
                          <button
                            aria-label="One more"
                            tabIndex={isOpen ? 0 : -1}
                            onClick={() => changeQty(l.slug, l.size, l.qty + 1)}
                            className="px-3 py-1"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => remove(l.slug, l.size)}
                          tabIndex={isOpen ? 0 : -1}
                          className="text-xs text-[#1d1b18]/55 underline-offset-4 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-[#1d1b18]/10 px-6 py-6">
              <div className="flex items-baseline justify-between">
                <p className="text-sm">Subtotal</p>
                <p className="font-garamond text-2xl tabular-nums">{formatPrice(bagTotal(known, priceOf))}</p>
              </div>
              <p className="mt-1 text-xs text-[#1d1b18]/55">Complimentary insured shipping and returns.</p>
              <button
                disabled
                className="mt-5 w-full cursor-not-allowed rounded-full bg-[#1d1b18]/85 py-3.5 text-[13px] font-medium text-[#f3eee6]"
              >
                Checkout coming soon
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
