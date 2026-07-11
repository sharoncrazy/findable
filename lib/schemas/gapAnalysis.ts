import { z } from "zod";

export const GapCategorySchema = z.enum([
  "missing",
  "wrong",
  "outdated",
  "identity_confused",
  "thin",
]);
export type GapCategory = z.infer<typeof GapCategorySchema>;

export const GapSchema = z.object({
  category: GapCategorySchema,
  description: z.string(),
  ground_truth_ref: z.string().nullable(),
  ai_answer_ref: z.string().nullable(),
  query_template_id: z.string().nullable(),
});
export type Gap = z.infer<typeof GapSchema>;

export const GapAnalysisOutputSchema = z.object({
  name: z.string(),
  gaps: z.array(GapSchema),
});
export type GapAnalysisOutput = z.infer<typeof GapAnalysisOutputSchema>;

export const GapAnalysisExtractionSchema = z.object({
  gaps: z.array(GapSchema),
});
