import { create } from "zustand";
import { persist } from "zustand/middleware";
import { storageKeys } from "@/config/site";
import { createPersistStorage } from "@/lib/storage";
import type { WishlistItem } from "@/types";

interface WishlistState {
  items: WishlistItem[];
  /** Returns `true` when the product was added, `false` when removed. */
  toggle: (productId: string) => boolean;
  remove: (productId: string) => void;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (productId) => {
        const exists = get().items.some((i) => i.productId === productId);
        set({
          items: exists
            ? get().items.filter((i) => i.productId !== productId)
            : [{ productId, addedAt: new Date().toISOString() }, ...get().items],
        });
        return !exists;
      },
      remove: (productId) => set({ items: get().items.filter((i) => i.productId !== productId) }),
      clear: () => set({ items: [] }),
    }),
    { name: storageKeys.wishlist, version: 1, storage: createPersistStorage() },
  ),
);
