import * as z from 'zod';

export const orderSchema = z.object({
  fullName: z.string().min(2, "Enter your full name").max(100),
  email: z.string().email("Enter a valid email address"),
  mobile: z.string().regex(/^\d{10}$/, "Enter a valid 10-digit mobile number"),
  telegramId: z.string().startsWith("@", "Telegram ID must start with @").min(5, "Enter a valid Telegram ID"),
  utrNumber: z.string().min(10, "Enter a valid UTR/transaction number").max(22, "Enter a valid UTR/transaction number").regex(/^[a-zA-Z0-9]+$/, "Must be alphanumeric"),
  planId: z.enum(['monthly', '6months', '12months'], { message: "Select a valid plan" }),
  agreedTerms: z.literal(true, { message: "You must agree to Terms & Conditions" }),
  agreedSebi: z.literal(true, { message: "You must agree to SEBI Risk Disclaimer" }),
});

export type OrderFormData = z.infer<typeof orderSchema>;
