"use client";

import { useState } from "react";
import { useBag } from "@/components/bag";
import type { Category } from "@/lib/products";

const SIZE_LABEL: Partial<Record<Category, string>> = {
  rings: "Ring size (US)",
  necklaces: "Chain length",
  bracelets: "Wrist size",
};

/** Size picker and "Add to bag". Pieces without sizes (earrings) can be added straight away. */
export function ProductBuy({ slug, sizes, category }: { slug: string; sizes: string[]; category: Category }) {
  const { add, open } = useBag();
  const [size, setSize] = useState<string | null>(null);
  const needsSize = sizes.length > 0;
  const ready = !needsSize || size !== null;

  return (
    <div>
      {needsSize && (
        <fieldset>
          <legend className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#1d1b18]/55">
            {SIZE_LABEL[category] ?? "Size"}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                data-size={s}
                aria-pressed={size === s}
                onClick={() => setSize(s)}
                className={`min-w-12 rounded-full border px-3.5 py-2 text-sm tabular-nums transition-colors ${
                  size === s ? "border-[#1d1b18] bg-[#1d1b18] text-[#f3eee6]" : "border-[#1d1b18]/20 hover:border-[#1d1b18]/60"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <button
        type="button"
        disabled={!ready}
        onClick={() => {
          add(slug, needsSize ? size : null);
          open();
        }}
        className="mt-6 w-full rounded-full bg-[#1d1b18] py-4 text-[13px] font-medium text-[#f3eee6] transition-colors hover:bg-[#3a342d] disabled:cursor-not-allowed disabled:bg-[#1d1b18]/35"
      >
        {ready ? "Add to bag" : "Select a size"}
      </button>
    </div>
  );
}
