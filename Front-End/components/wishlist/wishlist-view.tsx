"use client";

import { useEffect, useState } from "react";
import { CircleAlert, Heart, ShoppingBag } from "lucide-react";
import { ProductGrid } from "@/components/products/product-grid";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useHydrated } from "@/hooks/use-hydrated";
import { useProductActions } from "@/hooks/use-product-actions";
import { requiresSelection } from "@/features/products/pricing";
import { useUiStore } from "@/store/ui-store";
import { useWishlistStore } from "@/store/wishlist-store";
import type { ProductSummary } from "@/types";

type Status = "loading" | "ready" | "error";

export function WishlistView() {
  const hydrated = useHydrated();
  const items = useWishlistStore((s) => s.items);
  const clear = useWishlistStore((s) => s.clear);
  const { addToCart } = useProductActions();
  const pushToast = useUiStore((s) => s.pushToast);
  const [products, setProducts] = useState<ProductSummary[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [attempt, setAttempt] = useState(0);

  const ids = items.map((i) => i.productId);
  const key = ids.join(",");

  useEffect(() => {
    if (!hydrated) return;
    if (!key) return;
    const controller = new AbortController();
    fetch(`/api/products?ids=${encodeURIComponent(key)}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("Request failed"))))
      .then((data: { products: ProductSummary[] }) => {
        setProducts(data.products);
        setStatus("ready");
      })
      .catch((e: Error) => e.name !== "AbortError" && setStatus("error"));
    return () => controller.abort();
  }, [hydrated, key, attempt]);

  if (!hydrated || (status === "loading" && key)) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-busy="true" aria-label="Loading wishlist">
        {Array.from({ length: Math.max(4, ids.length) }, (_, i) => (
          <div key={i} className="space-y-3"><div className="skeleton aspect-square rounded-xl" /><div className="skeleton h-4 w-3/4 rounded" /><div className="skeleton h-4 w-1/3 rounded" /></div>
        ))}
      </div>
    );
  }

  if (status === "error") {
    return (
      <EmptyState icon={<CircleAlert className="size-8" />} title="We couldn't load your wishlist" description="There was a network problem fetching your saved products. Your items are safe on this device.">
        <Button size="lg" onClick={() => { setStatus("loading"); setAttempt((n) => n + 1); }}>Try again</Button>
      </EmptyState>
    );
  }

  const shown = products.filter((p) => ids.includes(p.id));
  if (shown.length === 0) {
    return (
      <EmptyState icon={<Heart className="size-8" />} title="Your wishlist is empty" description="Tap the heart on any product to save it here for later.">
        <ButtonLink href="/shop" size="lg">Discover products</ButtonLink>
        <ButtonLink href="/best-sellers" size="lg" variant="outline">See best sellers</ButtonLink>
      </EmptyState>
    );
  }

  const addAll = () => {
    const eligible = shown.filter((p) => p.stock > 0 && !requiresSelection(p.options));
    eligible.forEach((p) => addToCart(p));
    const skipped = shown.length - eligible.length;
    if (skipped > 0) pushToast({ tone: "info", title: `${skipped} item${skipped > 1 ? "s" : ""} not added`, description: "Out-of-stock items or ones needing a size must be added individually." });
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-500">{shown.length} saved {shown.length === 1 ? "item" : "items"}</p>
        <div className="flex gap-2">
          <Button variant="soft" onClick={addAll}><ShoppingBag className="size-4" aria-hidden /> Add all to cart</Button>
          <Button variant="outline" onClick={clear}>Clear wishlist</Button>
        </div>
      </div>
      <ProductGrid products={shown} />
    </>
  );
}
