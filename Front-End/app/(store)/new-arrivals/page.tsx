import type { Metadata } from "next";
import { ProductListing } from "@/components/products/product-listing";
import type { RawSearchParams } from "@/features/products/query";
import { imagePools, pexels } from "@/data/media";

export const metadata: Metadata = {
  title: "New arrivals",
  description: "The latest products to land at Lumora — fresh launches across every category.",
  alternates: { canonical: "/new-arrivals" },
};

export default async function NewArrivalsPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <ProductListing
      title="New arrivals"
      eyebrow="Just landed"
      description="Products added in the last 30 days — be the first to try what's new."
      basePath="/new-arrivals"
      scope={{ newOnly: true }}
      defaultSort="newest"
      searchParams={await searchParams}
      banner={{ image: pexels(imagePools.smartphones[0], 1600) }}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "New arrivals" }]}
    />
  );
}
