import Image from "next/image";
import { Lock } from "lucide-react";
import { OrderTotalsList } from "@/components/cart/order-summary";
import { formatCurrency } from "@/lib/formatters";
import type { CartItem, OrderTotals } from "@/types";

export function CheckoutSummary({ items, totals, couponCode }: { items: CartItem[]; totals: OrderTotals; couponCode: string | null }) {
  return (
    <aside aria-labelledby="checkout-summary-title" className="surface-card p-6 lg:sticky lg:top-[96px]">
      <h2 id="checkout-summary-title" className="type-h3 text-xl!">Order summary</h2>
      <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
        {items.map((item) => (
          <li key={item.key} className="flex items-center gap-3">
            <span className="relative size-16 shrink-0 overflow-hidden rounded-md bg-ink-50">
              <Image src={item.image} alt="" fill sizes="64px" className="object-cover" />
              <span className="absolute -right-0 -top-0 flex size-5 items-center justify-center rounded-bl-md bg-ink-900 text-[11px] font-bold text-white">{item.quantity}</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="line-clamp-1 block text-sm font-medium text-ink-900">{item.name}</span>
              {item.variantLabel ? <span className="block text-xs text-ink-500">{item.variantLabel}</span> : null}
            </span>
            <span className="text-sm font-semibold">{formatCurrency(item.unitPrice * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 border-t border-ink-100 pt-5">
        <OrderTotalsList totals={totals} couponCode={couponCode} />
      </div>
      <p className="mt-5 flex items-center justify-center gap-2 text-xs text-ink-500"><Lock className="size-3.5" aria-hidden /> Secure, encrypted checkout</p>
    </aside>
  );
}
