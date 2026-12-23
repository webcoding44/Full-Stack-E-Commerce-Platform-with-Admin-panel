import type { CategoryRepository, CollectionRepository, ProductRepository } from "./contracts";
import { MockCategoryRepository, MockCollectionRepository } from "./mock-category-repository";
import { MockProductRepository } from "./mock-product-repository";

/**
 * Composition root for catalogue data.
 * Swap these three lines to move from demo data to a real backend.
 */
export const productRepository: ProductRepository = new MockProductRepository();
export const categoryRepository: CategoryRepository = new MockCategoryRepository();
export const collectionRepository: CollectionRepository = new MockCollectionRepository();

export type { CategoryRepository, CollectionRepository, ProductRepository };
