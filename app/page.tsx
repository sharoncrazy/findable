"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Zap } from "lucide-react";
import ProfileForm from "@/components/ProfileForm";
import ProgressTracker from "@/components/ProgressTracker";
import ScoreHero from "@/components/ScoreHero";
import MetricsChart from "@/components/MetricsChart";
import ComparisonView from "@/components/ComparisonView";
import RecommendationsList from "@/components/RecommendationsList";
import { DEMO_RESULT } from "@/lib/mockData";
import {
  PIPELINE_STEPS,
  type AppView,
  type AuditResult,
  type ProfileInput,
} from "@/lib/types";

const STEP_DELAY = 900;

const EMPTY_FORM: ProfileInput = { fullName: "", role: "", url: "" };

export default function Home() {
  const [view, setView] = useState<AppView>("form");
  const [form, setForm] = useState<ProfileInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ProfileInput, string>>
  >({});
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  // The 5-step animation is a decorative holding pattern — a real pipeline
  // run takes minutes (multiple sequential + parallel LLM + web-search
  // calls), so it isn't tied to actual backend phase completion. It cycles
  // through the steps and then holds on the last one until the real fetch
  // resolves.
  const runAudit = useCallback(
    async (input: ProfileInput) => {
      clearTimers();
      setResult(null);
      setError(null);
      setPhaseIndex(0);
      setView("processing");

      for (let i = 1; i < PIPELINE_STEPS.length; i++) {
        const t = setTimeout(() => setPhaseIndex(i), STEP_DELAY * i);
        timers.current.push(t);
      }

      try {
        const response = await fetch("/api/audit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error ?? "Audit failed");
        }

        clearTimers();
        setResult(data as AuditResult);
        setView("result");
      } catch (err) {
        clearTimers();
        setError(err instanceof Error ? err.message : "Something went wrong");
        setView("form");
      }
    },
    [clearTimers],
  );

  const handleChange = (field: keyof ProfileInput, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ProfileInput, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!form.role.trim()) nextErrors.role = "Role is required.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    void runAudit(form);
  };

  const loadDemo = () => {
    clearTimers();
    setError(null);
    setResult(DEMO_RESULT);
    setView("result");
  };

  const reset = () => {
    clearTimers();
    setForm(EMPTY_FORM);
    setErrors({});
    setResult(null);
    setError(null);
    setPhaseIndex(0);
    setView("form");
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl px-4 pb-24">
      {view === "form" && (
        <>
          {error && (
            <div className="mx-auto mt-6 max-w-lg rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
              {error}
            </div>
          )}
          <ProfileForm
            values={form}
            errors={errors}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />
        </>
      )}

      {view === "processing" && <ProgressTracker phaseIndex={phaseIndex} />}

      {view === "result" && result && (
        <div className="space-y-8 py-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-slate-100">
              Your AI Footprint Report
            </h2>
            <button
              type="button"
              onClick={reset}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-300 transition-all duration-300 ease-out hover:border-teal-400 hover:text-teal-300"
            >
              New audit
            </button>
          </div>

          <ScoreHero compositeScore={result.compositeScore} delay={0} />
          <MetricsChart metrics={result.metrics} delay={120} />
          <ComparisonView
            aiSays={result.aiSays}
            verifiedTruth={result.verifiedTruth}
            delay={240}
          />
          <RecommendationsList items={result.recommendations} delay={360} />
        </div>
      )}

      <button
        type="button"
        onClick={loadDemo}
        title="Presenter safety net — loads a flawless staged result"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-teal-500/90 px-4 py-2 text-sm font-semibold text-slate-950 opacity-40 shadow-lg backdrop-blur transition hover:opacity-100"
      >
        <Zap className="h-4 w-4" />
        Load Stage Demo Profile
      </button>
    </div>
  );
}
