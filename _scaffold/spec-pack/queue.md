---
project: "Santos-Morales® Website"
version: "1.1"
status: active
paused: false
paused_reason: ~
buffer_threshold: 3
last_run: ~
last_activity: "2026-05-25"
---

# queue.md — Santos-Morales® Website

> Planner owns this file. No other agent writes to it.
> Builder writes only inside its assigned sprint file (## Builder Notes section).

---

## Active

**SM-05 — Insights Index** — Builder assigned 2026-05-25

---

## Ready

Specs written, acceptance criteria defined. Builder can pick these up via `.next()`.

---

~~SM-01R — Homepage Refine~~ → **Done** (see below)
~~SM-01 — Homepage~~ → **Done** (see below)
~~SM-02 — How We Work~~ → **Done** (see below)
~~SM-03 — About~~ → **Done** (see below)

---

~~SM-04 — Work~~ → **Done** (see below)

---

### SM-05 — Insights Index ⬅ IN PROGRESS
**Priority:** 5 · **Builder:** Website · **File:** `sprints/sprint-05-insights-index.md`
**Dependencies:** SM-02R done ✓ required · SM-06 must exist before publishing.
**Notes:** Email capture required. Article grid must expand cleanly as new pieces publish.

---

### SM-06 — Anchor Article
**Priority:** 6 · **Builder:** Copy + Website · **File:** `sprints/sprint-06-anchor-article.md`
**Dependencies:** SM-02R done ✓ required
**Notes:** Copy complete — `Working Files/article-the-case-for-brand-systems.md`. Remaining: article page template (HTML). Builder picks up Part B only.

---

### SM-07 — Contact
**Priority:** 7 · **Builder:** Website · **File:** `sprints/sprint-07-contact.md`
**Dependencies:** SM-02R done ✓ required
**Notes:** Simplest page. Form must be functional and tested before marking done.

---

## Blocked / Stalled

*Nothing blocked.*

---

## Proposed — Post-Launch Backlog

Not yet approved for build. Waiting on user approval before entering Ready.

| ID | Item | Type | Notes |
|---|---|---|---|
| SM-01R.2 | Homepage — four pillars cycle diagram | Website | The "four pillars as a connected cycle" concept was attempted in SM-01R (SVG approach) and removed — felt wrong. The concept is valid and worth solving deliberately. Needs a design exploration pass before speccing. Not a launch blocker. |
| SM-08 | Two supporting launch articles | Copy | Must exist before site launches — titles TBD |
| SM-09 | `/work/[redacted-client]` detail | Website | Full case study detail. Priority post-launch. |
| SM-10 | `/work/atlantis` detail | Website | System story detail. |
| SM-11 | `/work/guinness` detail | Website | System story detail. |
| SM-12 | `/work/powerade` detail | Website | System story detail. |
| SM-13 | Monthly Insights article #1 | Copy | "We Stopped Making Brand Guides. Here's What We Make Instead." |

---

## Done

### SM-04 — Work
**Completed:** 2026-05-25 · **Artifact:** `/work.html`
**Builder notes:** `sprints/sprint-04-work.md` → Builder Notes section
**Summary:** All 10 acceptance criteria met. Featured redacted case dominant with stat bar (directional arrows). Three supporting cases (Atlantis, Guinness, Powerade) in 3-col vgrid — chaos → system → change format throughout. Kyocera omitted (no details available — optional per spec). Global `.vgrid--2` mobile rule added to `styles.css`; about.html workaround removed. Three new patterns registered in `components/index.md`: Stat Bar, System Cards, Work Hero. Handoff flags: supporting case system descriptions are directional drafts pending client confirmation; stat bar arrows to be replaced with hard numbers when available.

---

### SM-03 — About
**Completed:** 2026-05-25 · **Artifact:** `/about.html`
**Builder notes:** `sprints/sprint-03-about.md` → Builder Notes section
**Summary:** All 9 acceptance criteria met. Vermillion-bordered obsidian hero, founding insight prose section, philosophy pull-quote (brand-colored display type + border-left), capabilities 2×2 grid (Creative Direction → Brand Systems → Operational Design → AI Integration), embedded+portfolio side-by-side flex layout, credential tags. All 6 new patterns logged to `components/index.md`. One CSS gap flagged: `.vgrid--2` has no global mobile collapse rule in `styles.css` — page-specific override applied; CSS maintenance sprint recommended before SM-04 or any future page using `.vgrid--2`.

---

### SM-01R — Homepage Refine
**Completed:** 2026-05-25 · **Artifact:** `/index.html` (in place)
**Builder notes:** `sprints/sprint-01R-homepage-refine.md` → Builder Notes section
**Summary:** All eight refine items executed. Type scale pushed up, proof section converted to obsidian, eyebrow labels corrected to plain vermillion text, nav floating card with shadow, Font Awesome icons added, entrance animations wired, copy sharpened. Three acceptance criteria flagged by verification pass — resolved by Planner as follows: (1) Hero headline at ~60px is correct for the content-height layout with chart — the 96–100px target was written for a full-viewport hero that no longer exists; (2) Icons in problem cells (not answer pillars) was an in-session user decision, accepted as the pattern; (3) Cycle diagram deferred to SM-01R.2 in backlog — the SVG approach was attempted and rejected, needs a dedicated design exploration.

---

### SM-02R — Shared CSS Architecture + Token Reconciliation
**Completed:** 2026-05-25 · **Artifacts:** `/styles.css`, `/scripts.js`, `/components/index.md`
**Builder notes:** `sprints/sprint-02R-shared-css.md` → Builder Notes section
**Summary:** Full design system token vocabulary implemented in `styles.css`. All shorthand vars (`--v`, `--c`, `--o`, `--t`) replaced with semantic tokens site-wide. Nav, buttons, canvas, footer, animations, and SM-02 component patterns extracted to shared stylesheet. Shared JS (nav, scroll, fade observer) extracted to `scripts.js`. Component library created at `components/index.md`. Zero visual regression confirmed. One token correction: light-mode scrollbar thumb changed from vermillion to obsidian — vermillion was invisible against the vermillion body background. `colors.md` updated to reflect this.

---

### SM-02 — How We Work
**Completed:** 2026-05-25 · **Artifact:** `/how-we-work.html`
**Builder notes:** `sprints/sprint-02-how-we-work.md` → Builder Notes section
**Summary:** All four pillars built, engagement model, sticky CTA, responsive. Merged to main via PR #1. Live on Vercel. Builder flagged CSS duplication — addressed in SM-02R.

---

### SM-01 — Homepage
**Completed:** 2026-05-24 · **Artifact:** `/index.html`
**Builder notes:** `sprints/sprint-01-homepage.md` → Builder Notes section
**Refine items outstanding** (non-blocking, queue when SM-02 through SM-04 are done):
- Type scale: push display sizes up — wireframe energy was softened in build
- Nav scroll: add transparency, subtle stroke + shadow when floating over dark sections
- Images/illustrations: page is all type — diagrams or visual aids needed in key sections
- Icons: Font Awesome free approved — add to pillar and proof sections
- Eyebrow treatment: update to plain vermillion text (no pill) per new design system rule
- Entrance animations: fadeUp per design system spec — deferred to refine pass
- Proof section canvas: was built as vermillion — needs update to obsidian per new rule
- Copy: sharpen for personality and human voice per voice-and-tone.md update

---

## Lifecycle Reference

| Transition | Trigger |
|---|---|
| `ready → active` | Builder calls `.next()`, Planner marks in-progress |
| `active → done` | Builder writes completion note in sprint file; Planner updates queue |
| `active → blocked` | Builder writes block note in sprint file; Planner triages |
| `blocked → ready` | Planner resolves minor blocks; major blocks pause queue and notify user |
| `proposed → ready` | User approves idea; Planner specs it |
