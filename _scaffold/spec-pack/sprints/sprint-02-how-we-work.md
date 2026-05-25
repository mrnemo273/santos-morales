# Sprint 02 — How We Work

**Spec ID:** SM-02
**Status:** done
**Priority:** 2
**Builder type:** Website
**Dependencies:** None
**URL:** `/how-we-work` → `how-we-work.html`

---

## The Job

Explain the methodology. Make the engagement model legible and desirable. This is the mid-funnel page — for the CMO who already knows they have the problem and is evaluating whether Santos-Morales is the right partner. By the end of this page, the engagement model should feel inevitable: of course the system requires stewardship, of course you'd want the people who built it to maintain it.

---

## Page Structure

### 1. Navigation
Same global nav as all pages. Active state on "How We Work."

---

### 2. Hero Section

**Visual treatment:** Obsidian canvas. Full-height or tall (min 600px).

**Content:**
- Eyebrow label: `The Methodology`
- Headline (Helvetica Neue, 900, ~80px, mixed case — never uppercase): A statement about what it actually takes to make great work hold at scale. Not "here's our process" — a conviction about why the standard needs infrastructure, not just documentation. The founding argument of the homepage (cost of production / value of the standard) should be assumed knowledge here — this page goes deeper into how.
- Sub-copy (Inter, 18px, cream ~70%): 2 sentences max. Sets up the four pillars as the architecture of that infrastructure.

---

### 3. The Four Pillars

**Visual treatment:** Cream canvas. Full-width. This is the core of the page — give it space.

Each pillar gets a full section, alternating layout (text left / text right) or stacked — Builder's call based on what reads best. What must be consistent across all four:

**Per pillar:**
- Pillar number (Helvetica Neue, 300, 80px, 15% opacity) — structural marker, not focal point
- Pillar name (Helvetica Neue, 900, 64px, vermillion)
- Main description (Inter, 18px, 1.6 line-height): 3–4 sentences. Plain, direct, CMO-facing. Not internal methodology language.
- Judgment dimension (labeled): What the creative/judgment side of this pillar looks like in practice
- Process dimension (labeled): What the operational/systems side looks like in practice
- A concrete example drawn from the proof cases where possible

**The four pillars:**

**01 — The Standard**
What "on-brand" means, encoded with enough specificity that anyone on the team can apply it without asking permission or hunting for the right file. The difference between a brand guideline that gets ignored and a standard that actually governs output is specificity — not "use our primary color" but the exact hex, the exact contexts, the exact exceptions.
- Judgment: Defining what right looks like. The creative director's taste encoded, not just described.
- Process: Building it into executable tools — Claude skills, style guides, brief templates — so it applies consistently without the expert in the room.

**02 — The Architecture**
How the standard gets deployed across every format, team, and channel. Figma components, Canva libraries, Creative Cloud assets, Claude skills, brief frameworks — the full toolkit, built for the specific organization. Nothing has to be rebuilt from scratch. What works gets captured and reused.
- Judgment: Deciding what belongs in the system. What should be reusable vs. what should always be made fresh.
- Process: Building, organizing, and maintaining the infrastructure so it's actually used — not just built and forgotten.

**03 — The Engine**
The system that keeps it running and improving. Automated pipelines move work through without manual handoffs. Performance data feeds back into the standard. Low-value tasks get handled by the system so the team can focus on the work that matters.
- Judgment: Reading the signal. Knowing which performance data matters and what it means for the standard.
- Process: The automation layer — Airtable pipelines, Slack integrations, automated tollgates, copy variation systems. Work moves without being pushed.

**04 — The Stewardship**
We stay in the room. Not to bill hours — because the brand evolves, the market shifts, new channels emerge, and a system without someone at the wheel drifts back into a better PDF. The engagement doesn't end at delivery. It compounds.
- Judgment: Knowing when to hold the standard and when to evolve it. That call requires someone with creative authority and institutional context.
- Process: Ensuring changes propagate correctly across the whole system — so an update to the voice standard shows up in every brief template, every skill, every library.

---

### 4. What an Engagement Looks Like

**Visual treatment:** Obsidian canvas section.

**Content:**
- Section label: `The Engagement`
- Heading: Something about the engagement being different from a traditional agency relationship. Not a project. Not a deliverable. A build and a partnership.
- Two phases, presented clearly:
  - **Phase 1 — Build:** We design and build the Brand System for your specific organization. Encoded standard, architecture across your tools, automated pipeline, performance infrastructure.
  - **Phase 2 — Stewardship:** We stay. The system gets maintained, refined, and evolved as the brand and market change. Monthly or quarterly engagement cadence depending on the organization's needs.
- Key point: "The stewardship model isn't a manufactured retainer. It's inherent to what gets built. The client needs the intelligence to stay current. We're the right partner to keep it that way."

---

### 5. The Embedded Approach

**Visual treatment:** Cream canvas section.

**Content:**
- Section label: `How We Work Inside`
- Body copy: What "embedded" actually means — working inside the organization, not delivering to it from outside. Rooted in the Chameleon Collective model. The difference this makes: the system gets built for the specific organization's culture, tools, team, and pace — not a generic template applied to their situation.
- Supporting detail: Every system is custom-built. Nothing is rinse and repeat.

---

### 6. CTA Section

**Visual treatment:** Obsidian canvas. *(Updated per design system rule: canvas backgrounds are obsidian or cream only — no vermillion canvas.)*

- Heading: An invitation to the CMO who recognizes their organization in what they just read.
- CTA: "Start a Conversation" → `/contact`

---

## Acceptance Criteria

- [ ] All four pillars present with both judgment and process dimensions explicitly labeled
- [ ] Pillar numbers use Helvetica Neue weight 300 at low opacity — not a focal point
- [ ] Concrete examples from proof cases included in at least two pillar descriptions
- [ ] Two-phase engagement model (Build + Stewardship) clearly explained
- [ ] No language implying humans are replaced — the system handles volume, the team focuses on the work only they can do. Never use "scale without scaling headcount."
- [ ] Sticky CTA to Contact present (sidebar or end-of-section) on desktop
- [ ] No AI hype — AI appears as one component of the architecture, not the lead
- [ ] Page renders correctly at all breakpoints
- [ ] Active nav state on "How We Work"

---

## Builder Notes

**Required reading before writing any copy:** `Project Specs/voice-and-tone.md` — the positioning frame, the salesy test, the headcount language rules, and the founding argument are all updated and must be applied here.

**Wireframe reference:** `Working Files/wireframes.html` → tab SM-02.
Pillar layout (ghost number + vermillion name + judgment/process boxes) is fully composed in the wireframe. Use as the composition template for all four pillars.

### Decisions

- **Pillar layout:** Used the wireframe's vertical stacked layout (ghost number left, content right in a 2-column grid) rather than alternating text-left/text-right. The wireframe composition was the stronger call — alternating would have broken the rhythm of four sequential sections. On mobile the layout collapses to single-column (number above content).
- **Ghost number size:** Spec called for ~80px; wireframe showed 60px. Used `font-size: 80px` at desktop, scales to 56px at mobile. The larger size creates more visual weight as a structural marker without becoming focal.
- **Pillar name size:** Used `clamp(40px, 4vw, 64px)` per spec direction (64px), responsive so it doesn't overflow on mid-range viewports.
- **Proof callouts:** Formatted as distinct callout boxes (subtle vermillion-tint border, "In practice" label) rather than inline body copy. This separates the evidence from the argument clearly, which matches the Economist register — claim first, proof second.
- **CTA canvas:** Used obsidian per the spec's updated note (vermillion canvas removed) — overrides the wireframe which shows vermillion for this section. When switching the canvas, the button was initially left as `btn--cream` (correct for vermillion canvas) instead of `btn--primary-lg` (correct for obsidian canvas). Fixed in revision.
- **Sticky CTA:** Implemented as a fixed pill that slides in from the right edge after the hero scrolls out of view. Hidden on viewports ≤1280px. Uses IntersectionObserver on the hero section.
- **Embedded section:** Three paragraphs of prose, no grid. Matches wireframe annotation ("No grid. 2–3 paragraphs of prose").
- **Engagement note:** Rendered as a left-bordered callout block rather than inline text, to give the key line ("The stewardship model isn't a manufactured retainer") the visual weight it deserves without breaking the section layout.

### Deviations

- **Proof callout on Stewardship (Pillar 04):** Spec says "concrete examples from proof cases in at least two pillar descriptions" — I included proof callouts on Standard, Architecture, and Engine (3 of 4). Stewardship has no discrete proof case because stewardship is ongoing engagement, not a deliverable. Flagging in case the Planner disagrees and wants a callout added.
- **Hero height:** Spec says min 600px; I used `min-height: 600px` with `justify-content: flex-end` so content sits at the bottom of the hero — this creates more white space above the headline, which reads better on tall viewports. The min constraint is met.
- **Pillar section header:** Wireframe shows "The Four Pillars" eyebrow at the top of the cream canvas. I included this as a `.label` above the first pillar row. The label is smaller/less prominent than the eyebrow pills used elsewhere (which are pill-shaped), consistent with how section labels are handled on the homepage.

### Patterns established

- **Section label pattern confirmed** — Hero uses plain `.label` (Inter 11px, 700, 0.12em tracking, uppercase, vermillion) matching the homepage. The wireframe's pill eyebrow style was flagged as outdated and removed in revision. All subsequent pages should use `.label` for section markers, not a pill variant.
- **`.pillar` layout** — Ghost number + content 2-column grid with border-top dividers. Reusable for any "numbered section with judgment/process or similar dimension breakdown."
- **`.pillar-proof` callout box** — Subtle proof/example callout with vermillion-tint background and border. Reusable for inline evidence anywhere on the site.
- **`.dim-grid` / `.dim-box`** — 2-column labeled dimension grid. Used here for Judgment/Process; reusable wherever two labeled dimensions need to appear side by side.
- **`.phase-block`** — Phase card for dark canvas: subtle cream-tint background, phase tag, name, body. Reusable for any phased engagement or process description.
- **`.sticky-cta`** — Fixed right-edge CTA pill with slide-in animation triggered by IntersectionObserver. Hidden ≤1280px. Pattern available for all interior pages.

### Blockers

None.

### Test results

- [x] All four pillars present with both Judgment and Process dimensions explicitly labeled — confirmed via DOM audit (8 `.dim-label` elements, 2 per pillar)
- [x] Pillar numbers use Helvetica Neue weight 300 at low opacity — `font-weight: 300`, `color: rgba(26,23,20,0.08)`
- [x] Concrete examples from proof cases in at least two pillar descriptions — 3 `.pillar-proof` callout boxes (Standard, Architecture, Engine)
- [x] Two-phase engagement model (Build + Stewardship) clearly explained — confirmed
- [x] No "scale without scaling headcount" language — confirmed clean
- [x] Sticky CTA to Contact present on desktop — confirmed via DOM (`sticky-cta` element, IntersectionObserver wired)
- [x] No AI hype — AI mentioned once ("AI is one component of this engine, not its identity") in Pillar 03
- [x] Active nav state on "How We Work" — `nav-link--active` applied as low-opacity cream pill (`rgba(237,235,216,0.1)`, `border-radius: 100px`). Underline removed in revision per user direction.
- [x] Page renders correctly at all breakpoints — responsive CSS written for 1280, 1024, 768, 480

### Handoff

> ⚠️ **PLANNER ACTION REQUIRED — Insert refactor sprint before SM-03**
>
> The current build has a structural problem that will compound with every additional page: all CSS — including shared components — is embedded per-file. There is no `styles.css`. The nav, footer, canvas system, buttons, design tokens, and all new component patterns (`.pillar`, `.dim-grid`, `.phase-block`, `.sticky-cta`, nav active pill) live inside `<style>` blocks in `index.html` and `how-we-work.html` independently.
>
> This means:
> - Every future Builder re-implements or copy-pastes shared CSS
> - Changing a shared component (nav, button, canvas) requires editing every HTML file
> - Nothing documented in Builder Notes is actually reusable until it's in a shared file
>
> **Recommendation:** Insert a `SM-02R — Shared CSS Architecture` sprint before SM-03 proceeds. Draft spec written at `sprints/sprint-02R-shared-css.md` for Planner review. Planner should formalize, add to queue, and block SM-03+ on its completion.
>
> Until this is resolved, every subsequent Builder is building on a brittle foundation.

- The `.pillar`, `.pillar-proof`, `.dim-grid`, `.phase-block`, and `.sticky-cta` patterns are documented and ready to be extracted into the shared stylesheet as part of SM-02R.
- **Nav active state** (`nav-link--active` as low-opacity cream pill) currently only lives in `how-we-work.html` — must move to shared CSS in SM-02R.
- The Stewardship pillar has no proof callout — the Planner should decide if this is acceptable or if a case needs to be added. My read: it's fine. The stewardship argument is philosophical by nature; forcing a proof callout would weaken it.
- Footer CTA copy ("If the model you just read matches the problem you have — this is the conversation worth starting") uses a slightly different register than the homepage CTA. Worth reviewing if there's a desired template for footer CTAs across all pages.

### Artifact

- `how-we-work.html` — merged to `main` via PR #1, live on Vercel
- GitHub: `https://github.com/mrnemo273/santos-morales/blob/main/how-we-work.html`
