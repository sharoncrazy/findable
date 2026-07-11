import { z } from "zod";

export const PerceptionAnswerSchema = z.object({
  query_template_id: z.string(),
  query: z.string(),
  answer: z.string(),
});
export type PerceptionAnswer = z.infer<typeof PerceptionAnswerSchema>;

export const PerceptionOutputSchema = z.object({
  name: z.string(),
  role: z.string(),
  answers: z.array(PerceptionAnswerSchema),
});
export type PerceptionOutput = z.infer<typeof PerceptionOutputSchema>;
