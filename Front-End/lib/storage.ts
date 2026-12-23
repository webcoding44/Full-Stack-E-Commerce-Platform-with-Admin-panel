import { createJSONStorage, type StateStorage } from "zustand/middleware";

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => undefined,
  removeItem: () => undefined,
};

/**
 * Persistence boundary for every client store.
 *
 * Today this is `localStorage`. To move the cart / wishlist to a backend, return a
 * `StateStorage` implementation that talks to your API instead — stores don't change.
 */
export function createPersistStorage() {
  return createJSONStorage(() => (typeof window === "undefined" ? noopStorage : window.localStorage));
}
