"use client";

import { useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpDown } from "lucide-react";
import type { SortKey } from "@/types";

const OPTIONS: Array<{ value: SortKey; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "best-selling", label: "Best selling" },
  { value: "top-rated", label: "Top rated" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export function SortSelect({ current, withRelevance }: { current: SortKey; withRelevance?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();
  const options = withRelevance ? [{ value: "relevance" as SortKey, label: "Most relevant" }, ...OPTIONS.slice(1)] : OPTIONS;

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort-select" className="hidden items-center gap-1.5 text-sm text-ink-500 sm:flex">
        <ArrowUpDown className="size-4" aria-hidden /> Sort by
      </label>
      <select
        id="sort-select"
        value={current}
        aria-busy={pending}
        onChange={(e) => {
          const next = new URLSearchParams(searchParams.toString());
          next.set("sort", e.target.value);
          next.delete("page");
          startTransition(() => router.push(`${pathname}?${next.toString()}`, { scroll: false }));
        }}
        className="field-input h-11 w-auto min-w-44 cursor-pointer pr-8 text-sm font-medium"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
