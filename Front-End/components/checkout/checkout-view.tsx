"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, CircleAlert, Lock, ShoppingBag } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { shippingMethods } from "@/config/site";
import { calculateTotals } from "@/features/cart/pricing";
import { useHydrated } from "@/hooks/use-hydrated";
import { formatCurrency } from "@/lib/formatters";
import { checkoutFormSchema, countries, type CheckoutFormValues } from "@/lib/validations/checkout";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useOrdersStore } from "@/store/orders-store";
import type { Order } from "@/types";
import { AddressFields } from "./address-fields";
import { CheckoutSummary } from "./checkout-summary";
import { FormField } from "./form-field";
import { PaymentPanel } from "./payment-panel";
import { StepCard } from "./step-card";

const STEP_FIELDS: Record<number, Array<keyof CheckoutFormValues>> = {
  1: ["fullName", "email", "phone"],
  2: ["country", "city", "region", "line1", "line2", "postalCode"],
  3: ["shippingMethod"],
};

const defaults: CheckoutFormValues = {
  fullName: "", email: "", phone: "", country: "US", city: "", region: "", line1: "", line2: "", postalCode: "",
  shippingMethod: "standard", billingSameAsShipping: true, billingCountry: "US", billingCity: "", billingRegion: "", billingLine1: "", billingPostalCode: "",
};

export function CheckoutView() {
  const router = useRouter();
  const hydrated = useHydrated();
  const items = useCartStore((s) => s.items);
  const couponCode = useCartStore((s) => s.couponCode);
  const clearCart = useCartStore((s) => s.clear);
  const addOrder = useOrdersStore((s) => s.addOrder);

  const [step, setStep] = useState(1);

  const form = useForm<CheckoutFormValues>({ resolver: zodResolver(checkoutFormSchema), mode: "onTouched", defaultValues: defaults });
  const { register, handleSubmit, trigger, watch, getValues, formState: { errors, isSubmitting } } = form;
  const method = watch("shippingMethod");

  const totals = useMemo(() => calculateTotals(items, { couponCode, shippingMethod: method }), [items, couponCode, method]);
  const standardShipping = useMemo(() => calculateTotals(items, { couponCode, shippingMethod: "standard" }).shipping, [items, couponCode]);

  if (!hydrated) {
    return <div className="skeleton h-96 rounded-xl" aria-busy="true" aria-label="Loading checkout" />;
  }

  if (items.length === 0) {
    return (
      <EmptyState icon={<ShoppingBag className="size-8" />} title="Your cart is empty" description="Add a few products to your cart before heading to checkout.">
        <ButtonLink href="/shop" size="lg">Browse products</ButtonLink>
      </EmptyState>
    );
  }

  const unavailable = items.filter((i) => i.maxQuantity <= 0);
  const goNext = async (from: number) => {
    if (await trigger(STEP_FIELDS[from])) setStep(from + 1);
  };

  const onInvalid = (errs: FieldErrors<CheckoutFormValues>) => {
    if (errs.fullName || errs.email || errs.phone) setStep(1);
    else if (errs.country || errs.city || errs.region || errs.line1 || errs.postalCode) setStep(2);
  };

  const onSubmit = (values: CheckoutFormValues) => {
    const shippingAddress = { line1: values.line1, line2: values.line2 || undefined, city: values.city, region: values.region, postalCode: values.postalCode, country: values.country };

    // Demo checkout is stored locally; no payment is processed or sent to a server.
    const { couponError: _ignored, ...cleanTotals } = totals;
    void _ignored;
    const order: Order = {
      id: `SIM-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      customer: { fullName: values.fullName, email: values.email, phone: values.phone },
      shippingAddress,
      billingAddress: values.billingSameAsShipping ? undefined : { line1: values.billingLine1, city: values.billingCity, region: values.billingRegion, postalCode: values.billingPostalCode, country: values.billingCountry },
      shippingMethod: values.shippingMethod,
      items: items.map((i) => ({ productId: i.productId, name: i.name, image: i.image, unitPrice: i.unitPrice, quantity: i.quantity, variantLabel: i.variantLabel })),
      totals: cleanTotals,
      payment: { provider: "demo", status: "simulated" },
    };
    addOrder(order);
    clearCart();
    router.push(`/checkout/success?demo=${encodeURIComponent(order.id)}`);
  };

  const state = (n: number) => (step === n ? "active" : step > n ? "done" : "locked");
  const v = getValues();
  const methodInfo = shippingMethods.find((m) => m.id === method);
  const countryName = countries.find((c) => c.code === v.country)?.name;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_400px]">
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && step < 4 && (e.target as HTMLElement).tagName === "INPUT") {
            e.preventDefault();
            void goNext(step);
          }
        }}
        noValidate
        className="space-y-4"
        aria-label="Checkout"
      >
        {unavailable.length > 0 ? (
          <div role="alert" className="flex gap-3 rounded-lg border border-coral/30 bg-coral/10 p-4 text-sm font-medium text-coral">
            <CircleAlert className="size-5 shrink-0" aria-hidden />
            <p>{unavailable.map((i) => i.name).join(", ")} {unavailable.length > 1 ? "are" : "is"} out of stock. <Link href="/cart" className="underline">Update your cart</Link> to continue.</p>
          </div>
        ) : null}

        <StepCard number={1} title="Customer information" state={state(1)} summary={`${v.fullName} · ${v.email}`} onEdit={() => setStep(1)}>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField id="fullName" label="Full name" error={errors.fullName?.message} className="sm:col-span-2">
              {(a) => <input {...a} autoComplete="name" className="field-input" {...register("fullName")} />}
            </FormField>
            <FormField id="email" label="Email" error={errors.email?.message} hint="We'll send your order confirmation here.">
              {(a) => <input {...a} type="email" autoComplete="email" inputMode="email" className="field-input" {...register("email")} />}
            </FormField>
            <FormField id="phone" label="Phone number" error={errors.phone?.message} hint="For delivery updates only.">
              {(a) => <input {...a} type="tel" autoComplete="tel" inputMode="tel" className="field-input" {...register("phone")} />}
            </FormField>
          </div>
          <Button type="button" size="lg" className="mt-6 w-full sm:w-auto" onClick={() => goNext(1)}>Continue to shipping</Button>
        </StepCard>

        <StepCard number={2} title="Shipping address" state={state(2)} summary={`${v.line1}, ${v.city}${countryName ? `, ${countryName}` : ""}`} onEdit={() => setStep(2)}>
          <AddressFields prefix="" register={register} errors={errors} />
          <Button type="button" size="lg" className="mt-6 w-full sm:w-auto" onClick={() => goNext(2)}>Continue to shipping method</Button>
        </StepCard>

        <StepCard number={3} title="Shipping method" state={state(3)} summary={methodInfo ? `${methodInfo.label} · ${totals.shipping === 0 ? "Free" : formatCurrency(totals.shipping)}` : undefined} onEdit={() => setStep(3)}>
          <fieldset>
            <legend className="sr-only">Choose a shipping method</legend>
            <div className="space-y-3">
              {shippingMethods.map((m) => {
                const price = m.id === "standard" ? standardShipping : m.price;
                return (
                  <label key={m.id} className={cn("flex cursor-pointer items-center gap-4 rounded-lg border-2 p-4 transition has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50/40", "border-ink-200 hover:border-ink-300")}>
                    <input type="radio" value={m.id} className="size-4 accent-brand-600" {...register("shippingMethod")} />
                    <span className="flex-1">
                      <span className="block font-semibold text-ink-900">{m.label}</span>
                      <span className="block text-sm text-ink-500">{m.description}</span>
                    </span>
                    <span className="font-display font-bold">{price === 0 ? "Free" : formatCurrency(price)}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <Button type="button" size="lg" className="mt-6 w-full sm:w-auto" onClick={() => goNext(3)}>Continue to payment</Button>
        </StepCard>

        <StepCard number={4} title="Payment" state={state(4)}>
          <PaymentPanel form={form} />

          <div className="mt-6 rounded-lg bg-ink-50 p-4 text-sm text-ink-600">
            <p className="font-semibold text-ink-900">Review</p>
            <p className="mt-1">{v.fullName} · {v.email}</p>
            <p>{v.line1}, {v.city}, {v.region} {v.postalCode}</p>
            <p>{methodInfo?.label} · {formatCurrency(totals.total)} total</p>
          </div>

          <Button type="submit" size="lg" className="mt-6 w-full" loading={isSubmitting} disabled={unavailable.length > 0}>
            <Lock className="size-4" aria-hidden />
            Simulate order (no payment)
          </Button>
          <p className="mt-3 text-center text-xs text-ink-500">
            Simulation only — no card is charged and no real order is placed.
          </p>
        </StepCard>

        <Link href="/cart" className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-brand-700 hover:text-brand-900"><ArrowLeft className="size-4" aria-hidden /> Return to cart</Link>
      </form>

      <CheckoutSummary items={items} totals={totals} couponCode={couponCode} />
    </div>
  );
}
