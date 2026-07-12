import { CheckCircle2, Loader2 } from "lucide-react";
import { PIPELINE_STEPS } from "@/lib/types";

interface ProgressTrackerProps {
  phaseIndex: number;
}

export default function ProgressTracker({ phaseIndex }: ProgressTrackerProps) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h2 className="mb-8 text-center text-xl font-semibold text-slate-100">
        Analyzing AI Footprint…
      </h2>

      <ol className="relative space-y-8 border-l border-slate-800 pl-8">
        {PIPELINE_STEPS.map((step, i) => {
          const done = i < phaseIndex;
          const active = i === phaseIndex;

          return (
            <li key={step.phase} className="relative">
              <span
                className={`absolute -left-[2.6rem] flex h-9 w-9 items-center justify-center rounded-full ring-4 ring-slate-950 transition ${
                  done
                    ? "bg-emerald-500 text-slate-950 shadow-[0_0_18px_2px_rgba(16,185,129,0.7)]"
                    : active
                  ? "bg-teal-500 text-slate-950 shadow-[0_0_18px_2px_rgba(20,184,166,0.8)] ring-8 ring-teal-950/50"
                      : "bg-slate-800 text-slate-500"
                }`}
              >
                {done ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : active ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <span className="text-sm">{step.icon}</span>
                )}
              </span>

              <div
                className={`text-sm font-medium transition ${
                  done
                    ? "text-emerald-300"
                    : active
                      ? "text-teal-200"
                      : "text-slate-500"
                }`}
              >
                <span className="mr-2">{step.icon}</span>
                {step.label}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
