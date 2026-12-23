"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/formatters";
import { useProductActions } from "@/hooks/use-product-actions";
import { cn } from "@/lib/utils";
import type { ProductSummary } from "@/types";

export function FrequentlyBoughtTogether({ items }: { items: ProductSummary[] }) {
  const { addToCart } = useProductActions();
  const [selected, setSelected] = useState<Set<string>>(() => new Set(items.filter((i) => i.stock > 0).map((i) => i.id)));
  if (items.length < 2) return null;

  const chosen = items.filter((i) => selected.has(i.id));
  const total = chosen.reduce((sum, i) => sum + i.price, 0);
  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section aria-labelledby="fbt-title" className="rounded-xl border border-ink-100 bg-white p-5 sm:p-8">
      <h2 id="fbt-title" className="type-h2">Frequently bought together</h2>
      <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1fr_280px]">
        <ul className="flex flex-wrap items-center gap-3 sm:gap-4">
          {items.map((item, i) => (
            <li key={item.id} className="flex items-center gap-3 sm:gap-4">
              {i > 0 ? <Plus className="size-5 text-ink-300" aria-hidden /> : null}
              <label className={cn("block w-[140px] cursor-pointer rounded-lg border p-2.5 transition sm:w-[160px]", selected.has(item.id) ? "border-brand-600 bg-brand-50/50" : "border-ink-200 opacity-70")}>
                <span className="relative block aspect-square overflow-hidden rounded-md bg-ink-50">
                  <Image src={item.images[0]} alt={item.name} fill sizes="160px" className="object-cover" />
                </span>
                <span className="mt-2 flex items-start gap-2">
                  <input type="checkbox" checked={selected.has(item.id)} disabled={item.stock <= 0} onChange={() => toggle(item.id)} className="mt-0.5 size-4 accent-brand-600" aria-label={`Include ${item.name}`} />
                  <span className="min-w-0 text-xs leading-snug">
                    <span className="line-clamp-2 font-medium text-ink-900">{item.name}</span>
                    <span className="mt-0.5 block font-bold text-ink-900">{item.stock > 0 ? formatCurrency(item.price) : "Out of stock"}</span>
                  </span>
                </span>
              </label>
            </li>
          ))}
        </ul>
        <div className="rounded-xl bg-ink-50 p-5">
          <p className="text-sm text-ink-500">Total for {chosen.length} {chosen.length === 1 ? "item" : "items"}</p>
          <p className="font-display text-3xl font-bold text-ink-950">{formatCurrency(total)}</p>
          <Button className="mt-4 w-full" disabled={chosen.length === 0} onClick={() => chosen.forEach((p) => addToCart(p))}>
            <ShoppingBag className="size-4" aria-hidden /> Add selected to cart
          </Button>
          <p className="mt-2 text-xs text-ink-500">Default options are selected. Adjust them in your cart.</p>
        </div>
      </div>
    </section>
  );
}
