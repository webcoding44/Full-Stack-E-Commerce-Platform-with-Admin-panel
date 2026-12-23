"use client";

import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { useHydrated } from "@/hooks/use-hydrated";
import { useRecentStore } from "@/store/recent-store";
import type { ProductSummary } from "@/types";
import { ProductCard } from "./product-card";

/** Records the current product as viewed (renders nothing). */
export function RecentViewTracker({ productId }: { productId: string }) {
  const push = useRecentStore((s) => s.push);
  useEffect(() => push(productId), [productId, push]);
  return null;
}

export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const hydrated = useHydrated();
  const ids = useRecentStore((s) => s.ids);
  const [products, setProducts] = useState<ProductSummary[]>([]);
  const wanted = ids.filter((id) => id !== excludeId).slice(0, 5);
  const key = wanted.join(",");

  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    fetch(`/api/products?ids=${encodeURIComponent(key)}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("failed"))))
      .then((data: { products: ProductSummary[] }) => setProducts(data.products))
      .catch(() => undefined);
    return () => controller.abort();
  }, [key]);

  if (!hydrated || !key || products.length === 0) return null;

  return (
    <section aria-labelledby="recent-title" className="section-y pb-0 lg:pb-0">
      <SectionHeading title="Recently viewed" />
      <h2 id="recent-title" className="sr-only">Recently viewed products</h2>
      <ul className="scrollbar-none -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
        {products.map((p) => (
          <li key={p.id} className="w-[200px] shrink-0 snap-start lg:w-auto">
            <ProductCard product={p} sizes="(min-width:1024px) 20vw, 200px" />
          </li>
        ))}
      </ul>
    </section>
  );
}
