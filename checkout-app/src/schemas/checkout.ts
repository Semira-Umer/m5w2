import { z } from "zod";

const luhnCheck = (value: string) => {
  const digits = value.replace(/\D/g, "");

  if (digits.length < 13 || digits.length > 19) {
    return false;
  }

  let sum = 0;
  let double = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);

    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    double = !double;
  }

  return sum % 10 === 0;
};

const futureExpiry = (value: string) => {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value);

  if (!match) return false;

  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);

  const now = new Date();

  return (
    year * 12 + month - 1 >=
    now.getFullYear() * 12 + now.getMonth()
  );
};

export const AccountSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email"),
    password: z.string().min(8, "Minimum 8 characters"),
    confirmPassword: z.string().min(1, "Confirm your password"),
    phone: z.string().min(7, "Enter a valid phone number"),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    }
  );

export const AddressSchema = z.object({
  address1: z.string().min(1, "Address is required"),
  address2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  region: z.string().min(1, "Region is required"),
  postalCode: z.string().min(2, "Postal code is required"),
  country: z.string().min(1, "Select a country"),
});

export const PaymentSchema = z.object({
  cardholder: z.string().min(1, "Cardholder name is required"),

  cardNumber: z.string().refine(luhnCheck, {
    message: "Invalid card number",
  }),

  expiry: z.string().refine(futureExpiry, {
    message: "Enter a valid future expiry date (MM/YY)",
  }),

  cvv: z.string().regex(/^\d{3,4}$/, "Invalid CVV"),
});

export const CheckoutSchema = z.object({
  account: AccountSchema,
  address: AddressSchema,
  payment: PaymentSchema,
});

export type CheckoutValues = z.infer<typeof CheckoutSchema>;