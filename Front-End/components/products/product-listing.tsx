import Image from "next/image";
import Link from "next/link";
import { PackageSearch } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { buttonStyles } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { commerceConfig } from "@/config/site";
import { parseListingParams, type RawSearchParams } from "@/features/products/query";
import { formatCurrency } from "@/lib/formatters";
import { productRepository } from "@/services/products";
import type { Category, Facets, ProductQuery, SortKey } from "@/types";
import { Pagination } from "./pagination";
import { ProductGrid } from "./product-grid";
import { ActiveFilterChips, FilterSidebar, MobileFilters } from "./product-filters";
import { SortSelect } from "./sort-select";

export interface ProductListingProps {
  title: string;
  description: string;
  eyebrow?: string;
  basePath: string;
  /** What the page is about (category, collection, deals…). User filters are layered on top. */
  scope: ProductQuery;
  searchParams: RawSearchParams;
  breadcrumbs: Crumb[];
  banner?: { image: string; accent?: string };
  category?: Category;
  defaultSort?: SortKey;
  emptyHint?: string;
  emptyTitle?: string;
}

function activeChips(query: ProductQuery, facets: Facets) {
  const chips: Array<{ key: string; value?: string; label: string }> = [];
  if (query.minPrice !== undefined) chips.push({ key: "min", label: `From ${formatCurrency(query.minPrice)}` });
  if (query.maxPrice !== undefined) chips.push({ key: "max", label: `Up to ${formatCurrency(query.maxPrice)}` });
  if (query.minRating !== undefined) chips.push({ key: "rating", label: `${query.minRating}★ & up` });
  if (query.inStockOnly) chips.push({ key: "stock", label: "In stock" });
  if (query.onSale) chips.push({ key: "sale", label: "On sale" });
  query.brands?.forEach((b) => chips.push({ key: "brand", value: b, label: facets.brands.find((x) => x.id === b)?.name ?? b }));
  query.colors?.forEach((c) => chips.push({ key: "color", value: c, label: facets.colors.find((x) => x.value === c)?.label ?? c }));
  query.sizes?.forEach((s) => chips.push({ key: "size", value: s, label: `Size ${s.toUpperCase()}` }));
  Object.entries(query.attributes ?? {}).forEach(([key, values]) => values.forEach((v) => chips.push({ key: `attr.${key}`, value: v, label: v })));
  return chips;
}

export async function ProductListing({ title, description, eyebrow, basePath, scope, searchParams, breadcrumbs, banner, defaultSort, emptyHint, emptyTitle }: ProductListingProps) {
  const user = parseListingParams(searchParams);
  const sort = user.sort ?? defaultSort ?? scope.sort ?? (scope.q ? "relevance" : "featured");

  // Scope (page identity) always wins over URL-provided values; user filters layer on top.
  const query: ProductQuery = {
    ...user,
    q: scope.q,
    categories: scope.categories,
    collection: scope.collection,
    tags: scope.tags,
    newOnly: scope.newOnly,
    onSale: scope.onSale || user.onSale,
    sort,
    pageSize: commerceConfig.pageSize,
  };

  const [result, facets] = await Promise.all([productRepository.query(query), productRepository.facets(scope)]);
  const chips = activeChips(query, facets);
  const from = result.total === 0 ? 0 : (result.page - 1) * result.pageSize + 1;
  const to = Math.min(result.total, result.page * result.pageSize);

  return (
    <div className="container-page pb-10 pt-5 lg:pt-6">
      <Breadcrumbs items={breadcrumbs} />

      <header className="relative isolate mt-5 overflow-hidden rounded-xl bg-ink-950 px-6 py-9 text-white sm:px-10 sm:py-12">
        {banner ? (
          <>
            <Image src={banner.image} alt="" fill priority sizes="(min-width:1360px) 1300px, 100vw" className="-z-20 object-cover opacity-70" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/10" aria-hidden />
          </>
        ) : (
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-900 to-brand-700" aria-hidden />
        )}
        {eyebrow ? <p className="type-eyebrow mb-3 text-lime">{eyebrow}</p> : null}
        <h1 className="type-h1 max-w-xl">{title}</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">{description}</p>
      </header>

      <div className="mt-8 grid gap-x-8 gap-y-5 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start">
        <FilterSidebar facets={facets} />

        <div className="flex items-center justify-between gap-3 lg:col-start-2">
          <p className="text-sm text-ink-500" aria-live="polite">
            {result.total === 0 ? "No products" : <>Showing <strong className="font-semibold text-ink-900">{from}–{to}</strong> of <strong className="font-semibold text-ink-900">{result.total}</strong> products</>}
          </p>
          <div className="flex items-center gap-3">
            <MobileFilters facets={facets} total={result.total} />
            <SortSelect current={sort} withRelevance={Boolean(scope.q)} />
          </div>
        </div>

        <section aria-label="Products" className="min-w-0 lg:col-start-2">
          <ActiveFilterChips labels={chips} />
          {result.items.length > 0 ? (
            <>
              <ProductGrid products={result.items} priorityCount={4} />
              <Pagination page={result.page} totalPages={result.totalPages} basePath={basePath} params={searchParams} />
            </>
          ) : (
            <EmptyState icon={<PackageSearch className="size-8" />} title={emptyTitle ?? "No products match your filters"} description={emptyHint ?? "Try removing a filter or widening your price range to see more products."}>
              <Link href={basePath + (scope.q ? `?q=${encodeURIComponent(scope.q)}` : "")} className={buttonStyles("primary")}>Clear all filters</Link>
              <Link href="/shop" className={buttonStyles("outline")}>Browse all products</Link>
            </EmptyState>
          )}
        </section>
      </div>
    </div>
  );
}
