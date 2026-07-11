import { generateObject } from "ai";
import { createStep } from "@mastra/core/workflows";
import { gemmaModel, EXTRACTION_TEMPERATURE } from "../services/fireworks";
import { scrapeUrl, searchWeb, type ScrapedSource } from "../services/firecrawl";
import { loadPrompt, render } from "../promptLoader";
import {
  GroundTruthProfileSchema,
  GroundTruthExtractionSchema,
  type GroundTruthProfile,
} from "../schemas/groundTruth";
import { Stage0Schema, Stage1Schema } from "../mastra/stages";

const MAX_SOURCE_CHARS = 4000;
const SEARCH_RESULT_LIMIT = 5;

async function gatherSources(
  name: string,
  role: string,
  urls?: string[],
): Promise<ScrapedSource[]> {
  const seedSources = await Promise.all((urls ?? []).map((u) => scrapeUrl(u)));
  const searchResults = await searchWeb(`${name} ${role}`, SEARCH_RESULT_LIMIT);
  return [...seedSources, ...searchResults].filter((s) => s.markdown);
}

function formatSources(sources: ScrapedSource[]): string {
  return sources
    .map((s) => `### Source: ${s.url}\n${s.title}\n${s.markdown.slice(0, MAX_SOURCE_CHARS)}`)
    .join("\n\n");
}

/** Search the web (+ any seed URLs) and extract a structured, sourced profile. */
export async function buildGroundTruthProfile(
  name: string,
  role: string,
  urls?: string[],
): Promise<GroundTruthProfile> {
  const sources = await gatherSources(name, role, urls);

  const { system, template } = loadPrompt("ground_truth.md");
  const prompt = render(template, { name, role, sources: formatSources(sources) });

  const { object } = await generateObject({
    model: gemmaModel,
    system,
    prompt,
    temperature: EXTRACTION_TEMPERATURE,
    schema: GroundTruthExtractionSchema,
  });

  return GroundTruthProfileSchema.parse({ name, role, ...object });
}

export const groundTruthStep = createStep({
  id: "ground-truth",
  inputSchema: Stage0Schema,
  outputSchema: Stage1Schema,
  execute: async ({ inputData }) => {
    const groundTruth = await buildGroundTruthProfile(
      inputData.name,
      inputData.role,
      inputData.urls,
    );
    return { ...inputData, groundTruth };
  },
});
