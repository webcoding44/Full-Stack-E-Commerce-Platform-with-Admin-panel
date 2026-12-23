import { z } from "zod";
import { addressSchema } from "./checkout";

export const savedAddressSchema = addressSchema.extend({
  label: z.string().trim().min(1, "Give this address a name").max(30, "Keep it under 30 characters"),
});
export type SavedAddressValues = z.infer<typeof savedAddressSchema>;
