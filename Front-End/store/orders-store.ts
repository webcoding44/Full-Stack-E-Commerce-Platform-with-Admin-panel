import { create } from "zustand";
import { persist } from "zustand/middleware";
import { storageKeys } from "@/config/site";
import { createPersistStorage } from "@/lib/storage";
import type { Order } from "@/types";

/**
 * Holds simulated orders from the demo checkout preview in this browser only.
 */
interface OrdersState {
  orders: Order[];
  addOrder: (order: Order) => void;
  clear: () => void;
}

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (order) => set({ orders: [order, ...get().orders].slice(0, 20) }),
      clear: () => set({ orders: [] }),
    }),
    { name: storageKeys.orders, version: 1, storage: createPersistStorage() },
  ),
);
