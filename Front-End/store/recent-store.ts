import { create } from "zustand";
import { persist } from "zustand/middleware";
import { storageKeys } from "@/config/site";
import { createPersistStorage } from "@/lib/storage";

interface RecentState {
  ids: string[];
  push: (productId: string) => void;
}

export const useRecentStore = create<RecentState>()(
  persist(
    (set, get) => ({
      ids: [],
      push: (productId) => {
        if (get().ids[0] === productId) return;
        set({ ids: [productId, ...get().ids.filter((id) => id !== productId)].slice(0, 12) });
      },
    }),
    { name: storageKeys.recent, version: 1, storage: createPersistStorage() },
  ),
);
