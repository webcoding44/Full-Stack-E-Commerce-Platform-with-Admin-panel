import { SectionHeading } from "@/components/ui/section-heading";
import type { ProductSummary } from "@/types";
import { BestSellerCard } from "./best-seller-card";

export function BestSellers({ products }: { products: ProductSummary[] }) {
  return (
    <section className="bg-ink-950 section-y" aria-labelledby="best-sellers-title">
      <div className="container-page">
        <div className="reveal">
          <SectionHeading eyebrow="Most loved" title="Best sellers" href="/best-sellers" tone="inverse" />
        </div>
        <h2 id="best-sellers-title" className="sr-only">Best sellers</h2>
        <ol className="scrollbar-none -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
          {products.map((p, i) => (
            <li key={p.id} className="w-[250px] shrink-0 snap-start lg:w-auto">
              <BestSellerCard product={p} rank={i + 1} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
