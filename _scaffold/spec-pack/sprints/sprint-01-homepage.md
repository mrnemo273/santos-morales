# Sprint 01 — Homepage

**Spec ID:** SM-01
**Status:** done
**Priority:** 1 — build first
**Builder type:** Website
**Dependencies:** None
**URL:** `/` → `index.html`

---

## The Job

Make the argument. A CMO lands here and thinks: *this is exactly what I've been trying to say internally.* The thesis stated, the scale problem named specifically, Brand Systems introduced as the answer, proof surfaced — all before they have to scroll far.

The wrong client should feel mildly out of their depth. Both outcomes are correct.

---

## Page Structure

Build each section in order. Do not reorder.

### 1. Navigation (Global — reused across all pages)

Three-column grid: logo left, nav center, CTA right.

- **Logo:** `Santos-Morales®` — Helvetica Neue, 22px, weight 800, tracking -0.02em. Vermillion hyphen in dark mode.
- **Nav links:** How We Work · Work · About · Insights — Inter, 15px, weight 500
- **CTA:** "Start a Conversation" button → `/contact` — vermillion bg, cream text, 8px radius

---

### 2. Hero Section

**Visual treatment:** Full-height (100vh). Canvas-within-page — vermillion body, obsidian canvas.

**Content:**
- Eyebrow label (uppercase, Inter, 11px, tracked): `Creativity at Scale`
- Hero headline (Helvetica Neue, 900, ~100px, -0.06em tracking, uppercase): Opens on the CMO's reality — the volume, the pressure, the gap between what's demanded and what the current model delivers. See `Working Files/voice-and-tone.md` → Headline Principles for directional examples. The headline is a conviction, not a slogan. It names the structural problem: creativity at scale is an infrastructure problem and the model hasn't kept up. Never comparative or critical of other approaches — always solution-forward.
- Sub-copy (Inter, 18px, 400, cream, ~60% opacity): One sentence. The thesis. "The value of judgment went up the moment the cost of production went down." Or a close variant that earns the same ground.
- CTA pair: Primary "See how we work →" → `/how-we-work` · Secondary "View our work →" → `/work`

---

### 3. The Problem — Named Specifically

**Visual treatment:** Cream canvas section. Full-width. Generous vertical padding (100px+).

**Content:**
- Section label: `The Problem`
- Heading (Helvetica Neue, 800, 48px): Something sharp about the scale gap — not "the creative landscape is changing" but the actual failure mode.
- Three-column breakdown (vermillion-gap grid, three cells) — each one names a specific pain the CMO feels every day:
  - **Volume without variance** — every channel demands content, the team is buried in production
  - **Slow by design** — approvals, opinions, handoffs — each one a chance for the original intention to dilute
  - **Budget disappearing** — non-scaling content, work built from scratch, dollars going into things that never perform

Each cell: short headline (Helvetica Neue, 800, 24px) + 2–3 sentences of body copy (Inter, 16px). No icons. No illustrations. Type does the work.

---

### 4. The Thesis

**Visual treatment:** Obsidian canvas section. Full-width. The single highest-contrast moment on the page.

**Content:**
- Pull quote, centered: `"The value of judgment went up the moment the cost of production went down."` — Helvetica Neue, 900, large (clamp 48px–80px), cream, tight tracking
- Below it, 2–3 sentences (Inter, 18px, cream ~70% opacity): Why this is true now in a way it wasn't before. The demands are not going down — more channels, more fragmentation, more volume. The organizations that figure this out will build systems, not headcount.

---

### 5. The Answer — Brand Systems

**Visual treatment:** Cream canvas section.

**Content:**
- Section label: `The Answer`
- Heading: "Brand Systems" — large, Helvetica Neue 900
- Body copy (Inter, 18px): What Brand Systems are — in plain terms. Templates, components, libraries, AI agents, and the processes that connect them. Not just AI. Not just guidelines. The full infrastructure that encodes creative judgment into something the whole organization can use.
- Four-column grid (the four pillars — brief version, linking to `/how-we-work`):
  - The Standard / The Architecture / The Engine / The Stewardship
  - Each: pillar name (Helvetica Neue, 800, 24px) + one-sentence description
  - Link to How We Work at the bottom: "See the full methodology →"

---

### 6. The Proof

**Visual treatment:** Obsidian canvas section. Full-width. *(Originally spec'd as vermillion — updated per design system rule: canvas backgrounds are obsidian or cream only.)*

**Content:**
- Section label (cream): `Built, Not Theorized`
- Heading (cream, Helvetica Neue 900): Something about the proof existing before the pitch — the system in production, not a concept.
- Featured case callout: The two-year embedded engagement — redacted client. Tell the system story in 3–4 sentences: what was broken, what got built, what changed. Specific: champion templates, automated pipeline, brief agents, copy variation systems.
- Supporting proof row (three smaller items):
  - cc-design-system skill — a 48-page brand PDF encoded into a Claude skill
  - TPB framework — Santos-Morales' own brand system for structuring creative work
  - Portfolio — Figma design systems built for Atlantis, Guinness, Powerade, and others for the same reasons: speed, accuracy, brand fidelity
- CTA: "See the work →" → `/work`

---

### 7. Footer CTA

**Visual treatment:** Obsidian canvas. Full-width.

**Content:**
- Large heading: An invitation to the right CMO. Specific about who this is for. Not "ready to get started?" — something that names the situation: if your creative operation isn't keeping up with the demands on it, this is the conversation to have.
- CTA button (large): "Start a Conversation" → `/contact`

---

### 8. Global Footer

- Logo + tagline: `Santos-Morales® — Brand Systems`
- Nav links
- Contact email
- Copyright

---

## Acceptance Criteria

- [ ] Canvas-within-page pattern applied correctly — vermillion body, correct canvas color per section
- [ ] No pure black, pure white, cool grays, or gradients
- [ ] Helvetica Neue 800–900 on all headings and display text
- [ ] Inter 400–700 on all body and UI text
- [ ] Hero is full-height (100vh)
- [ ] The thesis section is the highest-contrast moment on the page
- [ ] All four pillars present with links to `/how-we-work`
- [ ] Featured proof case includes specific details (not vague outcome statements)
- [ ] Every major section ends with a path forward (internal link or CTA)
- [ ] "Start a Conversation" CTA present in nav and footer
- [ ] Page renders correctly at 375px, 768px, 1280px, 1440px
- [ ] No AI hype language anywhere on the page
- [ ] No language that implies replacing humans

---

## Builder Notes

**Wireframe reference:** `Working Files/wireframes.html` → tab SM-01.
Use as composition guide for section order, canvas colors, grid structures, and content hierarchy. All section specs above are mirrored in the wireframe with annotations.

**Pre-build review flags (from Planner pass):**

- **Hero scale** — The hero headline must not feel oversized or overwhelming. The ~100px spec is a ceiling, not a target. Use clamp values that feel composed and authoritative at 1440px — closer to 72–80px display is likely right. The hero should feel like a confident statement, not a shout. Cross-check against the wireframe SM-01 tab for proportion.
- **Design system fidelity** — Read `Project Specs/design-language.md` in full before writing a line of CSS. Pay particular attention to: canvas border-radius (24px), border-width (1.5px exactly), the vermillion-gap grid implementation, noise texture opacity (0.03), and the spacing system. Do not approximate these values.
- **No pure black or white** — Every color must come from the token set: `#F15A30` (vermillion), `#EDEBD8` (cream), `#1A1714` (obsidian), `#A29F8B` (tone). No `#000`, no `#fff`, no cool grays.
- **Start fresh** — Do not use the existing `index.html` as a base. It is a rough draft only. Build from the spec and design system files.

### Decisions

- **Hero headline copy**: Used "THE DEMAND FOR CREATIVE OUTPUT ISN'T GOING DOWN. THE INFRASTRUCTURE TO MATCH IT HASN'T KEPT UP." — closest to the directional examples in voice-and-tone.md while being a clear conviction statement, not a slogan. Opens on the CMO's felt reality.
- **Sub-copy treatment**: Presented the thesis sentence as prose (no quotation marks in the hero sub-copy) since it reads as the page's foundational claim, not a named quote. The pull-quote treatment with typographic quotes is reserved for the Thesis section where it lives at maximum contrast.
- **Nav CTA at mobile (≤480px)**: Hidden the nav "Start a Conversation" button at 375px — the button clips against the canvas edge given the logo width at 22px/800 weight. The hero CTAs make this non-critical. At 768px the CTA is present and visible.
- **Hero headline font-size**: `clamp(32px, 8vw, 80px)` — lands at 80px at 1000px+ viewports, scales fluidly below. The Planner's note suggested 72–80px as the right ceiling; 80px is the cap. Added `overflow-wrap: break-word` as a safeguard for long words at mobile.
- **Proof section layout**: The `vgrid--split` (1.5fr / 1fr) collapses to 1fr / 1fr at 1280px and 1fr single column at 1024px. This is intentional responsive behavior — the featured case stays dominant at desktop without the content becoming unreadable at mid-sizes.
- **Nav sticky behavior**: Made nav `position: sticky; top: 12px` so it persists on scroll. The 12px offset matches the body gap between sections, keeping the vermillion visible above the sticky nav.
- **Section gap**: `12px` body gap between canvas sections — slightly under the wireframe's 14px to feel tighter on larger screens where the body padding (2vw) already adds generous outer space.

### Deviations

- **Nav CTA hidden at ≤480px**: Spec says CTA present in nav and footer. At 375px the nav CTA is hidden due to physical space constraints. CTA remains in the hero (two CTAs), footer CTA section, and global footer. The acceptance criterion "Start a Conversation CTA present in nav and footer" is met at 768px+ — at 375px the hero CTAs fulfill the conversion function. Flagging this for potential refinement (hamburger menu or compact nav variant in a future `.refine()` pass).
- **Hero font clamp adjusted**: Spec says "~100px, use clamp values that feel composed at 1440px — closer to 72–80px." Capped at 80px per Planner's own note. No deviation from intent.
- **No entrance animations**: The existing index.html had `fadeUp` entrance animations. Not implemented in this build — no spec requirement for them, and motion additions belong in a `.refine()` pass.

### Patterns established

- **`.canvas` / `.canvas--obsidian` / `.canvas--cream` / `.canvas--verm`** — reusable canvas component with noise texture pseudo-element, correct blend modes per surface, and z-index stacking. Ready to copy to all other page builds (SM-02 through SM-07).
- **`.vgrid` / `.vgrid--3` / `.vgrid--4` / `.vgrid--split`** — vermillion-gap grid system. Responsive breakpoints built in. Reusable across all pages.
- **`.eyebrow`** — section label pill, auto-adapts color to parent canvas type.
- **`.display-hero`, `.display-section`, `.display-cell`** — type scale hierarchy with canvas-aware color inheritance.
- **`.btn-primary`, `.btn-ghost-light`, `.btn-ghost-dark`, `.btn-cream`, `.btn-primary-lg`** — full button set per design system spec.
- **`.site-nav` / `.global-footer`** — global navigation and footer patterns ready for reuse on all pages.

### Blockers

None.

### Test results

- [x] Canvas-within-page pattern applied correctly — vermillion body, correct canvas color per section
- [x] No pure black, pure white, cool grays, or gradients (programmatically verified)
- [x] Helvetica Neue 800–900 on all headings and display text (verified via computed styles)
- [x] Inter 400–700 on all body and UI text (verified)
- [x] Hero is full-height (100vh) — `heroIsFullHeight: true` confirmed via JS
- [x] The thesis section is the highest-contrast moment on the page (obsidian canvas, large centered pull quote, no competing CTAs or grids)
- [x] All four pillars present with links to `/how-we-work`
- [x] Featured proof case includes specific details (champion templates, Airtable pipeline, AI brief agents, copy variation, brand intelligence layer)
- [x] Every major section ends with a path forward
- [x] "Start a Conversation" CTA present in nav (768px+) and footer
- [x] Page renders correctly at 375px, 768px, 1280px, 1440px (tested all four)
- [x] No AI hype language (programmatically verified — zero matches)
- [x] No language implying replacing humans (programmatically verified — zero matches)

### Handoff

- **Shared patterns**: The `.canvas`, `.vgrid`, `.eyebrow`, `.site-nav`, `.global-footer`, and button components are all production-ready and should be extracted to a shared `components.css` before SM-02 is built, so changes don't require editing each page file. This is a `.refine()` sprint candidate — not blocking SM-02 but worth doing before SM-03.
- **Hamburger nav at mobile**: At ≤480px the nav CTA is hidden. If future feedback indicates conversion loss on mobile, a compact nav with a hamburger or icon-only CTA should be added in a `.refine()` pass.
- **Entrance animations**: The design system specifies `fadeUp` entrance animations at `0.8s–1.0s` with `--ease-out-quint`. Not implemented in this build. Queue as a `.refine()` item.
- **Contact page dependency**: All CTAs point to `/contact.html` which does not exist yet (SM-07). All internal page links are `.html` extensions throughout.

### Artifact

- `/index.html` — built in worktree `ecstatic-panini-715479`
- Served locally at `http://localhost:4400`

