# Findable — AEO Footprint Dashboard

A frontend-only Next.js dashboard that audits a person's "AI footprint" — what AI models say about you versus verified truth — and returns a composite AEO (Answer Engine Optimization) score with sub-metric radar chart, gap analysis, and recommendations.

Built from `product.md` (Front-End Prompt Checklist & Engineering Specification).

## Stack

- **Next.js 16** (App Router) + **React 19**
- **Tailwind CSS v4** (global `@import "tailwindcss";`, no `tailwind.config.js`)
- **Recharts** — radar chart
- **lucide-react** — icons

> Per `AGENTS.md`, all Next.js patterns follow the version-matched docs in `node_modules/next/dist/docs/` (Next.js 16.2.10). Pages/layouts are Server Components by default; interactive UI is marked `"use client"`.

## Scope

Frontend only. The 5-agent pipeline (Ground-Truth, AI-Perception, Gap-Analysis, Scoring, Recommendation) runs **client-side with timers over mock data** — no Fireworks AI / Gemma calls, no web search, no API keys. The hidden presenter button (Step 3.1) instantly loads a hardcoded flawless result, so the dashboard stays fully interactive on stage even if a real backend is unavailable.

## Features (from `product.md`)

| # | Feature | Component |
|---|---------|-----------|
| 1 | Profile submission landing page | `app/page.tsx` + `components/ProfileForm.tsx` |
| 2 | Live multi-agent pipeline progress stepper | `components/ProgressTracker.tsx` |
| 3 | Prominent AEO score hero section | `components/ScoreHero.tsx` |
| 4 | Analytical sub-metric radar chart | `components/MetricsChart.tsx` |
| 5 | Side-by-side reality comparison grid | `components/ComparisonView.tsx` |
| 6 | Actionable recommendations checklist | `components/RecommendationsList.tsx` |
| 7 | Hardcoded "Live Demo" safety-net toggle | `app/page.tsx` (presenter button) |
| — | Pinned header (Findable / Team Trinity \| Track 3) | `components/Header.tsx` + `app/layout.tsx` |

## File structure

```
demo_hacl/
├── app/
│   ├── layout.tsx          # Dark shell, pinned Header, responsive container
│   ├── globals.css         # Tailwind v4 import + slate-950 base
│   └── page.tsx            # Client state machine: form → processing → result
├── components/
│   ├── Header.tsx
│   ├── ProfileForm.tsx     # 3 fields, validation, gradient card
│   ├── ProgressTracker.tsx # 5-step glowing timeline
│   ├── ScoreHero.tsx       # Circular score + "How is this calculated?" tooltip
│   ├── MetricsChart.tsx    # Recharts radar (5 weighted metrics)
│   ├── ComparisonView.tsx  # Orange (AI says) vs Emerald (truth) columns
│   └── RecommendationsList.tsx
└── lib/
    ├── types.ts            # AuditResult, SubMetrics, PipelinePhase, etc.
    └── mockData.ts         # DEMO_RESULT + generateMockResult(input)
```

## How it works

1. **Landing (`form`)** — `ProfileForm` captures Full Name (required), Role (required), LinkedIn/Website URL (optional). `page.tsx` validates and rejects empty required fields inline.
2. **Processing (`processing`)** — `handleSubmit` runs `runPipeline()`, which steps `phaseIndex` 0→4 every ~900ms. `ProgressTracker` shows a spinner on the active step and a green checkmark on completed steps.
3. **Result (`result`)** — after the final phase, `generateMockResult(form)` populates the dashboard:
   - `ScoreHero` shows `compositeScore` with conditional color (crimson `<50`, amber `50–74`, emerald `≥75`) and a tooltip listing the 5 weighted metrics (Visibility 25%, Accuracy 25%, Depth 20%, Consistency 15%, Framing 15%).
   - `MetricsChart` renders the radar of the 5 sub-metrics in teal.
   - `ComparisonView` shows AI perception (orange) vs verified truth (emerald).
   - `RecommendationsList` shows 3–5 tagged action items.
4. **Demo safety net (Step 3.1)** — the floating `⚡ Load Stage Demo Profile` button halts any running pipeline and loads `DEMO_RESULT` immediately, bypassing the simulated fetch.

## Data contract (`lib/types.ts`)

```ts
export type PipelinePhase =
  | 'SEARCHING_WEB' | 'QUERYING_AI' | 'ANALYZING_GAPS'
  | 'SCORING' | 'GENERATING_RECOMMENDATIONS';

export interface SubMetrics {
  visibility: number; accuracy: number; depth: number;
  consistency: number; framing: number;
}

export interface RecommendationItem { title: string; tag: string; }

export interface AuditResult {
  compositeScore: number;
  metrics: SubMetrics;
  aiSays: string[];
  verifiedTruth: string[];
  recommendations: RecommendationItem[];
}
```

## Setup & run

```bash
npm install        # installs next/react/tailwind already present
npm install recharts lucide-react
npm run dev        # http://localhost:3000
```

## Validate

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Manual checks: empty-field validation; the 5-step tracker animates to a populated dashboard; score color flips at 50/75; the "How is this calculated?" tooltip toggles; the demo button jumps straight to a full result; layout holds at low resolution (grid collapses to one column).
