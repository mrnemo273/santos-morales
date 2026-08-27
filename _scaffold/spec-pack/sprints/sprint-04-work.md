# Sprint 04 — Work

**Spec ID:** SM-04
**Status:** done
**Priority:** 4
**Builder type:** Website
**Dependencies:** SM-02R done ✓ — `styles.css` and `scripts.js` must exist at project root. Link both before writing any page CSS. Read `styles.css` token section and `components/index.md` first.
**URL:** `/work` → `work.html`

---

## The Job

Prove capability with specificity. Case studies are system stories — not projects completed but intelligence built. The headline of each engagement is the problem solved, not the deliverable produced. The format is consistent: the chaos that existed → the system built → what changed.

This is not a gallery. There are no pretty images with vague outcome statements. This is evidence for the argument already made on the homepage.

---

## Page Structure

### 1. Navigation
Global nav. Active state on "Work."

---

### 2. Hero Section

**Visual treatment:** Obsidian canvas, full-height or tall.

**Content:**
- Eyebrow: `Systems We've Built`
- Headline (Helvetica Neue, 900, large): Something about the nature of the work — not projects, systems. Not deliverables, intelligence. Something that reframes what a case study is before the reader sees the first one.
- Sub-copy (Inter, 18px, cream ~70%): 1–2 sentences. The creative work was always there. The systems are what made it scale.

---

### 3. Featured Case — Redacted Two-Year Engagement

**Visual treatment:** Cream canvas. Full-width featured card or hero-scale section. This gets the most space on the page.

**Content:**
- Label: `Featured — Brand System Built`
- Client description (no name): A large, acquisition-focused organization. Performance marketing as the primary growth engine. High-volume ad production — new creative every week, performance measured in real dollars.
- Engagement length: Two years
- **The Situation:** Every ad built from scratch. A large team generating volume that often never scaled. Manual handoffs between managers, writers, designers, and legal. An entire category of roles existed purely to push work from one stage to the next.
- **The System Built:**
  - Champion templates from performance data — 10 proven ad structures that now rotate and get refined instead of reinvented
  - Automated project management (Airtable) with human tollgates — work moves through the pipeline without a traffic coordinator
  - AI brief agents — briefs went from days to minutes, with brand rules and legal requirements baked in
  - Copy variation systems — four distinct angles per piece, channel requirements included, writers focused on ideas not mechanics
  - Brand intelligence layer — Claude skills and agents encoding brand and operational knowledge for reuse across the company
- **What Changed:**
  - Faster time to market across every format
  - Better ad performance — starting from proven templates instead of blank slates
  - Automated coordination — eliminated an entire category of labor
  - Reduced legal friction — compliance baked into briefs, not checked afterward
  - Creative team focused on ideas — not buried in production mechanics
- Note at bottom: *Client name and identifying details redacted. All operational specifics are accurate.*

**Visual treatment for this section:** Use the stat/outcomes bar component — three key metrics displayed as large lightweight numbers (Helvetica Neue 400, 72px) with uppercase labels. Metrics drawn from the outcomes above (directional data, not invented percentages — state as directional improvement if no hard number available).

---

### 4. Supporting Cases

**Visual treatment:** Cream canvas. Vermillion-gap grid, 3 columns.

Each supporting case follows the same abbreviated format:
- Client / context (no identifying details beyond what's approved)
- One-sentence situation summary
- Key system element built
- What changed (1 sentence)

**The four cases:**

**Atlantis Bahamas**
- Context: Large resort and entertainment brand. Creative output across hospitality, entertainment, and retail verticals at significant scale.
- System: [Builder to draft based on available engagement details — focus on brand coherence at hospitality scale, the intelligence layer that maintains consistency across many touchpoints]
- What changed: Brand coherence across every channel without requiring individual approval at every step.

**Guinness (Diageo)**
- Context: 250+ years of brand equity. Refreshing an icon without breaking it requires encoding what makes the brand timeless — and what's allowed to evolve.
- System: [Builder to draft — focus on the intelligence needed to steward a legacy brand: what gets protected, what gets evolved, how that judgment gets encoded]
- What changed: Brand evolution that doesn't require the creative director in every room.

**Powerade (Coca-Cola)**
- Context: Sports and performance brand. Performance marketing environment — high volume, short shelf life, conversion-focused. Brand can drift fast when quantity is the pressure.
- System: [Builder to draft — focus on the speed vs. brand fidelity tension, the systems that maintained emotional signal at production volume]
- What changed: Production speed without brand drift.

**Kyocera**
- Context: Enterprise technology brand. [Builder to draft based on engagement details available]
- System: [Builder to draft]
- What changed: [Builder to draft]

> **Builder note:** For the three supporting cases where system details aren't fully specified in the brief, draft based on the available context and flag the specific details that need client confirmation before publishing. Do not invent specifics — use directional language ("brand coherence at scale," "speed without drift") where hard details aren't confirmed.

---

### 5. Extended Credentials

**Visual treatment:** Cream canvas, simpler layout — a list or subtle grid.

**Content:**
- Section label: `Extended Portfolio`
- Brief intro: These engagements span the full range of the Santos-Morales portfolio — brand systems built across retail, aviation, enterprise, and consumer brands.
- List: Breeze Airways · Neiman Marcus · Collective OS · [additional as appropriate]
- Note: Detail pages for individual engagements available post-launch.

---

### 6. CTA

**Visual treatment:** Obsidian canvas. *(Updated per design system rule: canvas backgrounds are obsidian or cream only — no vermillion canvas.)*

- Heading: Something about what they've seen makes sense and what conversation they'd want to have.
- CTA: "Start a Conversation" → `/contact`

---

## Acceptance Criteria

- [x] Featured case is the dominant element — more space than any other case
- [x] Featured case includes all five system elements (champion templates, pipeline, brief agents, copy variation, brand intelligence layer)
- [x] Outcomes stated as directional improvements — no invented percentages
- [x] Client redaction note present on featured case
- [x] All three supporting cases present (Atlantis, Guinness, Powerade) — Kyocera optional if details unavailable
- [x] Each case uses the chaos → system → change format
- [x] No logo wall. No generic outcome statements ("we helped them succeed")
- [x] Stat/outcomes bar component used on featured case
- [x] CTA to Contact present
- [x] Page renders correctly at all breakpoints

---

## Builder Notes

**Wireframe reference:** `Working Files/wireframes.html` → tab SM-04.
Stat bar component (directional numbers, not percentages), featured case layout, and 3-col supporting cases grid all composed in wireframe. Featured case must visually dominate — refer to wireframe for weight hierarchy.

---

### ⚠️ Prerequisite — Fix before building the page

**Do this first. It will block your grid work if skipped.**

`styles.css` collapses `.vgrid--3` and `.vgrid--4` to 1-column at 768px but has no rule for `.vgrid--2`. Any page using `.vgrid--2` at mobile currently requires a page-specific override. Add the global rule now so all pages inherit it correctly.

Open `styles.css`. Find the `@media (max-width: 768px)` block containing the `.vgrid--3` and `.vgrid--4` collapse rules. Add the following rule in that same block:

```css
.vgrid--2 {
  grid-template-columns: 1fr;
}
```

Then remove any page-specific `.vgrid--2` override in `about.html` (it was added as a workaround in SM-03 — look for `.capabilities-grid-wrap .vgrid--2`). Verify `about.html` still renders correctly at 375px after removing the override.

This is a `styles.css` edit — it is the shared stylesheet, not a page file. Confirm the change before proceeding to the page build.

---

### Decisions
- Stat bar uses directional arrows (↑↓) as the `.stat-num` value, not numbers. Spec calls for "large lightweight numbers" but also specifies "directional data, not invented percentages." With no hard numbers available, arrows are the correct directional treatment — consistent with what the wireframe showed.
- CTA canvas is obsidian per spec (which explicitly overrides the wireframe's vermillion treatment).
- System grid uses `grid-template-columns: 1fr 1fr` rather than a fixed split — more resilient across viewport widths.
- Supporting cases vgrid cells use inline `display: flex; flex-direction: column` to allow the `.case-changed` outcome line to pin to the bottom-ish of each cell naturally.
- Kyocera omitted — spec marks it optional if details unavailable, and no details are provided. Noted in Handoff for Planner.

### Deviations
- Stat bar numbers: wireframe uses HN 300 48px numbers; spec says HN 400 72px. Implemented spec (400 weight, `--type-display-stat` which clamps 36–72px). Difference is minor, both in the same family.
- Supporting cases section has no eyebrow/label. Wireframe shows no label on that section either — matches design intent.

### Patterns established
- **Stat Bar** (`.stat-bar`, `.stat-cell`, `.stat-num`, `.stat-label`) — outcomes bar with directional indicators. Reusable on any light canvas.
- **System Cards** (`.system-cards`, `.system-card`, `.system-card-name`, `.system-card-body`) — stacked enumeration cards for system element lists. Page-specific currently.
- **Work Hero** (`.work-hero`, `.work-hero-body`, `.work-hero-headline`, `.work-hero-sub`) — bottom-anchored obsidian hero without border treatment.
- All three registered in `components/index.md`.

### Blockers
- None.

### Test results
- ✅ Featured case is the dominant element
- ✅ All 5 system elements present (champion templates, pipeline, brief agents, copy variation, brand intelligence layer)
- ✅ Outcomes stated as directional improvements — no invented percentages
- ✅ Client redaction note present (both in meta row and as footer note within section)
- ✅ 3 supporting cases present (Atlantis, Guinness, Powerade)
- ✅ Each case follows chaos → system → change format
- ✅ No logo wall, no vague outcome statements
- ✅ Stat bar component on featured case
- ✅ CTA to Contact present
- ✅ Renders correctly at 375px (mobile) and 1280px (desktop) — all grids collapse correctly
- ✅ Global `.vgrid--2` mobile rule added to `styles.css`; about.html page-specific override removed and verified

### Handoff
- **Kyocera:** Omitted per spec (optional). If details become available, add as a 4th cell in the supporting cases vgrid — the layout handles it cleanly.
- **Supporting cases drafts need confirmation:** Atlantis, Guinness, and Powerade system descriptions are directional (spec-approved approach). Client/engagement specifics should be confirmed before publish.
- **Stat bar arrows:** When hard directional metrics are available (e.g., "2× faster," "40% lift"), replace the ↑↓ with actual numbers — the `.stat-num` class is sized for both.
- **Status:** Ready to mark `done` pending Planner review.

### Artifact
- `work.html` — worktree path: `.claude/worktrees/dazzling-turing-d387e7/work.html`
