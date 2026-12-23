import type { Metadata } from "next";
import { ProductListing } from "@/components/products/product-listing";
import type { RawSearchParams } from "@/features/products/query";
import { imagePools, pexels } from "@/data/media";

export const metadata: Metadata = {
  title: "Best sellers",
  description: "The products our customers love most, ranked by sales across every category.",
  alternates: { canonical: "/best-sellers" },
};

export default async function BestSellersPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <ProductListing
      title="Best sellers"
      eyebrow="Most loved"
      description="Ranked by real sales. These are the products that keep selling out."
      basePath="/best-sellers"
      scope={{}}
      defaultSort="best-selling"
      searchParams={await searchParams}
      banner={{ image: pexels(imagePools.electronics[0], 1600) }}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Best sellers" }]}
    />
  );
}
