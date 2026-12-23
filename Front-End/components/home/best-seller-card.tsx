"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { Rating } from "@/components/ui/rating";
import { useProductActions } from "@/hooks/use-product-actions";
import { pad2 } from "@/lib/formatters";
import type { ProductSummary } from "@/types";

export function BestSellerCard({ product, rank }: { product: ProductSummary; rank: number }) {
  const { quickAdd } = useProductActions();
  const soldOut = product.stock <= 0;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-white/6 p-4 ring-1 ring-white/10 transition duration-300 hover:bg-white/10 hover:ring-lime/40">
      <div className="flex items-start justify-between">
        <span className="font-display text-5xl font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-lime)]" aria-label={`Rank ${rank}`}>
          {pad2(rank)}
        </span>
        <Badge tone="new">BEST SELLER</Badge>
      </div>
      <Link href={`/products/${product.slug}`} className="relative mt-3 block aspect-square overflow-hidden rounded-lg bg-ink-800" aria-label={`View ${product.name}`}>
        <Image src={product.images[0]} alt={product.name} fill sizes="(min-width:1280px) 20vw, (min-width:640px) 33vw, 70vw" className="object-cover transition duration-700 group-hover:scale-105" />
      </Link>
      <h3 className="mt-4 line-clamp-2 min-h-[2.6rem] text-sm font-semibold leading-snug text-white">
        <Link href={`/products/${product.slug}`} className="transition hover:text-lime">{product.name}</Link>
      </h3>
      <Rating value={product.rating} count={product.reviewCount} className="mt-2 text-white/60" />
      <div className="mt-auto flex items-end justify-between gap-2 pt-3">
        <Price price={product.price} compareAtPrice={product.compareAtPrice} tone="inverse" />
        <button
          type="button"
          onClick={() => quickAdd(product)}
          disabled={soldOut}
          className="flex size-10 shrink-0 items-center justify-center rounded-md bg-lime text-ink-950 transition hover:brightness-95 active:scale-90 disabled:bg-white/20 disabled:text-white/40"
          aria-label={soldOut ? `${product.name} is out of stock` : `Add ${product.name} to cart`}
        >
          <ShoppingBag className="size-[18px]" aria-hidden />
        </button>
      </div>
    </article>
  );
}
