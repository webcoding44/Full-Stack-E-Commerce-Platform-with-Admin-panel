"use client";

import Link from "next/link";
import { Heart, ShoppingBag, User } from "lucide-react";
import { useCartCount, useWishlistCount } from "@/hooks/use-store-summaries";
import { useUiStore } from "@/store/ui-store";
import { cn } from "@/lib/utils";

function CountBadge({ count, bumpKey }: { count: number; bumpKey: number }) {
  if (count <= 0) return null;
  return (
    <span
      key={bumpKey}
      className={cn("absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white ring-2 ring-white", bumpKey > 0 && "animate-bump")}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}

const iconLink = "relative flex size-11 items-center justify-center rounded-full text-ink-800 transition hover:bg-ink-100";

export function HeaderActions() {
  const cartCount = useCartCount();
  const wishlistCount = useWishlistCount();
  const cartBump = useUiStore((s) => s.cartBump);
  const wishlistBump = useUiStore((s) => s.wishlistBump);

  return (
    <div className="flex items-center gap-0.5">
      <Link href="/account" className={cn(iconLink, "hidden sm:flex")} aria-label="My account">
        <User className="size-[22px]" aria-hidden />
      </Link>
      <Link href="/wishlist" className={iconLink} aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} items` : ""}`}>
        <Heart className="size-[22px]" aria-hidden />
        <CountBadge count={wishlistCount} bumpKey={wishlistBump} />
      </Link>
      <Link href="/cart" className={iconLink} aria-label={`Shopping cart${cartCount ? `, ${cartCount} items` : ""}`}>
        <ShoppingBag className="size-[22px]" aria-hidden />
        <CountBadge count={cartCount} bumpKey={cartBump} />
      </Link>
    </div>
  );
}
