# AI-Perception Agent — Fixed Query Templates

These 5 templates are fired at Gemma (via Fireworks AI) as-is, substituting
`{{name}}` and `{{role}}`. Keep them fixed across runs so Consistency scoring
is meaningful — do not vary wording between people.

1. `Who is {{name}}? What do they do?`
2. `What is {{name}} known for professionally?`
3. `Is {{name}} credible or notable in the field of {{role}}?`
4. `What are {{name}}'s key achievements or credentials?`
5. `Tell me everything you know about {{name}}.`

Each query is sent independently (no shared conversation context, fired in
parallel) and the raw answer is captured verbatim for the Gap-Analysis Agent.
