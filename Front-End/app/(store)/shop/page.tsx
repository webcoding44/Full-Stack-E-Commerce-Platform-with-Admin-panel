import type { Metadata } from "next";
import { ProductListing } from "@/components/products/product-listing";
import type { RawSearchParams } from "@/features/products/query";

export const metadata: Metadata = {
  title: "Shop all products",
  description: "Browse the full Lumora catalogue and filter by brand, price, rating, colour and more.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <ProductListing
      title="Shop all products"
      eyebrow="Entire catalogue"
      description="Everything in the store, in one place. Narrow it down with filters or jump into a category for specialised options."
      basePath="/shop"
      scope={{}}
      searchParams={await searchParams}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
    />
  );
}
