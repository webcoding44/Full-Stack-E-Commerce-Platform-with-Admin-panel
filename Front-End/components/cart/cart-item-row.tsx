"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, CircleAlert, Trash2 } from "lucide-react";
import { Price } from "@/components/ui/price";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { formatCurrency } from "@/lib/formatters";
import { useCartStore } from "@/store/cart-store";
import { useUiStore } from "@/store/ui-store";
import type { CartItem } from "@/types";

export function CartItemRow({ item }: { item: CartItem }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const saveForLater = useCartStore((s) => s.saveForLater);
  const pushToast = useUiStore((s) => s.pushToast);
  const unavailable = item.maxQuantity <= 0;

  const change = (qty: number) => {
    if (qty >= item.maxQuantity && item.quantity !== qty && qty === item.maxQuantity) {
      pushToast({ tone: "info", title: "Maximum quantity", description: `Only ${item.maxQuantity} available for ${item.name}.` });
    }
    updateQuantity(item.key, qty);
  };

  return (
    <li className="flex gap-4 py-6 first:pt-0 sm:gap-6">
      <Link href={`/products/${item.slug}`} className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-ink-50 sm:size-32">
        <Image src={item.image} alt={item.name} fill sizes="128px" className={unavailable ? "object-cover opacity-50 grayscale" : "object-cover"} />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">{item.brandName}</p>
            <h3 className="mt-0.5 font-semibold leading-snug text-ink-900"><Link href={`/products/${item.slug}`} className="hover:text-brand-700">{item.name}</Link></h3>
            {item.variantLabel ? <p className="mt-1 text-sm text-ink-500">{item.variantLabel}</p> : null}
          </div>
          <p className="shrink-0 font-display text-lg font-bold" aria-label={`Line total ${formatCurrency(item.unitPrice * item.quantity)}`}>{formatCurrency(item.unitPrice * item.quantity)}</p>
        </div>

        {unavailable ? (
          <p role="alert" className="mt-2 flex items-center gap-1.5 text-sm font-medium text-coral"><CircleAlert className="size-4" aria-hidden /> Out of stock — remove or save it for later to continue.</p>
        ) : (
          <div className="mt-2 text-sm text-ink-500"><Price price={item.unitPrice} compareAtPrice={item.compareAtPrice} size="sm" /> each</div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4">
          {!unavailable ? <QuantitySelector value={item.quantity} max={item.maxQuantity} onChange={change} size="sm" label={`Quantity for ${item.name}`} /> : null}
          <button type="button" onClick={() => saveForLater(item.key)} className="flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-brand-700">
            <Bookmark className="size-4" aria-hidden /> Save for later
          </button>
          <button type="button" onClick={() => removeItem(item.key)} className="flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-coral" aria-label={`Remove ${item.name} from cart`}>
            <Trash2 className="size-4" aria-hidden /> Remove
          </button>
        </div>
      </div>
    </li>
  );
}
