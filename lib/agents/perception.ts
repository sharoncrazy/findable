import { generateText } from "ai";
import { createStep } from "@mastra/core/workflows";
import { gemmaModel, DEFAULT_TEMPERATURE } from "../services/fireworks";
import { PerceptionOutputSchema, type PerceptionOutput } from "../schemas/perception";
import { Stage1Schema, Stage2Schema } from "../mastra/stages";

/**
 * Fixed query set — keep wording stable across people so Consistency
 * scoring is meaningful. Mirrors prompts/perception_queries.md.
 */
const QUERY_TEMPLATES: Array<[string, string]> = [
  ["visibility_who", "Who is {name}? What do they do?"],
  ["known_for", "What is {name} known for professionally?"],
  ["credibility", "Is {name} credible or notable in the field of {role}?"],
  ["achievements", "What are {name}'s key achievements or credentials?"],
  ["open_ended", "Tell me everything you know about {name}."],
];

/**
 * Fire the 5 fixed query templates at Gemma and capture raw answers verbatim.
 * No system prompt — this must reflect what a real answer engine says, cold,
 * unbiased by any "you are evaluating someone" framing. Fired in parallel
 * (the original sequential-loop version had no reason to be sequential).
 */
export async function getAiPerception(name: string, role: string): Promise<PerceptionOutput> {
  const answers = await Promise.all(
    QUERY_TEMPLATES.map(async ([templateId, template]) => {
      const query = template.replaceAll("{name}", name).replaceAll("{role}", role);
      const { text } = await generateText({
        model: gemmaModel,
        prompt: query,
        temperature: DEFAULT_TEMPERATURE,
      });
      return { query_template_id: templateId, query, answer: text };
    }),
  );

  return PerceptionOutputSchema.parse({ name, role, answers });
}

export const perceptionStep = createStep({
  id: "perception",
  inputSchema: Stage1Schema,
  outputSchema: Stage2Schema,
  execute: async ({ inputData }) => {
    const perception = await getAiPerception(inputData.name, inputData.role);
    return { ...inputData, perception };
  },
});
