import { z } from "zod";

export const SubMetricScoreSchema = z.object({
  score: z.number(),
  max_score: z.number(),
  rationale: z.string(),
});
export type SubMetricScore = z.infer<typeof SubMetricScoreSchema>;

export const SUB_METRICS = [
  "visibility",
  "accuracy",
  "depth",
  "consistency",
  "framing",
] as const;

export const ScoreExtractionSchema = z.object({
  visibility: SubMetricScoreSchema,
  accuracy: SubMetricScoreSchema,
  depth: SubMetricScoreSchema,
  consistency: SubMetricScoreSchema,
  framing: SubMetricScoreSchema,
});

export const ScoreOutputSchema = ScoreExtractionSchema.extend({
  name: z.string(),
  composite: z.number(),
});
export type ScoreOutput = z.infer<typeof ScoreOutputSchema>;
