import { z } from "zod";
import { GroundTruthProfileSchema } from "../schemas/groundTruth";
import { PerceptionOutputSchema } from "../schemas/perception";
import { GapAnalysisOutputSchema } from "../schemas/gapAnalysis";
import { ScoreOutputSchema } from "../schemas/score";
import { RecommendationOutputSchema } from "../schemas/recommendation";

/**
 * Each pipeline stage accumulates onto the previous stage's shape rather
 * than only forwarding the immediately-prior step's output. Several steps
 * need more than one upstream result (gap-analysis needs ground-truth +
 * perception; scoring needs all three before it; recommendation needs
 * gap-analysis + score) — accumulating avoids relying on cross-branch
 * result lookups and keeps every step's input/output fully typed.
 */
export const Stage0Schema = z.object({
  name: z.string(),
  role: z.string(),
  urls: z.array(z.string()).optional(),
});

export const Stage1Schema = Stage0Schema.extend({
  groundTruth: GroundTruthProfileSchema,
});

export const Stage2Schema = Stage1Schema.extend({
  perception: PerceptionOutputSchema,
});

export const Stage3Schema = Stage2Schema.extend({
  gapAnalysis: GapAnalysisOutputSchema,
});

export const Stage4Schema = Stage3Schema.extend({
  score: ScoreOutputSchema,
});

export const Stage5Schema = Stage4Schema.extend({
  recommendation: RecommendationOutputSchema,
});

export type Stage0 = z.infer<typeof Stage0Schema>;
export type Stage1 = z.infer<typeof Stage1Schema>;
export type Stage2 = z.infer<typeof Stage2Schema>;
export type Stage3 = z.infer<typeof Stage3Schema>;
export type Stage4 = z.infer<typeof Stage4Schema>;
export type Stage5 = z.infer<typeof Stage5Schema>;
