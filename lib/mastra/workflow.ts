import { createWorkflow } from "@mastra/core/workflows";
import { groundTruthStep } from "../agents/groundTruth";
import { perceptionStep } from "../agents/perception";
import { gapAnalysisStep } from "../agents/gapAnalysis";
import { scoringStep } from "../agents/scoring";
import { recommendationStep } from "../agents/recommendation";
import { Stage0Schema, Stage5Schema } from "./stages";

/**
 * The 5-agent Findable pipeline as a genuine Mastra workflow:
 * ground-truth -> perception -> gap-analysis -> scoring -> recommendation.
 * Each step's execute() reads what it needs off the accumulated bundle and
 * appends its own result, so every downstream step (and the final API
 * response) has access to every earlier stage's output, not just the one
 * immediately before it.
 */
export const findableWorkflow = createWorkflow({
  id: "findable-audit",
  inputSchema: Stage0Schema,
  outputSchema: Stage5Schema,
})
  .then(groundTruthStep)
  .then(perceptionStep)
  .then(gapAnalysisStep)
  .then(scoringStep)
  .then(recommendationStep)
  .commit();
