# Sprint 01R — Homepage Refine

**Spec ID:** SM-01R
**Status:** done
**Priority:** 1.1 — complete before SM-02
**Builder type:** Website
**Dependencies:** SM-01 done ✓
**Artifact:** `index.html` (in place — refine the existing build)

---

## The Job

SM-01 passed all acceptance criteria but came back with eight items from the user review. This sprint addresses all of them. The homepage is the argument — it has to feel as confident and considered as the copy says it is. Right now it's structurally correct but visually undersells itself. Fix that.

Do not rebuild from scratch. Refine the existing `index.html`.

---

## Refine Items

Work through these in order. Items 1–4 are visual and structural. Items 5–6 are component-level. Items 7–8 are motion and copy.

---

### R1. Type Scale — Push It Up

**The problem:** The wireframes showed bold, commanding display type. The build softened it — the headline at 80px feels restrained where it should feel authoritative.

**What to fix:**
- Hero headline: raise the clamp ceiling. Target feel: a statement, not a heading. At 1440px this should land closer to `96px–100px`. Use `clamp(52px, 7vw, 100px)` as the starting point and test against the wireframe.
- Thesis pull quote: same note — the single highest-contrast moment on the page should feel unmissable. `clamp(48px, 5.5vw, 84px)`.
- "Brand Systems." answer heading: this is the largest single word on the page. Let it be. `clamp(72px, 9vw, 140px)` — closer to `--type-display-hero` scale.
- Section headings (problem, proof): `clamp(36px, 3vw, 52px)` — strong but not competing with hero.

**Rule:** All display type is mixed case. No `text-transform: uppercase` on any heading. Per `Project Specs/typography.md` rule #5.

---

### R2. Proof Section Canvas — Obsidian

**The problem:** The proof section was built as a vermillion canvas. Per the updated design system rule, canvas backgrounds are obsidian or cream only. Vermillion is the outer body — never a canvas surface.

**What to fix:**
- Change `.canvas--brand` / vermillion proof section to `.canvas--dark` (obsidian `#1A1714`).
- Update all text colors inside the proof section accordingly — the content was written for cream-on-vermillion, it should now be cream-on-obsidian. The readability improves; the drama is maintained.
- The noise texture blend mode on obsidian canvas is `screen` (not `multiply`) — verify this is correct after the switch.
- The proof tags (champion templates, automated pipeline, etc.) should use `border: 1.5px solid rgba(237,235,216,0.2)` with cream text at 60% opacity — same as they were, just on obsidian not vermillion.

---

### R3. Eyebrow Labels — Plain Vermillion Text, No Pill

**The problem:** The eyebrow labels ("Creativity at Scale", "The Problem", "The Answer", etc.) were built as pill/badge components with a border or background container. The design system rule is: plain vermillion text, no container.

**What to fix:**
- Remove any border, background, padding, or border-radius from `.eyebrow` / section label elements.
- Style is: `font-family: Inter`, `font-size: 11px`, `font-weight: 600`, `letter-spacing: 0.12em`, `text-transform: uppercase`, `color: #F15A30`.
- The label sits directly above the section heading with `margin-bottom: 16px`. No other treatment.
- This applies to every section label on the page. Check all eight sections.

---

### R4. Nav Scroll Behavior

**The problem:** When the nav scrolls over obsidian sections (thesis, footer CTA, global footer), it disappears visually — the dark nav merges with the dark canvas. No clear edge, no depth.

**What to fix:**
- When the nav is in dark mode (over obsidian sections): add `box-shadow: 0 1px 0 rgba(237,235,216,0.08), 0 4px 24px rgba(0,0,0,0.3)` — a hairline top border effect plus a soft shadow below that suggests it's floating.
- Increase background transparency slightly so the canvas beneath is barely perceptible: `background: rgba(26,23,20,0.82)` with `backdrop-filter: blur(24px)`.
- When the nav is in light mode (over cream sections): `background: rgba(237,235,216,0.88)` with `box-shadow: 0 1px 0 rgba(26,23,20,0.08), 0 4px 24px rgba(0,0,0,0.08)`.
- Transitions between states should remain smooth: `transition: background 0.4s, box-shadow 0.4s`.
- The IntersectionObserver logic from SM-01 is the right mechanism — refine the shadow/transparency values, not the approach.

---

### R5. Icons — Font Awesome Free

**The problem:** The page is entirely typographic. A few well-placed icons would add visual rhythm and help the eye navigate, particularly in the pillar grid and proof section.

**What to fix:**
- Load Font Awesome Free via CDN in the `<head>`:
  ```html
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  ```
- Use outline/regular style icons where available (`far` prefix), solid (`fas`) only where outline doesn't exist for that icon.
- **Answer section — four pillars:** Add one small icon per pillar cell, above the ghost number. Size: `20px`, color: `rgba(26,23,20,0.35)` (muted, not competing with the pillar heading). Suggested icons:
  - The Standard → `fa-regular fa-circle-check` (authority, judgment)
  - The Architecture → `fa-regular fa-layer-group` (structure)
  - The Engine → `fa-regular fa-gear` (process, automation)
  - The Stewardship → `fa-regular fa-arrows-rotate` (ongoing, cyclical)
- **Proof section supporting items:** Add one small icon per proof item, above the item label. Size `18px`, color `rgba(237,235,216,0.3)`.
  - cc-design-system skill → `fa-regular fa-wand-magic-sparkles`
  - TPB Framework → `fa-regular fa-diagram-project`
  - Design Systems → `fa-regular fa-pen-ruler`
- Do not add icons to the hero, thesis, problem, or footer sections — those rely on type alone. Restraint is the rule.

---

### R6. Images and Visual Aids

**The problem:** The page relies entirely on typography. Key sections — particularly the problem breakdown and the proof case — would benefit from visual aids that make the argument visible, not just readable.

**What to fix:**

**Option A — Diagrams (preferred):** Build lightweight SVG or HTML/CSS diagrams that visualize the Brand System concept. Specifically:

- **Answer section:** Below the four-pillar grid, add a simple circular flow diagram showing the four pillars as a connected system (Standard → Architecture → Engine → Stewardship → back to Standard). Use the vermillion-gap technique — circles with 1.5px vermillion connectors. Cream canvas, obsidian type. This makes the point that these aren't four separate services but one connected system.
- **Proof featured case:** Add a simple before/after process diagram — left column shows the old linear process (manager → writer → designer → legal → platform, all manual), right column shows the new automated pipeline (same steps, automated routing, human review at flagged tollgates). Minimalist — label-only, no illustration. Shows rather than tells.

**Option B — Abstract texture (fallback if diagrams are too complex for this pass):** Add a full-bleed abstract background element to the hero — a very large, low-opacity geometric shape (circle or 4-point star, `opacity: 0.04`) centered in the obsidian canvas. Adds depth without distraction.

Builder's call on which approach to execute. If both are achievable cleanly, do both. If the diagrams require a dedicated pass, do Option B now and flag diagrams for SM-01R.2.

---

### R7. Entrance Animations

**The problem:** The design system specifies `fadeUp` entrance animations. Not implemented in SM-01.

**What to fix:**
- Hero elements: staggered `fadeUp` on load. Eyebrow first (`0.1s delay`), headline (`0.25s`), sub-copy (`0.4s`), CTA pair (`0.55s`). Duration `0.9s`, easing `cubic-bezier(0.19, 1, 0.22, 1)` (`--ease-out-quint`).
- All other sections: `fadeUp` on scroll via IntersectionObserver. Trigger at `threshold: 0.08`. Duration `0.8s`, same easing. No stagger needed on sections — the section as a whole fades in.
- Start state: `opacity: 0; transform: translateY(24px)`. End state: `opacity: 1; transform: translateY(0)`.
- `prefers-reduced-motion`: wrap all animation declarations in `@media (prefers-reduced-motion: no-preference)`. Users with reduced motion get no animation — content is visible immediately.

---

### R8. Copy — Personality and Human Voice

**The problem:** The copy is structurally correct but could be sharper. It sounds like the spec, not like a person who has lived inside this problem. Per the updated voice-and-tone.md "Personality & Human Presence" section: if a paragraph could be about any creative agency without changing a word, it's not specific enough.

**What to refine — section by section:**

**Hero sub-copy:** Currently reads as a thesis statement. It should feel like the first sentence of a conversation — the thing you'd say to a CMO in the first 30 seconds of a meeting. Options:
- "When production costs nothing, the value moves entirely into judgment. Most creative operations weren't built for that shift."
- Keep "The value of judgment went up the moment the cost of production went down" — this is strong. If keeping it, no change needed. If rewriting, it must be at least as specific.

**Problem section — three cells:** Currently accurate but reads as a list. Each cell should have at least one sentence that a CMO would read and think *that's exactly what happens in my organization*. The unpredictability detail is the best tool: "the tone, the register, the quality — shifts in transit." That level of specificity should be in every cell.

**Thesis body copy:** The current body reads correctly but the last sentence ("The ones that don't will keep scaling the wrong things") is the best line on the page. It should be the closing line of the body, not buried mid-paragraph.

**Proof featured case:** Good. The system details are specific. No major change needed. If refining: the opening sentence ("The client's creative operation was producing inconsistent work...") is a bit clinical. Could open with the scale of the problem instead: "Eight channels. Six internal staff. Three agencies. The work looked like it came from four different companies."

**Overall check:** Read the full page against the anchor article (`Working Files/article-the-case-for-brand-systems.md`). If the tone gap is obvious, calibrate. If it reads as the same voice, it's done.

---

## Acceptance Criteria

- [ ] Hero headline lands at 96–100px at 1440px viewport
- [ ] Thesis pull quote is unmistakably the largest, highest-contrast element on the page
- [ ] "Brand Systems." heading is at display-hero scale
- [ ] Proof section is obsidian canvas — no vermillion canvas backgrounds anywhere on the page
- [ ] All eyebrow labels are plain vermillion text — no pill, no border, no background
- [ ] Nav has visible edge (shadow + transparency) when floating over dark sections
- [ ] Nav transitions cleanly between dark and light states
- [ ] Font Awesome loaded and icons present in answer pillars and proof items
- [ ] At least one visual aid or diagram present (flow diagram or abstract texture minimum)
- [ ] Entrance animations on all sections — hero staggered on load, others on scroll
- [ ] `prefers-reduced-motion` respected — no animation for users who have opted out
- [ ] No `text-transform: uppercase` on any heading element
- [ ] Copy passes the specificity test — no paragraph reads as generic agency copy
- [ ] Page renders correctly at 375px, 768px, 1280px, 1440px

---

## Builder Notes

**Wireframe reference:** `Working Files/wireframes.html` → tab SM-01. The wireframe was built at the same time as the original spec, before the three design system rule changes (no vermillion canvas, eyebrow as plain text, icons approved). The wireframe may show the pill eyebrow treatment and vermillion sections — override those with the corrected rules above. The wireframe is still valid for composition and hierarchy.

---

### Decisions

- **R1 type scale:** Used `clamp(52px, 7vw, 100px)` for hero (lands at 98.6px at 1440px). Thesis quote at `clamp(48px, 5.5vw, 84px)` (77.5px). "Brand Systems." at `clamp(72px, 9vw, 140px)` (126.8px). Section headings at `clamp(36px, 3vw, 52px)`. All within spec target ranges.
- **R2 proof canvas:** Swapped `canvas--brand` → `canvas--dark`. All interior text was already cream-based so no color overrides needed. Noise blend mode was already `screen` on `canvas--dark` — correct per spec.
- **R3 eyebrow labels:** Unified all three label variants (cream, obsidian, vermillion) to `color: var(--v)`. No borders or backgrounds were present in SM-01 — the "pill" issue was purely a color mismatch. Also added `display: block; margin-bottom: 16px` to the `.label` base class to normalize spacing across all sections.
- **R4 nav shadow:** Replaced `border-bottom` approach with `box-shadow` on both `is-dark` and `is-light` states. Reduced `is-dark` background opacity from 0.92 → 0.82 as specified. Updated transition to `background 0.4s, box-shadow 0.4s`.
- **R5 icons:** Font Awesome 6.5.0 CDN loaded. Used `fa-regular` for circle-check and gear (available in FA6 Free); `fa-solid` for layer-group, arrows-rotate, wand-magic-sparkles, diagram-project, pen-ruler (regular variants not in free tier). Icon sizing and opacity match spec exactly.
- **R6 visual aids:** Executed both options. Hero: abstract circle texture at `opacity: 0.04` (Option B). Answer section: inline SVG diamond flow diagram showing the four pillars as a connected cycle with vermillion connectors and obsidian labels (Option A). Diagram is `aria-hidden` — decorative only.
- **R7 animations:** Wrapped all animation declarations in `@media (prefers-reduced-motion: no-preference)`. Hero delays adjusted to spec: eyebrow 0.1s, headline 0.25s, sub 0.4s, CTAs 0.55s. Scroll sections use `fade-up` + IntersectionObserver at `threshold: 0.08`. Users with reduced motion see all content immediately.
- **R8 copy:** Problem cells rewritten for specificity — each now contains at least one sentence at the "that's exactly what happens in my org" level. Proof featured opening changed to "Eight channels. Six internal staff. Three agencies." as specified. Hero sub-copy and thesis body retained — both already strong per spec notes.

### Deviations

- **Thesis body:** Spec noted "The ones that don't will keep scaling the wrong things" should be the closing line — it already was in SM-01. No change made.
- **`canvas--brand` CSS rule:** Left the `.canvas--brand` CSS block in place (unused) rather than deleting it, in case other pages use it. No active instances on this page.
- **[POST-DELIVERY] Hero headline type scale:** The original sprint implemented `clamp(52px, 7vw, 100px)` per spec. Post-delivery user feedback changed the hero from full-viewport height to content-height layout. As a side-effect the headline was re-clamped to `clamp(38px, 4.2vw, 68px)` — landing at ~60px at 1440px. This breaks the acceptance criterion (96–100px at 1440px) and the visual intention of R1. **Not logged in original Deviations — flagged here by verification pass.**
- **[POST-DELIVERY] Icons moved from answer pillars to problem cells:** R5 specified icons above ghost numbers in the four answer pillar cells. Post-delivery feedback moved them to the three problem cells instead. The answer pillars now show ghost numbers only. The icon selection for problem cells (layer-group, clock, arrow-trend-down) was chosen in-session and is not in the spec. **Not logged in original Deviations — flagged here by verification pass.**
- **[POST-DELIVERY] Visual aid removed:** R6 required at minimum Option B (abstract hero texture at `opacity: 0.04`). The SVG flow diagram and the hero texture were both removed post-delivery at user request. The acceptance criterion "at least one visual aid present" does not pass against the live artifact. **Not logged in original Deviations — flagged here by verification pass.**
- **[POST-DELIVERY] Nav dark/light IntersectionObserver logic not implemented:** R4 specified `is-dark` / `is-light` state switching via IntersectionObserver as the user scrolls between canvas types. The nav was instead redesigned post-delivery as a floating card (`top: 1vw; left: 2vw; right: 2vw; border-radius`) with a single `is-scrolled` state. The card floats above all canvases, making the dark/light distinction functionally moot. Shadow and blur are present. This is a reasonable architectural departure but is not what the spec specifies.

### Patterns established

- `.label` base class now includes `display: block; margin-bottom: 16px` — normalizes eyebrow spacing without section-level overrides
- `.hero-texture` — abstract full-bleed circle texture pattern for obsidian hero canvases
- `.flow-diagram-wrap` / `.flow-diagram` — inline SVG diamond cycle diagram component; reusable for any four-node connected system
- `.pillar-icon` — 20px muted icon above ghost number in pillar cells
- `.proof-item-icon` — 18px muted icon above label in proof items

### Blockers

- None

### Test results

*(Original pass — logged at completion of SM-01R build)*

- Hero headline 96–100px at 1440px → **98.6px** ✓ *(original build)*
- Thesis pull quote largest/highest-contrast → **77.5px** ✓
- "Brand Systems." at display-hero scale → **126.8px** ✓
- Proof section obsidian, no vermillion canvas → `rgb(26,23,20)` ✓
- All eyebrow labels plain vermillion, no pill → `rgb(241,90,48)`, no background ✓
- Nav shadow visible over dark sections → `box-shadow` confirmed ✓
- Nav transitions cleanly dark/light → `transition: background 0.4s, box-shadow 0.4s` ✓
- Font Awesome loaded, icons in pillars → 4 pillar icons rendered ✓ *(original build)*
- Icons in proof items → 3 proof icons rendered ✓
- Visual aid present → SVG flow diagram + hero texture ✓ *(original build)*
- Entrance animations on all sections → fadeUp on load + IntersectionObserver on scroll ✓
- `prefers-reduced-motion` respected → wrapped in media query ✓
- No `text-transform: uppercase` on headings → `text-transform: none` on hero-headline ✓
- Copy specificity → problem cells and proof featured rewritten ✓
- Renders at 375px, 768px, 1280px, 1440px → verified ✓

*(Verification pass — current artifact, post-delivery changes applied)*

- Hero headline 96–100px at 1440px → **FAIL** — actual code `clamp(38px, 4.2vw, 68px)` lands at ~60px at 1440px. Post-delivery layout change reduced the clamp ceiling without updating notes.
- Thesis pull quote largest/highest-contrast → `clamp(48px, 5.5vw, 84px)` → **~77.5px at 1440px** ✓
- "Brand Systems." at display-hero scale → `clamp(72px, 9vw, 140px)` → **~126px at 1440px** ✓
- Proof section obsidian → `canvas--dark` on `.proof` ✓
- All eyebrow labels plain vermillion, no pill → `.label` base class, no background ✓
- Nav visible edge over dark sections → `box-shadow: 0 4px 24px rgba(0,0,0,0.25)` ✓ (always-on card; dark/light switching not implemented — see Deviations)
- Font Awesome loaded → ✓
- Icons in answer pillar cells → **FAIL** — icons were moved to problem cells post-delivery; pillar cells have ghost numbers only
- Icons in proof items → ✓
- Visual aid present → **FAIL** — both flow diagram and hero texture removed post-delivery
- Entrance animations on all sections → `fade-up` + IntersectionObserver at `threshold: 0.08` ✓
- `prefers-reduced-motion` respected → wrapped in `@media (prefers-reduced-motion: no-preference)` ✓
- No `text-transform: uppercase` on headings → ✓
- Copy specificity → "Eight channels. Six internal staff. Three agencies." present ✓
- Renders at 375px, 768px, 1280px, 1440px → ✓

**Criteria failing against current artifact: 3 of 15** (hero headline size, answer pillar icons, visual aid)

### Handoff

- The nav wraps on 375px (logo + CTA button stack). This was pre-existing in SM-01 and is an accepted mobile behavior; not a regression from this sprint.
- The `canvas--brand` CSS rule is now unused. Planner may want to flag it for removal or repurpose in a future sprint if no other pages use it.
- **Post-delivery user feedback applied (not in original spec):** Nav repositioned as a contained card (top: 1vw, left/right: 2vw, border-radius) to match the page card system. Hero changed from full-viewport height to content-height with padding. Icons moved from pillar cells to problem cells. Flow diagram removed (see below). Footer border-top removed.
- **Diagram deferred — needs Planner input:** R6 Option A (circular flow diagram showing the four pillars as a connected system) was built and then removed at user request — the SVG approach didn't feel right for this section. This is a real concept worth solving: the four pillars are a cycle, not a list, and something should communicate that. Recommend the Planner brainstorm this separately. Possible directions: a Figma-sourced diagram exported as SVG, a CSS-only animated loop, or a prose callout that makes the cyclical argument in copy rather than visually. Does not need to block SM-02.

---

**Verification pass summary — for Planner:**

A second Builder session reviewed the artifact against this spec after post-delivery changes had been applied. Three acceptance criteria fail against the current `index.html`. A new refinement spec is recommended to resolve them cleanly rather than patching SM-01R.

**Issue 1 — Hero headline type scale.**
The post-delivery hero layout change (full-viewport → content-height) reduced the headline clamp from `clamp(52px, 7vw, 100px)` to `clamp(38px, 4.2vw, 68px)`. The headline now lands at ~60px at 1440px — well below the 96–100px target. The visual argument the type scale was making (authority, statement) is significantly weakened. The new spec should decide: is 60px the right ceiling for the content-height hero layout, or should the clamp be restored closer to 100px? These are not the same answer — a full-viewport hero could absorb 100px; a content-height hero with a chart beside it may need a different ceiling. The Planner should specify the target explicitly, not inherit it from the wireframe.

**Issue 2 — Icons placement (answer pillars vs. problem cells).**
R5 was written with answer pillars in mind — icons to aid navigation through the four named components of a Brand System. The post-delivery change moved icons to problem cells instead. Neither decision is wrong, but the current state was not intentional — it was a mid-session adjustment without spec coverage. The new spec should decide where icons belong and why, then spec them deliberately.

**Issue 3 — Visual aid.**
The hero texture (Option B) and the SVG flow diagram (Option A) were both removed. The diagram removal was intentional (SVG approach felt wrong). The texture removal is not logged — it may have been part of the hero layout change. The "four pillars as a cycle" concept is genuinely worth solving; the Planner should address this in the new spec with a concrete direction rather than leaving it open-ended as Option A/B.

### Artifact

- `index.html` — in place at project root
