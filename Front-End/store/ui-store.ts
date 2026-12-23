import { create } from "zustand";
import type { ProductSummary } from "@/types";

export interface Toast {
  id: number;
  tone: "success" | "info" | "error";
  title: string;
  description?: string;
  image?: string;
  action?: { label: string; href: string };
}

interface UiState {
  quickView: ProductSummary | null;
  toasts: Toast[];
  cartBump: number;
  wishlistBump: number;
  openQuickView: (product: ProductSummary) => void;
  closeQuickView: () => void;
  pushToast: (toast: Omit<Toast, "id">) => void;
  dismissToast: (id: number) => void;
  bumpCart: () => void;
  bumpWishlist: () => void;
}

let toastId = 0;

/** Ephemeral UI state only — nothing here is persisted. */
export const useUiStore = create<UiState>()((set, get) => ({
  quickView: null,
  toasts: [],
  cartBump: 0,
  wishlistBump: 0,
  openQuickView: (product) => set({ quickView: product }),
  closeQuickView: () => set({ quickView: null }),
  pushToast: (toast) => set({ toasts: [...get().toasts.slice(-2), { ...toast, id: ++toastId }] }),
  dismissToast: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
  bumpCart: () => set({ cartBump: get().cartBump + 1 }),
  bumpWishlist: () => set({ wishlistBump: get().wishlistBump + 1 }),
}));
