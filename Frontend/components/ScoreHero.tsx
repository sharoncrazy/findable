"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { METRIC_WEIGHTS } from "@/lib/types";

interface ScoreHeroProps {
  compositeScore: number;
}

function scoreTheme(score: number) {
  if (score < 50)
    return {
      ring: "border-rose-500",
      glow: "shadow-[0_0_45px_-5px_rgba(244,63,94,0.6)]",
      text: "text-rose-400",
      label: "Critical visibility gap",
      labelBg: "bg-rose-500/10 text-rose-300",
    };
  if (score < 75)
    return {
      ring: "border-amber-500",
      glow: "shadow-[0_0_45px_-5px_rgba(245,158,11,0.6)]",
      text: "text-amber-400",
      label: "Moderate AI presence",
      labelBg: "bg-amber-500/10 text-amber-300",
    };
  return {
    ring: "border-emerald-500",
    glow: "shadow-[0_0_45px_-5px_rgba(16,185,129,0.6)]",
    text: "text-emerald-400",
    label: "Strong AI footprint",
    labelBg: "bg-emerald-500/10 text-emerald-300",
  };
}

export default function ScoreHero({ compositeScore }: ScoreHeroProps) {
  const [open, setOpen] = useState(false);
  const theme = scoreTheme(compositeScore);

  return (
    <section className="flex flex-col items-center py-10">
      <div
        className={`flex h-56 w-56 items-center justify-center rounded-full border-8 ${theme.ring} ${theme.glow} bg-slate-900`}
      >
        <div className="text-center">
          <div className={`text-7xl font-bold ${theme.text}`}>
            {compositeScore}
          </div>
          <div className="mt-1 text-xs uppercase tracking-widest text-slate-400">
            AEO Score
          </div>
        </div>
      </div>

      <span
        className={`mt-4 rounded-full px-3 py-1 text-xs font-semibold ${theme.labelBg}`}
      >
        {theme.label}
      </span>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-teal-300 underline-offset-2 hover:underline"
      >
        <Info className="h-4 w-4" />
        How is this calculated?
      </button>

      {open && (
        <div className="mt-4 w-full max-w-sm rounded-xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300 shadow-xl">
          <p className="mb-3 font-medium text-slate-100">
            Composite score = weighted sum of 5 sub-metrics:
          </p>
          <ul className="space-y-1.5">
            {METRIC_WEIGHTS.map((m) => (
              <li key={m.key} className="flex justify-between">
                <span>{m.label}</span>
                <span className="font-semibold text-teal-300">
                  {m.weight}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
