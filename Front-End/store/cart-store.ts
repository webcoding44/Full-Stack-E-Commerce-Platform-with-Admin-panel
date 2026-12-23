import { create } from "zustand";
import { persist } from "zustand/middleware";
import { commerceConfig, storageKeys } from "@/config/site";
import { validateCoupon, type CouponResult } from "@/features/cart/coupons";
import { variantKey, unitPriceFor, variantLabelFor } from "@/features/products/pricing";
import { clamp } from "@/lib/utils";
import { createPersistStorage } from "@/lib/storage";
import type { CartItem, OptionSelection, ProductSummary } from "@/types";

export type CartProductInput = Pick<
  ProductSummary,
  "id" | "slug" | "sku" | "name" | "brand" | "categorySlug" | "images" | "price" | "compareAtPrice" | "stock" | "options"
>;

export interface AddItemInput {
  product: CartProductInput;
  selection: OptionSelection;
  quantity: number;
}

export type AddItemResult = { ok: true; quantity: number; capped: boolean } | { ok: false; message: string };

interface CartState {
  items: CartItem[];
  saved: CartItem[];
  couponCode: string | null;
  addItem: (input: AddItemInput) => AddItemResult;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  saveForLater: (key: string) => void;
  moveToCart: (key: string) => void;
  removeSaved: (key: string) => void;
  applyCoupon: (code: string) => CouponResult;
  removeCoupon: () => void;
  clear: () => void;
}

const maxFor = (stock: number) => Math.min(stock, commerceConfig.maxQuantityPerItem);

export const cartSubtotal = (items: CartItem[]) => items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      saved: [],
      couponCode: null,

      addItem: ({ product, selection, quantity }) => {
        const max = maxFor(product.stock);
        if (max <= 0) return { ok: false, message: "This item is currently out of stock." };

        const key = variantKey(product.id, selection);
        const existing = get().items.find((i) => i.key === key);
        const requested = (existing?.quantity ?? 0) + Math.max(1, Math.floor(quantity));

        if (existing && existing.quantity >= max) {
          return { ok: false, message: `You already have the maximum available (${max}) in your cart.` };
        }
        const finalQty = clamp(requested, 1, max);

        if (existing) {
          set({ items: get().items.map((i) => (i.key === key ? { ...i, quantity: finalQty, maxQuantity: max } : i)) });
        } else {
          const item: CartItem = {
            key,
            productId: product.id,
            slug: product.slug,
            sku: product.sku,
            name: product.name,
            brandName: product.brand.name,
            categorySlug: product.categorySlug,
            image: product.images[0],
            unitPrice: unitPriceFor(product.price, product.options, selection),
            compareAtPrice: product.compareAtPrice,
            quantity: finalQty,
            maxQuantity: max,
            selection,
            variantLabel: variantLabelFor(product.options, selection),
          };
          set({ items: [...get().items, item] });
        }
        return { ok: true, quantity: finalQty, capped: finalQty < requested };
      },

      updateQuantity: (key, quantity) => {
        if (!Number.isFinite(quantity)) return;
        set({
          items: get().items.map((i) => (i.key === key ? { ...i, quantity: clamp(Math.floor(quantity), 1, Math.max(1, i.maxQuantity)) } : i)),
        });
      },

      removeItem: (key) => set({ items: get().items.filter((i) => i.key !== key) }),

      saveForLater: (key) => {
        const item = get().items.find((i) => i.key === key);
        if (!item) return;
        set({
          items: get().items.filter((i) => i.key !== key),
          saved: [...get().saved.filter((s) => s.key !== key), item],
        });
      },

      moveToCart: (key) => {
        const item = get().saved.find((s) => s.key === key);
        if (!item || item.maxQuantity <= 0) return;
        const existing = get().items.find((i) => i.key === key);
        set({
          saved: get().saved.filter((s) => s.key !== key),
          items: existing
            ? get().items.map((i) => (i.key === key ? { ...i, quantity: clamp(i.quantity + item.quantity, 1, i.maxQuantity) } : i))
            : [...get().items, item],
        });
      },

      removeSaved: (key) => set({ saved: get().saved.filter((s) => s.key !== key) }),

      applyCoupon: (code) => {
        const result = validateCoupon(code, cartSubtotal(get().items));
        if (result.ok) set({ couponCode: result.coupon.code });
        return result;
      },

      removeCoupon: () => set({ couponCode: null }),
      clear: () => set({ items: [], couponCode: null }),
    }),
    {
      name: storageKeys.cart,
      version: 1,
      storage: createPersistStorage(),
      partialize: (s) => ({ items: s.items, saved: s.saved, couponCode: s.couponCode }),
    },
  ),
);
