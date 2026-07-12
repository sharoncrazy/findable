"use client";

import { useEffect, useState } from "react";
import { Info } from "lucide-react";
import { METRIC_WEIGHTS } from "@/lib/types";

interface ScoreHeroProps {
  compositeScore: number;
  className?: string;
  delay?: number;
}

function scoreTheme(score: number) {
  if (score < 50)
    return {
      ring: "border-rose-500",
      glow: "shadow-[0_0_40px_-8px_rgba(244,63,94,0.45)]",
      glowHover: "hover:shadow-[0_0_75px_-4px_rgba(244,63,94,0.85)]",
      text: "text-rose-400",
      label: "Critical visibility gap",
      labelBg: "bg-rose-500/10 text-rose-300",
    };
  if (score < 75)
    return {
      ring: "border-amber-500",
      glow: "shadow-[0_0_40px_-8px_rgba(245,158,11,0.45)]",
      glowHover: "hover:shadow-[0_0_75px_-4px_rgba(245,158,11,0.85)]",
      text: "text-amber-400",
      label: "Moderate AI presence",
      labelBg: "bg-amber-500/10 text-amber-300",
    };
  return {
      ring: "border-emerald-500",
      glow: "shadow-[0_0_40px_-8px_rgba(16,185,129,0.45)]",
      glowHover: "hover:shadow-[0_0_75px_-4px_rgba(16,185,129,0.85)]",
      text: "text-emerald-400",
    label: "Strong AI footprint",
    labelBg: "bg-emerald-500/10 text-emerald-300",
  };
}

const RADIUS = 92;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ScoreHero({
  compositeScore,
  className = "",
  delay = 0,
}: ScoreHeroProps) {
  const [open, setOpen] = useState(false);
  const [display, setDisplay] = useState(0);
  const theme = scoreTheme(compositeScore);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let raf = 0;
    const duration = prefersReduced ? 0 : 900;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * compositeScore));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [compositeScore]);

  const offset = CIRCUMFERENCE * (1 - display / 100);

  return (
    <section
      className={`flex animate-fade-in flex-col items-center py-10 ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className={`group relative flex h-56 w-56 items-center justify-center rounded-full transition-all duration-300 ease-out hover:scale-[1.04] ${theme.glow} ${theme.glowHover}`}
      >
        <svg
          className="absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 200 200"
        >
          <circle
            cx="100"
            cy="100"
            r={RADIUS}
            fill="none"
            stroke="rgb(30 41 59)"
            strokeWidth="12"
          />
          <circle
            cx="100"
            cy="100"
            r={RADIUS}
            fill="none"
            stroke="currentColor"
            className={`${theme.text} drop-shadow-[0_0_10px_currentColor] transition-[filter] duration-300 ease-out group-hover:drop-shadow-[0_0_18px_currentColor]`}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="text-center">
          <div className={`text-7xl font-bold ${theme.text}`}>{display}</div>
          <div className="mt-1 text-xs uppercase tracking-widest text-slate-400">
            AEO Score
          </div>
        </div>
      </div>

      <span
        className={`mt-4 animate-fade-in rounded-full px-3 py-1 text-xs font-semibold ${theme.labelBg}`}
      >
        {theme.label}
      </span>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mt-4 inline-flex animate-fade-in items-center gap-1 text-sm font-medium text-teal-300 underline-offset-2 transition-all duration-300 ease-out hover:text-teal-200 hover:underline"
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
                <span className="font-semibold text-teal-300">{m.weight}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
