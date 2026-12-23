import { z } from "zod";
import { emailSchema, phoneSchema } from "./forms";

export const countries = [
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "GB", name: "United Kingdom" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "AU", name: "Australia" },
] as const;

const countryCodes = countries.map((c) => c.code) as [string, ...string[]];

export const customerSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(80, "Name is too long"),
  email: emailSchema,
  phone: phoneSchema,
});

export const addressSchema = z.object({
  country: z.enum(countryCodes, { message: "Select a country" }),
  city: z.string().trim().min(2, "Enter your city").max(80),
  region: z.string().trim().min(2, "Enter your state or region").max(80),
  line1: z.string().trim().min(4, "Enter your street address").max(120),
  line2: z.string().trim().max(120),
  postalCode: z.string().trim().min(3, "Enter a valid postal code").max(12, "Postal code is too long"),
});

/** Client form: contact + shipping + method + optional separate billing address. */
export const checkoutFormSchema = z
  .object({
    ...customerSchema.shape,
    ...addressSchema.shape,
    shippingMethod: z.enum(["standard", "express"]),
    billingSameAsShipping: z.boolean(),
    billingCountry: z.string(),
    billingCity: z.string(),
    billingRegion: z.string(),
    billingLine1: z.string(),
    billingPostalCode: z.string(),
  })
  .superRefine((values, ctx) => {
    if (values.billingSameAsShipping) return;
    const required: Array<[keyof typeof values, string]> = [
      ["billingLine1", "Enter your billing street address"],
      ["billingCity", "Enter your billing city"],
      ["billingRegion", "Enter your billing state or region"],
      ["billingPostalCode", "Enter your billing postal code"],
      ["billingCountry", "Select a billing country"],
    ];
    for (const [field, message] of required) {
      if (!String(values[field]).trim()) ctx.addIssue({ code: "custom", path: [field], message });
    }
  });
export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;
