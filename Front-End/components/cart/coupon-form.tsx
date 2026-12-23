"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, TicketPercent, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { couponSchema, type CouponValues } from "@/lib/validations/forms";
import { useCartStore } from "@/store/cart-store";

export function CouponForm({ couponError }: { couponError?: string }) {
  const couponCode = useCartStore((s) => s.couponCode);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const removeCoupon = useCartStore((s) => s.removeCoupon);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CouponValues>({ resolver: zodResolver(couponSchema), defaultValues: { code: "" } });

  const onSubmit = ({ code }: CouponValues) => {
    const result = applyCoupon(code);
    if (result.ok) {
      setServerError(null);
      reset();
    } else {
      setServerError(result.reason);
    }
  };

  if (couponCode) {
    return (
      <div>
        <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-emerald-800"><CircleCheck className="size-4" aria-hidden /> {couponCode} applied</p>
          <button type="button" onClick={removeCoupon} className="flex items-center gap-1 rounded text-xs font-semibold text-emerald-800 hover:underline" aria-label={`Remove code ${couponCode}`}>
            <X className="size-3.5" aria-hidden /> Remove
          </button>
        </div>
        {couponError ? <p role="alert" className="field-error">{couponError}</p> : null}
      </div>
    );
  }

  const error = errors.code?.message ?? serverError;
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label htmlFor="coupon-code" className="field-label flex items-center gap-1.5"><TicketPercent className="size-4 text-brand-600" aria-hidden /> Discount code</label>
      <div className="flex gap-2">
        <input id="coupon-code" autoComplete="off" placeholder="Enter code" aria-invalid={error ? "true" : "false"} aria-describedby="coupon-error" className="field-input uppercase placeholder:normal-case" {...register("code", { onChange: () => setServerError(null) })} />
        <Button type="submit" variant="dark">Apply</Button>
      </div>
      <p id="coupon-error" role={error ? "alert" : undefined} className={error ? "field-error" : "mt-1.5 text-xs text-ink-400"}>
        {error ?? "Try WELCOME10, FREESHIP or SAVE25 (orders over $200)."}
      </p>
    </form>
  );
}
