import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductListing } from "@/components/products/product-listing";
import type { RawSearchParams } from "@/features/products/query";
import { collectionRepository } from "@/services/products";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<RawSearchParams>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const collection = await collectionRepository.getBySlug(slug);
  if (!collection) return { title: "Collection not found" };
  return {
    title: collection.title,
    description: collection.description,
    alternates: { canonical: `/collections/${collection.slug}` },
    openGraph: { title: collection.title, description: collection.description, images: [collection.image] },
  };
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const collection = await collectionRepository.getBySlug(slug);
  if (!collection) notFound();

  return (
    <ProductListing
      title={collection.title}
      eyebrow={collection.tagline}
      description={collection.description}
      basePath={`/collections/${collection.slug}`}
      scope={{ collection: collection.slug }}
      searchParams={await searchParams}
      banner={{ image: collection.image }}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Collections" }, { label: collection.title }]}
    />
  );
}
