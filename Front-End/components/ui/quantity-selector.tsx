"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { clamp, cn } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
  size?: "sm" | "md";
  label?: string;
  className?: string;
}

/** Controlled quantity input with strict validation (integers only, clamped to stock). */
export function QuantitySelector({ value, min = 1, max, onChange, size = "md", label = "Quantity", className }: QuantitySelectorProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const dim = size === "sm" ? "h-9" : "h-11";
  const btn = cn("flex items-center justify-center text-ink-700 transition hover:bg-ink-100 disabled:cursor-not-allowed disabled:opacity-40", size === "sm" ? "w-8" : "w-10");

  const commit = (raw: string) => {
    const parsed = Number.parseInt(raw, 10);
    onChange(Number.isNaN(parsed) ? value : clamp(parsed, min, Math.max(min, max)));
    setDraft(null);
  };

  return (
    <div className={cn("inline-flex items-center overflow-hidden rounded-md border border-ink-200 bg-white", dim, className)} role="group" aria-label={label}>
      <button type="button" className={cn(btn, "h-full")} onClick={() => onChange(clamp(value - 1, min, max))} disabled={value <= min} aria-label="Decrease quantity">
        <Minus className="size-4" aria-hidden />
      </button>
      <input
        id={id}
        inputMode="numeric"
        pattern="[0-9]*"
        aria-label={label}
        value={draft ?? String(value)}
        onChange={(e) => setDraft(e.target.value.replace(/\D/g, "").slice(0, 3))}
        onBlur={(e) => commit(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && commit((e.target as HTMLInputElement).value)}
        className={cn("h-full text-center text-sm font-semibold tabular-nums focus:outline-none", size === "sm" ? "w-9" : "w-12")}
      />
      <button type="button" className={cn(btn, "h-full")} onClick={() => onChange(clamp(value + 1, min, max))} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}
