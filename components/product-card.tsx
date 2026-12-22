import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/catalog";
import { metalLabel, stoneLabel, type Product } from "@/lib/products";

export function ProductCard({ product: p, priority = false }: { product: Product; priority?: boolean }) {
  const badge = p.tags.includes("new") ? "New" : p.tags.includes("bestseller") ? "Best seller" : null;
  return (
    <Link href={`/products/${p.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#e6ddcf]">
        <Image
          src={p.image}
          alt={`${p.name} in ${metalLabel(p.metal).toLowerCase()}`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
        />
        {badge && (
          <span className="absolute left-3 top-3 rounded-full bg-[#f7f3ec]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] backdrop-blur">
            {badge}
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-garamond text-xl leading-tight md:text-2xl">{p.name}</h3>
          <p className="mt-1 text-xs text-[#1d1b18]/55">
            {metalLabel(p.metal)}
            {p.stone !== "none" ? ` · ${stoneLabel(p.stone)}` : ""}
          </p>
        </div>
        <p className="shrink-0 text-sm tabular-nums">{formatPrice(p.price)}</p>
      </div>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.slug}>
          <ProductCard product={p} priority={i < 4} />
        </li>
      ))}
    </ul>
  );
}
