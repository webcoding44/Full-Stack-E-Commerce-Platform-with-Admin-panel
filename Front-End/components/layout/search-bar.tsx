"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Loader2, Search, SearchX, X } from "lucide-react";
import { CategoryIcon } from "@/components/shared/category-icon";
import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Category, ProductSummary } from "@/types";

interface Suggestions {
  products: ProductSummary[];
  categories: Category[];
}

interface Row {
  id: string;
  href: string;
}

export function SearchBar({ className }: { className?: string }) {
  const router = useRouter();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [results, setResults] = useState<Suggestions | null>(null);
  const [active, setActive] = useState(-1);

  const term = query.trim();

  useEffect(() => {
    if (term.length < 2) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setFailed(false);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(term)}`, { signal: controller.signal });
        if (!res.ok) throw new Error("Search failed");
        setResults((await res.json()) as Suggestions);
        setActive(-1);
      } catch (error) {
        if ((error as Error).name !== "AbortError") setFailed(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 220);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [term]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const visible = term.length >= 2 ? results : null;
  const rows: Row[] = useMemo(() => {
    if (!visible) return [];
    return [
      ...visible.categories.map((c) => ({ id: `cat-${c.slug}`, href: `/categories/${c.slug}` })),
      ...visible.products.map((p) => ({ id: `prod-${p.id}`, href: `/products/${p.slug}` })),
      { id: "all", href: `/search?q=${encodeURIComponent(term)}` },
    ];
  }, [visible, term]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") setOpen(false);
    if (!rows.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (a + 1) % rows.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a <= 0 ? rows.length - 1 : a - 1));
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault();
      go(rows[active].href);
    }
  };

  const showPanel = open && term.length >= 2;
  const empty = visible && visible.products.length === 0 && visible.categories.length === 0;

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <form
        action="/search"
        role="search"
        onSubmit={(e) => {
          if (term.length === 0) e.preventDefault();
          else {
            e.preventDefault();
            go(`/search?q=${encodeURIComponent(term)}`);
          }
        }}
        className="flex h-11 items-center overflow-hidden rounded-lg border border-ink-200 bg-ink-50 transition focus-within:border-brand-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-600/15"
      >
        <label htmlFor={`${listId}-input`} className="sr-only">
          Search products and categories
        </label>
        <input
          id={`${listId}-input`}
          name="q"
          type="search"
          autoComplete="off"
          placeholder="Search products, brands, categories…"
          value={query}
          maxLength={80}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${rows[active]?.id}` : undefined}
          className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm text-ink-900 outline-none placeholder:text-ink-400 [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button type="button" onClick={() => { setQuery(""); setResults(null); }} className="mr-1 flex size-8 items-center justify-center rounded-full text-ink-400 hover:text-ink-900" aria-label="Clear search">
            <X className="size-4" aria-hidden />
          </button>
        ) : null}
        <button type="submit" className="flex h-full w-12 items-center justify-center bg-brand-600 text-white transition hover:bg-brand-700" aria-label="Search">
          {loading ? <Loader2 className="size-[18px] animate-spin" aria-hidden /> : <Search className="size-[18px]" aria-hidden />}
        </button>
      </form>

      {showPanel ? (
        <div id={listId} role="listbox" aria-label="Search suggestions" className="animate-toast-in absolute inset-x-0 top-[calc(100%+8px)] z-50 max-h-[70vh] overflow-y-auto rounded-xl border border-ink-100 bg-white p-2 shadow-pop">
          {failed ? (
            <p className="px-4 py-6 text-center text-sm text-coral" role="alert">We couldn&apos;t load suggestions. Press Enter to search anyway.</p>
          ) : empty ? (
            <div className="flex flex-col items-center px-4 py-8 text-center">
              <SearchX className="mb-3 size-8 text-ink-300" aria-hidden />
              <p className="font-semibold text-ink-900">No results for &ldquo;{term}&rdquo;</p>
              <p className="mt-1 text-sm text-ink-500">Check the spelling or try a broader term like &ldquo;headphones&rdquo;.</p>
            </div>
          ) : !visible ? (
            <p className="px-4 py-6 text-center text-sm text-ink-500">Searching…</p>
          ) : (
            <>
              {visible.categories.length > 0 ? <p className="type-eyebrow px-3 pb-1 pt-2 text-ink-400">Categories</p> : null}
              {visible.categories.map((c, i) => (
                <button key={c.slug} id={`${listId}-cat-${c.slug}`} type="button" role="option" aria-selected={active === i} onClick={() => go(`/categories/${c.slug}`)} className={cn("flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition hover:bg-ink-50", active === i && "bg-brand-50")}>
                  <span className="flex size-9 items-center justify-center rounded-md bg-brand-50 text-brand-600"><CategoryIcon name={c.icon} className="size-[18px]" /></span>
                  <span className="font-medium">{c.name}</span>
                </button>
              ))}
              {visible.products.length > 0 ? <p className="type-eyebrow px-3 pb-1 pt-3 text-ink-400">Products</p> : null}
              {visible.products.map((p, i) => {
                const idx = visible.categories.length + i;
                return (
                  <button key={p.id} id={`${listId}-prod-${p.id}`} type="button" role="option" aria-selected={active === idx} onClick={() => go(`/products/${p.slug}`)} className={cn("flex w-full items-center gap-3 rounded-md px-3 py-2 text-left transition hover:bg-ink-50", active === idx && "bg-brand-50")}>
                    <Image src={p.images[0]} alt="" width={44} height={44} className="size-11 shrink-0 rounded-md object-cover" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink-900">{p.name}</span>
                      <span className="block text-xs text-ink-500">{p.brand.name} · {p.categoryName}</span>
                    </span>
                    <span className="text-sm font-semibold text-ink-900">{formatCurrency(p.price)}</span>
                  </button>
                );
              })}
              <button id={`${listId}-all`} type="button" role="option" aria-selected={active === rows.length - 1} onClick={() => go(`/search?q=${encodeURIComponent(term)}`)} className={cn("mt-1 flex w-full items-center justify-center gap-2 rounded-md border-t border-ink-100 px-3 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50", active === rows.length - 1 && "bg-brand-50")}>
                <Search className="size-4" aria-hidden /> See all results for &ldquo;{term}&rdquo;
              </button>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
