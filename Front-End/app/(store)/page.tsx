import type { Metadata } from "next";
import { connection } from "next/server";
import { BestSellers } from "@/components/home/best-sellers";
import { CategoryStrip } from "@/components/home/category-strip";
import { FlashDeals } from "@/components/home/flash-deals";
import { HeroSlider } from "@/components/home/hero-slider";
import { NewArrivals } from "@/components/home/new-arrivals";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { Testimonials } from "@/components/home/testimonials";
import { TrustBenefits } from "@/components/home/trust-benefits";
import { siteConfig } from "@/config/site";
import { heroSlides } from "@/data/content";
import { categoryRepository, productRepository } from "@/services/products";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — Premium electronics, fashion, home & more` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  await connection();

  const [categories, deals, arrivals, bestSellers] = await Promise.all([
    categoryRepository.list(),
    productRepository.getDeals(8),
    productRepository.getNewArrivals(5),
    productRepository.getBestSellers(5),
  ]);

  return (
    <>
      <h1 className="sr-only">{siteConfig.name} — premium multi-category online store</h1>
      <div className="container-page pt-4 lg:pt-6">
        <HeroSlider slides={heroSlides} />
      </div>
      <CategoryStrip categories={categories} />
      <FlashDeals products={deals} />
      <NewArrivals products={arrivals} />
      <BestSellers products={bestSellers} />
      <TrustBenefits />
      <Testimonials />
      <NewsletterSection />
    </>
  );
}
