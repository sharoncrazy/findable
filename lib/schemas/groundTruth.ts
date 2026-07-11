import { z } from "zod";

export const SourceSchema = z.object({
  url: z.string(),
  title: z.string(),
  snippet: z.string(),
});
export type Source = z.infer<typeof SourceSchema>;

export const GroundTruthProfileSchema = z.object({
  name: z.string(),
  role: z.string(),
  summary: z.string(),
  facts: z.array(z.string()),
  achievements: z.array(z.string()),
  sources: z.array(SourceSchema),
});
export type GroundTruthProfile = z.infer<typeof GroundTruthProfileSchema>;

export const GroundTruthExtractionSchema = GroundTruthProfileSchema.omit({
  name: true,
  role: true,
});
