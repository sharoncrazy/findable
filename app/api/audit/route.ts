import { NextResponse } from "next/server";
import { mastra } from "@/lib/mastra";
import { SUB_METRICS } from "@/lib/schemas/score";
import { generateMockResult } from "@/lib/mockData";
import type { AuditResult, RecommendationItem, SubMetrics } from "@/lib/types";
import type { Stage5 } from "@/lib/mastra/stages";

export const runtime = "nodejs";
export const maxDuration = 300;

// Dev-mode toggle — set USE_MOCK_PIPELINE=true in .env to skip the real
// Mastra workflow (and the Fireworks/Firecrawl credits + multi-minute
// runtime it costs) while iterating on the UI. Never set in production;
// nothing here reads it from the client bundle, so it can't leak.
const USE_MOCK_PIPELINE = process.env.USE_MOCK_PIPELINE === "true";
const MOCK_DELAY_MS = 1500;

function toAuditResult(stage: Stage5): AuditResult {
  const { groundTruth, perception, score, recommendation } = stage;

  const metrics = SUB_METRICS.reduce((acc, metric) => {
    const sub = score[metric];
    acc[metric] = sub.max_score > 0 ? Math.round((sub.score / sub.max_score) * 100) : 0;
    return acc;
  }, {} as SubMetrics);

  const recommendations: RecommendationItem[] = recommendation.items.map((item) => ({
    title: item.title,
    tag: item.priority === "high" ? "High Priority" : "AEO Fix",
  }));

  return {
    compositeScore: Math.round(score.composite),
    metrics,
    aiSays: perception.answers.map((a) => a.answer),
    verifiedTruth: [groundTruth.summary, ...groundTruth.facts, ...groundTruth.achievements],
    recommendations,
  };
}

export async function POST(request: Request) {
  let body: { fullName?: string; role?: string; url?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = body.fullName?.trim();
  const role = body.role?.trim();
  if (!name || !role) {
    return NextResponse.json({ error: "fullName and role are required" }, { status: 400 });
  }
  const urls = body.url?.trim() ? [body.url.trim()] : undefined;

  if (USE_MOCK_PIPELINE) {
    await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));
    return NextResponse.json(
      generateMockResult({ fullName: name, role, url: urls?.[0] ?? "" }),
    );
  }

  try {
    const workflow = mastra.getWorkflow("findableWorkflow");
    const run = await workflow.createRun();
    const result = await run.start({ inputData: { name, role, urls } });

    if (result.status !== "success") {
      const message = result.status === "failed" ? String(result.error) : `Workflow status: ${result.status}`;
      return NextResponse.json({ error: message }, { status: 502 });
    }

    return NextResponse.json(toAuditResult(result.result as Stage5));
  } catch (error) {
    console.error("Audit pipeline failed:", error);
    const message = error instanceof Error ? error.message : "Unknown error running the audit pipeline";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
