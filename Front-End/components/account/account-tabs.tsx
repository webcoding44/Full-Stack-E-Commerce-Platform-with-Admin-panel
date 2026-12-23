"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, Heart, MapPin, PackageOpen, Plus, Trash2 } from "lucide-react";
import { AddressFields } from "@/components/checkout/address-fields";
import { FormField } from "@/components/checkout/form-field";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { savedAddressSchema, type SavedAddressValues } from "@/lib/validations/account";
import type { CheckoutFormValues } from "@/lib/validations/checkout";
import { profileSchema, type ProfileValues } from "@/lib/validations/forms";
import { useAccountStore } from "@/store/account-store";
import { useOrdersStore } from "@/store/orders-store";
import { useWishlistStore } from "@/store/wishlist-store";

export function ProfileTab() {
  const profile = useAccountStore((s) => s.profile);
  const setProfile = useAccountStore((s) => s.setProfile);
  const [saved, setSaved] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<ProfileValues>({ resolver: zodResolver(profileSchema), defaultValues: profile });

  return (
    <form onSubmit={handleSubmit((v) => { setProfile(v); setSaved(true); window.setTimeout(() => setSaved(false), 2500); })} noValidate className="max-w-xl space-y-4">
      <FormField id="p-name" label="Full name" error={errors.fullName?.message}>{(a) => <input {...a} autoComplete="name" className="field-input" {...register("fullName")} />}</FormField>
      <FormField id="p-email" label="Email" error={errors.email?.message}>{(a) => <input {...a} type="email" autoComplete="email" className="field-input" {...register("email")} />}</FormField>
      <FormField id="p-phone" label="Phone (optional)" error={errors.phone?.message}>{(a) => <input {...a} type="tel" autoComplete="tel" className="field-input" {...register("phone")} />}</FormField>
      <div className="flex items-center gap-4">
        <Button type="submit">Save profile</Button>
        {saved ? <span role="status" className="flex items-center gap-1.5 text-sm font-medium text-emerald-700"><CircleCheck className="size-4" aria-hidden /> Saved on this device</span> : null}
      </div>
    </form>
  );
}

export function OrdersTab() {
  const orders = useOrdersStore((s) => s.orders);
  if (orders.length === 0) {
    return (
      <EmptyState icon={<PackageOpen className="size-8" />} title="No orders yet" description="Orders you place will appear here once accounts are connected to our order system.">
        <ButtonLink href="/shop" size="lg">Start shopping</ButtonLink>
      </EmptyState>
    );
  }
  return (
    <ul className="space-y-4">
      {orders.map((o) => (
        <li key={o.id} className="rounded-xl border border-ink-100 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div><p className="font-mono text-sm font-semibold">{o.id}</p><p className="text-xs text-ink-500">{formatDate(o.createdAt)}</p></div>
            <div className="flex items-center gap-3"><Badge tone="warning">Simulated · no payment</Badge><span className="font-display font-bold">{formatCurrency(o.totals.total)}</span></div>
          </div>
          <ul className="mt-4 flex gap-2 overflow-x-auto">
            {o.items.map((i) => (
              <li key={`${o.id}-${i.productId}-${i.variantLabel}`} className="relative size-14 shrink-0 overflow-hidden rounded-md bg-ink-50"><Image src={i.image} alt={i.name} fill sizes="56px" className="object-cover" /></li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

const addressDefaults: SavedAddressValues = { label: "", country: "US", city: "", region: "", line1: "", line2: "", postalCode: "" };

export function AddressesTab() {
  const addresses = useAccountStore((s) => s.addresses);
  const addAddress = useAccountStore((s) => s.addAddress);
  const removeAddress = useAccountStore((s) => s.removeAddress);
  const [adding, setAdding] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<SavedAddressValues>({ resolver: zodResolver(savedAddressSchema), defaultValues: addressDefaults });

  const onSubmit = (v: SavedAddressValues) => {
    addAddress({ ...v, line2: v.line2 || undefined });
    reset(addressDefaults);
    setAdding(false);
  };

  return (
    <div className="space-y-5">
      {addresses.length === 0 && !adding ? (
        <EmptyState icon={<MapPin className="size-8" />} title="No saved addresses" description="Save an address for quicker checkout once accounts are connected.">
          <Button size="lg" onClick={() => setAdding(true)}><Plus className="size-4" aria-hidden /> Add address</Button>
        </EmptyState>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {addresses.map((a) => (
            <li key={a.id} className="rounded-xl border border-ink-100 p-5 text-sm">
              <div className="flex items-center justify-between"><p className="font-semibold">{a.label}</p>
                <button type="button" onClick={() => removeAddress(a.id)} className="text-ink-400 hover:text-coral" aria-label={`Delete address ${a.label}`}><Trash2 className="size-4" aria-hidden /></button></div>
              <p className="mt-2 text-ink-600">{a.line1}{a.line2 ? `, ${a.line2}` : ""}<br />{a.city}, {a.region} {a.postalCode}<br />{a.country}</p>
            </li>
          ))}
        </ul>
      )}
      {addresses.length > 0 && !adding ? <Button variant="outline" onClick={() => setAdding(true)}><Plus className="size-4" aria-hidden /> Add address</Button> : null}
      {adding ? (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="max-w-2xl space-y-4 rounded-xl border border-ink-100 p-5">
          <FormField id="a-label" label="Address name" error={errors.label?.message}>{(a) => <input {...a} placeholder="Home, Office…" className="field-input" {...register("label")} />}</FormField>
          <AddressFields prefix="" register={register as never as Parameters<typeof AddressFields>[0]["register"]} errors={errors as unknown as Parameters<typeof AddressFields>[0]["errors"]} />
          <div className="flex gap-3"><Button type="submit">Save address</Button><Button type="button" variant="ghost" onClick={() => { reset(addressDefaults); setAdding(false); }}>Cancel</Button></div>
        </form>
      ) : null}
    </div>
  );
}

export function WishlistTab() {
  const count = useWishlistStore((s) => s.items.length);
  return (
    <EmptyState icon={<Heart className="size-8" />} title={count ? `${count} saved ${count === 1 ? "item" : "items"}` : "Nothing saved yet"} description="Your wishlist lives on this device until you sign in.">
      <ButtonLink href="/wishlist" size="lg">Open wishlist</ButtonLink>
    </EmptyState>
  );
}

const prefLabels = {
  orderUpdates: ["Order updates", "Shipping and delivery notifications"],
  offers: ["Offers & promotions", "Exclusive deals and discount codes"],
  newArrivals: ["New arrivals", "Be first to hear about new launches"],
} as const;

export function SettingsTab() {
  const preferences = useAccountStore((s) => s.preferences);
  const setPreference = useAccountStore((s) => s.setPreference);
  const clearOrders = useOrdersStore((s) => s.clear);
  return (
    <div className="max-w-xl space-y-6">
      <ul className="divide-y divide-ink-100 rounded-xl border border-ink-100">
        {(Object.keys(prefLabels) as Array<keyof typeof prefLabels>).map((k) => (
          <li key={k}>
            <label className="flex cursor-pointer items-center justify-between gap-4 p-4">
              <span><span className="block font-medium">{prefLabels[k][0]}</span><span className="block text-sm text-ink-500">{prefLabels[k][1]}</span></span>
              <input type="checkbox" role="switch" checked={preferences[k]} onChange={(e) => setPreference(k, e.target.checked)} className="size-5 accent-brand-600" />
            </label>
          </li>
        ))}
      </ul>
      <div className="rounded-xl border border-ink-100 p-4">
        <p className="font-medium">Local data</p>
        <p className="mt-1 text-sm text-ink-500">Cart, wishlist and these settings are stored in your browser. <Link href="/info/privacy-policy" className="font-medium text-brand-700 hover:underline">Privacy policy</Link></p>
        <Button variant="outline" size="sm" className="mt-3" onClick={clearOrders}>Clear simulated orders</Button>
      </div>
    </div>
  );
}

export type { CheckoutFormValues };
