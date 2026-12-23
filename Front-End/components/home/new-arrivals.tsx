import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { buttonStyles } from "@/components/ui/button";
import { Price } from "@/components/ui/price";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ProductSummary } from "@/types";

export function NewArrivals({ products }: { products: ProductSummary[] }) {
  const [lead, ...rest] = products;
  if (!lead) return null;

  return (
    <section className="section-y" aria-labelledby="new-arrivals-title">
      <div className="container-page">
        <div className="reveal">
          <SectionHeading eyebrow="Just landed" title="New arrivals" href="/new-arrivals" />
        </div>
        <h2 id="new-arrivals-title" className="sr-only">New arrivals</h2>
        <div className="grid gap-5 lg:grid-cols-12">
          <article className="group relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-xl bg-brand-950 p-6 text-white lg:col-span-4 lg:min-h-full">
            <Image src={lead.images[0]} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="-z-20 object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/60 to-transparent" aria-hidden />
            <span className="mb-3 w-fit rounded-sm bg-lime px-2 py-1 text-[11px] font-bold tracking-wide text-ink-950">JUST ARRIVED</span>
            <h3 className="font-display text-2xl font-bold leading-tight tracking-tight">{lead.name}</h3>
            <p className="mt-2 text-sm text-white/75">{lead.tagline}</p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <Price price={lead.price} compareAtPrice={lead.compareAtPrice} tone="inverse" size="lg" />
              <Link href={`/products/${lead.slug}`} className={buttonStyles("light", "md")}>
                Explore <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </article>
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-8">
            {rest.slice(0, 4).map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
