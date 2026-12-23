import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { CategoryIcon } from "@/components/shared/category-icon";
import type { CategoryWithCount } from "@/types";

export function CategoryStrip({ categories }: { categories: CategoryWithCount[] }) {
  return (
    <section aria-labelledby="category-nav-title" className="pt-8 lg:pt-10">
      <div className="container-page">
        <h2 id="category-nav-title" className="sr-only">Shop by category</h2>
        <ul className="scrollbar-none -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-8 lg:gap-3 lg:overflow-visible lg:px-0">
          {categories.map((c) => (
            <li key={c.slug} className="shrink-0 snap-start">
              <Link href={`/categories/${c.slug}`} className="group flex w-[104px] flex-col items-center gap-2.5 rounded-xl px-2 py-3 text-center transition hover:bg-ink-50 lg:w-auto">
                <span className="flex size-[60px] items-center justify-center rounded-full text-ink-900 ring-1 ring-ink-100 transition duration-300 group-hover:scale-105 group-hover:bg-brand-600 group-hover:text-white group-hover:shadow-glow" style={{ background: c.accent }}>
                  <CategoryIcon name={c.icon} className="size-6" strokeWidth={1.6} />
                </span>
                <span>
                  <span className="line-clamp-2 block text-[13px] font-semibold leading-tight text-ink-900">{c.name}</span>
                  <span className="mt-0.5 block text-xs text-ink-400">{c.productCount} items</span>
                </span>
              </Link>
            </li>
          ))}
          <li className="shrink-0 snap-start">
            <Link href="/categories" className="flex h-full min-h-[120px] w-[116px] flex-col items-center justify-center gap-2 rounded-xl bg-ink-950 px-3 py-3 text-center text-white transition hover:bg-brand-700 lg:w-full">
              <LayoutGrid className="size-6" aria-hidden />
              <span className="text-[13px] font-semibold leading-tight">View all categories</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
