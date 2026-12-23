"use client";

import { useCartStore, cartSubtotal } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useHydrated } from "./use-hydrated";

export function useCartCount(): number {
  const hydrated = useHydrated();
  const count = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  return hydrated ? count : 0;
}

export function useCartSubtotal(): number {
  const hydrated = useHydrated();
  const items = useCartStore((s) => s.items);
  return hydrated ? cartSubtotal(items) : 0;
}

export function useWishlistCount(): number {
  const hydrated = useHydrated();
  const count = useWishlistStore((s) => s.items.length);
  return hydrated ? count : 0;
}

export function useIsWishlisted(productId: string): boolean {
  const hydrated = useHydrated();
  const wished = useWishlistStore((s) => s.items.some((i) => i.productId === productId));
  return hydrated && wished;
}
