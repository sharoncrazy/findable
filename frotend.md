# Findable — Frontend Enhancement Plan (EXECUTABLE)

> Scope decision: **all 7 components** (Header, ProfileForm, ProgressTracker,
> ComparisonView + ScoreHero, MetricsChart, RecommendationsList). This is a
> **refinement pass** — ~80% of the original 4-component spec is already
> implemented; this plan closes the gaps and extends the design language to the
> 3 hero components the original spec omitted.

## PREREQUISITE — CSS foundation (NOT yet present, spec assumed it was)
`frotend.md` §3 assumed `animate-fade-in` and themed scrollbars were
"already wired." They are **not** — `app/globals.css` is only 18 lines.
Add the following to `app/globals.css` (Tailwind v4 syntax: `--animate-*`
inside `@theme`, `@keyframes` + `@utility` at top level):

```css
@theme inline {
  /* ...existing tokens... */
  --animate-fade-in: fade-in 0.5s ease-out both;
}

@keyframes fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

@utility scrollbar-ai {
  scrollbar-width: thin;
  scrollbar-color: rgb(249 115 22 / 0.6) transparent;
  &::-webkit-scrollbar { width: 6px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb {
    background-color: rgb(249 115 22 / 0.6);
    border-radius: 9999px;
  }
}

@utility scrollbar-truth {
  scrollbar-width: thin;
  scrollbar-color: rgb(16 185 129 / 0.6) transparent;
  &::-webkit-scrollbar { width: 6px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb {
    background-color: rgb(16 185 129 / 0.6);
    border-radius: 9999px;
  }
}
```

## SYSTEM-WIDE BRAND & VISUAL RULES (from original spec)
- Canvas `bg-slate-950` (#020617); Surface `bg-slate-900/60 backdrop-blur-xl`.
- Caution accent (AI) `orange-500/400`; Trust accent (Verified) `emerald-500/teal-400`.
- Low-opacity borders (`border-slate-800/80`, accent `/20`) + hover upscale.
- Soft ambient glows via `shadow-[0_0_50px_-12px_rgba(...)]`, not harsh borders.
- `tracking-tight` on headings; `transition-all duration-300 ease-out` on interactives;
  `animate-fade-in` entrances.

## COMPONENT SPECS (deltas vs current code)

### 1. Header — align to spec
`bg-slate-950/40 backdrop-blur-md border-b border-slate-900` (currently
`bg-slate-950/80 backdrop-blur border-slate-800`). Keep teal "Findable"
badge, responsive subtitle, team meta.

### 2. ProfileForm — finish the CTA + focus + errors
- CTA → `bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950
  transition-all duration-300 ease-out hover:scale-[1.01]
  hover:shadow-[0_0_25px_rgba(20,184,166,0.4)] active:scale-[0.99]`.
- Inputs → `focus:border-teal-400 focus:ring-4 focus:ring-teal-500/10`.
- Errors → add `animate-fade-in` (keep `text-rose-400 text-xs mt-1`).

### 3. ProgressTracker — active node ring
Active node → `ring-8 ring-teal-950/50` (currently `ring-4 ring-slate-950`).
Done = emerald check + glow (already correct). Pending = gray emoji (correct).

### 4. ComparisonView — stagger + themed scrollbars
- Each paragraph: `animate-fade-in` + `style={{ animationDelay: `${i*75}ms` }}`.
- AI scroll container: add `scrollbar-ai`; Truth container: add `scrollbar-truth`
  (keep `max-h-72 overflow-y-auto`).

### 5. ScoreHero — entrance (already polished)
Add `animate-fade-in` to the section; keep glow ring + "How is this calculated?".

### 6. MetricsChart — glass surface
Wrap in `bg-slate-900/60 backdrop-blur-xl border-slate-800/80`
(stay teal/emerald radar strokes).

### 7. RecommendationsList — elevate cards
Section `border-slate-800/80`; each `<li>` →
`border-slate-800/80 bg-slate-900/60 transition-all duration-300 ease-out
hover:border-teal-400/30 animate-fade-in` + staggered `animationDelay`.

## TECHNICAL CONSTRAINTS
- Tailwind v4 (CSS config via `@theme`/`@utility`); no `tailwind.config.js`.
- Strict TS for props/states/maps/events (already satisfied).
- Prefer composable classes; inline styles only for `animationDelay` math.
- Read `node_modules/next/dist/docs/` first (done — stubs; using v4 conventions).

## VALIDATION
- `pnpm run build && npx tsc --noEmit && pnpm run lint` clean.
- `pnpm dev` → form (gradient CTA + focus glow); submit mock → ProgressTracker
  nodes animate; result shows staggered AI/Truth cards with thin themed scrollbars;
  cohesive ScoreHero/MetricsChart/RecommendationsList; no unknown-class warnings.
- Mobile width: subtitle hides, ComparisonView 1-col, layout holds.
