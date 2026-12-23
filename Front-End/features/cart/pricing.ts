import { commerceConfig, shippingMethods } from "@/config/site";
import { round2 } from "@/lib/utils";
import type { OrderTotals, ShippingMethodId } from "@/types";
import { validateCoupon } from "./coupons";

export interface PricedLine {
  unitPrice: number;
  compareAtPrice?: number;
  quantity: number;
}

/**
 * Single source of truth for order maths — used by the cart, checkout and the checkout API.
 */
export function calculateTotals(
  lines: PricedLine[],
  options: { couponCode?: string | null; shippingMethod?: ShippingMethodId } = {},
): OrderTotals & { couponError?: string } {
  const subtotal = round2(lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0));
  const productSavings = round2(
    lines.reduce((sum, l) => sum + (l.compareAtPrice && l.compareAtPrice > l.unitPrice ? (l.compareAtPrice - l.unitPrice) * l.quantity : 0), 0),
  );

  let discount = 0;
  let freeShippingCoupon = false;
  let couponError: string | undefined;

  if (options.couponCode) {
    const result = validateCoupon(options.couponCode, subtotal);
    if (result.ok) {
      if (result.coupon.type === "percent") discount = round2((subtotal * result.coupon.value) / 100);
      if (result.coupon.type === "fixed") discount = Math.min(result.coupon.value, subtotal);
      if (result.coupon.type === "free_shipping") freeShippingCoupon = true;
    } else {
      couponError = result.reason;
    }
  }

  const method = shippingMethods.find((m) => m.id === (options.shippingMethod ?? "standard")) ?? shippingMethods[0];
  const discounted = round2(subtotal - discount);
  let shipping = method.price;
  if (lines.length === 0) shipping = 0;
  else if (method.id === "standard" && (discounted >= commerceConfig.freeShippingThreshold || freeShippingCoupon)) shipping = 0;

  const tax = round2(discounted * commerceConfig.taxRate);
  const total = round2(discounted + shipping + tax);
  return { subtotal, productSavings, discount, shipping, tax, total, couponError };
}

export function amountToFreeShipping(subtotal: number): number {
  return Math.max(0, round2(commerceConfig.freeShippingThreshold - subtotal));
}
