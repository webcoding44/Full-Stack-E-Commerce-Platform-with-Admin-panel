"use client";

import { Heart } from "lucide-react";
import { useIsWishlisted } from "@/hooks/use-store-summaries";
import { useProductActions } from "@/hooks/use-product-actions";
import { cn } from "@/lib/utils";
import type { ProductSummary } from "@/types";

interface WishlistButtonProps {
  product: Pick<ProductSummary, "id" | "name">;
  variant?: "overlay" | "outline";
  className?: string;
  label?: boolean;
}

export function WishlistButton({ product, variant = "overlay", className, label = false }: WishlistButtonProps) {
  const wished = useIsWishlisted(product.id);
  const { toggleWish } = useProductActions();

  return (
    <button
      type="button"
      onClick={() => toggleWish(product)}
      aria-pressed={wished}
      aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full transition duration-200 active:scale-95",
        variant === "overlay" ? "size-9 bg-white/95 text-ink-700 shadow-card hover:bg-white hover:text-coral" : "h-11 rounded-md border border-ink-200 bg-white px-4 text-sm font-semibold text-ink-900 hover:border-ink-900",
        wished && "text-coral",
        className,
      )}
    >
      <Heart key={wished ? "on" : "off"} className={cn("size-[18px]", wished && "animate-heart-pop fill-current")} aria-hidden />
      {label ? <span>{wished ? "Saved" : "Save"}</span> : null}
    </button>
  );
}
