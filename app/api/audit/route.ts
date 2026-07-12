import { NextResponse } from "next/server";
import { generateMockResult } from "@/lib/mockData";
import type { AuditResult } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 300;

// Dev-mode toggle — set USE_MOCK_PIPELINE=true in .env to skip the real
// agent pipeline (and the Fireworks/Firecrawl credits + multi-minute
// runtime it costs) while iterating on the UI. Never set in production;
// nothing here reads it from the client bundle, so it can't leak.
const USE_MOCK_PIPELINE = process.env.USE_MOCK_PIPELINE === "true";
const MOCK_DELAY_MS = 1500;

// Internal address of the FastAPI + agno agent service running in the same
// container (see entrypoint.sh) — never exposed outside the container.
const AGENT_SERVICE_URL = process.env.AGENT_SERVICE_URL ?? "http://127.0.0.1:8000";

// The agent service responds with snake_case fields; translate to the
// camelCase AuditResult shape the frontend expects.
function fromAgentServiceResponse(data: {
  composite_score: number;
  metrics: AuditResult["metrics"];
  ai_says: string[];
  verified_truth: string[];
  recommendations: AuditResult["recommendations"];
}): AuditResult {
  return {
    compositeScore: data.composite_score,
    metrics: data.metrics,
    aiSays: data.ai_says,
    verifiedTruth: data.verified_truth,
    recommendations: data.recommendations,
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
  const url = body.url?.trim() ? body.url.trim() : undefined;

  if (USE_MOCK_PIPELINE) {
    await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));
    return NextResponse.json(generateMockResult({ fullName: name, role, url: url ?? "" }));
  }

  try {
    const res = await fetch(`${AGENT_SERVICE_URL}/audit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ full_name: name, role, url }),
    });

    if (!res.ok) {
      let message = `Agent service responded with status ${res.status}`;
      try {
        const errorBody = await res.json();
        message = errorBody.detail ?? message;
      } catch {
        // Response wasn't JSON — fall back to the generic message above.
      }
      return NextResponse.json({ error: message }, { status: res.status === 502 ? 502 : 500 });
    }

    const data = await res.json();
    return NextResponse.json(fromAgentServiceResponse(data));
  } catch (error) {
    console.error("Audit pipeline failed:", error);
    const message = error instanceof Error ? error.message : "Unknown error running the audit pipeline";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
