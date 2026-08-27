# Sprint 03 — About

**Spec ID:** SM-03
**Status:** done
**Priority:** 3
**Builder type:** Website
**Dependencies:** SM-02R done ✓ — `styles.css` and `scripts.js` must exist at project root. Link both before writing any page CSS. Read `styles.css` token section and `components/index.md` first.
**URL:** `/about` → `about.html`

---

## The Job

Establish what Santos-Morales is as a firm — the philosophy, the team, the specific combination of capabilities, and why it makes this work. This is not a founder story. It's not two bios with headshots. It's the answer to: "Who are these people and why are they the right ones to solve this problem?"

The central tension — creativity doesn't scale, systems can sacrifice creativity — should be front and center. Santos-Morales was built to hold both sides of that tension and prove they're not mutually exclusive.

---

## Page Structure

### 1. Navigation
Global nav. Active state on "About."

---

### 2. Hero Section

**Visual treatment:** Vermillion body, obsidian canvas. Full-height or very tall.

**Content:**
- Eyebrow: `About Santos-Morales®`
- Headline (Helvetica Neue, 900, large): Leads with the tension. Something like: creativity doesn't scale — and yet the demand for it at scale has never been greater. That's the problem we were built for.
- Sub-copy (Inter, 18px, cream): 1–2 sentences. What Santos-Morales is in plain terms: a systems-minded design firm. We don't believe systems sacrifice creativity. That tension is the point.

---

### 3. The Founding Insight

**Visual treatment:** Cream canvas.

**Content:**
- Section label: `Why We Exist`
- Body copy (Inter, 18px, generous line-height): The observation that led to this. Working inside enterprise organizations for years — embedded in the creative operation, not delivering to it from outside — they kept seeing the same thing: brilliant creative people buried in production, brands drifting because the judgment that built them lived in someone's head and not in the system, and budgets disappearing into work that never scaled.

The insight wasn't that AI would fix this. It was that the infrastructure was always the problem. The brands that got it right weren't the ones with the best campaigns — they were the ones with the best systems.

---

### 4. What Systems-Minded Design Means

**Visual treatment:** Obsidian canvas section.

**Content:**
- Section label: `The Philosophy`
- Heading: "Systems-minded design" — defined, not assumed
- Body: What this means in practice. Not sacrificing creativity for process. Not sacrificing rigor for aesthetics. Holding both — and treating the productive tension between them as the source of the best work. A system without judgment becomes a factory. Judgment without a system stays in one person's head. The combination is what makes creativity at scale possible.
- Supporting point: The portfolio already proves it. Many of the projects Santos-Morales has built — across hospitality, consumer brands, performance marketing, enterprise — were built with Figma design systems, component libraries, and structured creative processes. For the same reasons: speed, accuracy, brand fidelity. Before "Brand Systems" was the frame, this was already the practice.

---

### 5. The Capabilities

**Visual treatment:** Cream canvas. Vermillion-gap grid.

**Content:**
- Section label: `What We Bring`
- Intro line: These aren't separate departments. They're applied together on every engagement.
- Four capability areas in a 2×2 or 4-column grid:
  - **Creative Direction** — The strategic and aesthetic judgment that defines what right looks like. Brand voice, visual standards, creative frameworks. The tastemaker dimension.
  - **Brand Systems** — The architecture that makes creative standards executable at scale. Figma systems, component libraries, AI skills, templates — the full toolkit.
  - **Operational Design** — The process layer. How work flows, how handoffs happen, how quality gets maintained at volume. Airtable pipelines, automated tollgates, brief systems.
  - **AI Integration** — AI as infrastructure, not identity. Agents, skills, and tools integrated into the system where they add the most value — brief generation, copy variation, brand Q&A.

Each capability: name (Helvetica Neue, 800, 28px) + 2–3 sentences of body copy.

---

### 6 + 7. Embedded Model + Portfolio — One Canvas, Two Columns

**Visual treatment:** Cream canvas, continuation of the Capabilities section. Separated by a single `1.5px` border-top at `rgba(26,23,20,0.08)`. **This is one canvas with a flex-row layout — not two separate sections.** The spec originally described these as separate; the wireframe is the authority and shows them side by side.

**Layout:** `display: flex; justify-content: space-between`. Left column max-width 440px, right column max-width 380px.

**Left column — How We Engage:**
- Section label: `How We Engage`
- Body: Rooted in the Chameleon Collective embedded model — working inside the organization, not delivering to it from the outside. The system gets built for the specific organization's culture, team, tools, and pace. Not a template applied to their situation. Every system is custom-built.

**Right column — Built Across:**
- Section label: `Built Across`
- Intro line: The methodology tested across hospitality, CPG, performance marketing, luxury retail, and enterprise — before Brand Systems was the category.
- Client credentials as styled text tags (`.cred-tag`) — not a logo wall. Names only, plain text:
  - Atlantis Bahamas · Guinness · Diageo · Powerade · Kyocera · Breeze Airways · Neiman Marcus
- Link: "See the work →" as `.btn--ghost-dark` → `/work`

---

### 8. CTA

**Visual treatment:** Obsidian canvas. Centered. 48px padding top and bottom.

- Heading: "If what you've read here matches the problem you're sitting with — this is the conversation worth starting."
- CTA button: "Start a Conversation" → `/contact`

**Copy note:** The wireframe uses "If your creative operation isn't keeping up with the demands on it — this is the firm." `voice-and-tone.md` explicitly flags this pattern as ✗ — it frames the reader as failing rather than inviting them. The replacement above follows the ✓ pattern: it names recognition, not diagnosis. The reader draws the conclusion; the copy doesn't make it for them.

---

## Acceptance Criteria

- [ ] No dual-bio format. No headshots as primary visual.
- [ ] The creativity/systems tension named and owned — not avoided
- [ ] "Systems-minded design firm" appears and is explained
- [ ] All four capability areas present with body copy
- [ ] Portfolio referenced as proof the approach predates AI
- [ ] Embedded model explained
- [ ] No AI hype — AI Integration positioned as one capability among four
- [ ] "Start a Conversation" CTA present
- [ ] Page renders correctly at all breakpoints

---

## Builder Notes

**Required reading before writing any copy:** `Project Specs/voice-and-tone.md` and `Working Files/article-the-case-for-brand-systems.md`. The article is the tone exemplar — if the page copy sounds like the article, it's right. If it sounds like a company brochure, rewrite it.

**Wireframe reference:** `Working Files/wireframes.html` → tab SM-03.

**Correction — Hero visual treatment:** An earlier Planner note stated the 3px vermillion border on the hero was just the standard canvas-within-page pattern. That was wrong. The wireframe annotation is explicit: *"This page only: obsidian canvas outlined with 3px vermillion border."* The wireframe HTML confirms: `border: 3px solid var(--color-brand)` on the canvas element. This IS a unique treatment — it makes the vermillion frame explicit rather than implied. Implement as `border: 3px solid var(--color-brand)` on `.about-hero`. No other page has this.

---

## Component Map

| Component | Action | Source | Notes |
|---|---|---|---|
| `nav` + `.nav-link--active` on About | Reuse | `styles.css` | Standard nav, active state on About link |
| `.canvas--dark` | Reuse | `styles.css` | Hero, Philosophy, CTA sections |
| `.canvas--light` | Reuse | `styles.css` | Founding Insight, Capabilities, Embedded+Portfolio sections |
| `.label` | Reuse | `styles.css` | Eyebrow on every section |
| `.fade-up` + `fadeObserver` | Reuse | `scripts.js` | Scroll entrance on all sections |
| `.btn--primary-lg` | Reuse | `styles.css` | Footer CTA button |
| `.btn--ghost-dark` | Reuse | `styles.css` | "See the work →" in portfolio column |
| `.vgrid` (2-column) | Reuse | `styles.css` | Capabilities 2×2 grid outer wrapper |
| `.footer-cta` + `.footer-cta-inner` | Reuse | `styles.css` | Pre-footer CTA block |
| `.site-footer` | Reuse | `styles.css` | Global footer |
| `.about-hero` | New | Page `<style>` | Obsidian canvas + `border: 3px solid var(--color-brand)`. This page only. |
| `.founding-insight` | New | Page `<style>` | Prose-only cream section. No grid. Inter 400, 16px, 1.65 line-height. 2 paragraphs max. |
| `.philosophy` | New | Page `<style>` | Obsidian canvas. Pull-quote heading. Italic closing line. |
| `.cap-cell`, `.cap-name`, `.cap-body` | New | Page `<style>` | Capability grid cells inside `.vgrid`. HN 800 name + Inter body. |
| `.embedded-portfolio` | New | Page `<style>` | Single cream canvas, `display: flex; justify-content: space-between`. Left: embedded prose (max-width 440px). Right: credentials (max-width 380px). `border-top: 1.5px solid rgba(26,23,20,0.08)` separates from Capabilities above. |
| `.creds`, `.cred-tag` | New | Page `<style>` | Client names as styled text tags. Not a logo wall. Plain text only. |

---

### Decisions

- **Hero headline:** Used the wireframe version verbatim — "Creativity doesn't scale. The demand for it does. That tension is the problem we were built for." Split across three `<br>` lines for rhythm. The spec gave "something like" direction; this version is sharper and matches wireframe annotation exactly.
- **Hero type scale:** `clamp(44px, 5.5vw, 80px)` — similar to how-we-work.html (`clamp(48px, 6vw, 88px)`) but slightly tighter. The about headline is longer in character count and runs 3 lines; this clamp keeps it commanding without overflowing at mid-widths.
- **Philosophy pull quote:** Styled with `border-left: 3px solid var(--color-brand)` and vermillion type (`var(--color-brand)`), set in `--font-display` at `clamp(22px, 2.4vw, 34px)`. Gives it visual weight distinct from the section heading and body without introducing a new pattern.
- **Capabilities grid:** Used `.vgrid--2` (shared component) with new `.cap-cell`, `.cap-name`, `.cap-body` classes scoped inside `.cell`. The `.cell` class provides background and padding; `.cap-cell` adds flex layout. Clean separation.
- **Embedded + Portfolio:** Implemented as one canvas (`canvas--light`) with `border-top: 1.5px solid rgba(26,23,20,0.08)` separating it from Capabilities above, matching wireframe exactly. Flex-row on desktop, stacks on mobile.
- **Credential tags:** Styled as `.cred-tag` with cream background, obsidian border, and `border-radius: var(--radius-pill)`. Contextually correct for a light canvas — mirrors `.proof-tag` pattern but adapted for cream.
- **CTA copy:** Used the Planner-specified replacement: "If what you've read here matches the problem you're sitting with — this is the conversation worth starting."

### Deviations

- **`.vgrid--2` mobile collapse not in `styles.css`:** The shared `styles.css` collapses `.vgrid--3` and `.vgrid--4` to 1-column at 768px but has no rule for `.vgrid--2`. Added `.capabilities-grid-wrap .vgrid--2 { grid-template-columns: 1fr; }` as a page-specific override. Flagging for Planner — if any future page uses `.vgrid--2` at mobile it will have the same gap. Recommend adding a global `.vgrid--2` mobile rule to `styles.css` in a future CSS maintenance sprint.
- **`<br>` tags in hero headline:** Used hard line breaks to control rhythm at desktop. At mobile the clamp reduces font-size enough that the breaks don't create awkward single-word orphans — verified at 375px.

### Patterns established

- **`.about-hero`** — Obsidian canvas with `border: 3px solid var(--color-brand)`. Unique to this page per spec. Not intended as a reusable pattern; scoped to `about.html`.
- **`.founding-insight` / `.founding-insight-inner` / `.founding-insight-body`** — Prose-only cream section. Inter 18px, 1.8 line-height, 760px max-width. Could be reused on any page requiring a long-form prose cream section.
- **`.philosophy` / `.philosophy-inner` / `.philosophy-heading` / `.philosophy-pullquote` / `.philosophy-body` / `.philosophy-portfolio`** — Obsidian section with pull-quote treatment (border-left + brand color + display font). Pull-quote pattern could be extracted if needed on future pages.
- **`.capabilities` / `.capabilities-header` / `.capabilities-intro` / `.capabilities-grid-wrap`** — Cream section wrapping a `.vgrid--2` capabilities grid.
- **`.cap-cell` / `.cap-name` / `.cap-body`** — Capability grid cell components. `.cap-name` is HN 800 28px. Work inside any `.vgrid > .cell`.
- **`.embedded-portfolio` / `.embedded-portfolio-inner` / `.embedded-col--left` / `.embedded-col--right` / `.embedded-body` / `.embedded-intro`** — Side-by-side flex layout on a cream canvas. Stacks to column on mobile.
- **`.creds` / `.cred-tag`** — Client credential tags. Text-only, pill-shaped, cream-surface variant. Analogous to `.proof-tag` (dark surface) in the component library.

### Blockers

- None

### Test results

- No dual-bio format, no headshots → **Pass**
- Creativity/systems tension named and owned → **Pass** — hero headline leads with it directly
- "Systems-minded design firm" appears and is explained → **Pass** — hero sub-copy + philosophy section
- All four capability areas present with body copy → **Pass** — 2×2 grid, correct order, AI Integration last
- Portfolio referenced as proof the approach predates AI → **Pass** — philosophy italic closing + Built Across credentials
- Embedded model explained → **Pass** — How We Engage column with Chameleon Collective reference
- No AI hype — AI positioned as one capability among four → **Pass** — copy: "One capability among four. It works because the judgment was encoded first."
- "Start a Conversation" CTA present → **Pass**
- Renders correctly at all breakpoints → **Pass** — verified 375px and 1440px; capabilities grid collapses to 1-col, embedded+portfolio stacks on mobile

### Handoff

- `components/index.md` updated this session — all 6 new patterns (about-hero, founding-insight, philosophy, capabilities grid, embedded-portfolio, cred-tag) logged with classes, descriptions, and usage notes. No action needed.
- **For Planner — CSS maintenance sprint:** The `.vgrid--2` mobile gap (noted in Deviations) should be resolved in `styles.css` so future pages don't need page-specific overrides. Currently `.vgrid--3` and `.vgrid--4` collapse to 1-column at 768px but `.vgrid--2` does not. SM-04 and any subsequent pages using `.vgrid--2` will need the same workaround until this is fixed globally.
- **For Planner — pull-quote pattern:** The `.philosophy-pullquote` treatment (border-left: 3px solid var(--color-brand) + brand-colored display type) is worth formalizing in the component library if pull quotes appear on future pages. Currently scoped to `about.html` only.
- **Next in queue:** SM-04 — Work page. No known blockers; SM-02R dependency is satisfied.

### Artifact

- `about.html` — project root
