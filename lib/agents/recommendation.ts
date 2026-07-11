import { generateObject } from "ai";
import { createStep } from "@mastra/core/workflows";
import { gemmaModel, DEFAULT_TEMPERATURE } from "../services/fireworks";
import { loadPrompt, render } from "../promptLoader";
import {
  RecommendationOutputSchema,
  RecommendationExtractionSchema,
  type RecommendationOutput,
} from "../schemas/recommendation";
import type { GapAnalysisOutput } from "../schemas/gapAnalysis";
import type { ScoreOutput } from "../schemas/score";
import { Stage4Schema, Stage5Schema } from "../mastra/stages";

/** Convert gap list + scores into 3-5 specific, actionable recommendations. */
export async function generateRecommendations(
  gapAnalysis: GapAnalysisOutput,
  score: ScoreOutput,
): Promise<RecommendationOutput> {
  const { system, template } = loadPrompt("recommendation.md");
  const prompt = render(template, {
    gap_analysis_output: JSON.stringify(gapAnalysis),
    score_output: JSON.stringify(score),
  });

  const { object } = await generateObject({
    model: gemmaModel,
    system,
    prompt,
    temperature: DEFAULT_TEMPERATURE,
    schema: RecommendationExtractionSchema,
  });

  return RecommendationOutputSchema.parse({ name: gapAnalysis.name, items: object.items });
}

export const recommendationStep = createStep({
  id: "recommendation",
  inputSchema: Stage4Schema,
  outputSchema: Stage5Schema,
  execute: async ({ inputData }) => {
    const recommendation = await generateRecommendations(inputData.gapAnalysis, inputData.score);
    return { ...inputData, recommendation };
  },
});
