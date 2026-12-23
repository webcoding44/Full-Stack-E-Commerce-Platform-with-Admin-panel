"use client";

import { useState, useTransition, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, SlidersHorizontal, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { ATTRIBUTE_PARAM_PREFIX } from "@/features/products/query";
import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Facets } from "@/types";

const FILTER_KEYS = ["min", "max", "brand", "color", "size", "rating", "stock", "sale"];

function useFilterParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const update = (mutate: (params: URLSearchParams) => void) => {
    const next = new URLSearchParams(searchParams.toString());
    mutate(next);
    next.delete("page");
    const qs = next.toString();
    startTransition(() => router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  };

  const getList = (key: string) => (searchParams.get(key) ?? "").split(",").filter(Boolean);
  const toggleInList = (key: string, value: string) =>
    update((p) => {
      const current = getList(key);
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      if (next.length) p.set(key, next.join(","));
      else p.delete(key);
    });

  const activeKeys = [...searchParams.keys()].filter((k) => FILTER_KEYS.includes(k) || k.startsWith(ATTRIBUTE_PARAM_PREFIX));
  const clearAll = () =>
    update((p) => {
      for (const k of [...p.keys()]) if (FILTER_KEYS.includes(k) || k.startsWith(ATTRIBUTE_PARAM_PREFIX)) p.delete(k);
    });

  return { searchParams, update, getList, toggleInList, activeCount: new Set(activeKeys).size, clearAll, pending };
}

function Group({ title, children, defaultOpen = true }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="group border-b border-ink-100 py-4 last:border-0">
      <summary className="flex list-none items-center justify-between text-sm font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="size-4 text-ink-400 transition group-open:rotate-180" aria-hidden />
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}

function Check({ checked, onChange, label, count }: { checked: boolean; onChange: () => void; label: string; count?: number }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded-md py-1.5 text-sm text-ink-700 transition hover:text-ink-950">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4 rounded border-ink-300 accent-brand-600" />
      <span className="flex-1">{label}</span>
      {count !== undefined ? <span className="text-xs text-ink-400">{count}</span> : null}
    </label>
  );
}

function FilterPanel({ facets, hook }: { facets: Facets; hook: ReturnType<typeof useFilterParams> }) {
  const { searchParams, update, getList, toggleInList } = hook;
  const minRating = Number(searchParams.get("rating") ?? 0);

  return (
    <div>
      <Group title="Price">
        <form
          key={`${searchParams.get("min")}-${searchParams.get("max")}`}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const min = String(data.get("min") ?? "").trim();
            const max = String(data.get("max") ?? "").trim();
            update((p) => {
              if (min && Number(min) >= 0) p.set("min", min);
              else p.delete("min");
              if (max && Number(max) >= 0) p.set("max", max);
              else p.delete("max");
            });
          }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="price-min">Minimum price</label>
            <input id="price-min" name="min" type="number" min={0} inputMode="numeric" placeholder={`$${facets.priceRange.min}`} defaultValue={searchParams.get("min") ?? ""} className="field-input h-10 px-3 text-sm" />
            <span className="text-ink-400" aria-hidden>–</span>
            <label className="sr-only" htmlFor="price-max">Maximum price</label>
            <input id="price-max" name="max" type="number" min={0} inputMode="numeric" placeholder={`$${facets.priceRange.max}`} defaultValue={searchParams.get("max") ?? ""} className="field-input h-10 px-3 text-sm" />
          </div>
          <Button type="submit" variant="outline" size="sm" className="w-full">Apply price</Button>
          <p className="text-xs text-ink-400">Range: {formatCurrency(facets.priceRange.min)} – {formatCurrency(facets.priceRange.max)}</p>
        </form>
      </Group>

      <Group title="Availability & offers">
        <Check label="In stock only" checked={searchParams.get("stock") === "1"} onChange={() => update((p) => (p.get("stock") === "1" ? p.delete("stock") : p.set("stock", "1")))} />
        <Check label="On sale" checked={searchParams.get("sale") === "1"} onChange={() => update((p) => (p.get("sale") === "1" ? p.delete("sale") : p.set("sale", "1")))} />
      </Group>

      <Group title="Customer rating">
        <div role="radiogroup" aria-label="Minimum rating" className="space-y-1">
          {[4, 3].map((r) => (
            <button key={r} type="button" role="radio" aria-checked={minRating === r} onClick={() => update((p) => (minRating === r ? p.delete("rating") : p.set("rating", String(r))))} className={cn("flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition hover:bg-ink-50", minRating === r && "bg-brand-50 font-semibold text-brand-800")}>
              <span className="flex text-amber">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4" fill={i < r ? "currentColor" : "none"} strokeWidth={i < r ? 0 : 1.5} aria-hidden />)}</span>
              <span>{r}.0 & up</span>
            </button>
          ))}
        </div>
      </Group>

      {facets.brands.length > 1 ? (
        <Group title="Brand">
          <div className="max-h-56 overflow-y-auto pr-1">
            {facets.brands.map((b) => (
              <Check key={b.id} label={b.name} count={b.count} checked={getList("brand").includes(b.id)} onChange={() => toggleInList("brand", b.id)} />
            ))}
          </div>
        </Group>
      ) : null}

      {facets.colors.length > 1 ? (
        <Group title="Color">
          <div className="flex flex-wrap gap-2">
            {facets.colors.map((c) => {
              const on = getList("color").includes(c.value);
              return (
                <button key={c.value} type="button" aria-pressed={on} aria-label={`${c.label} (${c.count})`} title={c.label} onClick={() => toggleInList("color", c.value)} className={cn("flex size-9 items-center justify-center rounded-full border-2 transition", on ? "border-brand-600" : "border-transparent hover:border-ink-300")}>
                  <span className="size-6 rounded-full ring-1 ring-ink-200" style={{ background: c.swatch }} />
                </button>
              );
            })}
          </div>
        </Group>
      ) : null}

      {facets.sizes.length > 0 ? (
        <Group title="Size">
          <div className="flex flex-wrap gap-2">
            {facets.sizes.map((s) => {
              const on = getList("size").includes(s.value);
              return (
                <button key={s.value} type="button" aria-pressed={on} onClick={() => toggleInList("size", s.value)} className={cn("min-w-11 rounded-md border px-3 py-2 text-sm font-medium uppercase transition", on ? "border-brand-600 bg-brand-50 text-brand-800" : "border-ink-200 hover:border-ink-900")}>
                  {s.value}
                </button>
              );
            })}
          </div>
        </Group>
      ) : null}

      {facets.attributes.map((attr) => (
        <Group key={attr.key} title={attr.label}>
          {attr.values.map((v) => (
            <Check key={v.value} label={v.value} count={v.count} checked={getList(`${ATTRIBUTE_PARAM_PREFIX}${attr.key}`).includes(v.value)} onChange={() => toggleInList(`${ATTRIBUTE_PARAM_PREFIX}${attr.key}`, v.value)} />
          ))}
        </Group>
      ))}
    </div>
  );
}

export function FilterSidebar({ facets }: { facets: Facets }) {
  const hook = useFilterParams();
  return (
    <aside aria-label="Product filters" className="hidden lg:row-span-2 lg:block">
      <div className={cn("sticky top-[92px] max-h-[calc(100dvh-110px)] overflow-y-auto rounded-xl border border-ink-100 bg-white px-5 py-3 transition-opacity", hook.pending && "opacity-60")}>
        <div className="flex items-center justify-between py-2">
          <h2 className="type-h3">Filters</h2>
          {hook.activeCount > 0 ? <button type="button" onClick={hook.clearAll} className="text-sm font-semibold text-brand-700 hover:underline">Clear all</button> : null}
        </div>
        <FilterPanel facets={facets} hook={hook} />
      </div>
    </aside>
  );
}

export function MobileFilters({ facets, total }: { facets: Facets; total: number }) {
  const hook = useFilterParams();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" className="lg:hidden" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <SlidersHorizontal className="size-4" aria-hidden />
        Filters{hook.activeCount > 0 ? ` (${hook.activeCount})` : ""}
      </Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="Filters">
        <div className="px-5 pb-28">
          <FilterPanel facets={facets} hook={hook} />
        </div>
        <div className="absolute inset-x-0 bottom-0 flex gap-3 border-t border-ink-100 bg-white p-4">
          <Button variant="outline" className="flex-1" onClick={hook.clearAll} disabled={hook.activeCount === 0}>Clear all</Button>
          <Button className="flex-1" onClick={() => setOpen(false)}>Show {total} results</Button>
        </div>
      </Drawer>
    </>
  );
}

export function ActiveFilterChips({ labels }: { labels: Array<{ key: string; value?: string; label: string }> }) {
  const hook = useFilterParams();
  if (!labels.length) return null;

  const remove = (key: string, value?: string) =>
    hook.update((p) => {
      if (!value) return void p.delete(key);
      const next = (p.get(key) ?? "").split(",").filter((v) => v && v !== value);
      if (next.length) p.set(key, next.join(","));
      else p.delete(key);
    });

  return (
    <ul className="mb-5 flex flex-wrap items-center gap-2" aria-label="Active filters">
      {labels.map((l) => (
        <li key={`${l.key}-${l.value ?? ""}`}>
          <button type="button" onClick={() => remove(l.key, l.value)} className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 py-1.5 pl-3 pr-2 text-xs font-semibold text-brand-800 transition hover:bg-brand-100" aria-label={`Remove filter ${l.label}`}>
            {l.label}
            <X className="size-3.5" aria-hidden />
          </button>
        </li>
      ))}
      <li>
        <button type="button" onClick={hook.clearAll} className="px-2 text-xs font-semibold text-ink-500 underline-offset-2 hover:text-ink-900 hover:underline">Clear all</button>
      </li>
    </ul>
  );
}
