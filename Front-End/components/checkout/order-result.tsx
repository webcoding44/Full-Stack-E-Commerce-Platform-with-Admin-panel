"use client";

import Image from "next/image";
import { FlaskConical } from "lucide-react";
import { OrderTotalsList } from "@/components/cart/order-summary";
import { ButtonLink } from "@/components/ui/button";
import { useHydrated } from "@/hooks/use-hydrated";
import { formatCurrency } from "@/lib/formatters";
import { useCartStore } from "@/store/cart-store";
import { useOrdersStore } from "@/store/orders-store";

export function SimulatedOrderSummary({ orderId }: { orderId: string }) {
  const hydrated = useHydrated();
  const order = useOrdersStore((s) => s.orders.find((o) => o.id === orderId));
  if (!hydrated) return <div className="skeleton h-64 rounded-xl" aria-busy="true" />;

  if (!order) {
    return <p className="rounded-xl border border-ink-100 p-6 text-center text-sm text-ink-500">We couldn&apos;t find this simulated order on this device.</p>;
  }

  return (
    <div className="space-y-6 text-left">
      <div role="note" className="flex gap-3 rounded-lg border border-amber/50 bg-amber/10 p-4 text-sm text-amber-950">
        <FlaskConical className="mt-0.5 size-5 shrink-0" aria-hidden />
        <p><strong>This was a simulation.</strong> No payment was taken and no real order was placed.</p>
      </div>
      <div className="surface-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-ink-500">Simulated order</p>
          <p className="font-mono text-sm font-semibold">{order.id}</p>
        </div>
        <ul className="mt-5 divide-y divide-ink-100">
          {order.items.map((i) => (
            <li key={`${i.productId}-${i.variantLabel}`} className="flex items-center gap-3 py-3">
              <span className="relative size-14 shrink-0 overflow-hidden rounded-md bg-ink-50"><Image src={i.image} alt="" fill sizes="56px" className="object-cover" /></span>
              <span className="min-w-0 flex-1 text-sm"><span className="line-clamp-1 font-medium">{i.name}</span><span className="text-ink-500">{[i.variantLabel, `Qty ${i.quantity}`].filter(Boolean).join(" · ")}</span></span>
              <span className="text-sm font-semibold">{formatCurrency(i.unitPrice * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-ink-100 pt-4"><OrderTotalsList totals={order.totals} /></div>
        <p className="mt-4 text-xs text-ink-500">Ship to: {order.shippingAddress.line1}, {order.shippingAddress.city}, {order.shippingAddress.region} {order.shippingAddress.postalCode}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <ButtonLink href="/shop" size="lg">Continue shopping</ButtonLink>
        <ButtonLink href="/account" size="lg" variant="outline">View in account</ButtonLink>
      </div>
    </div>
  );
}
