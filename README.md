# Findable — Know how AI sees you

**Team Node And Edges — AMD Developer Hackathon: ACT II, Track 3 (Unicorn Track)**

Findable is a multi-agent AEO (Answer Engine Optimization) auditor. Give it a
person's name and role and it will:

1. Build a **ground-truth profile** from real web sources (Firecrawl).
2. Simulate how AI answer engines currently describe that person (Gemma, via Fireworks AI).
3. Diff the two into structured gaps (missing / wrong / outdated / identity-confused / thin).
4. Produce a composite **AEO Score (0–100)** across 5 weighted sub-metrics.
5. Generate specific, actionable recommendations.

See [`PRD.md`](./PRD.md), [`checklist.md`](./checklist.md), and
[`about_hackathon.md`](./about_hackathon.md) for full product and hackathon
context.

## Stack

Single Next.js 16 (App Router, TypeScript) app — one codebase, one container:

- **Vercel AI SDK** (`ai` + `@ai-sdk/fireworks`) for LLM calls to Gemma (`gemma-3-27b-it`) via Fireworks AI
- **Mastra** (`@mastra/core`) for multi-agent workflow orchestration — see [`lib/mastra/workflow.ts`](./lib/mastra/workflow.ts)
- **Zod** for the schemas passed between pipeline stages (mirrors the rubric in [`rubric/scoring_rubric.md`](./rubric/scoring_rubric.md))
- **Firecrawl** for web search/scrape (ground-truth retrieval)
- **Tailwind CSS v4** + **Recharts** + **lucide-react** for the dashboard UI
- **pnpm** as the package manager

## Project layout

```
app/
  page.tsx                # form -> processing -> result state machine
  api/audit/route.ts       # POST endpoint that runs the Mastra workflow
components/                # dashboard UI (ProfileForm, ProgressTracker, ScoreHero, MetricsChart, ComparisonView, RecommendationsList, Header)
lib/
  schemas/                 # zod schemas for each pipeline stage's output
  services/                 # fireworks.ts (LLM), firecrawl.ts (web search/scrape)
  agents/                   # the 5 agent functions + their Mastra step wrappers
  mastra/                   # stage schemas, workflow composition, Mastra instance
  promptLoader.ts           # loads/renders prompts/*.md
  types.ts, mockData.ts     # dashboard data contract + presenter demo fallback
prompts/                   # versioned prompt text per agent (system + task template)
rubric/scoring_rubric.md   # single source of truth for the 5 sub-metric weights
```

## Setup & run (local)

```bash
pnpm install
cp .env.example .env   # fill in FIREWORKS_API_KEY and FIRECRAWL_API_KEY
pnpm dev                # http://localhost:3000
```

Required environment variables (`.env`):

| Variable | Purpose |
|---|---|
| `FIREWORKS_API_KEY` | Gemma inference via Fireworks AI |
| `FIRECRAWL_API_KEY` | Web search/scrape for the ground-truth agent |
| `USE_MOCK_PIPELINE` | Dev-mode toggle (see below). Leave `false`/unset in production. |

A full audit run makes ~9+ LLM calls plus web search/scrape, so it realistically
takes a couple of minutes end-to-end — that's expected, not a hang. The
floating **"Load Stage Demo Profile"** button in the bottom-right bypasses the
live pipeline entirely and shows a hardcoded flawless result, protecting a
live demo from API rate limits or network issues.

### Dev-mode mock pipeline

Set `USE_MOCK_PIPELINE=true` in `.env` to make `/api/audit` skip the real
Mastra workflow entirely and return an instant, deterministic mock result
derived from whatever name/role you typed — no Fireworks/Firecrawl calls, no
multi-minute wait, no API credits spent. This is separate from the "Load
Stage Demo Profile" button: that button always shows one fixed hardcoded
result and is meant for live demos; this flag makes the *real form
submission path* fast for UI iteration and works with any input. It's
read server-side only (`app/api/audit/route.ts`), so it's never bundled to
the client — but treat it like any other env var that must not be set to
`true` on a deployed/production instance.

## Run with Docker

```bash
docker build -t findable .
docker run -p 3000:3000 --env-file .env findable
```

Then open http://localhost:3000.

## Validate

```bash
pnpm run build
npx tsc --noEmit
pnpm run lint
```

Manual checks: empty-field validation on the form; submitting a real profile
runs the full pipeline and renders a report (score, radar chart, AI-says vs.
verified-truth comparison, recommendations); the "How is this calculated?"
tooltip toggles; the demo button jumps straight to a full result regardless
of pipeline state; layout holds at low resolution.
