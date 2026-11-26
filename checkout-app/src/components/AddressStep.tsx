
import {
  Controller,
  useFormContext,
  useWatch,
} from "react-hook-form";

import type { CheckoutValues } from "../schemas/checkout";
import TextField from "./TextField";

export default function AddressStep() {
  const { control } = useFormContext<CheckoutValues>();

  const country = useWatch({
    control,
    name: "address.country",
  });

  const postalLabel =
    country === "United States"
      ? "ZIP code"
      : country === "United Kingdom"
      ? "Postcode"
      : "Postal code";

  return (
    <div className="space-y-5">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
          Step 02 — Delivery details
        </p>

        <h2 className="text-2xl font-bold text-white">
          Where should we send it?
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Enter the address for your order.
        </p>
      </div>

      <TextField
        name="address.address1"
        label="Street address"
        placeholder="123 Main Street"
        autoComplete="address-line1"
      />

      <TextField
        name="address.address2"
        label="Apartment or suite (optional)"
        placeholder="Apartment, suite, unit..."
        autoComplete="address-line2"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          name="address.city"
          label="City"
          placeholder="Your city"
          autoComplete="address-level2"
        />

        <TextField
          name="address.region"
          label="State / Region"
          placeholder="Your region"
          autoComplete="address-level1"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="address-country"
          className="block text-sm font-medium text-slate-300"
        >
          Country
        </label>

        <Controller
          name="address.country"
          control={control}
          render={({ field, fieldState }) => (
            <>
              <select
                {...field}
                id="address-country"
                aria-invalid={Boolean(fieldState.error)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="" className="bg-slate-900">
                  Select your country
                </option>
                <option value="United States" className="bg-slate-900">
                  United States
                </option>
                <option value="United Kingdom" className="bg-slate-900">
                  United Kingdom
                </option>
                <option value="Canada" className="bg-slate-900">
                  Canada
                </option>
                <option value="Ethiopia" className="bg-slate-900">
                  Ethiopia
                </option>
                <option value="Australia" className="bg-slate-900">
                  Australia
                </option>
              </select>

              {fieldState.error?.message && (
                <p role="alert" className="mt-2 text-xs text-red-400">
                  {fieldState.error.message}
                </p>
              )}
            </>
          )}
        />
      </div>

      <TextField
        name="address.postalCode"
        label={postalLabel}
        placeholder="Enter postal code"
        autoComplete="postal-code"
      />

      <p className="text-xs text-slate-500">
        Selected country: {country || "Not selected"}
      </p>
    </div>
  );
}
