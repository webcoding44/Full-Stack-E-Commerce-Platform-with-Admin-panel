import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { ProductListing } from "@/components/products/product-listing";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CategoryIcon } from "@/components/shared/category-icon";
import { toArray } from "@/lib/utils";
import type { RawSearchParams } from "@/features/products/query";
import { categoryRepository } from "@/services/products";

interface Props {
  searchParams: Promise<RawSearchParams>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const q = toArray((await searchParams).q)[0]?.slice(0, 80);
  return {
    title: q ? `Search results for “${q}”` : "Search",
    description: "Search the Lumora catalogue by product name, brand or category.",
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = toArray(params.q)[0]?.trim().slice(0, 80) ?? "";
  const categories = await categoryRepository.list();

  if (!q) {
    return (
      <div className="container-page pb-12 pt-5 lg:pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
        <div className="mx-auto mt-10 max-w-2xl text-center">
          <span className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-brand-50 text-brand-600"><Search className="size-8" aria-hidden /></span>
          <h1 className="type-h1">What are you looking for?</h1>
          <p className="mt-3 text-ink-500">Use the search bar above to find products, brands or categories — or jump straight into a department.</p>
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/categories/${c.slug}`} className="inline-flex items-center gap-2 rounded-full border border-ink-200 px-4 py-2 text-sm font-medium transition hover:border-brand-600 hover:bg-brand-50 hover:text-brand-800">
                  <CategoryIcon name={c.icon} className="size-4" /> {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <ProductListing
      title={`Results for “${q}”`}
      eyebrow="Search"
      description="Matching products across every category. Use filters to narrow your results."
      basePath="/search"
      scope={{ q }}
      searchParams={params}
      emptyTitle={`No results for “${q}”`}
      emptyHint="Check the spelling, try a more general term like “headphones” or “jacket”, or browse a category instead."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }, { label: q }]}
    />
  );
}
