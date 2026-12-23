import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = {
  title: "Shopping cart",
  description: "Review the items in your cart, apply a discount code and proceed to secure checkout.",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="container-page pb-14 pt-5 lg:pt-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <h1 className="type-h1 mb-8 mt-5">Shopping cart</h1>
      <CartView />
    </div>
  );
}
