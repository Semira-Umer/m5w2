
import {
  useFormContext,
  type FieldPath,
} from "react-hook-form";

import type { CheckoutValues } from "../schemas/checkout";

type TextFieldProps = {
  name: FieldPath<CheckoutValues>;
  label: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "numeric" | "tel";
};

export default function TextField({
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  inputMode,
}: TextFieldProps) {
  const {
    register,
    getFieldState,
    formState,
  } = useFormContext<CheckoutValues>();

  const { error } = getFieldState(name, formState);
  const errorId = `${name.replaceAll(".", "-")}-error`;

  return (
    <div className="w-full">
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-slate-300"
      >
        {label}
      </label>

      <input
        id={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...register(name)}
        className={`w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 ${
          error
            ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
            : "border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        }`}
      />

      {error?.message && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 text-xs text-red-400"
        >
          {error.message}
        </p>
      )}
    </div>
  );
}
