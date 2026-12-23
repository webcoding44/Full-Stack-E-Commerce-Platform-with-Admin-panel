import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  sale: "bg-coral text-white",
  new: "bg-lime text-ink-950",
  featured: "bg-brand-600 text-white",
  neutral: "bg-ink-100 text-ink-700",
  dark: "bg-ink-900 text-white",
  soft: "bg-brand-50 text-brand-700",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber/20 text-amber-900",
  danger: "bg-coral/10 text-coral",
} as const;

export type BadgeTone = keyof typeof tones;

export function Badge({ tone = "neutral", className, children }: { tone?: BadgeTone; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-sm px-2 py-1 text-[11px] font-bold leading-none tracking-wide", tones[tone], className)}>
      {children}
    </span>
  );
}
