import { commerceConfig } from "@/config/site";
import { brands } from "@/data/brands";
import { categories, collections } from "@/data/categories";
import { faqTemplates, reviewAuthors, reviewTemplates } from "@/data/content";
import { products } from "@/data/products";
import { discountPercent } from "@/features/products/pricing";
import type { Facets, Product, ProductDetail, ProductQuery, ProductSummary, Review, SortKey } from "@/types";
import type { ProductRepository } from "./contracts";

const brandById = new Map(brands.map((b) => [b.id, b]));
const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));
const NEW_WINDOW_MS = 30 * 86_400_000;

const isNew = (p: Product) => Date.now() - new Date(p.createdAt).getTime() <= NEW_WINDOW_MS;

function toSummary(p: Product): ProductSummary {
  const brand = brandById.get(p.brandId) ?? { id: p.brandId, name: p.brandId };
  return {
    id: p.id,
    slug: p.slug,
    sku: p.sku,
    name: p.name,
    brand,
    categorySlug: p.categorySlug,
    categoryName: categoryBySlug.get(p.categorySlug)?.name ?? p.categorySlug,
    tagline: p.tagline,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    discountPercent: discountPercent(p.price, p.compareAtPrice),
    images: p.images.slice(0, 3),
    rating: p.rating,
    reviewCount: p.reviewCount,
    stock: p.stock,
    soldCount: p.soldCount,
    isNew: isNew(p),
    isFeatured: Boolean(p.isFeatured),
    options: p.options,
  };
}

const optionValues = (p: Product, optionId: string) => p.options.find((o) => o.id === optionId)?.values ?? [];

function haystack(p: Product): string {
  const brand = brandById.get(p.brandId)?.name ?? "";
  const category = categoryBySlug.get(p.categorySlug)?.name ?? "";
  return [p.name, brand, category, p.tagline, p.tags.join(" "), Object.values(p.attributes).join(" ")].join(" ").toLowerCase();
}

function relevance(p: Product, tokens: string[]): number {
  const name = p.name.toLowerCase();
  const brand = (brandById.get(p.brandId)?.name ?? "").toLowerCase();
  return tokens.reduce((score, t) => score + (name.includes(t) ? 3 : 0) + (brand.includes(t) ? 2 : 0) + 1, 0);
}

/** Applies only the "scope" part of a query (what the page is about, not user-chosen filters). */
function inScope(p: Product, query: ProductQuery): boolean {
  if (query.categories?.length && !query.categories.includes(p.categorySlug)) return false;
  if (query.tags?.length && !query.tags.some((t) => p.tags.includes(t))) return false;
  if (query.collection) {
    const c = collections.find((x) => x.slug === query.collection);
    if (!c) return false;
    const byCategory = c.categories?.includes(p.categorySlug) ?? false;
    const byTag = c.tags?.some((t) => p.tags.includes(t)) ?? false;
    if (!byCategory && !byTag) return false;
  }
  if (query.newOnly && !isNew(p)) return false;
  if (query.onSale && !p.compareAtPrice) return false;
  if (query.q) {
    const text = haystack(p);
    if (!query.q.toLowerCase().split(/\s+/).filter(Boolean).every((t) => text.includes(t))) return false;
  }
  return true;
}

function passesFilters(p: Product, query: ProductQuery): boolean {
  if (query.brands?.length && !query.brands.includes(p.brandId)) return false;
  if (query.minPrice !== undefined && p.price < query.minPrice) return false;
  if (query.maxPrice !== undefined && p.price > query.maxPrice) return false;
  if (query.minRating !== undefined && p.rating < query.minRating) return false;
  if (query.inStockOnly && p.stock <= 0) return false;
  if (query.colors?.length && !optionValues(p, "color").some((v) => query.colors?.includes(v.value))) return false;
  if (query.sizes?.length && !optionValues(p, "size").some((v) => query.sizes?.includes(v.value))) return false;
  for (const [key, wanted] of Object.entries(query.attributes ?? {})) {
    if (wanted.length && !wanted.includes(p.attributes[key])) return false;
  }
  return true;
}

const sorters: Record<SortKey, (a: Product, b: Product) => number> = {
  relevance: () => 0,
  featured: (a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) || b.soldCount - a.soldCount,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  "best-selling": (a, b) => b.soldCount - a.soldCount,
  "top-rated": (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

function seeded(seed: string): () => number {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const sellable = (p: Product) => p.stock > 0;
const top = (list: Product[], limit: number) => list.slice(0, limit).map(toSummary);

export class MockProductRepository implements ProductRepository {
  async query(query: ProductQuery) {
    const pageSize = query.pageSize ?? commerceConfig.pageSize;
    const tokens = (query.q ?? "").toLowerCase().split(/\s+/).filter(Boolean);
    const sortKey: SortKey = query.sort ?? (tokens.length ? "relevance" : "featured");

    const matched = products.filter((p) => inScope(p, query) && passesFilters(p, query));
    const sorted = [...matched].sort(
      sortKey === "relevance" ? (a, b) => relevance(b, tokens) - relevance(a, tokens) : sorters[sortKey],
    );

    const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
    const page = Math.min(Math.max(1, query.page ?? 1), totalPages);
    const items = sorted.slice((page - 1) * pageSize, page * pageSize).map(toSummary);
    return { items, total: sorted.length, page, pageSize, totalPages };
  }

  async facets(scope: ProductQuery): Promise<Facets> {
    const scoped = products.filter((p) => inScope(p, scope));
    const brandCounts = new Map<string, number>();
    const colorMap = new Map<string, { label: string; swatch?: string; count: number }>();
    const sizeCounts = new Map<string, number>();
    const attrCounts = new Map<string, Map<string, number>>();

    for (const p of scoped) {
      brandCounts.set(p.brandId, (brandCounts.get(p.brandId) ?? 0) + 1);
      for (const v of optionValues(p, "color")) {
        const entry = colorMap.get(v.value) ?? { label: v.label, swatch: v.swatch, count: 0 };
        entry.count += 1;
        colorMap.set(v.value, entry);
      }
      for (const v of optionValues(p, "size")) sizeCounts.set(v.value, (sizeCounts.get(v.value) ?? 0) + 1);
      for (const [key, value] of Object.entries(p.attributes)) {
        const bucket = attrCounts.get(key) ?? new Map<string, number>();
        bucket.set(value, (bucket.get(value) ?? 0) + 1);
        attrCounts.set(key, bucket);
      }
    }

    // Attribute filters are category-aware: only offered when the scope is a single category.
    const singleCategory = scope.categories?.length === 1 ? categoryBySlug.get(scope.categories[0]) : undefined;
    const attributes = (singleCategory?.attributes ?? [])
      .map((def) => ({
        key: def.key,
        label: def.label,
        values: [...(attrCounts.get(def.key) ?? new Map<string, number>()).entries()]
          .map(([value, count]) => ({ value, count }))
          .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value)),
      }))
      .filter((a) => a.values.length > 1);

    const prices = scoped.map((p) => p.price);
    return {
      brands: [...brandCounts.entries()]
        .map(([id, count]) => ({ id, name: brandById.get(id)?.name ?? id, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)),
      colors: [...colorMap.entries()].map(([value, e]) => ({ value, ...e })).sort((a, b) => b.count - a.count),
      sizes: [...sizeCounts.entries()].map(([value, count]) => ({ value, count })),
      attributes,
      priceRange: { min: Math.floor(Math.min(...prices, 0)), max: Math.ceil(Math.max(...prices, 0)) },
    };
  }

  async getBySlug(slug: string): Promise<ProductDetail | null> {
    const p = products.find((x) => x.slug === slug);
    const category = p ? categoryBySlug.get(p.categorySlug) : undefined;
    if (!p || !category) return null;
    return {
      ...p,
      brand: brandById.get(p.brandId) ?? { id: p.brandId, name: p.brandId },
      category,
      discountPercent: discountPercent(p.price, p.compareAtPrice),
      isNew: isNew(p),
    };
  }

  async getSummariesByIds(ids: string[]) {
    const wanted = new Set(ids);
    const found = products.filter((p) => wanted.has(p.id));
    // Preserve the requested order
    return ids.map((id) => found.find((p) => p.id === id)).filter((p): p is Product => Boolean(p)).map(toSummary);
  }

  async getRecordsByIds(ids: string[]) {
    return products.filter((p) => ids.includes(p.id));
  }

  async getRelated(productId: string, limit: number) {
    const base = products.find((p) => p.id === productId);
    if (!base) return [];
    return top(
      products
        .filter((p) => p.id !== productId && p.categorySlug === base.categorySlug)
        .sort((a, b) => Math.abs(a.price - base.price) - Math.abs(b.price - base.price)),
      limit,
    );
  }

  async getFrequentlyBoughtTogether(productId: string, limit: number) {
    const base = products.find((p) => p.id === productId);
    if (!base) return [];
    const sameBrand = products.filter((p) => p.id !== productId && p.brandId === base.brandId && p.categorySlug !== base.categorySlug);
    const sameCategory = products.filter((p) => p.id !== productId && p.categorySlug === base.categorySlug);
    return top([...sameBrand, ...sameCategory].filter(sellable).sort((a, b) => b.soldCount - a.soldCount), limit);
  }

  async getFeatured(limit: number) {
    return top(products.filter((p) => p.isFeatured && sellable(p)).sort(sorters.featured), limit);
  }

  async getNewArrivals(limit: number) {
    return top([...products].sort(sorters.newest), limit);
  }

  async getBestSellers(limit: number) {
    return top([...products].sort(sorters["best-selling"]), limit);
  }

  async getDeals(limit: number) {
    return top(
      products
        .filter((p) => p.compareAtPrice && sellable(p))
        .sort((a, b) => discountPercent(b.price, b.compareAtPrice) - discountPercent(a.price, a.compareAtPrice)),
      limit,
    );
  }

  async suggest(q: string, limit: number) {
    const term = q.trim().toLowerCase();
    if (!term) return { products: [], categories: [] };
    const tokens = term.split(/\s+/);
    const matched = products
      .filter((p) => tokens.every((t) => haystack(p).includes(t)))
      .sort((a, b) => relevance(b, tokens) - relevance(a, tokens));
    return {
      products: top(matched, limit),
      categories: categories.filter((c) => c.name.toLowerCase().includes(term) || c.slug.includes(term.replace(/\s+/g, "-"))).slice(0, 3),
    };
  }

  async getReviews(productId: string): Promise<Review[]> {
    const product = products.find((p) => p.id === productId);
    if (!product) return [];
    const rand = seeded(productId);
    return Array.from({ length: 6 }, (_, i) => {
      const tpl = reviewTemplates[Math.floor(rand() * reviewTemplates.length)];
      const rating = Math.max(1, Math.min(5, Math.round(tpl.rating + (product.rating >= 4.6 ? 0.3 : -0.2))));
      return {
        id: `${productId}-r${i}`,
        productId,
        author: reviewAuthors[Math.floor(rand() * reviewAuthors.length)],
        rating,
        title: tpl.title,
        body: tpl.body,
        date: new Date(Date.now() - Math.floor(rand() * 160 + 4) * 86_400_000).toISOString(),
        verified: rand() > 0.15,
        helpful: Math.floor(rand() * 48),
      };
    });
  }

  async getFaqs(productId: string) {
    const product = products.find((p) => p.id === productId);
    return product ? faqTemplates(product.name) : [];
  }

  async listSlugs() {
    return products.map((p) => p.slug);
  }
}
