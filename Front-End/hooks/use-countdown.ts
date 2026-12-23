"use client";

import { useEffect, useState } from "react";

const DAY_MS = 86_400_000;

/** Deals roll over every day at 00:00 UTC; the countdown always targets the next reset. */
export function nextDealReset(now = Date.now()): number {
  return (Math.floor(now / DAY_MS) + 1) * DAY_MS;
}

export interface CountdownParts {
  ready: boolean;
  hours: number;
  minutes: number;
  seconds: number;
}

export function useDealCountdown(): CountdownParts {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(Math.max(0, nextDealReset() - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (remaining === null) return { ready: false, hours: 0, minutes: 0, seconds: 0 };
  const total = Math.floor(remaining / 1000);
  return {
    ready: true,
    hours: Math.floor(total / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}
