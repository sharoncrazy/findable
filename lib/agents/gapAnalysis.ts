import { generateObject } from "ai";
import { createStep } from "@mastra/core/workflows";
import { gemmaModel, EXTRACTION_TEMPERATURE } from "../services/fireworks";
import { loadPrompt, render } from "../promptLoader";
import {
  GapAnalysisOutputSchema,
  GapAnalysisExtractionSchema,
  type GapAnalysisOutput,
} from "../schemas/gapAnalysis";
import type { GroundTruthProfile } from "../schemas/groundTruth";
import type { PerceptionOutput } from "../schemas/perception";
import { Stage2Schema, Stage3Schema } from "../mastra/stages";

/** Diff ground truth vs AI answers into structured gaps: missing/wrong/outdated/identity_confused/thin. */
export async function analyzeGaps(
  groundTruth: GroundTruthProfile,
  perception: PerceptionOutput,
): Promise<GapAnalysisOutput> {
  const { system, template } = loadPrompt("gap_analysis.md");
  const prompt = render(template, {
    ground_truth_profile: JSON.stringify(groundTruth),
    perception_answers: JSON.stringify(perception.answers),
  });

  const { object } = await generateObject({
    model: gemmaModel,
    system,
    prompt,
    temperature: EXTRACTION_TEMPERATURE,
    schema: GapAnalysisExtractionSchema,
  });

  return GapAnalysisOutputSchema.parse({ name: groundTruth.name, gaps: object.gaps });
}

export const gapAnalysisStep = createStep({
  id: "gap-analysis",
  inputSchema: Stage2Schema,
  outputSchema: Stage3Schema,
  execute: async ({ inputData }) => {
    const gapAnalysis = await analyzeGaps(inputData.groundTruth, inputData.perception);
    return { ...inputData, gapAnalysis };
  },
});
