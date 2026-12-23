/**
 * Domain models. These types are the contract between the UI and any data source
 * (mock repositories today, API / database tomorrow).
 */

export interface Brand {
  id: string;
  name: string;
}

export interface AttributeDefinition {
  /** Key used inside `Product.attributes` and in URL filters. */
  key: string;
  label: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  /** Lucide icon key — resolved in `components/shared/category-icon`. */
  icon: string;
  image: string;
  accent: string;
  /** Category-specific, filterable product attributes. */
  attributes: AttributeDefinition[];
}

export interface CategoryWithCount extends Category {
  productCount: number;
}

export interface Collection {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  categories?: string[];
  tags?: string[];
}

export interface ProductOptionValue {
  value: string;
  label: string;
  /** Hex colour for swatches. */
  swatch?: string;
  /** Added to the base price when selected (e.g. larger storage). */
  priceDelta?: number;
  unavailable?: boolean;
}

export interface ProductOption {
  id: string;
  label: string;
  type: "swatch" | "button";
  values: ProductOptionValue[];
}

export type OptionSelection = Record<string, string>;

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brandId: string;
  categorySlug: string;
  tagline: string;
  description: string;
  features: string[];
  price: number;
  compareAtPrice?: number;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  soldCount: number;
  createdAt: string;
  isFeatured?: boolean;
  tags: string[];
  options: ProductOption[];
  attributes: Record<string, string>;
  specs: Spec[];
}

/** Lightweight, UI-ready projection used by cards, grids and carousels. */
export interface ProductSummary {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand: Brand;
  categorySlug: string;
  categoryName: string;
  tagline: string;
  price: number;
  compareAtPrice?: number;
  discountPercent: number;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  soldCount: number;
  isNew: boolean;
  isFeatured: boolean;
  options: ProductOption[];
}

export interface ProductDetail extends Product {
  brand: Brand;
  category: Category;
  discountPercent: number;
  isNew: boolean;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
  helpful: number;
}

export interface Faq {
  question: string;
  answer: string;
}

export type SortKey =
  | "relevance"
  | "featured"
  | "newest"
  | "best-selling"
  | "top-rated"
  | "price-asc"
  | "price-desc";

export interface ProductQuery {
  q?: string;
  categories?: string[];
  collection?: string;
  tags?: string[];
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStockOnly?: boolean;
  onSale?: boolean;
  newOnly?: boolean;
  colors?: string[];
  sizes?: string[];
  attributes?: Record<string, string[]>;
  sort?: SortKey;
  page?: number;
  pageSize?: number;
}

export interface ProductPage {
  items: ProductSummary[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface Facets {
  brands: { id: string; name: string; count: number }[];
  colors: { value: string; label: string; swatch?: string; count: number }[];
  sizes: { value: string; count: number }[];
  attributes: { key: string; label: string; values: { value: string; count: number }[] }[];
  priceRange: { min: number; max: number };
}

/* ----------------------------- Cart & wishlist ----------------------------- */

export interface CartItem {
  /** Unique per product + variant combination. */
  key: string;
  productId: string;
  slug: string;
  sku: string;
  name: string;
  brandName: string;
  categorySlug: string;
  image: string;
  unitPrice: number;
  compareAtPrice?: number;
  quantity: number;
  /** Stock ceiling captured when the item was added. 0 = unavailable. */
  maxQuantity: number;
  selection: OptionSelection;
  variantLabel: string;
}

export interface WishlistItem {
  productId: string;
  addedAt: string;
}

/* --------------------------- Checkout & orders --------------------------- */

export type ShippingMethodId = "standard" | "express";

export interface ShippingMethod {
  id: ShippingMethodId;
  label: string;
  description: string;
  price: number;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface OrderTotals {
  subtotal: number;
  productSavings: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  variantLabel: string;
}

export type PaymentStatus = "simulated";

export interface Payment {
  provider: "demo";
  status: PaymentStatus;
}

export interface Order {
  id: string;
  createdAt: string;
  customer: { fullName: string; email: string; phone: string };
  shippingAddress: Address;
  billingAddress?: Address;
  shippingMethod: ShippingMethodId;
  items: OrderItem[];
  totals: OrderTotals;
  payment: Payment;
}
