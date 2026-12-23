import { create } from "zustand";
import { persist } from "zustand/middleware";
import { storageKeys } from "@/config/site";
import { createPersistStorage } from "@/lib/storage";
import type { Address } from "@/types";

export interface SavedAddress extends Address {
  id: string;
  label: string;
}

interface AccountState {
  profile: { fullName: string; email: string; phone: string };
  addresses: SavedAddress[];
  preferences: { orderUpdates: boolean; offers: boolean; newArrivals: boolean };
  setProfile: (profile: AccountState["profile"]) => void;
  addAddress: (address: Omit<SavedAddress, "id">) => void;
  removeAddress: (id: string) => void;
  setPreference: (key: keyof AccountState["preferences"], value: boolean) => void;
}

/**
 * Demo-only local profile. When authentication is added, hydrate this from the
 * session/API instead — consumers only use the selectors.
 */
export const useAccountStore = create<AccountState>()(
  persist(
    (set, get) => ({
      profile: { fullName: "", email: "", phone: "" },
      addresses: [],
      preferences: { orderUpdates: true, offers: false, newArrivals: true },
      setProfile: (profile) => set({ profile }),
      addAddress: (address) => set({ addresses: [...get().addresses, { ...address, id: `addr-${Date.now().toString(36)}` }] }),
      removeAddress: (id) => set({ addresses: get().addresses.filter((a) => a.id !== id) }),
      setPreference: (key, value) => set({ preferences: { ...get().preferences, [key]: value } }),
    }),
    { name: storageKeys.account, version: 1, storage: createPersistStorage() },
  ),
);
