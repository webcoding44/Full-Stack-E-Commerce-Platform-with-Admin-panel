import type { ShippingMethod } from "@/types";

/** Central, framework-agnostic store configuration. */
export const siteConfig = {
  name: "Lumora",
  tagline: "Everything worth owning",
  description:
    "Lumora is a premium multi-category store — electronics, fashion, home, gaming, beauty and more — with fast shipping, easy returns and official warranties.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  currency: "USD",
  locale: "en-US",
  supportEmail: "support@lumora.example",
  supportPhone: "+1 (800) 555-0142",
  announcement: "Free shipping on all orders over $100 · 30-day easy returns",
} as const;

export const commerceConfig = {
  freeShippingThreshold: 100,
  taxRate: 0.08,
  maxQuantityPerItem: 10,
  lowStockThreshold: 5,
  pageSize: 12,
} as const;

export const shippingMethods: ShippingMethod[] = [
  {
    id: "standard",
    label: "Standard shipping",
    description: "Delivered in 3–5 business days. Free over $100.",
    price: 9.99,
  },
  {
    id: "express",
    label: "Express shipping",
    description: "Delivered in 1–2 business days.",
    price: 19.99,
  },
];

export const mainNavLinks = [
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Best Sellers", href: "/best-sellers" },
  { label: "Deals", href: "/deals", highlight: true },
] as const;

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com", icon: "instagram" },
  { label: "X (Twitter)", href: "https://x.com", icon: "twitter" },
  { label: "YouTube", href: "https://www.youtube.com", icon: "youtube" },
  { label: "Facebook", href: "https://www.facebook.com", icon: "facebook" },
] as const;

export const storageKeys = {
  cart: "lumora.cart.v1",
  wishlist: "lumora.wishlist.v1",
  recent: "lumora.recent.v1",
  orders: "lumora.orders.v1",
  account: "lumora.account.v1",
} as const;
