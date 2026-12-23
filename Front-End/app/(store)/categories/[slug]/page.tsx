import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductListing } from "@/components/products/product-listing";
import type { RawSearchParams } from "@/features/products/query";
import { categoryRepository } from "@/services/products";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<RawSearchParams>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await categoryRepository.getBySlug(slug);
  if (!category) return { title: "Category not found" };
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/categories/${category.slug}` },
    openGraph: { title: category.name, description: category.description, images: [category.image] },
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const category = await categoryRepository.getBySlug(slug);
  if (!category) notFound();

  return (
    <ProductListing
      title={category.name}
      eyebrow={`${category.productCount} products`}
      description={category.description}
      basePath={`/categories/${category.slug}`}
      scope={{ categories: [category.slug] }}
      searchParams={await searchParams}
      category={category}
      banner={{ image: category.image }}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Categories", href: "/categories" }, { label: category.name }]}
    />
  );
}
