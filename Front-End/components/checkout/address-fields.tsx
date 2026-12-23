"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { countries, type CheckoutFormValues } from "@/lib/validations/checkout";
import { FormField } from "./form-field";

type Prefix = "" | "billing";

const key = (prefix: Prefix, name: "Country" | "City" | "Region" | "Line1" | "PostalCode"): keyof CheckoutFormValues => {
  const base = { Country: "country", City: "city", Region: "region", Line1: "line1", PostalCode: "postalCode" }[name];
  return (prefix ? `billing${name}` : base) as keyof CheckoutFormValues;
};

interface AddressFieldsProps {
  prefix: Prefix;
  register: UseFormRegister<CheckoutFormValues>;
  errors: FieldErrors<CheckoutFormValues>;
}

/** Shared by the shipping and (optional) billing address sections. */
export function AddressFields({ prefix, register, errors }: AddressFieldsProps) {
  const id = (n: string) => `${prefix || "ship"}-${n}`;
  const err = (n: Parameters<typeof key>[1]) => errors[key(prefix, n)]?.message as string | undefined;
  const ac = prefix ? "billing " : "shipping ";

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormField id={id("country")} label="Country" error={err("Country")} className="sm:col-span-2">
        {(a) => (
          <select {...a} autoComplete={`${ac}country`} className="field-input" {...register(key(prefix, "Country"))}>
            {countries.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
          </select>
        )}
      </FormField>
      <FormField id={id("line1")} label="Street address" error={err("Line1")} className="sm:col-span-2">
        {(a) => <input {...a} autoComplete={`${ac}address-line1`} placeholder="123 Market Street" className="field-input" {...register(key(prefix, "Line1"))} />}
      </FormField>
      {!prefix ? (
        <FormField id={id("line2")} label="Apartment, suite (optional)" className="sm:col-span-2">
          {(a) => <input {...a} autoComplete="shipping address-line2" className="field-input" {...register("line2")} />}
        </FormField>
      ) : null}
      <FormField id={id("city")} label="City" error={err("City")}>
        {(a) => <input {...a} autoComplete={`${ac}address-level2`} className="field-input" {...register(key(prefix, "City"))} />}
      </FormField>
      <FormField id={id("region")} label="State / region" error={err("Region")}>
        {(a) => <input {...a} autoComplete={`${ac}address-level1`} className="field-input" {...register(key(prefix, "Region"))} />}
      </FormField>
      <FormField id={id("postal")} label="Postal code" error={err("PostalCode")}>
        {(a) => <input {...a} autoComplete={`${ac}postal-code`} className="field-input" {...register(key(prefix, "PostalCode"))} />}
      </FormField>
    </div>
  );
}
