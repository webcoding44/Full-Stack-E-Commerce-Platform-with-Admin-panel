"use client";

import { useCallback } from "react";
import { defaultSelection, requiresSelection } from "@/features/products/pricing";
import { useCartStore, type CartProductInput } from "@/store/cart-store";
import { useUiStore } from "@/store/ui-store";
import { useWishlistStore } from "@/store/wishlist-store";
import type { OptionSelection, ProductSummary } from "@/types";

/**
 * Shared product interactions (cart, wishlist, quick view) with consistent user feedback.
 * Every card, modal and detail page goes through this hook — no duplicated business logic.
 */
export function useProductActions() {
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const { pushToast, bumpCart, bumpWishlist, openQuickView } = useUiStore.getState();

  const addToCart = useCallback(
    (product: CartProductInput, selection?: OptionSelection, quantity = 1): boolean => {
      const result = addItem({ product, selection: selection ?? defaultSelection(product.options), quantity });
      if (!result.ok) {
        pushToast({ tone: "error", title: "Couldn't add to cart", description: result.message });
        return false;
      }
      bumpCart();
      pushToast({
        tone: "success",
        title: "Added to cart",
        description: result.capped ? `${product.name} (limited to ${result.quantity} per order)` : product.name,
        image: product.images[0],
        action: { label: "View cart", href: "/cart" },
      });
      return true;
    },
    [addItem, pushToast, bumpCart],
  );

  /** One-click add. Products that need a size choice open Quick View instead. */
  const quickAdd = useCallback(
    (product: ProductSummary) => {
      if (requiresSelection(product.options)) {
        openQuickView(product);
        pushToast({ tone: "info", title: "Choose your options", description: "Select a size to add this item." });
        return;
      }
      addToCart(product);
    },
    [addToCart, openQuickView, pushToast],
  );

  const toggleWish = useCallback(
    (product: Pick<ProductSummary, "id" | "name">) => {
      const added = toggleWishlist(product.id);
      bumpWishlist();
      pushToast({
        tone: "info",
        title: added ? "Saved to wishlist" : "Removed from wishlist",
        description: product.name,
        action: added ? { label: "View wishlist", href: "/wishlist" } : undefined,
      });
    },
    [toggleWishlist, pushToast, bumpWishlist],
  );

  return { addToCart, quickAdd, toggleWish, openQuickView };
}
