
import TextField from "./TextField";

export default function PaymentStep() {
  return (
    <div className="space-y-5">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
          Step 03 — Secure payment
        </p>

        <h2 className="text-2xl font-bold text-white">
          Payment details
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Enter your payment information to finish your order.
        </p>
      </div>

      <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-600 to-blue-900 p-5 shadow-lg shadow-blue-950/30">
        <div className="flex items-start justify-between">
          <span className="text-sm font-semibold text-blue-100">
            CARD PAYMENT
          </span>
          <span className="text-xl text-white">✦</span>
        </div>

        <div className="mt-8 text-lg tracking-[0.25em] text-white">
          •••• •••• •••• ••••
        </div>

        <div className="mt-6 flex justify-between text-xs text-blue-100">
          <span>YOUR CARD</span>
          <span>MM / YY</span>
        </div>
      </div>

      <TextField
        name="payment.cardholder"
        label="Cardholder name"
        placeholder="Name on card"
        autoComplete="cc-name"
      />

      <TextField
        name="payment.cardNumber"
        label="Card number"
        placeholder="1234 5678 9012 3456"
        autoComplete="cc-number"
        inputMode="numeric"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          name="payment.expiry"
          label="Expiry date"
          placeholder="MM/YY"
          autoComplete="cc-exp"
        />

        <TextField
          name="payment.cvv"
          label="Security code"
          placeholder="CVV"
          type="password"
          autoComplete="cc-csc"
          inputMode="numeric"
        />
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-4">
        <p className="text-xs leading-5 text-slate-400">
          Your payment information should be processed by a secure
          payment provider. This demo form does not process real payments.
        </p>
      </div>
    </div>
  );
}
