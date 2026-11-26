
import TextField from "./TextField";

export default function AccountStep() {
  return (
    <div className="space-y-5">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
          Step 01 — Your profile
        </p>

        <h2 className="text-2xl font-bold text-white">
          Create your account
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Enter your personal information to get started.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          name="account.firstName"
          label="First name"
          placeholder="John"
          autoComplete="given-name"
        />

        <TextField
          name="account.lastName"
          label="Last name"
          placeholder="Smith"
          autoComplete="family-name"
        />
      </div>

      <TextField
        name="account.email"
        label="Email address"
        placeholder="john@example.com"
        type="email"
        autoComplete="email"
        inputMode="email"
      />

      <TextField
        name="account.phone"
        label="Phone number"
        placeholder="+1 234 567 890"
        type="tel"
        autoComplete="tel"
        inputMode="tel"
      />

      <TextField
        name="account.password"
        label="Password"
        placeholder="Enter your password"
        type="password"
        autoComplete="new-password"
      />

      <TextField
        name="account.confirmPassword"
        label="Confirm password"
        placeholder="Enter your password again"
        type="password"
        autoComplete="new-password"
      />
    </div>
  );
}
