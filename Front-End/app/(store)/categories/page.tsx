import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CategoryIcon } from "@/components/shared/category-icon";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { categoryRepository } from "@/services/products";

export const metadata: Metadata = {
  title: "All categories",
  description: "Browse every Lumora category — electronics, fashion, home, gaming, beauty, books and more.",
  alternates: { canonical: "/categories" },
};

export default async function CategoriesPage() {
  const categories = await categoryRepository.list();
  return (
    <div className="container-page pb-12 pt-5 lg:pt-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Categories" }]} />
      <h1 className="type-h1 mt-5">Shop by category</h1>
      <p className="mt-2 max-w-xl text-ink-500">Fifteen departments, one store. Pick a category to explore filters tailored to what you&apos;re looking for.</p>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-5">
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/categories/${c.slug}`} className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-xl bg-ink-900 p-4 text-white">
              <Image src={c.image} alt="" fill sizes="(min-width:1280px) 20vw, (min-width:768px) 33vw, 50vw" className="-z-20 object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" aria-hidden />
              <span className="mb-auto flex size-10 items-center justify-center rounded-full bg-white/90 text-ink-900"><CategoryIcon name={c.icon} className="size-5" /></span>
              <h2 className="font-display text-lg font-bold leading-tight">{c.name}</h2>
              <p className="text-xs text-white/70">{c.productCount} products</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
