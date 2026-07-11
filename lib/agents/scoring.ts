import { generateObject } from "ai";
import { createStep } from "@mastra/core/workflows";
import { gemmaModel, EXTRACTION_TEMPERATURE } from "../services/fireworks";
import { loadPrompt, render } from "../promptLoader";
import {
  ScoreOutputSchema,
  ScoreExtractionSchema,
  SUB_METRICS,
  type ScoreOutput,
} from "../schemas/score";
import type { GapAnalysisOutput } from "../schemas/gapAnalysis";
import type { GroundTruthProfile } from "../schemas/groundTruth";
import type { PerceptionOutput } from "../schemas/perception";
import { Stage3Schema, Stage4Schema } from "../mastra/stages";

/** LLM-judge + rubric hybrid producing the 5 sub-metric scores and composite 0-100 score. */
export async function scoreAeo(
  gapAnalysis: GapAnalysisOutput,
  groundTruth: GroundTruthProfile,
  perception: PerceptionOutput,
): Promise<ScoreOutput> {
  const { system, template } = loadPrompt("scoring.md");
  const prompt = render(template, {
    gap_analysis_output: JSON.stringify(gapAnalysis),
    ground_truth_profile: JSON.stringify(groundTruth),
    perception_answers: JSON.stringify(perception),
  });

  const { object } = await generateObject({
    model: gemmaModel,
    system,
    prompt,
    temperature: EXTRACTION_TEMPERATURE,
    schema: ScoreExtractionSchema,
  });

  // Composite is computed in code, never asked of the model — guarantees
  // composite === sum of the 5 sub-scores, by construction, always.
  const composite = SUB_METRICS.reduce((sum, metric) => sum + object[metric].score, 0);

  return ScoreOutputSchema.parse({ name: groundTruth.name, composite, ...object });
}

export const scoringStep = createStep({
  id: "scoring",
  inputSchema: Stage3Schema,
  outputSchema: Stage4Schema,
  execute: async ({ inputData }) => {
    const score = await scoreAeo(inputData.gapAnalysis, inputData.groundTruth, inputData.perception);
    return { ...inputData, score };
  },
});
