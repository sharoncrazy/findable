# AEO Scoring Rubric

Composite AEO Score = sum of 5 weighted sub-metrics, 0-100 total.

| Sub-metric | Weight | What it measures | Scored from |
|---|---|---|---|
| Visibility | 25 | Does the AI know this person exists at all | perception answers (all 5) |
| Accuracy | 25 | Is the information factually correct vs. ground truth | gap list: `wrong`, `outdated` |
| Depth | 20 | Specific, substantive detail vs. generic filler | gap list: `thin` |
| Consistency | 15 | Stability of the answer across rephrased queries | perception answers (variance across the 5) |
| Framing | 15 | Neutral/positive tone vs. negative or identity-confused | gap list: `identity_confused`; tone of raw answers |

Each sub-metric is scored on its own scale (max = its weight), by an LLM
judge following the prompt in `prompts/scoring.md`, then summed.

This doc is the single source of truth for the rubric — reused verbatim in
the dashboard's "how this score was calculated" panel and the pitch deck.
