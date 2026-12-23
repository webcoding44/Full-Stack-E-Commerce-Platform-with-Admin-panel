"use client";

import type { UseFormReturn } from "react-hook-form";
import { CircleAlert, Lock, ShieldCheck } from "lucide-react";
import type { CheckoutFormValues } from "@/lib/validations/checkout";
import { AddressFields } from "./address-fields";

export function PaymentPanel({ form }: { form: UseFormReturn<CheckoutFormValues> }) {
  const { register, watch, formState } = form;
  const sameBilling = watch("billingSameAsShipping");

  return (
    <div className="space-y-6">
      <div role="note" className="flex gap-3 rounded-lg border border-amber/50 bg-amber/10 p-4 text-sm text-amber-950">
        <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
        <div>
          <p className="font-semibold">Checkout is running in demo mode</p>
          <p className="mt-1 leading-relaxed">This preview does not process payments. You can simulate an order to preview the confirmation flow — no card is charged and no real order is placed.</p>
        </div>
      </div>

      <div className="rounded-lg border border-ink-200 bg-ink-50 p-4 text-sm text-ink-700">
        No payment method is connected. This step only simulates placing an order.
      </div>

      <ul className="grid gap-3 text-sm text-ink-600 sm:grid-cols-2">
        <li className="flex items-start gap-2.5"><Lock className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden /> Card numbers and CVV are never stored by Lumora.</li>
        <li className="flex items-start gap-2.5"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden /> Simulated orders are saved only in this browser.</li>
      </ul>

      <div className="border-t border-ink-100 pt-5">
        <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-ink-900">
          <input type="checkbox" className="size-4 rounded accent-brand-600" {...register("billingSameAsShipping")} />
          Billing address is the same as shipping address
        </label>
        {!sameBilling ? (
          <div className="mt-5">
            <p className="mb-3 font-semibold">Billing address</p>
            <AddressFields prefix="billing" register={register} errors={formState.errors} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
