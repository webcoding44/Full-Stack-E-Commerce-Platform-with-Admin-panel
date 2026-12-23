import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/checkout-view";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = { title: "Secure checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="container-page pb-14 pt-5 lg:pt-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
      <h1 className="type-h1 mb-8 mt-5">Checkout</h1>
      <CheckoutView />
    </div>
  );
}
