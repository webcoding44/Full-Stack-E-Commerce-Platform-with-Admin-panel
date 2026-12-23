"use client";

import { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { Rating } from "@/components/ui/rating";
import { useProductActions } from "@/hooks/use-product-actions";
import { commerceConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { ProductSummary } from "@/types";
import { StockStatus } from "./stock-status";
import { WishlistButton } from "./wishlist-button";

interface ProductCardProps {
  product: ProductSummary;
  variant?: "default" | "deal";
  priority?: boolean;
  sizes?: string;
  className?: string;
}

function ProductCardBase({
  product,
  variant = "default",
  priority = false,
  sizes = "(min-width:1280px) 22vw, (min-width:1024px) 30vw, (min-width:640px) 33vw, 50vw",
  className,
}: ProductCardProps) {
  const { quickAdd, openQuickView } = useProductActions();
  const soldOut = product.stock <= 0;
  const href = `/products/${product.slug}`;
  const claimed = Math.max(30, Math.round(100 - Math.min(product.stock, 100) * 0.7));

  return (
    <article className={cn("group relative flex h-full flex-col overflow-hidden rounded-xl border border-ink-100 bg-white transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift", className)}>
      <div className="relative aspect-square overflow-hidden bg-ink-50">
        <Link href={href} className="absolute inset-0" aria-label={`View ${product.name}`} tabIndex={-1}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes={sizes}
            priority={priority}
            className={cn("object-cover transition duration-700 ease-out group-hover:scale-[1.06]", soldOut && "opacity-60 grayscale-[40%]")}
          />
        </Link>

        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {product.discountPercent > 0 ? <Badge tone="sale">-{product.discountPercent}%</Badge> : null}
          {product.isNew ? <Badge tone="new">NEW</Badge> : null}
          {product.isFeatured && !product.isNew && product.discountPercent === 0 ? <Badge tone="featured">FEATURED</Badge> : null}
        </div>

        <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
          <WishlistButton product={product} />
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="flex size-9 items-center justify-center rounded-full bg-white/95 text-ink-700 shadow-card transition duration-200 hover:bg-white hover:text-brand-700 focus-visible:opacity-100 lg:translate-x-2 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="size-[18px]" aria-hidden />
          </button>
        </div>

        {soldOut ? (
          <span className="pointer-events-none absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full bg-ink-900/90 px-3 py-1 text-xs font-semibold text-white">Sold out</span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3.5 sm:p-4">
        <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-ink-400">
          {product.brand.name} <span aria-hidden>·</span> {product.categoryName}
        </p>
        <h3 className="min-h-[2.5rem] text-sm font-semibold leading-snug text-ink-900 sm:text-[15px]">
          <Link href={href} className="line-clamp-2 transition hover:text-brand-700">
            {product.name}
          </Link>
        </h3>
        <Rating value={product.rating} count={product.reviewCount} />

        {variant === "deal" ? (
          <div className="mt-0.5" aria-label={`${claimed}% claimed`}>
            <div className="h-1.5 overflow-hidden rounded-full bg-ink-100">
              <div className="h-full rounded-full bg-gradient-to-r from-coral to-amber" style={{ width: `${claimed}%` }} />
            </div>
            <p className="mt-1 text-[11px] font-medium text-ink-500">{claimed}% claimed</p>
          </div>
        ) : null}

        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <div className="min-w-0">
            <Price price={product.price} compareAtPrice={product.compareAtPrice} />
            {product.stock <= commerceConfig.lowStockThreshold ? <StockStatus stock={product.stock} className="mt-1 block" /> : null}
          </div>
          <button
            type="button"
            onClick={() => quickAdd(product)}
            disabled={soldOut}
            className="flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-600 text-white shadow-glow transition duration-200 hover:bg-brand-700 active:scale-90 disabled:bg-ink-200 disabled:text-ink-400 disabled:shadow-none"
            aria-label={soldOut ? `${product.name} is out of stock` : `Add ${product.name} to cart`}
          >
            <ShoppingBag className="size-[18px]" aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
}

export const ProductCard = memo(ProductCardBase);
