import { Mastra } from "@mastra/core/mastra";
import { findableWorkflow } from "./workflow";

export const mastra = new Mastra({
  workflows: { findableWorkflow },
});
