"use client";

import { Check } from "lucide-react";
import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { OptionSelection, ProductOption } from "@/types";

interface OptionSelectorProps {
  option: ProductOption;
  selection: OptionSelection;
  onSelect: (optionId: string, value: string) => void;
  invalid?: boolean;
}

export function OptionSelector({ option, selection, onSelect, invalid }: OptionSelectorProps) {
  const selected = option.values.find((v) => v.value === selection[option.id]);
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-ink-900">
        {option.label}
        <span className={cn("font-normal", invalid ? "text-coral" : "text-ink-500")}>{selected ? selected.label : invalid ? `Select a ${option.label.toLowerCase()}` : ""}</span>
      </legend>
      <div role="radiogroup" aria-label={option.label} className="flex flex-wrap gap-2">
        {option.values.map((v) => {
          const active = v.value === selection[option.id];
          if (option.type === "swatch") {
            return (
              <button
                key={v.value}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={v.label}
                title={v.label}
                disabled={v.unavailable}
                onClick={() => onSelect(option.id, v.value)}
                className={cn("relative flex size-10 items-center justify-center rounded-full border-2 transition disabled:opacity-40", active ? "border-brand-600" : "border-transparent hover:border-ink-300")}
              >
                <span className="size-7 rounded-full ring-1 ring-ink-200" style={{ background: v.swatch }} />
                {active ? <Check className="absolute size-3.5 text-white mix-blend-difference" aria-hidden /> : null}
              </button>
            );
          }
          return (
            <button
              key={v.value}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={v.unavailable}
              onClick={() => onSelect(option.id, v.value)}
              className={cn(
                "min-h-10 min-w-12 rounded-md border px-3.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:text-ink-300 disabled:line-through",
                active ? "border-brand-600 bg-brand-50 text-brand-800 ring-1 ring-brand-600" : "border-ink-200 bg-white hover:border-ink-900",
                invalid && !selected && "border-coral/50",
              )}
            >
              {v.label}
              {v.priceDelta ? <span className="ml-1 text-xs text-ink-500">{v.priceDelta > 0 ? "+" : "−"}{formatCurrency(Math.abs(v.priceDelta))}</span> : null}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
