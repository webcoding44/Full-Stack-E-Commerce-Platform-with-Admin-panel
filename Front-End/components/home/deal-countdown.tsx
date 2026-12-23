"use client";

import { useDealCountdown } from "@/hooks/use-countdown";
import { pad2 } from "@/lib/formatters";

/** Real countdown to the next daily deal reset (00:00 UTC). Renders placeholders until mounted. */
export function DealCountdown() {
  const { ready, hours, minutes, seconds } = useDealCountdown();
  const units = [
    { label: "Hrs", value: hours },
    { label: "Min", value: minutes },
    { label: "Sec", value: seconds },
  ];

  return (
    <div className="flex items-center gap-2" role="timer" aria-label={ready ? `Deals end in ${hours} hours, ${minutes} minutes and ${seconds} seconds` : "Deal countdown loading"}>
      <span className="mr-1 hidden text-sm font-medium text-ink-600 sm:inline">Ends in</span>
      {units.map((u, i) => (
        <div key={u.label} className="flex items-center gap-2">
          <div className="flex w-14 flex-col items-center rounded-md bg-ink-950 py-1.5 text-white">
            <span className="font-display text-xl font-bold tabular-nums leading-none">{ready ? pad2(u.value) : "––"}</span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-wider text-white/60">{u.label}</span>
          </div>
          {i < units.length - 1 ? <span className="font-bold text-ink-400" aria-hidden>:</span> : null}
        </div>
      ))}
    </div>
  );
}
