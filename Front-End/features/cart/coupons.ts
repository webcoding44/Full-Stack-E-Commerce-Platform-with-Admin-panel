/**
 * Demo coupons. In production, coupon validation MUST run on the server
 * (the checkout API re-validates every code independently of the client).
 */
export type Coupon =
  | { code: string; type: "percent"; value: number; description: string; minSubtotal?: number }
  | { code: string; type: "fixed"; value: number; description: string; minSubtotal?: number }
  | { code: string; type: "free_shipping"; description: string; minSubtotal?: number };

const COUPONS: Coupon[] = [
  { code: "WELCOME10", type: "percent", value: 10, description: "10% off your order" },
  { code: "SAVE25", type: "fixed", value: 25, minSubtotal: 200, description: "$25 off orders over $200" },
  { code: "FREESHIP", type: "free_shipping", description: "Free standard shipping" },
];

export type CouponResult = { ok: true; coupon: Coupon } | { ok: false; reason: string };

export function validateCoupon(rawCode: string, subtotal: number): CouponResult {
  const code = rawCode.trim().toUpperCase();
  if (!code) return { ok: false, reason: "Enter a discount code." };
  const coupon = COUPONS.find((c) => c.code === code);
  if (!coupon) return { ok: false, reason: "That code isn't valid or has expired." };
  if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
    return { ok: false, reason: `This code requires a minimum spend of $${coupon.minSubtotal}.` };
  }
  return { ok: true, coupon };
}
