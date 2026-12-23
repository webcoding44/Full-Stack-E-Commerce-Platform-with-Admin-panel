"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Lock, ShoppingBag } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { calculateTotals } from "@/features/cart/pricing";
import { useHydrated } from "@/hooks/use-hydrated";
import { formatCurrency } from "@/lib/formatters";
import { useCartStore } from "@/store/cart-store";
import { CartItemRow } from "./cart-item-row";
import { CouponForm } from "./coupon-form";
import { FreeShippingProgress, OrderTotalsList } from "./order-summary";

function CartSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]" aria-busy="true" aria-label="Loading your cart">
      <div className="space-y-6">
        {[0, 1].map((i) => (
          <div key={i} className="flex gap-5">
            <div className="skeleton size-28 rounded-lg" />
            <div className="flex-1 space-y-3"><div className="skeleton h-5 w-2/3 rounded" /><div className="skeleton h-4 w-1/3 rounded" /><div className="skeleton h-9 w-32 rounded" /></div>
          </div>
        ))}
      </div>
      <div className="skeleton h-80 rounded-xl" />
    </div>
  );
}

export function CartView() {
  const hydrated = useHydrated();
  const items = useCartStore((s) => s.items);
  const saved = useCartStore((s) => s.saved);
  const couponCode = useCartStore((s) => s.couponCode);
  const moveToCart = useCartStore((s) => s.moveToCart);
  const removeSaved = useCartStore((s) => s.removeSaved);
  const clear = useCartStore((s) => s.clear);

  const totals = useMemo(() => calculateTotals(items, { couponCode }), [items, couponCode]);

  if (!hydrated) return <CartSkeleton />;

  const hasUnavailable = items.some((i) => i.maxQuantity <= 0);
  const count = items.reduce((n, i) => n + i.quantity, 0);

  const savedSection =
    saved.length > 0 ? (
      <section aria-labelledby="saved-title" className="mt-12">
        <h2 id="saved-title" className="type-h3 text-xl!">Saved for later ({saved.length})</h2>
        <ul className="mt-4 divide-y divide-ink-100 rounded-xl border border-ink-100">
          {saved.map((item) => (
            <li key={item.key} className="flex items-center gap-4 p-4">
              <Link href={`/products/${item.slug}`} className="relative size-16 shrink-0 overflow-hidden rounded-md bg-ink-50"><Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" /></Link>
              <div className="min-w-0 flex-1">
                <Link href={`/products/${item.slug}`} className="line-clamp-1 text-sm font-semibold hover:text-brand-700">{item.name}</Link>
                <p className="text-xs text-ink-500">{[item.variantLabel, formatCurrency(item.unitPrice)].filter(Boolean).join(" · ")}</p>
              </div>
              <Button size="sm" variant="soft" onClick={() => moveToCart(item.key)} disabled={item.maxQuantity <= 0}>{item.maxQuantity <= 0 ? "Out of stock" : "Move to cart"}</Button>
              <button type="button" onClick={() => removeSaved(item.key)} className="text-xs font-medium text-ink-500 hover:text-coral" aria-label={`Remove ${item.name} from saved items`}>Remove</button>
            </li>
          ))}
        </ul>
      </section>
    ) : null;

  if (items.length === 0) {
    return (
      <>
        <EmptyState icon={<ShoppingBag className="size-8" />} title="Your cart is empty" description="Looks like you haven't added anything yet. Explore our best sellers and today's deals to get started.">
          <ButtonLink href="/shop" size="lg">Start shopping</ButtonLink>
          <ButtonLink href="/deals" size="lg" variant="outline">View deals</ButtonLink>
        </EmptyState>
        {savedSection}
      </>
    );
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_390px]">
      <div>
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-ink-500">{count} {count === 1 ? "item" : "items"} in your cart</p>
          <button type="button" onClick={clear} className="text-sm font-medium text-ink-500 hover:text-coral">Clear cart</button>
        </div>
        <ul className="divide-y divide-ink-100">
          {items.map((item) => <CartItemRow key={item.key} item={item} />)}
        </ul>
        <Link href="/shop" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"><ArrowLeft className="size-4" aria-hidden /> Continue shopping</Link>
        {savedSection}
      </div>

      <aside aria-labelledby="summary-title" className="surface-card space-y-5 p-6 lg:sticky lg:top-[96px]">
        <h2 id="summary-title" className="type-h3 text-xl!">Order summary</h2>
        <FreeShippingProgress subtotal={totals.subtotal} />
        <CouponForm couponError={totals.couponError} />
        <OrderTotalsList totals={totals} couponCode={couponCode} />
        {hasUnavailable ? <p role="alert" className="rounded-md bg-coral/10 px-3 py-2 text-sm font-medium text-coral">Remove out-of-stock items to continue to checkout.</p> : null}
        <ButtonLink href="/checkout" size="lg" className={`w-full ${hasUnavailable ? "pointer-events-none opacity-50" : ""}`} aria-disabled={hasUnavailable}>
          <Lock className="size-4" aria-hidden /> Proceed to checkout
        </ButtonLink>
        <p className="text-center text-xs text-ink-500">Shipping options are chosen at checkout. Taxes are estimated.</p>
      </aside>
    </div>
  );
}
