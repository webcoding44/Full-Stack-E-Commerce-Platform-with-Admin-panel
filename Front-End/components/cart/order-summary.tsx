import { Truck } from "lucide-react";
import { commerceConfig } from "@/config/site";
import { amountToFreeShipping } from "@/features/cart/pricing";
import { formatCurrency } from "@/lib/formatters";
import type { OrderTotals } from "@/types";

function Row({ label, value, tone }: { label: string; value: string; tone?: "success" }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <dt className="text-ink-600">{label}</dt>
      <dd className={tone === "success" ? "font-semibold text-emerald-700" : "font-medium text-ink-900"}>{value}</dd>
    </div>
  );
}

export function FreeShippingProgress({ subtotal }: { subtotal: number }) {
  const remaining = amountToFreeShipping(subtotal);
  const percent = Math.min(100, (subtotal / commerceConfig.freeShippingThreshold) * 100);
  return (
    <div className="rounded-lg bg-brand-50 p-4">
      <p className="flex items-center gap-2 text-sm font-medium text-brand-900">
        <Truck className="size-4" aria-hidden />
        {remaining > 0 ? <>Add <strong>{formatCurrency(remaining)}</strong> more for free shipping</> : "You've unlocked free standard shipping!"}
      </p>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-brand-200" role="progressbar" aria-valuenow={Math.round(percent)} aria-valuemin={0} aria-valuemax={100} aria-label="Progress to free shipping">
        <div className="h-full rounded-full bg-brand-600 transition-all duration-500" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export function OrderTotalsList({ totals, couponCode }: { totals: OrderTotals; couponCode?: string | null }) {
  return (
    <dl className="space-y-3">
      <Row label="Subtotal" value={formatCurrency(totals.subtotal)} />
      {totals.discount > 0 ? <Row label={`Discount${couponCode ? ` (${couponCode})` : ""}`} value={`−${formatCurrency(totals.discount)}`} tone="success" /> : null}
      <Row label="Shipping" value={totals.shipping === 0 ? "Free" : formatCurrency(totals.shipping)} tone={totals.shipping === 0 ? "success" : undefined} />
      <Row label={`Estimated tax (${Math.round(commerceConfig.taxRate * 100)}%)`} value={formatCurrency(totals.tax)} />
      <div className="flex items-center justify-between border-t border-ink-100 pt-4">
        <dt className="font-display text-base font-semibold">Total</dt>
        <dd className="font-display text-2xl font-bold text-ink-950" aria-live="polite">{formatCurrency(totals.total)}</dd>
      </div>
      {totals.productSavings > 0 ? <p className="rounded-md bg-emerald-50 px-3 py-2 text-center text-xs font-semibold text-emerald-800">You&apos;re saving {formatCurrency(totals.productSavings + totals.discount)} on this order</p> : null}
    </dl>
  );
}
