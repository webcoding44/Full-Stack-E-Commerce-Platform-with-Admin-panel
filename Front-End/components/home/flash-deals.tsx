import { Zap } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ProductSummary } from "@/types";
import { DealCountdown } from "./deal-countdown";

export function FlashDeals({ products }: { products: ProductSummary[] }) {
  return (
    <section className="bg-brand-50/70 section-y" aria-labelledby="flash-deals-title">
      <div className="container-page">
        <div className="reveal">
          <SectionHeading eyebrow="Today only" title="Flash deals" href="/deals" linkLabel="View all deals">
            <DealCountdown />
          </SectionHeading>
        </div>
        <h2 id="flash-deals-title" className="sr-only">Flash deals</h2>
        <ul className="scrollbar-none -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:gap-5 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {products.map((p) => (
            <li key={p.id} className="w-[220px] shrink-0 snap-start sm:w-[250px] lg:w-auto">
              <ProductCard product={p} variant="deal" />
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-center gap-2 text-xs text-ink-500">
          <Zap className="size-3.5 text-amber" aria-hidden /> Prices reset daily at 00:00 UTC while stock lasts.
        </p>
      </div>
    </section>
  );
}
