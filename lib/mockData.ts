import type { AuditResult, ProfileInput, SubMetrics } from "./types";

/**
 * Hardcoded flawless result for the presenter "Load Stage Demo Profile"
 * safety-net button — protects the live demo from API timeouts, rate
 * limits, or network issues on stage. Never touches the real pipeline.
 */
export const DEMO_RESULT: AuditResult = {
  compositeScore: 87,
  metrics: {
    visibility: 23,
    accuracy: 22,
    depth: 17,
    consistency: 13,
    framing: 12,
  },
  aiSays: [
    "Ada Lovelace was an English mathematician and writer, chiefly known for her work on Charles Babbage's proposed mechanical general-purpose computer, the Analytical Engine.",
    "She is widely regarded as the first computer programmer, having written an algorithm for the Analytical Engine to compute Bernoulli numbers.",
    "Ada Lovelace is considered credible and highly notable in the history of computing and mathematics.",
    "Her key achievements include translating and annotating Luigi Menabrea's paper on the Analytical Engine, with her notes containing what is recognized as the first published algorithm for a machine.",
    "She was the daughter of the poet Lord Byron and is celebrated today as a pioneering figure in computer science, with the Ada programming language named in her honor.",
  ],
  verifiedTruth: [
    "Ada Lovelace was born on 10 December 1815 in London, England, and died on 27 November 1852.",
    "She was the only legitimate child of poet Lord Byron and Anne Isabella Milbanke.",
    "She collaborated with Charles Babbage on his proposed Analytical Engine.",
    "Wrote what is considered the first algorithm intended to be carried out by a machine.",
    "Widely regarded as the first computer programmer.",
    "The Ada programming language, developed for the US Department of Defense, was named after her.",
  ],
  recommendations: [
    { title: "Publish a canonical bio page with dated milestones", tag: "AEO Fix" },
    { title: "Cross-link primary sources to reduce identity ambiguity", tag: "AEO Fix" },
    { title: "Add structured data (schema.org Person) to your site", tag: "High Priority" },
    { title: "Encourage citations from high-authority reference sites", tag: "AEO Fix" },
  ],
};

/**
 * Input-reflecting mock result for USE_MOCK_PIPELINE dev mode (see
 * app/api/audit/route.ts) — lets you iterate on the dashboard UI against
 * different names/roles without spending Fireworks/Firecrawl credits or
 * waiting minutes per submission. Deterministic per input (not random) so
 * repeated dev runs of the same name are reproducible.
 */
export function generateMockResult(input: ProfileInput): AuditResult {
  const name = input.fullName.trim() || "This person";
  const role = input.role.trim() || "their field";

  // Cheap deterministic "hash" of the name so different inputs produce
  // visibly different (but stable) scores while iterating.
  const seed = name.split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const pct = (base: number, spread: number) => base + (seed % spread);

  const metrics: SubMetrics = {
    visibility: Math.min(25, pct(10, 16)),
    accuracy: Math.min(25, pct(12, 14)),
    depth: Math.min(20, pct(8, 13)),
    consistency: Math.min(15, pct(6, 10)),
    framing: Math.min(15, pct(7, 9)),
  };
  const compositeScore =
    metrics.visibility + metrics.accuracy + metrics.depth + metrics.consistency + metrics.framing;

  return {
    compositeScore,
    metrics,
    aiSays: [
      `${name} appears to be associated with ${role}, based on limited available information.`,
      `Some AI answer engines may not have detailed knowledge of ${name} yet.`,
      `[MOCK DATA — USE_MOCK_PIPELINE is enabled, no real Fireworks/Firecrawl calls were made]`,
    ],
    verifiedTruth: [
      `${name} works in ${role}.`,
      `[MOCK DATA — this is a deterministic placeholder for local UI development]`,
    ],
    recommendations: [
      { title: `Publish a canonical bio page for ${name}`, tag: "AEO Fix" },
      { title: "Add structured data (schema.org Person) to your site", tag: "High Priority" },
      { title: "Encourage citations from high-authority reference sites", tag: "AEO Fix" },
    ],
  };
}
