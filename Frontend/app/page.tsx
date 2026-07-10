"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Zap } from "lucide-react";
import ProfileForm from "@/components/ProfileForm";
import ProgressTracker from "@/components/ProgressTracker";
import ScoreHero from "@/components/ScoreHero";
import MetricsChart from "@/components/MetricsChart";
import ComparisonView from "@/components/ComparisonView";
import RecommendationsList from "@/components/RecommendationsList";
import { DEMO_RESULT, generateMockResult } from "@/lib/mockData";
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

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const startPipeline = useCallback(
    (build: () => AuditResult) => {
      clearTimers();
      setResult(null);
      setPhaseIndex(0);
      setView("processing");

      for (let i = 1; i <= PIPELINE_STEPS.length; i++) {
        const t = setTimeout(() => {
          if (i < PIPELINE_STEPS.length) {
            setPhaseIndex(i);
          } else {
            setResult(build());
            setView("result");
          }
        }, STEP_DELAY * i);
        timers.current.push(t);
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
    startPipeline(() => generateMockResult(form));
  };

  const loadDemo = () => {
    clearTimers();
    setResult(DEMO_RESULT);
    setView("result");
  };

  const reset = () => {
    clearTimers();
    setForm(EMPTY_FORM);
    setErrors({});
    setResult(null);
    setPhaseIndex(0);
    setView("form");
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl px-4 pb-24">
      {view === "form" && (
        <ProfileForm
          values={form}
          errors={errors}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
      )}

      {view === "processing" && <ProgressTracker phaseIndex={phaseIndex} />}

      {view === "result" && result && (
        <div className="space-y-8 py-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-100">
              Your AI Footprint Report
            </h2>
            <button
              type="button"
              onClick={reset}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-300 transition hover:border-teal-400 hover:text-teal-300"
            >
              New audit
            </button>
          </div>

          <ScoreHero compositeScore={result.compositeScore} />
          <MetricsChart metrics={result.metrics} />
          <ComparisonView
            aiSays={result.aiSays}
            verifiedTruth={result.verifiedTruth}
          />
          <RecommendationsList items={result.recommendations} />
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
