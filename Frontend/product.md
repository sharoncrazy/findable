# Front-End Prompt Checklist & Engineering Specification
**Target Framework:** Next.js 14+ (App Router)  
**Styling Engine:** Tailwind CSS  
**Component Architecture:** Radix UI / Shadcn UI / Lucide Icons  
**Data Visualization:** Recharts (Radar Chart)

Feed this exact markdown instruction file to your AI code-generation agent to build the front-end components from scratch.

---

## 🛠️ Phase 1: Global Setup & Core Layout Shell

### Step 1.1: Root Theme and Layout Configurator
* **Task:** Configure the global layout wrapper and theme parameters.
* **Prompt for AI Agent:**
  > "Create a Next.js App Router root layout component in `src/app/layout.tsx` using TypeScript. Integrate Tailwind CSS and set up a dark-mode optimized aesthetic using a charcoal background (`bg-slate-950`) and crisp slate text boundaries. Define a global navigation header component that stays pinned to the top. The header must display the product title '**Findable**' on the left with a futuristic teal badge, and an aligned text label on the right indicating '**Team Trinity | Track 3**'[cite: 1, 2]. Ensure the entire layout is wrapped in a responsive container that prevents text clipping or scaling breakage, making it safe to display on low-resolution conference projectors[cite: 1]."

---

## 🛫 Phase 2: Building the Core UI Features

### Step 2.1: Feature 1 - Profile Submission Landing Page
* **Task:** Create the user intake interface[cite: 1, 2].
* **Prompt for AI Agent:**
  > "Create a client-side React component in `src/app/page.tsx` using the `"use client";` directive. Design a prominent, centered profile input card with a subtle border gradient. The form must capture three specific fields matching our PRD requirements[cite: 1, 2]:
  > 1. **Full Name** (HTML Text input field, placeholder: 'e.g., Jaisurya', required)[cite: 1, 2]
  > 2. **Role / Professional Domain** (HTML Text input field, placeholder: 'e.g., Full Stack AI Developer', required)[cite: 1, 2]
  > 3. **LinkedIn or Website URL** (HTML URL input field, placeholder: 'https://linkedin.com/in/...', optional)[cite: 1, 2]
  > Include a large submission button labeled '**Analyze My AI Footprint**'[cite: 1, 2]. Use local React states (`useState`) to manage form fields and handle errors dynamically."

### Step 2.2: Feature 2 - Live Multi-Agent Pipeline Progress Stepper
* **Task:** Create the real-time processing sequence visualization[cite: 1, 2].
* **Prompt for AI Agent:**
  > "Create a React component named `ProgressTracker.tsx` in `src/components/`. This component needs to show an animated, step-by-step loading state to keep judges engaged during the live demo[cite: 1, 2]. Design a vertical timeline timeline component with glowing node dots. Use a state variable called `pipelineStatus` that cycles through these phases[cite: 1]:
  > * `SEARCHING_WEB`: Highlight Step 1: 🔍 *"Ground-Truth Agent: Searching the web & extracting verified facts..."*[cite: 1, 2]
  > * `QUERYING_AI`: Highlight Step 2: 🤖 *"AI-Perception Agent: Asking Gemma via Fireworks AI..."*[cite: 1, 2]
  > * `ANALYZING_GAPS`: Highlight Step 3: 🔄 *"Gap-Analysis Agent: Diffing discrepancies & identity issues..."*[cite: 1, 2]
  > * `SCORING`: Highlight Step 4: 📊 *"Scoring Agent: Computing rubric weights across metrics..."*[cite: 1, 2]
  > * `GENERATING_RECOMMENDATIONS`: Highlight Step 5: 💡 *"Recommendation Agent: Finalizing actionable optimization copy..."*[cite: 1, 2]
  > Ensure each completed step changes from a loading spinner to a crisp green checkmark icon."

### Step 2.3: Feature 3 - Prominent AEO Score Hero Section
* **Task:** Display the final metric clearly[cite: 1, 2].
* **Prompt for AI Agent:**
  > "Create a component named `ScoreHero.tsx` in `src/components/`. It must take a numeric `compositeScore` prop (0 to 100)[cite: 1, 2]. Build a massive circular visual layout frame. Inside the circle, display the score number in huge, bold typography[cite: 1, 2]. Write conditional styling code based on the score threshold: if the score is under 50, use crimson red accents; if between 50 and 74, use amber orange; if 75 or higher, use emerald green. Right beneath the score, add a small, clickable tooltip link labeled '*How is this calculated?*' which reveals a small information card explaining the 5 weighted AEO sub-metrics (Visibility 25%, Accuracy 25%, Depth 20%, Consistency 15%, Framing 15%)[cite: 1, 2]."

### Step 2.4: Feature 4 - Analytical Sub-Metric Radar Chart
* **Task:** Render the graphical data visualization[cite: 1, 2].
* **Prompt for AI Agent:**
  > "Create a component named `MetricsChart.tsx` in `src/components/`. Import `Radar`, `RadarChart`, `PolarGrid`, `PolarAngleAxis`, and `ResponsiveContainer` from the `recharts` library[cite: 1]. The component must receive an object containing the five sub-metrics from our data contract[cite: 1, 2]: `visibility`, `accuracy`, `depth`, `consistency`, and `framing`[cite: 1, 2]. Format this data into a Recharts-friendly array structure[cite: 1]. Style the chart polygon with a semi-transparent teal fill and a sharp neon-teal border stroke to match a high-tech dashboard style[cite: 1]."

### Step 2.5: Feature 5 - Side-by-Side Reality Comparison Grid
* **Task:** Display the factual discrepancies[cite: 1, 2].
* **Prompt for AI Agent:**
  > "Create a component named `ComparisonView.tsx` in `src/components/`. Implement a responsive grid layout that splits into two equal-width columns on desktop screens (`grid-cols-1 md:grid-cols-2 gap-6`)[cite: 1].
  > * **Left Card:** Styled with an orange glow border tint. Title it **'What AI Says About You'** and map the raw or structured text string outputs from the AI-Perception Agent inside a scrollable box[cite: 1, 2].
  > * **Right Card:** Styled with an emerald green glow border tint. Title it **'The Verified Truth'** and map the factual text strings built by the Ground-Truth Agent inside a matching scrollable box[cite: 1, 2]."

### Step 2.6: Feature 6 - Actionable Recommendations Checklist
* **Task:** Show the concrete optimization steps[cite: 1, 2].
* **Prompt for AI Agent:**
  > "Create a component named `RecommendationsList.tsx` in `src/components/`. It must receive an array of string items representing the 3 to 5 concrete action items generated by the pipeline[cite: 1, 2]. Render these items as an elegant checklist. Each list item box must have an alert icon on the left, a bold action title, and a small tag label denoting metadata like `'High Priority'` or `'AEO Fix'` to give it a polished, comprehensive product feel[cite: 1]."

---

## 🛡️ Phase 3: Hackathon Fail-safes & Defensive Layout Elements

### Step 3.1: Feature 7 - The Hardcoded "Live Demo" Safety Net Toggle
* **Task:** Protect the presentation against API timeouts or network outages[cite: 1, 2].
* **Prompt for AI Agent:**
  > "Create a utility service component or mock state switch within the main form handler. Write a fallback function that intercepts a hidden button press (e.g., an absolute-positioned floating diagnostic button labeled '⚡ Load Stage Demo Profile' visible only to presenters)[cite: 1]. When clicked, it must immediately halt all live server polling requests, bypass actual network fetches, and populate the dashboard components with hardcoded mock result JSON parameters mimicking a flawless end-to-end audit run[cite: 1]. This ensures the frontend dashboard stays completely interactive on stage even if backend APIs experience latency or rate limits during the presentation[cite: 1, 2]."