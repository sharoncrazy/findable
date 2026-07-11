# Findable — Developer Checklist
### AMD Developer Hackathon: ACT II — Track 3 (Unicorn Track)
**Team:** Node And Edges

Roles are split by ownership area, but the pipeline only works if the JSON contracts between agents are agreed early — do that together before splitting off.

---

## 0. Shared Kickoff Checklist (all three, do together first)
- [ ] Confirm AMD AI Developer Program sign-up done for all members
- [ ] Confirm Fireworks AI API credits + AMD Developer Cloud access active
- [ ] Agree on the JSON schema for: Ground-Truth Profile, AI-Perception Output, Gap-Analysis Output, Score Output, Recommendation Output
- [ ] Set up shared GitHub repo (public, with README skeleton)
- [ ] Set up Docker base structure for containerized submission
- [ ] Agree on the 5 fixed AI-perception query templates
- [ ] Agree on the AEO scoring rubric weights (Visibility 25 / Accuracy 25 / Depth 20 / Consistency 15 / Framing 15)

---

## 1. Full Stack AI Developer — Jaisurya
**Ownership:** End-to-end orchestration, agent pipeline glue, deployment on AMD Developer Cloud

- [ ] Set up AMD Developer Cloud (ROCm) instance/environment
- [ ] Build the orchestration layer that chains all 5 agents (Ground-Truth → Perception → Gap-Analysis → Scoring → Recommendation)
- [ ] Implement Fireworks AI API integration (Gemma model calls) as a shared, reusable service
- [ ] Define and enforce the JSON contract between backend agents and frontend
- [ ] Build the API layer (endpoints the frontend calls: submit person, get pipeline status, get results)
- [ ] Implement caching/fallback for a pre-run demo example (protects live demo from rate limits/downtime)
- [ ] Handle error states across the pipeline (thin data, API failures, timeouts)
- [ ] Set up Docker containerization for the full submission
- [ ] Deploy end-to-end working demo (backend + frontend reachable via one URL)
- [ ] Write the GitHub README (setup + usage instructions, per hackathon requirement)
- [ ] Support both Sharon and Loganathan at the integration points (backend↔frontend, backend↔agents)
- [ ] Stretch: wire up AMD GPU fine-tuning job for scoring classifier, if time allows

---

## 2. Backend AI Developer — Sharon
**Ownership:** Agent logic and prompt/scoring design — the "intelligence" of the pipeline

- [ ] Build the **Ground-Truth Agent**: web search + fetch logic, structured profile extraction (facts, achievements, sources)
- [ ] Build the **AI-Perception Agent**: fire the 5 fixed query templates at Gemma via Fireworks, capture raw answers
- [ ] Build the **Gap-Analysis Agent**: structured diff logic — missing / wrong / outdated / identity-confused / thin, output as structured JSON (not free text)
- [ ] Build the **Scoring Agent**: LLM-judge + rubric hybrid producing the 5 sub-metric scores and composite 0–100 score
- [ ] Build the **Recommendation Agent**: convert gap list + scores into 3–5 specific, actionable recommendations
- [ ] Write and refine prompts for each agent; keep them versioned/documented for the pitch (judges like seeing the methodology)
- [ ] Test scoring consistency — same person run twice should give a stable score
- [ ] Prepare 2–3 test profiles (varying visibility levels: well-known, moderate, low-profile) to validate the pipeline handles edge cases
- [ ] Document the scoring rubric clearly for use in both the UI ("how this score was calculated") and the pitch deck
- [ ] Stretch: prepare a small labeled dataset for a fine-tuned depth/sentiment classifier (if fine-tuning is attempted on AMD GPU)

---

## 3. Frontend Developer — Loganathan
**Ownership:** Dashboard UI/UX — the demo polish layer

- [ ] Build the landing/input page: name + role/domain + optional LinkedIn/site URL fields
- [ ] Build a live pipeline progress view (shows each agent running — strong demo effect: "searching the web," "asking Gemma," "scoring," etc.)
- [ ] Build the results dashboard:
  - [ ] Large, prominent AEO Score display
  - [ ] Radar chart of the 5 sub-metrics (Visibility, Accuracy, Depth, Consistency, Framing)
  - [ ] Side-by-side card: "What AI says about you" vs. "The verified truth"
  - [ ] Recommendations list (clear, actionable, visually distinct)
- [ ] Handle loading, empty, and error states gracefully (e.g., low-visibility person, API failure)
- [ ] Ensure the UI works cleanly on the projector/demo screen (readable fonts, no clipping, works at demo resolution)
- [ ] Connect frontend to Jaisurya's API layer using the agreed JSON contract
- [ ] Polish pass: consistent styling, spacing, color system — this is a judged criterion (completeness/product feel)
- [ ] Stretch: shareable report view / export (PDF or public link)
- [ ] Prepare the live demo flow in the UI (know exactly which person/query you'll type on stage)

---

## 4. Shared Pre-Submission Checklist (all three)
- [ ] Full pipeline runs end-to-end without manual intervention
- [ ] Docker container builds and runs cleanly from a fresh clone
- [ ] GitHub repo is public with complete README
- [ ] Cover image, video presentation, and slide presentation prepared
- [ ] Project Title, Short Description, Long Description, Technology/Category Tags finalized (see PRD)
- [ ] Application URL live and tested on a different network/device
- [ ] Demo rehearsed at least once, timed, with a backup cached example ready
- [ ] Submission completed on lablab.ai before deadline