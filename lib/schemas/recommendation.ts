import { z } from "zod";

export const PrioritySchema = z.enum(["high", "medium", "low"]);
export type Priority = z.infer<typeof PrioritySchema>;

export const RecommendationSchema = z.object({
  title: z.string(),
  description: z.string(),
  priority: PrioritySchema,
  related_gap: z.string().nullable(),
});
export type Recommendation = z.infer<typeof RecommendationSchema>;

export const RecommendationOutputSchema = z.object({
  name: z.string(),
  items: z.array(RecommendationSchema),
});
export type RecommendationOutput = z.infer<typeof RecommendationOutputSchema>;

export const RecommendationExtractionSchema = z.object({
  items: z.array(RecommendationSchema),
});
