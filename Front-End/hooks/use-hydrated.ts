"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => undefined;

/** `false` during SSR and the first client render, `true` afterwards — prevents hydration mismatches with persisted stores. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
