import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required")
  .max(254, "Email is too long")
  .pipe(z.email("Enter a valid email address"));

export const phoneSchema = z
  .string()
  .trim()
  .min(7, "Enter a valid phone number")
  .max(20, "Phone number is too long")
  .regex(/^[+\d\s().-]+$/, "Use digits, spaces and + ( ) - only");

export const newsletterSchema = z.object({ email: emailSchema });
export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const couponSchema = z.object({
  code: z.string().trim().min(1, "Enter a discount code").max(24, "Code is too long"),
});
export type CouponValues = z.infer<typeof couponSchema>;

export const profileSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(80),
  email: emailSchema,
  phone: z.string().trim().max(20),
});
export type ProfileValues = z.infer<typeof profileSchema>;
