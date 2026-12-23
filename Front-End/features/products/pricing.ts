import type { OptionSelection, ProductOption } from "@/types";
import { round2 } from "@/lib/utils";

export function discountPercent(price: number, compareAtPrice?: number): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

/** First available value of each option — used for one-click "Add to cart". */
export function defaultSelection(options: ProductOption[]): OptionSelection {
  const selection: OptionSelection = {};
  for (const option of options) {
    const first = option.values.find((v) => !v.unavailable);
    if (first) selection[option.id] = first.value;
  }
  return selection;
}

/** Options such as clothing/shoe size need a deliberate choice before purchase. */
export function requiresSelection(options: ProductOption[]): boolean {
  return options.some((o) => o.id === "size");
}

export function isSelectionComplete(options: ProductOption[], selection: OptionSelection): boolean {
  return options.every((o) => o.values.some((v) => v.value === selection[o.id] && !v.unavailable));
}

export function priceDeltaFor(options: ProductOption[], selection: OptionSelection): number {
  return options.reduce((sum, option) => {
    const chosen = option.values.find((v) => v.value === selection[option.id]);
    return sum + (chosen?.priceDelta ?? 0);
  }, 0);
}

export function unitPriceFor(basePrice: number, options: ProductOption[], selection: OptionSelection): number {
  return round2(basePrice + priceDeltaFor(options, selection));
}

export function variantLabelFor(options: ProductOption[], selection: OptionSelection): string {
  return options
    .map((o) => o.values.find((v) => v.value === selection[o.id])?.label)
    .filter(Boolean)
    .join(" · ");
}

export function variantKey(productId: string, selection: OptionSelection): string {
  const signature = Object.entries(selection)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join("|");
  return `${productId}::${signature}`;
}

export function stockStatus(stock: number, lowThreshold: number): "out" | "low" | "in" {
  if (stock <= 0) return "out";
  return stock <= lowThreshold ? "low" : "in";
}
