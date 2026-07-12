"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { SubMetrics } from "@/lib/types";

interface MetricsChartProps {
  metrics: SubMetrics;
  className?: string;
  delay?: number;
}

const LABELS: Record<keyof SubMetrics, string> = {
  visibility: "Visibility",
  accuracy: "Accuracy",
  depth: "Depth",
  consistency: "Consistency",
  framing: "Framing",
};

export default function MetricsChart({
  metrics,
  className = "",
  delay = 0,
}: MetricsChartProps) {
  const data = (Object.keys(LABELS) as (keyof SubMetrics)[]).map((key) => ({
    metric: LABELS[key],
    value: metrics[key],
  }));

  return (
      <section       className={`flex h-full animate-fade-in flex-col rounded-2xl border border-slate-800/70 bg-slate-900/50 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-xl transition-all duration-300 ease-out hover:border-teal-400/30 hover:shadow-[0_0_50px_-12px_rgba(20,184,166,0.3)] ${className}`}
      style={{ animationDelay: `${delay}ms` }}>
      <h3 className="mb-2 text-lg font-semibold text-slate-100">
        Sub-Metric Breakdown
      </h3>
      <p className="mb-4 text-sm text-slate-400">
        Five weighted signals that shape your composite AEO score.
      </p>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} outerRadius="75%">
            <PolarGrid stroke="#334155" />
            <PolarAngleAxis
              dataKey="metric"
              tick={{ fill: "#cbd5e1", fontSize: 12 }}
            />
            <PolarRadiusAxis
              domain={[0, 100]}
              tick={{ fill: "#64748b", fontSize: 10 }}
              stroke="#334155"
            />
            <Radar
              name="Score"
              dataKey="value"
              stroke="#2dd4bf"
              strokeWidth={2}
              fill="rgba(20,184,166,0.35)"
              fillOpacity={1}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
