import type {
  Category,
  CategoryWithCount,
  Collection,
  Facets,
  Faq,
  Product,
  ProductDetail,
  ProductPage,
  ProductQuery,
  ProductSummary,
  Review,
} from "@/types";

/**
 * Data-access contracts. The UI depends ONLY on these interfaces.
 * Replace the mock implementations in `./index.ts` with API / database-backed ones
 * (Prisma, Drizzle, a headless commerce API…) without touching any component.
 */
export interface ProductRepository {
  query(query: ProductQuery): Promise<ProductPage>;
  facets(scope: ProductQuery): Promise<Facets>;
  getBySlug(slug: string): Promise<ProductDetail | null>;
  getSummariesByIds(ids: string[]): Promise<ProductSummary[]>;
  /** Full records — used by trusted server code (pricing, payments). */
  getRecordsByIds(ids: string[]): Promise<Product[]>;
  getRelated(productId: string, limit: number): Promise<ProductSummary[]>;
  getFrequentlyBoughtTogether(productId: string, limit: number): Promise<ProductSummary[]>;
  getFeatured(limit: number): Promise<ProductSummary[]>;
  getNewArrivals(limit: number): Promise<ProductSummary[]>;
  getBestSellers(limit: number): Promise<ProductSummary[]>;
  getDeals(limit: number): Promise<ProductSummary[]>;
  suggest(q: string, limit: number): Promise<{ products: ProductSummary[]; categories: Category[] }>;
  getReviews(productId: string): Promise<Review[]>;
  getFaqs(productId: string): Promise<Faq[]>;
  listSlugs(): Promise<string[]>;
}

export interface CategoryRepository {
  list(): Promise<CategoryWithCount[]>;
  getBySlug(slug: string): Promise<CategoryWithCount | null>;
}

export interface CollectionRepository {
  list(): Promise<Collection[]>;
  getBySlug(slug: string): Promise<Collection | null>;
}
