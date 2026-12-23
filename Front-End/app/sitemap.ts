import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { categoryRepository, collectionRepository, productRepository } from "@/services/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, collections, slugs] = await Promise.all([
    categoryRepository.list(),
    collectionRepository.list(),
    productRepository.listSlugs(),
  ]);
  const url = (path: string) => `${siteConfig.url}${path}`;
  return [
    ...["", "/shop", "/deals", "/new-arrivals", "/best-sellers", "/categories"].map((p) => ({ url: url(p), changeFrequency: "daily" as const })),
    ...categories.map((c) => ({ url: url(`/categories/${c.slug}`), changeFrequency: "weekly" as const })),
    ...collections.map((c) => ({ url: url(`/collections/${c.slug}`), changeFrequency: "weekly" as const })),
    ...slugs.map((s) => ({ url: url(`/products/${s}`), changeFrequency: "weekly" as const })),
  ];
}
