import type { Metadata } from "next";
import { CircleX } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Checkout cancelled", robots: { index: false } };

export default function CheckoutCancelPage() {
  return (
    <div className="container-page flex flex-col items-center py-16 text-center">
      <span className="mb-6 flex size-20 items-center justify-center rounded-full bg-coral/10 text-coral"><CircleX className="size-10" aria-hidden /></span>
      <h1 className="type-h1">Checkout cancelled</h1>
      <p className="mt-3 max-w-md text-ink-500">No payment was taken. Your cart is saved, so you can pick up right where you left off whenever you&apos;re ready.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/checkout" size="lg">Return to checkout</ButtonLink>
        <ButtonLink href="/cart" size="lg" variant="outline">Review cart</ButtonLink>
      </div>
    </div>
  );
}
