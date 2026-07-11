# Findable — Product Requirements Document
### Personal AEO (Answer Engine Optimization) Score
**Team:** Node And Edges
**Event:** AMD Developer Hackathon: ACT II — Track 3 (Unicorn Track)
**Date:** July 2026

---

## 1. Project Title
**Findable** — Know how AI sees you.

---

## 2. Short Description
Findable is an AI agent platform that scores how well a person is represented and discoverable by AI answer engines (like Gemma-powered assistants), then gives them concrete steps to improve it — the SEO audit, reinvented for the AI era.

---

## 3. Long Description

### 3.1 Problem Statement
Search behavior is shifting from "10 blue links" to a single AI-generated answer. When someone asks an AI *"Who is [name]? What do they do? Are they credible?"*, the answer that comes back may be incomplete, outdated, generic, or flat-out wrong — and the person has no visibility into any of it. There is no established tool today that lets an individual professional, creator, consultant, or founder measure and manage their personal brand inside AI answer engines the way SEO tools let them manage their Google ranking.

### 3.2 Solution
Findable is a multi-agent system that:
1. Builds a **ground-truth profile** of a person from real, verifiable sources.
2. Simulates how AI answer engines currently describe that person.
3. Compares the two to identify gaps, inaccuracies, and missed opportunities.
4. Produces a composite **AEO Score (0–100)** across five sub-metrics.
5. Delivers specific, actionable recommendations to improve AI discoverability and accuracy.

### 3.3 Why Now
AI-mediated search (ChatGPT, Gemini, Perplexity, AI Overviews) is becoming a primary discovery surface for hiring, partnerships, media, and client acquisition. Personal brand management has not caught up. Findable is positioned as the first mover in "Personal AEO."

### 3.4 Target Users
- Freelancers & consultants who are found (or not) via AI-assisted searches
- Founders & executives managing public credibility
- Job seekers wanting to know what AI tells recruiters about them
- Creators & thought leaders tracking their AI footprint

---

## 4. Technology and Category Tags
`AI Agents` `Multi-Agent Systems` `LLM` `Gemma` `Fireworks AI` `AMD Developer Cloud` `ROCm` `AEO` `Personal Branding` `React` `Startup / Product` `Unicorn Track`

---

## 5. Goals & Success Criteria

### 5.1 Hackathon Goals
| Goal | Description |
|---|---|
| Working core agent loop | End-to-end: input → ground truth → AI perception → score → recommendations |
| Technical depth | Genuine multi-agent orchestration, not a single prompt wrapper |
| Demo polish | Clean, live-demoable dashboard a judge can watch in real time |
| AMD platform usage | Fireworks AI (Gemma inference) + AMD Developer Cloud (ROCm) meaningfully used |

### 5.2 Judging Criteria Alignment (Track 3 — Unicorn Track)
| Criterion | How Findable Addresses It |
|---|---|
| Creativity & Originality | Novel application of AEO to individuals, not companies |
| Product/Market Potential | Broad addressable market (any professional), clear freemium path |
| Completeness | Full working pipeline + polished dashboard within scope |
| Use of AMD Platforms | Gemma via Fireworks for inference; AMD Developer Cloud/ROCm for backend and optional scoring fine-tune |

---

## 6. Scope

### 6.1 In Scope (MVP — build in 1–2 days)
- Ground-Truth Agent (web search + optional LinkedIn/site URL input)
- AI-Perception Agent (Gemma via Fireworks, fixed query template set)
- Gap-Analysis Agent (structured comparison of ground truth vs AI answers)
- Scoring Agent (5 sub-metrics, LLM-judge based composite score)
- Recommendation Agent (3–5 actionable next steps)
- Dashboard UI: score display, radar chart, AI-answer vs ground-truth comparison, recommendations list

### 6.2 Out of Scope / Stretch (build only if time remains)
- Fine-tuned classifier on AMD GPU for depth/sentiment scoring
- Multi-model comparison (Gemma vs. alternate model)
- Shareable PDF report / public profile link
- Historical score tracking over time
- "BrandLens" (company mode) and "EchoCheck" (misinformation mode) — mentioned only as platform roadmap in the pitch

---

## 7. Core Agent Architecture

```
User Input (name, role/domain, optional URLs)
        │
        ▼
[1] Ground-Truth Agent ──► structured profile (facts, achievements, sources)
        │
        ▼
[2] AI-Perception Agent ──► raw AI answers (Gemma via Fireworks, ~5 query templates)
        │
        ▼
[3] Gap-Analysis Agent ──► diff: missing / wrong / outdated / confused-identity / thin
        │
        ▼
[4] Scoring Agent ──► composite AEO Score (0–100) across 5 sub-metrics
        │
        ▼
[5] Recommendation Agent ──► 3–5 concrete action items
        │
        ▼
Dashboard (React)
```

### 7.1 Agent Responsibilities
| Agent | Input | Output | Notes |
|---|---|---|---|
| Ground-Truth Agent | Name, role, optional URLs | Structured JSON profile | Web search + fetch |
| AI-Perception Agent | Name, role | Raw AI-generated answers | Gemma via Fireworks AI |
| Gap-Analysis Agent | Ground truth + AI answers | Structured gap list | LLM comparison, not free text |
| Scoring Agent | Gap list | Composite score + sub-scores | LLM-judge + rubric |
| Recommendation Agent | Gap list + scores | Action items | User-facing copy |

---

## 8. AEO Scoring Model

| Sub-Metric | Weight | What It Measures |
|---|---|---|
| Visibility | 25 | Does the AI know this person exists at all |
| Accuracy | 25 | Is the information factually correct vs. ground truth |
| Depth | 20 | Specific, substantive detail vs. generic filler |
| Consistency | 15 | Stability of the answer across rephrased queries |
| Framing | 15 | Neutral/positive tone vs. negative or identity-confused |

**Composite Score = sum of weighted sub-metrics, 0–100.**

---

## 9. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| LLM Inference | Gemma via Fireworks AI | Perception queries, gap analysis, LLM-judge scoring |
| Compute/Backend | AMD Developer Cloud (ROCm) | Hosts agent orchestration; optional fine-tuning |
| Frontend | React | Dashboard UI |
| Search/Retrieval | Web search + fetch | Ground-truth data collection |
| Containerization | Docker | Required for hackathon submission |

---

## 10. User Flow
1. User lands on Findable, enters name + role/domain (+ optional LinkedIn/site URL)
2. System runs the 5-agent pipeline (progress shown live for demo effect)
3. Dashboard displays:
   - Overall AEO Score (large, prominent)
   - Radar chart of the 5 sub-metrics
   - Side-by-side card: "What AI says about you" vs. "The verified truth"
   - Recommendations list with specific, actionable fixes
4. (Stretch) User can share/export the report

---

## 11. Risks & Mitigations
| Risk | Mitigation |
|---|---|
| Web search returns thin data for low-profile individuals | Allow user-supplied URLs as ground-truth seed |
| LLM-judge scoring feels arbitrary to judges | Keep rubric transparent and shown in UI; explain methodology in demo |
| Time overrun on agent pipeline | Ship core loop first; treat fine-tuning/multi-model as optional stretch |
| Gemma/Fireworks rate limits during demo | Cache a pre-run example as backup for live demo |

---

## 12. Submission Checklist (lablab.ai)
- [ ] Project Title
- [ ] Short Description
- [ ] Long Description
- [ ] Technology and Category Tags
- [ ] Cover Image
- [ ] Video Presentation
- [ ] Slide Presentation
- [ ] Public GitHub Repository (with README: setup + usage instructions)
- [ ] Demo Application Platform
- [ ] Application URL
- [ ] Containerized submission (Docker)

---

## 13. Roadmap (Post-Hackathon / Platform Vision)
Findable's core agent pipeline (ground-truth → AI-perception → gap analysis → score → recommend) is designed to generalize beyond individuals:
- **Findable** (live) — Personal AEO Score
- **BrandLens** (future) — Company/Product AEO Auditor with competitive benchmarking
- **EchoCheck** (future) — Misinformation & identity-confusion detection for reputation risk

This positions Findable as the first mode of a broader "AEO platform," strengthening the product/market potential narrative for judges.