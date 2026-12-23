import { categories, collections } from "@/data/categories";
import { products } from "@/data/products";
import type { CategoryRepository, CollectionRepository } from "./contracts";

const countFor = (slug: string) => products.filter((p) => p.categorySlug === slug).length;

export class MockCategoryRepository implements CategoryRepository {
  async list() {
    return categories.map((c) => ({ ...c, productCount: countFor(c.slug) }));
  }

  async getBySlug(slug: string) {
    const category = categories.find((c) => c.slug === slug);
    return category ? { ...category, productCount: countFor(slug) } : null;
  }
}

export class MockCollectionRepository implements CollectionRepository {
  async list() {
    return collections;
  }

  async getBySlug(slug: string) {
    return collections.find((c) => c.slug === slug) ?? null;
  }
}
