---
project: "Santos-Morales® Website"
version: "1.1"
status: active
paused: false
paused_reason: ~
buffer_threshold: 3
last_run: ~
last_activity: "2026-08-27"
---

# queue.md — Santos-Morales® Website

> Planner owns this file. No other agent writes to it.
> Builder writes only inside its assigned sprint file (## Builder Notes section).

---

## Active



**SM-07 — Contact** — Builder assigned 2026-05-25 · Built 2026-05-25 · **Blocked — Formspree endpoints pending**

---

## Ready

Specs written, acceptance criteria defined. Builder can pick these up via `.next()`.


~~SM-01R — Homepage Refine~~ → **Done** (see below)
~~SM-01 — Homepage~~ → **Done** (see below)
~~SM-02 — How We Work~~ → **Done** (see below)
~~SM-03 — About~~ → **Done** (see below)

---

~~SM-04 — Work~~ → **Done** (see below)

---

~~SM-05 — Insights Index~~ → **Done** (see below)
~~SM-06 — Anchor Article~~ → **Done** (see below)
~~SM-08 — Supporting Articles~~ → **Done** (see below)

---

### SM-07 — Contact ⬅ BLOCKED
**Priority:** 7 · **Builder:** Website · **File:** `sprints/sprint-07-contact.md`
**Dependencies:** SM-02R done ✓ required
**Notes:** Page built. All HTML, CSS, JS complete. Three forms wired (contact, insights email capture, article email capture). Blocked on Formspree account creation — two placeholder IDs need to be replaced before live testing can confirm end-to-end submission. See Builder Notes for exact swap instructions.

---

## Parked — Copy work, on hold at Nemo's request (2026-08-27)

Not blocked, not ready. Nemo asked to leave the copy alone for now. Do not pick these up without checking first.

### SM-17 ⏸ — Client list (May 26 feedback, item 2)
**Priority:** 2 · **Builder:** Website + Copy · **File:** *not yet specced*
**Notes:** `/work` still shows Guinness and Powerade. Nemo asked for Atlantis Bahamas, Breeze Airways, Neiman Marcus, YouTube, Polaroid, WorkMoney and Bugaboo instead — better examples of design systems and workflow automation. Each needs its situation/system/change written. More urgent than it was: the new case study links straight to `/work`, so it is now the page visitors land on next.

---

### SM-18 ⏸ — Chameleon Collective footer credit (May 26 feedback, item 1)
**Priority:** 3 · **Builder:** Website + Copy · **File:** *not yet specced*
**Notes:** Footer shout-out to Chameleon Collective with a link, a short note that Santos-Morales is part of CC, and a blurb on CC being founded on collective capitalism, linking that too. Source material from the CC and collective capitalism sites. Global footer — touches all 10 pages.

---

## Blocked / Stalled

**SM-07 — Contact** — Built, pending Formspree endpoint setup. Replace `REPLACE_CONTACT_FORM_ID` in `contact.html` and `REPLACE_SUBSCRIBE_FORM_ID` in `insights.html`, `insights/the-case-for-brand-systems.html`, `insights/we-stopped-making-brand-guides.html`, and `insights/the-tastemakers-new-job.html`. Create free account at formspree.io → two forms: `contact` + `insights-subscribe`. (SM-08 added two more article pages to the scope — all five files need the swap.)

---

## Proposed — Post-Launch Backlog

Not yet approved for build. Waiting on user approval before entering Ready.

| ID | Item | Type | Notes |
|---|---|---|---|
| SM-01R.2 | Homepage — four pillars cycle diagram | Website | The "four pillars as a connected cycle" concept was attempted in SM-01R (SVG approach) and removed — felt wrong. The concept is valid and worth solving deliberately. Needs a design exploration pass before speccing. Not a launch blocker. |
| SM-10 ⏸ | `/work/[redacted-client]` detail | Website | Full case study detail. Priority post-launch. **Blocked on SM-15** — inherits the case study template. First task of SM-10 is promoting the template CSS to `styles.css` Section 16 (Section 15 is Utilities). |
| SM-11 ⏸ | `/work/atlantis` detail | Website | System story detail. **Blocked on SM-15** — inherits the case study template. |
| SM-12 ⏸ | `/work/guinness` detail | Website | System story detail. **Blocked on SM-15** — inherits the case study template. |
| SM-13 ⏸ | `/work/powerade` detail | Website | System story detail. **Blocked on SM-15** — inherits the case study template. |
| SM-14 ⏸ | Monthly Insights article #2 | Copy | Next editorial piece. Topic TBD — prior article ideas from idea-kit now shipped as SM-08. |
| SM-19 ⏸ | POV reframe (May 26 feedback, item 3) | Copy | Reframe the site from selling a product to sharing a point of view — a philosophy on how the studio has been working with clients lately, balancing creativity, efficiency and speed for best ROI. Touches the homepage, How We Work, and the case study's closing line. The largest remaining item and a real writing project; needs its own planning pass before speccing. |
| SM-20 | Real form handling | Website | Contact form and four email captures currently compose a `mailto:` to juan@chameleon.co. Works, but nothing is captured or measurable. Formspree, or a Vercel serverless handler. |
| SM-21 | Dark mode | Website | Nemo wanted it available; design-language.md defines the dark token set but no toggle exists. |
| SM-22 | Accessibility pass | Website | Never audited. Contrast ratios, visible focus states, heading order, alt text, reduced-motion coverage. |
| SM-23 | Merge Vercel Web Analytics PR | Website | Branch `vercel/install-vercel-web-analytics-2t7f3f`, opened 2026-06-02, never merged. Pairs naturally with SM-16 — no point improving discovery without measuring it. |
| SM-24 | Consolidate duplicate brand docs | Chore | Root `BRAND.md` / `colors.md` / `design-language.md` / `personality.md` / `typography.md` are tracked, but `Project Specs/` holds newer, larger copies plus `voice-and-tone.md`. Two sources of truth — the exact failure the CC case study is about. Pick one location and delete the other. |

---

## Done

### SM-09 — Article diagram legibility
**Completed:** 2026-08-27 · **Artifacts:** `insights/we-stopped-making-brand-guides.html`, `insights/the-tastemakers-new-job.html`, `styles.css` Section 16
**Summary:** The four inline article diagrams rendered all their labels as SVG `<text>`, which scaled with the viewBox to roughly 6px at 375px. Diagnosis found the deeper problem: **three of the four were not charts at all** — two comparison tables and a layered stack, drawn as pictures. Rebuilt those as real HTML (`.art-table`, `.art-stack`); only the genuine line chart stayed SVG, with its labels moved to HTML (`.art-chart`).
**Result:** smallest text in any diagram is now 10–11px at 375px, down from ~6px, and no longer scales with the viewport. Tables restack to single-column below 640px, with each cell carrying its column name via `data-col`. **~180 words of substantive content became indexable** — SVG `<text>` is poorly read by search engines, so on a site whose stated job is SEO this content was effectively invisible.
**Verified:** rendered at 1280px and 375px; no horizontal overflow; tag balance clean; all four figures legible.
**Note:** no copy was written — every word was moved verbatim from the SVG under the copy freeze.


### SM-16 — Findable & Shareable
**Completed:** 2026-08-27 · **Verified live**
**Artifacts:** `/og/` (11 cards) · favicon set + `site.webmanifest` · `sitemap.xml` · `robots.txt` · `404.html` · social meta + JSON-LD on all 10 pages
**Builder notes:** `sprints/sprint-16-findable-shareable.md`
**Summary:** `og:image` 0 → 10 pages, canonical 1 → 10, JSON-LD 4 → 10. Cards generated headless at 1200×630 from each page's existing h1 and eyebrow — copy was frozen, so nothing new was authored.
**Live verification:** LinkedIn unfurls correctly · 404 renders · favicon reads in-tab · Slack initially showed no card, traced to Slack's workspace-wide unfurl cache holding a pre-deploy result, confirmed by re-pasting with a `?v=2` query string.
**Outstanding:** favicon and OG art are placeholders — Nemo is designing replacements. They swap file-for-file in `/og/` and at root, no markup change. `X-Robots-Tag: noindex` on preview deployments assumed but never confirmed.


### SM-15 — Case Study: Chameleon Collective + email links
**Completed:** 2026-08-27 · **Live:** `/work/teaching-a-brand-to-build-itself.html`
**Artifacts:** `work/teaching-a-brand-to-build-itself.html`, card on `work.html`, mailto swap across `contact.html` + `insights.html` + 3 articles, 11 patterns in `components/index.md`, copy at `Working Files/case-teaching-a-brand-to-build-itself.md`
**Builder notes:** `sprints/sprint-15-case-cc-brand-dna.md` → six revisions logged
**Summary:** Built the reusable `/work/[slug]` template that unblocks SM-10 – SM-13. Content went through two structural rounds — first the token inventory was replaced by the three-tier Architecture plus a practices section, then the hero was rebuilt from scratch after five directions were compared in `Working Files/hero-studies.html`. Final hero is the Brand DNA fan-out. All 10 Formspree placeholders replaced with `mailto:juan@chameleon.co`. Publish gate lifted by Nemo. Merged to `main` and live.
**Handoff:** template CSS is page-level — promote to `styles.css` Section 16 as SM-10's first task. Related-case cards link to `../work.html` as placeholders until SM-10 – SM-13 ship.


### SM-08 — Supporting Articles
**Completed:** 2026-05-29 · **Artifacts:** `insights/we-stopped-making-brand-guides.html`, `insights/the-tastemakers-new-job.html`, `styles.css` (Section 14), `insights.html` (article grid), `components/index.md`
**Builder notes:** `sprints/sprint-08-supporting-articles.md` → Builder Notes section
**Summary:** All non-Formspree criteria met. Article layout patterns (ArticleHeader, ArticleBody, ArticleFooter) promoted to `styles.css` Section 14 — token bug on SM-06 anchor article corrected as side effect (undefined `--radius-card` and `--color-surface-light` resolved). ArtDiagram component added. Both article pages built from promoted template. Four inline editorial diagrams shipped: A1 (Brand Guide vs. Brand System comparison table), A2 (System Stack horizontal bands), B1 (Inverse Relationship line chart), B2 (Old Model vs. New Model comparison table). `insights.html` article grid added. Formspree endpoints remain pending user action across 5 files. Diagram mobile readability (SVG text ~6px at 375px) queued as SM-09 for a future refine pass.

---

### SM-06 — Anchor Article
**Completed:** 2026-05-25 · **Artifact:** `insights/the-case-for-brand-systems.html`
**Builder notes:** `sprints/sprint-06-anchor-article.md` → Builder Notes section
**Summary:** All 21 criteria met across CSS promotions, copy, and page. `.arrow-btn--sm/xs`, `.sr-only`, and `.cat-pill` all promoted to `styles.css` and registered in `components/index.md`. Article page built as reusable template: obsidian header, 720px reading column, pull quote, related articles, CTA, and email capture. Full SEO/OG/JSON-LD schema. Insights publish gate lifted — `insights.html` now has a live article to link to. Handoff flags: email capture forms site-wide use `action="#"` — SM-07 establishes the form handling pattern all prior email captures should follow. Article layout classes to promote to `styles.css` when SM-08 ships.

---

### SM-05 — Insights Index
**Completed:** 2026-05-25 · **Artifact:** `/insights.html`
**Builder notes:** `sprints/sprint-05-insights-index.md` → Builder Notes section
**Summary:** All 9 acceptance criteria met. Featured split layout (1.5fr/1fr) with anchor piece dominant. Email capture on obsidian canvas (overrides wireframe per spec). 3-col article grid expandable — no hardcoded count. Full SEO + Open Graph tags. Article schema markup on all cards. Two CSS promotions flagged for SM-06: `.arrow-btn--sm/xs` modifiers and `.sr-only` utility currently in page CSS, should move to `styles.css` before Contact page build.

---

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
