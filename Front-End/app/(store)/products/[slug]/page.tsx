import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { BadgeCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { FrequentlyBoughtTogether } from "@/components/products/frequently-bought-together";
import { ProductGallery } from "@/components/products/product-gallery";
import { ProductDescription, ProductFaqs, ProductPolicies, ProductReviews, ProductSpecs } from "@/components/products/product-details";
import { ProductGrid } from "@/components/products/product-grid";
import { PurchasePanel } from "@/components/products/purchase-panel";
import { RecentViewTracker, RecentlyViewed } from "@/components/products/recently-viewed";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Rating } from "@/components/ui/rating";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { productRepository } from "@/services/products";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await productRepository.listSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();

  const { slug } = await params;
  const product = await productRepository.getBySlug(slug);
  if (!product) return { title: "Product not found" };
  const title = `${product.name} — ${product.brand.name}`;
  return {
    title,
    description: product.tagline + ". " + product.description.slice(0, 120),
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { type: "website", title, description: product.tagline, images: [{ url: product.images[0], alt: product.name }] },
  };
}

const quickPerks = [
  { icon: Truck, text: "Free shipping over $100" },
  { icon: RotateCcw, text: "30-day returns" },
  { icon: ShieldCheck, text: "Official warranty" },
];

export default async function ProductPage({ params }: Props) {
  await connection();

  const { slug } = await params;
  const product = await productRepository.getBySlug(slug);
  if (!product) notFound();

  const [related, together, reviews, faqs, [self]] = await Promise.all([
    productRepository.getRelated(product.id, 4),
    productRepository.getFrequentlyBoughtTogether(product.id, 2),
    productRepository.getReviews(product.id),
    productRepository.getFaqs(product.id),
    productRepository.getSummariesByIds([product.id]),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.sku,
    brand: { "@type": "Brand", name: product.brand.name },
    aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount },
    offers: {
      "@type": "Offer",
      url: `${siteConfig.url}/products/${product.slug}`,
      priceCurrency: siteConfig.currency,
      price: product.price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <div className="container-page pb-10 pt-5 lg:pt-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <RecentViewTracker productId={product.id} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: product.category.name, href: `/categories/${product.category.slug}` }, { label: product.name }]} />

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="lg:sticky lg:top-[96px] lg:self-start">
          <ProductGallery images={product.images} name={product.name} discountPercent={product.discountPercent} isNew={product.isNew} />
        </div>

        <div>
          <Link href={`/categories/${product.category.slug}`} className="type-eyebrow text-brand-600 hover:text-brand-800">{product.brand.name}</Link>
          <h1 className="type-h1 mt-2.5 text-3xl! sm:text-4xl!">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <a href="#reviews" className="flex items-center gap-2 hover:underline">
              <Rating value={product.rating} count={product.reviewCount} size={16} showValue />
            </a>
            <span className="text-ink-300" aria-hidden>|</span>
            <span className="text-ink-500">SKU: <span className="font-medium text-ink-800">{product.sku}</span></span>
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-600">{product.tagline}</p>

          <hr className="my-6 border-ink-100" />
          <PurchasePanel product={product} />

          <ul className="mt-6 grid gap-2 rounded-xl bg-ink-50 p-4 sm:grid-cols-3">
            {quickPerks.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2 text-xs font-semibold text-ink-700"><Icon className="size-4 text-brand-600" aria-hidden /> {text}</li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-2 text-xs text-ink-500"><BadgeCheck className="size-4 text-mint" aria-hidden /> Sold and shipped by {siteConfig.name}. Genuine product guarantee.</p>
        </div>
      </div>

      <nav aria-label="Product sections" className="sticky top-[68px] z-30 mt-14 overflow-x-auto border-b border-ink-100 bg-white/95 backdrop-blur max-md:top-[116px]">
        <ul className="flex gap-1 text-sm font-semibold">
          {[["description", "Overview"], ["specs", "Specifications"], ["shipping", "Shipping & returns"], ["reviews", "Reviews"], ["faq", "FAQ"]].map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className="block whitespace-nowrap px-4 py-3.5 text-ink-600 transition hover:text-brand-700">{label}</a></li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 space-y-14">
        <ProductDescription product={product} />
        <ProductSpecs product={product} />
        <ProductPolicies />
        <ProductReviews product={product} reviews={reviews} />
        <ProductFaqs faqs={faqs} />
      </div>

      {together.length > 0 ? (
        <div className="mt-14">
          <FrequentlyBoughtTogether items={[self, ...together]} />
        </div>
      ) : null}

      {related.length > 0 ? (
        <section className="section-y pb-0 lg:pb-0" aria-labelledby="related-title">
          <SectionHeading title="Similar products" href={`/categories/${product.category.slug}`} linkLabel={`More ${product.category.name}`} />
          <h2 id="related-title" className="sr-only">Similar products</h2>
          <ProductGrid products={related} />
        </section>
      ) : null}

      <RecentlyViewed excludeId={product.id} />
    </div>
  );
}
