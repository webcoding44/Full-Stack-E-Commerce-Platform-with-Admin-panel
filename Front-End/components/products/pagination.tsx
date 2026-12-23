import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { buildHref } from "@/features/products/url";
import type { RawSearchParams } from "@/features/products/query";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  basePath: string;
  params: RawSearchParams;
}

function pageWindow(page: number, total: number): Array<number | "…"> {
  const pages = new Set([1, total, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: Array<number | "…"> = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}

export function Pagination({ page, totalPages, basePath, params }: PaginationProps) {
  if (totalPages <= 1) return null;
  const href = (p: number) => buildHref(basePath, params, { page: p === 1 ? undefined : String(p) });
  const item = "flex size-11 items-center justify-center rounded-md border text-sm font-semibold transition";

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
      {page > 1 ? (
        <Link href={href(page - 1)} className={cn(item, "border-ink-200 hover:border-ink-900")} aria-label="Previous page" rel="prev">
          <ChevronLeft className="size-4" aria-hidden />
        </Link>
      ) : null}
      {pageWindow(page, totalPages).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="px-1 text-ink-400" aria-hidden>…</span>
        ) : (
          <Link key={p} href={href(p)} aria-label={`Page ${p}`} aria-current={p === page ? "page" : undefined} className={cn(item, p === page ? "border-brand-600 bg-brand-600 text-white shadow-glow" : "border-ink-200 hover:border-ink-900")}>
            {p}
          </Link>
        ),
      )}
      {page < totalPages ? (
        <Link href={href(page + 1)} className={cn(item, "border-ink-200 hover:border-ink-900")} aria-label="Next page" rel="next">
          <ChevronRight className="size-4" aria-hidden />
        </Link>
      ) : null}
    </nav>
  );
}
