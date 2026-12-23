import type { Metadata } from "next";
import { ProductListing } from "@/components/products/product-listing";
import type { RawSearchParams } from "@/features/products/query";
import { imagePools, pexels } from "@/data/media";

export const metadata: Metadata = {
  title: "Deals & promotions",
  description: "Save on electronics, fashion, home and more with Lumora's daily deals and limited-time promotions.",
  alternates: { canonical: "/deals" },
};

export default async function DealsPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <ProductListing
      title="Deals & promotions"
      eyebrow="Limited-time offers"
      description="Reduced prices across every category. Stock is limited — when it's gone, it's gone."
      basePath="/deals"
      scope={{ onSale: true }}
      searchParams={await searchParams}
      banner={{ image: pexels(imagePools.shoes[2], 1600) }}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Deals" }]}
    />
  );
}
