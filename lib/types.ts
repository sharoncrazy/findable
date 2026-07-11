export interface ProfileInput {
  fullName: string;
  role: string;
  url: string;
}

export type AppView = "form" | "processing" | "result";

export type PipelinePhase =
  | "SEARCHING_WEB"
  | "QUERYING_AI"
  | "ANALYZING_GAPS"
  | "SCORING"
  | "GENERATING_RECOMMENDATIONS";

export interface PipelineStep {
  phase: PipelinePhase;
  icon: string;
  label: string;
}

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    phase: "SEARCHING_WEB",
    icon: "🔍",
    label: "Ground-Truth Agent: Searching the web & extracting verified facts...",
  },
  {
    phase: "QUERYING_AI",
    icon: "🤖",
    label: "AI-Perception Agent: Asking Gemma via Fireworks AI...",
  },
  {
    phase: "ANALYZING_GAPS",
    icon: "🔄",
    label: "Gap-Analysis Agent: Diffing discrepancies & identity issues...",
  },
  {
    phase: "SCORING",
    icon: "📊",
    label: "Scoring Agent: Computing rubric weights across metrics...",
  },
  {
    phase: "GENERATING_RECOMMENDATIONS",
    icon: "💡",
    label: "Recommendation Agent: Finalizing actionable optimization copy...",
  },
];

export interface SubMetrics {
  visibility: number;
  accuracy: number;
  depth: number;
  consistency: number;
  framing: number;
}

export interface MetricWeight {
  key: keyof SubMetrics;
  label: string;
  weight: number;
}

export const METRIC_WEIGHTS: MetricWeight[] = [
  { key: "visibility", label: "Visibility", weight: 25 },
  { key: "accuracy", label: "Accuracy", weight: 25 },
  { key: "depth", label: "Depth", weight: 20 },
  { key: "consistency", label: "Consistency", weight: 15 },
  { key: "framing", label: "Framing", weight: 15 },
];

export interface RecommendationItem {
  title: string;
  tag: string;
}

export interface AuditResult {
  compositeScore: number;
  metrics: SubMetrics;
  aiSays: string[];
  verifiedTruth: string[];
  recommendations: RecommendationItem[];
}
