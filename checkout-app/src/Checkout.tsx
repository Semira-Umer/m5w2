
import { useState, type FormEvent } from "react";

import {
  useForm,
  FormProvider,
  type FieldPath,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  CheckoutSchema,
  type CheckoutValues,
} from "./schemas/checkout";

import Stepper from "./components/Stepper";
import AccountStep from "./components/AccountStep";
import AddressStep from "./components/AddressStep";
import PaymentStep from "./components/PaymentStep";

const fields: FieldPath<CheckoutValues>[][] = [
  [
    "account.firstName",
    "account.lastName",
    "account.email",
    "account.password",
    "account.confirmPassword",
    "account.phone",
  ],
  [
    "address.address1",
    "address.address2",
    "address.city",
    "address.region",
    "address.postalCode",
    "address.country",
  ],
  [
    "payment.cardholder",
    "payment.cardNumber",
    "payment.expiry",
    "payment.cvv",
  ],
];

export default function Checkout() {
  const [step, setStep] = useState(0);

  const methods = useForm<CheckoutValues>({
    resolver: zodResolver(CheckoutSchema),
    mode: "onTouched",
    shouldUnregister: false,

    defaultValues: {
      account: {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
      },
      address: {
        address1: "",
        address2: "",
        city: "",
        region: "",
        postalCode: "",
        country: "",
      },
      payment: {
        cardholder: "",
        cardNumber: "",
        expiry: "",
        cvv: "",
      },
    },
  });

  const nextStep = async () => {
    const valid = await methods.trigger(fields[step], {
      shouldFocus: true,
    });

    if (valid) {
      setStep((current) => current + 1);
    }
  };

  const onSubmit = () => {
    console.log("Checkout submitted");

    // Demo only: don't log real card details.
    // Replace this simulation with a secure payment provider.
    methods.setError("account.email", {
      type: "server",
      message: "This email is already registered.",
    });

    methods.setError("root.server", {
      type: "server",
      message: "Demo server error: checkout could not be completed.",
    });

    setStep(0);
  };

  const handleFormSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (step < 2) {
      void nextStep();
    } else {
      void methods.handleSubmit(onSubmit)(event);
    }
  };

  return (
    <FormProvider {...methods}>
      <main className="min-h-screen bg-[#090f1d] px-4 py-8 text-white sm:py-14">

        <div className="mx-auto max-w-2xl">

          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-xl font-bold shadow-lg shadow-blue-600/30">
              C
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Complete your <span className="text-blue-400">checkout</span>
            </h1>

            <p className="mt-3 text-sm text-slate-400">
              Just three simple steps to finish your order.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-800 bg-[#111a2b] shadow-2xl shadow-black/40">

            <div className="border-b border-slate-800 px-6 py-6 sm:px-10">
              <Stepper step={step} />
            </div>

            <form
              onSubmit={handleFormSubmit}
              noValidate
              className="px-6 py-8 sm:px-10 sm:py-10"
            >
              {step === 0 && <AccountStep />}
              {step === 1 && <AddressStep />}
              {step === 2 && <PaymentStep />}

              {methods.formState.errors.root?.server?.message && (
                <div
                  role="alert"
                  className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
                >
                  {methods.formState.errors.root.server.message}
                </div>
              )}

              <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-800 pt-6">

                <button
                  type="button"
                  disabled={step === 0}
                  onClick={() => {
                    methods.clearErrors("root.server");
                    setStep((current) => Math.max(0, current - 1));
                  }}
                  className="rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Back
                </button>

                <button
                  type="submit"
                  disabled={methods.formState.isSubmitting}
                  className="rounded-xl bg-blue-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 active:scale-[0.98] disabled:opacity-50"
                >
                  {methods.formState.isSubmitting
                    ? "Processing..."
                    : step === 2
                    ? "Submit order →"
                    : "Continue →"}
                </button>

              </div>

              <div className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-500">
                <span className="text-blue-400">●</span>
                Step {step + 1} of 3
              </div>

            </form>
          </div>

          <p className="mt-6 text-center text-xs text-slate-600">
            Checkout demo · Secure design preview
          </p>

        </div>
      </main>
    </FormProvider>
  );
}
