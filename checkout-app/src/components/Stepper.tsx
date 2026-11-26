
type StepperProps = {
  step: number;
};

const steps = ["Account", "Address", "Payment"];

export default function Stepper({ step }: StepperProps) {
  return (
    <div className="mb-10">
      <div className="flex items-center justify-between">
        {steps.map((name, index) => {
          const active = index === step;
          const completed = index < step;

          return (
            <div key={name} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-bold transition ${
                    completed
                      ? "border-blue-500 bg-blue-600 text-white"
                      : active
                      ? "border-blue-400 bg-blue-500/20 text-blue-300 ring-4 ring-blue-500/10"
                      : "border-slate-700 bg-slate-800 text-slate-500"
                  }`}
                >
                  {completed ? "✓" : index + 1}
                </div>

                <span
                  className={`text-xs font-medium sm:text-sm ${
                    active || completed
                      ? "text-blue-300"
                      : "text-slate-500"
                  }`}
                >
                  {name}
                </span>
              </div>

              {index !== steps.length - 1 && (
                <div
                  className={`mx-2 mb-6 h-0.5 flex-1 ${
                    completed ? "bg-blue-500" : "bg-slate-700"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
