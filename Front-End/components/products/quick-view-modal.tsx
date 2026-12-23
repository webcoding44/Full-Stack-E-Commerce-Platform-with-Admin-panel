"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Rating } from "@/components/ui/rating";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/ui-store";
import type { ProductSummary } from "@/types";
import { PurchasePanel } from "./purchase-panel";

function QuickViewContent({ product, onClose }: { product: ProductSummary; onClose: () => void }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid md:grid-cols-2">
      <div className="bg-ink-50 p-4 md:p-6">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-white">
          <Image src={product.images[active]} alt={product.name} fill sizes="(min-width:768px) 400px, 90vw" className="object-cover" />
          {product.discountPercent > 0 ? <Badge tone="sale" className="absolute left-3 top-3">-{product.discountPercent}%</Badge> : null}
        </div>
        <div className="mt-3 flex gap-2">
          {product.images.map((src, i) => (
            <button key={src} type="button" onClick={() => setActive(i)} aria-label={`Show image ${i + 1}`} aria-current={i === active} className={cn("relative size-16 overflow-hidden rounded-md border-2 transition", i === active ? "border-brand-600" : "border-transparent opacity-70 hover:opacity-100")}>
              <Image src={src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4 p-5 md:p-8">
        <div>
          <p className="type-eyebrow mb-2 text-brand-600">{product.brand.name}</p>
          <h2 className="type-h2 pr-10 text-2xl!">{product.name}</h2>
          <div className="mt-2 flex items-center gap-3">
            <Rating value={product.rating} count={product.reviewCount} showValue />
            <span className="text-xs text-ink-400">SKU {product.sku}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-600">{product.tagline}</p>
        </div>
        <PurchasePanel product={product} showBuyNow={false} onAdded={onClose} />
        <Link href={`/products/${product.slug}`} onClick={onClose} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900">
          View full details <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

/** Mounted once in the store layout; opened from any product card via the UI store. */
export function QuickViewModal() {
  const product = useUiStore((s) => s.quickView);
  const close = useUiStore((s) => s.closeQuickView);
  return (
    <Modal open={product !== null} onClose={close} title={product ? `Quick view: ${product.name}` : "Quick view"}>
      {product ? <QuickViewContent key={product.id} product={product} onClose={close} /> : null}
    </Modal>
  );
}
