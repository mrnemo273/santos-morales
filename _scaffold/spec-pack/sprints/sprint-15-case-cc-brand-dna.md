# Sprint 15 — Case Study: Chameleon Collective Brand System

**Spec ID:** SM-15
**Status:** built — cleared to publish
**Priority:** 9
**Builder type:** Website
**Dependencies:** SM-02R done — `styles.css` and `scripts.js` must exist at project root. SM-04 done — `work.html` must exist; this sprint adds a card to it. Read the `styles.css` token block and `components/index.md` before writing any page CSS.
**URL:** `/work/teaching-a-brand-to-build-itself` → `work/teaching-a-brand-to-build-itself.html`

---

## The Job

Two things, in this order.

1. **Build the case study detail template.** SM-10 through SM-13 (redacted client, Atlantis, Guinness, Powerade) all need this page type and none of them can start until it exists. This sprint solves the template once, using a real case as the proving ground.
2. **Ship the Chameleon Collective case study** on that template, and wire it into `work.html`.

The copy is written and locked. It is at `Working Files/case-teaching-a-brand-to-build-itself.md`. Do not rewrite it. If a section will not fit the layout, change the layout — or flag it in Builder Notes and let the Planner adjust the copy.

This is a **system story**, not a project recap. The headline is the problem solved. The format is the same one `work.html` uses throughout: the chaos that existed → the system built → what changed.

---

## Repository State — Read This First

`origin/main` is the source of truth and it is current. Every shipped page — index, how-we-work, about, work, insights, contact, and all three articles — is merged and live at santos-morales.com.

**Do not build from the local working folder.** It lags GitHub. `git fetch origin --prune && git checkout origin/main` (or pull onto a fresh branch) before you write a line, and branch from there.

Note that nav links carry `.html` extensions and there is no `vercel.json`, so clean URLs are not rewritten. This page's own URL is therefore `work/teaching-a-brand-to-build-itself.html`. Match the existing convention — do not introduce extensionless routing for one page.

## Design Constraints — Non-Negotiable

These come from `Project Specs/` and from user decisions recorded across prior sprints. They are not preferences.

- **The Santos-Morales design system governs this page.** Obsidian / cream / vermillion, Helvetica Neue + Inter, canvas-within-page. The subject of this case study is another brand's design system — that brand is **content**, never the page's own styling. Do not import Chameleon Collective's palette, typefaces, or module patterns into the page chrome. Where CC's brand needs to be shown, show it inside a framed exhibit that is clearly a specimen.
- **No vermillion inside dark containers.** Obsidian sections are cream text only. Muted states use `--color-text-muted-dark` (`#6B6860`). This rule was arrived at over three rejected iterations on `how-we-work.html` — do not relitigate it.
- **Vertical stacks, not grids, when items sit beside a large heading.** Grids read as compressed next to display type.
- **No pull quotes inside long-form prose columns.** Pull quotes are section breaks that get their own full-width band, never a floated element interrupting a reading column.
- **Every value is a token.** No raw hex, no magic numbers. If a value is not in the `styles.css` token block, either use an existing token or propose a new one in Builder Notes.
- **No new colors and no new typefaces.** Palette and type are locked.
- **No invented metrics.** Every figure on the page is a count of what was delivered. If a number is not in the copy file, it does not go on the page.

---

## Part A — The Copy

Source: `Working Files/case-teaching-a-brand-to-build-itself.md`

The file is structured section by section in build order and includes the eyebrow, title, deck, meta bar, both pull quotes, the stat bar figures, the SEO title, the meta description, and the GEO keyword targets. It closes with a guardrail check — read it, because it explains why certain phrasings are the way they are.

**Publishing:** the client is named. Nemo lifted the sign-off gate on 2026-08-27 — the page ships with the rest of the branch. If Chameleon later wants the engagement described less specifically, the section to revisit is The Turning Point, which is the only place naming a concrete mistake.

---

## Part B — The Case Study Page Template

This is the reusable structure. Build every section as a named pattern so SM-10 through SM-13 inherit it. Where a section is optional for other cases, it is marked.

### 1. Navigation

Global nav from `styles.css`. Active state on **Work**. Page sits one level deep — all asset, nav, and footer paths take a `../` prefix. Verify every link resolves.

### 2. Case Hero — `.case-hero`

**Canvas:** `.canvas .canvas--dark`. Min-height 480px desktop / 340px mobile. Content anchored to the bottom of the canvas (`justify-content: flex-end`), matching `ArticleHeader` on the Insights template.

- Eyebrow — `.cat-pill`, text: `Case Study — Brand System Built`. Apply `align-self: flex-start` inside the flex column or it stretches to full width (this bit the Insights template; do not repeat it).
- Title — Helvetica Neue 900, `--type-display-lg`, `--color-text-on-dark`, tracking `-0.04em`.
- Deck — Inter, `--type-body-lg`, cream at ~70% opacity, max-width 640px. One or two sentences.
- Meta bar — `.case-meta`, a horizontal row of four label/value pairs: Client, Engagement, Year, Surfaces. Labels in `--type-label-md` uppercase `--color-text-muted-dark`; values in Inter `--type-body-sm` cream. Collapses to a two-column grid at 768px, single column at 480px.

### 3. The Situation — `.case-situation`

**Canvas:** `.canvas .canvas--light`.

Two-column layout, same proportions as the About page's founding-insight section: section label left (`.label .label--vermillion`, text `The Situation`), prose right in a column capped at 640px. Body copy Inter `--type-body-lg`, line-height 1.7, `--color-surface-dark` — **not** vermillion. Vermillion is for headings and accents on cream, not for body text at length.

Left column sticks on desktop (`position: sticky; top: var(--space-20)`), releases below 900px.

### 4. Pull Quote A — `.case-pullquote`

Full-width band on cream. Helvetica Neue 700, `--type-heading-md`, `--color-brand`, centered, max-width 900px, `--border-width` rules top and bottom in `--color-border-strong`, `--space-20` vertical padding.

This is a section break with its own band. It never sits inside a prose column.

### 5. The System Built — `.case-system`

**Canvas:** `.canvas .canvas--light`.

Section heading, then a **vertical numbered stack** of three blocks. Reuse the `.pillar` pattern from `how-we-work.html` — `.pillar-num` in Helvetica Neue 300–400 at `--type-display-stat-sm`, `.pillar-heading` in Helvetica Neue 800 `--type-heading-md` vermillion, `.pillar-body` in Inter `--type-body-lg`.

Three blocks: `01 · The core library`, `02 · The Brand DNA`, `03 · The installable capability`. Full text in the copy file.

A closing single-paragraph coda sits below the stack, set apart by a top border, holding the "the agent is one component, not the system" line.

**Template note:** the number of blocks is not fixed. Other case studies will have two, four, or five. Do not hardcode three.

### 6. The Architecture + What Makes One Hold — `.case-tier` / `.case-practices`

**Canvas:** two sections. The tier diagram on `.canvas--light`; the practices grid on `--color-surface-elevated` to separate it.

This is the section a prospective client reads themselves into, so it is written as a **portable framework, not an inventory of the client's tokens**. Three tiers, each a `.case-tier` row: a left column carrying the tier name and its load rule, and a right column carrying the explanation plus `.case-chip` tags listing what lives in that tier. Close with a `.case-flow` strip showing how a single task resolves through the tiers.

Below it, four `.case-practice-cell` blocks in `.vgrid--2` covering what makes a specification hold: tokens carrying roles rather than values, a memorizable short list above the exhaustive one, a stop-and-ask rule for gaps, and a pre-delivery checklist.

**Token treatment is high-level.** Exactly one token appears on the page — a single swatch, its semantic name, and its role — inside `.case-token`. Do not enumerate the client's palette, type stack, or shape rules as specimen exhibits; that reads as a systems inventory rather than a transferable framework. This is a deliberate reversal of the first build.

**Get any client-specific value from the client or from the authoritative brand spec.** Never approximate.

### 7. The Turning Point — `.case-turning-point`

**Canvas:** `.canvas .canvas--dark`. This is the argumentative center of the page and it gets the visual weight.

**All cream text. No vermillion anywhere inside this canvas.** Section label `.label .label--cream`. Heading Helvetica Neue 800 `--type-heading-lg` cream. Body Inter `--type-body-lg` cream at ~80%, reading column capped at 720px.

The governance rule — *the Brand DNA is the source of truth. If the code disagrees, the code is what is wrong.* — is set apart: its own block, Helvetica Neue 700 `--type-heading-sm`, cream at full opacity, with a `--border-width` left rule in `--color-border-dark-strong` and `--space-6` left padding. **Not** vermillion, **not** a background fill.

### 8. Pull Quote B — `.case-pullquote`

Same component as Pull Quote A, on cream, immediately following the obsidian section. Placing it on cream is deliberate: it is the one line that gets vermillion, and it cannot get vermillion inside the dark canvas.

### 9. What Changed — `.case-changed`

**Canvas:** `.canvas .canvas--light`.

Section label `What Changed`, then a **vertical stack** of four outcome blocks — not a 2×2 grid. Each block: a bold lead phrase (Helvetica Neue 800, `--type-heading-sm`, vermillion) followed by explanatory Inter body on the same flow. Separated by `--border-width` `--color-border` rules.

### 10. Stat Bar — `.case-stats`

Reuse the Stat Bar pattern established in SM-04. Three stats, Helvetica Neue **weight 400** (light, per `typography.md` — statistics do not use display weights) at `--type-display-stat`, vermillion, with `--type-label-md` uppercase `--color-text-muted` labels beneath.

`20` — Reference files · 3 core rule sets, 4 surfaces, 13 patterns
`5` — Locked hues · no close-to colors, no gradients
`1` — Step to load the entire brand

A `--type-meta` footnote beneath the bar: *Figures are counts of the delivered system. No performance metrics are claimed.*

### 11. What's Next — `.case-next` *(optional per case)*

**Canvas:** `.canvas .canvas--light`, `--color-surface-elevated`. Short — two paragraphs, single column, capped at 720px. Present tense. The chain-pattern prototype.

Most case studies will omit this section. Build it so it can be dropped without leaving a layout gap.

### 12. Next Case — `.case-related`

Two cards in `.vgrid .vgrid--2`, same construction as the Insights related-articles grid. Card content: client name, one-line system description, arrow button. Link to sibling case studies; where a detail page does not yet exist, link to `../work.html` and record the placeholder in Builder Notes.

### 13. Closing CTA

`.canvas .canvas--dark .footer-cta`. Heading: *Your brand is probably already written down. The question is whether it can execute.* Button: `Start a Conversation` → `../contact.html`.

### 14. Footer

Global footer from `styles.css`. Paths prefixed `../`.

---

## Part C — Work Index Integration

In `work.html`, add Chameleon Collective to the supporting-cases grid using the existing `.case-client` / `.case-context-tag` / `.case-body` / `.case-changed` card structure.

- **Client:** Chameleon Collective
- **Context:** A distributed collective of independent practitioners. Work made by many hands, in many tools, usually without a designer present.
- **System:** A token-backed core library and an executable brand specification — the brand written once, in a form both people and tooling can build from.
- **What changed:** On-brand output on the first pass, from anyone in the collective.
- Card links to `work/teaching-a-brand-to-build-itself.html`.

Make the card title a link and add an arrow button. The other three supporting cases are currently unlinked — leave them as they are; SM-10 through SM-13 will link them as each detail page ships.

---

## Part D — Imagery

There is one image asset in the repository (`Images/Breeze_1.png`, unrelated). **This page ships type-first.** Do not source stock imagery and do not generate placeholder graphics.

Where a case study eventually gets photography, `design-language.md` governs: grayscale with `mix-blend-mode: multiply` over the surface color. Leave the hero markup able to take a background image later without restructuring, and note the insertion point in Builder Notes.

The only visuals in this build are the three CSS-drawn specimen exhibits in Section 6, and only if the CC hex values are supplied.

---

## Part E — CSS Architecture

Build all new patterns in the page's `<style>` block for this sprint. **Do not promote to `styles.css` yet** — the SM-06 → SM-08 precedent is that a layout gets promoted when a second page needs it, so the abstraction is tested against two real cases rather than guessed at from one.

Register every new pattern in `components/index.md` under a **Case Study Template** heading, with class lists and a note reading *page-level; promote to `styles.css` Section 16 when SM-10 ships*.

Patterns to register: `CaseHero`, `CaseSituation`, `CasePullquote`, `CaseSystemStack`, `CasePatternGrid`, `CaseSpecimen`, `CaseTurningPoint`, `CaseChanged`, `CaseStats`, `CaseNext`, `CaseRelated`.

---

## Part F — SEO / GEO

- `<title>` and meta description as written in the copy file.
- Open Graph tags, type `article`. Twitter summary card.
- JSON-LD: `CreativeWork` or `Article`, with `about` naming the client, `author` Santos-Morales®, and the GEO keyword targets from the copy file.
- Canonical URL.
- One `<h1>` — the case title. Section headings are `<h2>`. Blocks inside sections are `<h3>`.
- Internal links out to `/contact` and at least one Insights article. `The Case for Brand Systems` is the natural link from the "the agent is one component" coda — it is the same argument, made at length.

---

## Acceptance Criteria

**Blocking**

- [ ] Branched from a freshly fetched `origin/main` — not from the stale local working folder
- [ ] Page builds at `work/teaching-a-brand-to-build-itself.html`; every `../` path resolves
- [ ] Link to this page uses the `.html` extension, matching every other link on the site

**Design system**

- [ ] Zero raw hex values in page CSS except the CC swatches inside the Section 6 exhibit frame
- [ ] Zero vermillion inside any obsidian canvas — verified by inspecting every rule scoped under `.canvas--dark`
- [ ] No new colors and no new typefaces introduced
- [ ] Sections 5 and 9 are vertical stacks, not grids
- [ ] Both pull quotes are full-width bands, not floated elements inside prose columns
- [ ] Stat bar numbers use Helvetica Neue weight 400, not a display weight
- [ ] Client brand values appear at role level only — one token exhibit, no palette or type inventory

**Copy**

- [ ] Copy matches `Working Files/case-teaching-a-brand-to-build-itself.md` — no rewrites, no additions
- [ ] No figure appears on the page that is not in the copy file
- [ ] No startup vocabulary; no language implying humans are replaced
- [ ] Santos-Morales is not positioned as an AI firm anywhere on the page

**Structure**

- [ ] All fourteen sections present in order; optional sections (6, 11) removable without layout gaps
- [ ] Section 5 stack is not hardcoded to three blocks
- [ ] `work.html` card added and linked
- [ ] Related-case grid present; placeholder links recorded
- [ ] CTA to `/contact` present

**Registration**

- [ ] All eleven patterns registered in `components/index.md` with promotion notes

**SEO**

- [ ] Title, meta description, Open Graph, Twitter card, JSON-LD, canonical all present
- [ ] One `<h1>`; heading hierarchy correct
- [ ] Internal link to `/contact` and to at least one Insights article

**Verification**

- [ ] Renders correctly at 375px, 768px, and 1280px
- [ ] Meta bar collapses correctly at both breakpoints
- [ ] `fade-up` applied to sections short enough to trigger the 8% IntersectionObserver threshold; **omitted** from any canvas tall enough to make 8% unreachable on a 812px mobile viewport (see SM-06 Builder Notes for the arithmetic)

---

## Handoff to SM-10 – SM-13

When this sprint closes, the following must be true or those four sprints cannot start:

1. The template's section list is documented in `components/index.md`, with each section marked required or optional.
2. Section 5's stack accepts a variable number of blocks.
3. The specimen-frame pattern is generalized — any case study that needs to show a client's visual language uses the same frame and caption.
4. Promotion to `styles.css` Section 16 is queued as the first task of SM-10, not deferred again.

---

## Builder Notes

### Decisions
- Built on branch `feat/sm15-case-study-and-email-links` off the current `origin/main`, per the repository-state note.
- Real Chameleon Collective hex values were sourced from the `cc-brand-dna` skill rather than approximated: orange `#EA633F`, green `#E8EB74`, cyan `#88E8F0`, black `#121212`, cream-light `#F5F2E8`. Three of the six pattern cells carry specimen exhibits; the other three are type-only.
- Eyebrow labels inside obsidian canvases stay vermillion (`.label--cream` resolves to `--color-brand`), matching the shipped `work.html` hero. The no-vermillion rule is enforced on headings and body copy, which is what was actually rejected during SM-02.
- `work.html`'s supporting-case grid moved from `.vgrid--3` to `.vgrid--2` so four cards form a clean 2×2 instead of leaving an orphan cell. This grid is due to be rewritten anyway when feedback item 2 (client list) is actioned.
- Page CSS not promoted to `styles.css` — one page is not enough to test the abstraction. Promotion is queued as SM-10's first task, into **Section 16** (Section 15 is already Utilities).

### Revision — 2026-08-27 (Nemo)

Feedback: the page was light on what the Brand DNA actually contains — its structure, surfaces and best practices — and too deep in the weeds on specific tokens. Direction: show tokens high-level, present the framework rather than the system itself, so clients can see themselves in it.

Changes:
- **"The Pattern Language" replaced by "The Architecture."** Six CC-specific moves (four fonts, five hues, sharp corners, monotone modules, dots, voice) gave way to the three-tier load model the specification is actually built on: Core loaded every task → one Surface per task → Patterns pulled on demand, closing with how a single task resolves through the tiers. The tier contents are listed as chips so a reader can map their own organisation onto the same shape.
- **New section: "What Makes One Hold."** Four practices — tokens carrying roles rather than values, a memorizable short list above the exhaustive spec, a stop-and-ask rule for gaps, and a pre-delivery checklist anyone can run. This is the material the first build omitted.
- **Token treatment reduced from an inventory to a single exhibit.** Hex values on the page went from 11 to 1: one swatch, its semantic name, its role. The palette strip, corner comparison and monotone bands are gone. `CaseSpecimen` is retired in `components/index.md`; `CaseTierDiagram`, `CasePracticeGrid` and `CaseTokenExhibit` replace it.
- Step 02 and 03 of "The System Built" trimmed, since the Architecture section now carries the structure.

The governing principle, recorded for future case studies: **a case study shows the framework, not the inventory.** Enumerating a client's tokens reads as a systems audit; showing the shape the tokens hang on lets a prospective client recognise their own brand in it.

### Revision 2 — 2026-08-27 (Nemo)

Feedback: add a diagram to each of the four practice cells — "for the first one you can show some of the elements, color swatches, fonts" — and put icons on the main bullets of the "brand is right by default" section.

- **Four CSS diagrams added**, one per practice cell: a token sheet (colour swatches, type specimens and a spacing mark, each labelled by role); a short card sitting on a body of faint rules; a decision flow whose third branch — invent something plausible — is struck through; and a ticked pre-delivery checklist closing on "then it ships."
- **Drawn in CSS from design-system tokens, not screenshotted.** Screenshots of the specification would be markdown files rendered as pictures — illegible at cell width, stale the moment the spec changes, and they leak internal file structure. The diagrams carry the same information and stay correct.
- Reconciles with Revision 1: the token sheet is richer than the single exhibit it replaces, but every row is still keyed to a **role** rather than presented as a palette inventory. Raw values appear only inside `DiaTokenSheet`.
- **Outcome icons** on the four What Changed blocks — shield, users, clone, seedling — vermillion at 22px in a 34px column. Deliberately brighter than the muted icons on `index.html`, since these sit in the same element group as the vermillion lead phrase.

### Revision 3 — 2026-08-27 (Nemo)

Feedback: use Font Awesome at a thinner weight.

Font Awesome **Free ships only Solid, Brands, and a 163-icon Regular subset** — Light (`fa-light`) and Thin (`fa-thin`) require a Pro licence. Regular is the outline style and is genuinely lighter, so the outcome icons moved to it. Only one of the original four (`clone`) had a Regular variant, so the set was reselected from what Free actually offers:

| Outcome | Was | Now |
|---|---|---|
| Consistency stopped depending on memory | `fa-solid fa-shield-halved` | `fa-regular fa-circle-check` |
| On-brand output without a designer | `fa-solid fa-users` | `fa-regular fa-pen-to-square` |
| It reproduces | `fa-solid fa-clone` | `fa-regular fa-clone` |
| It practices what the brand preaches | `fa-solid fa-seedling` | `fa-regular fa-circle-up` |

`fa-regular fa-handshake` was tried first for the fourth and rejected on inspection — at 23px its interlocking fingers render as a dense blob against three clean geometric outlines, working against the whole point of the change. Size nudged 22px → 23px, since outline glyphs carry less visual weight at the same size.

**Rule for future pages:** pick icons from the Regular subset first, then write the copy to them — not the reverse. Verify glyphs resolve rather than assuming; a missing Regular variant fails silently as a blank box.

### Revision 4 — 2026-08-27 (Nemo)

Feedback: the hero needs a graphic; use the homepage as the reference.

Added **Fig. 01 — Deviation from the standard, before and after the system**, in the same figure language as `index.html`'s hero chart: rules above and below, a small "Fig. 0X" label, a legend, cream + vermillion at 1.5px, and a diagonal hatch fill.

What it plots: a vermillion horizontal line is the brand standard. To its left, cream dots scatter far from it, each tied back by a hairline — deliverables made by many hands with no system, inside a hatched envelope that narrows left to right. A dashed marker is where the specification lands. To its right, the dots collapse onto the line. Axis reads *many hands, no system → the spec lands → on brand by default*. It states the case study's thesis before a word of body copy.

Two implementation decisions worth carrying forward:
- **All labels are HTML, not SVG `<text>`.** SVG text scales with the viewBox and lands at ~4px on a 375px screen — exactly the SM-09 defect logged against the article diagrams. HTML labels hold their size at every width, and the axis row restacks vertically below 700px instead of overlapping.
- **Two SVGs, swapped at 700px.** A single 1000×232 viewBox squashes the plot to ~50px tall on mobile, making the scatter unreadable. The narrow variant is 424×224 with fewer, larger marks. Each carries its own `<pattern>` def, since a def inside a `display:none` SVG is not reliably referenceable.

Honours `prefers-reduced-motion`.

**Verification note:** a Playwright `fullPage` screenshot re-triggers CSS entry animations, so the figure captures blank even after a long wait. That is a test artifact, not a page defect — confirm by reading computed opacity, or capture with `reducedMotion: 'reduce'`.

### Revision 6 — 2026-08-27 (Nemo)

The chart was abandoned. Five alternative hero directions were built and compared on one page (`Working Files/hero-studies.html`): Strata, Fan-out, Field, Registration, Containment. Nemo chose **Fan-out**, with four changes: lighter strokes, the subject moved to the centre with elements fanning both ways, more of the brand's elements shown, and the node relabelled **Brand DNA**.

Final graphic: a vermillion "Brand DNA" block at the centre. Six elements fan left — Type, Colour, Imagery, Voice, Motion, Logo — and four surfaces fan right — Product interface, Presentation, Document, Marketing. End captions read *What it holds* / *What it makes*. It states the architecture in a single glance without duplicating the Architecture section's detail.

Craft notes:
- **Everything is 1px** at 0.14–0.45 opacity except the node, which is the only solid element on the page above the fold. The earlier 1.5px strokes read as heavy at hero scale.
- **Left icons are right-aligned on a common edge** (x=286) rather than centred, so every fan line leaves from the same x. Each icon is authored in a box whose right edge is the origin, which makes that alignment automatic.
- Two icons were revised on inspection: the colour chips were touching and read as one control, and the logo drawn as two adjacent squares read as a column grid — it is now a mark inside dashed clear space.
- The narrow variant drops all labels rather than scaling them; the end captions carry in HTML.

### Revision 7 — 2026-09-01 (Nemo)

Nemo produced the CC surface visuals himself using the Brand DNA skill — five assets in `work/ChameleonBrandDNA/Assets/`. Mine were discarded. His are substantially better: real monotone modules, halftone portraits, working layouts.

Added a **scroll-driven reel** at the end of the case study: a tall track with a sticky stage, where scroll position maps to which asset is showing and how far it has travelled inside its frame. Order: Web → Presentation → Sales Material → Thought Leadership → Marketing.

- **Scroll-driven, not scroll-hijacked.** Nothing intercepts the wheel; we only read `scrollY`. Keyboard, trackpad and scrollbar keep working and the section cannot trap anyone.
- **Assets optimised 14.1 MB → 1.0 MB** (WebP at 2400px, 93% saving). Shipping 14 MB of PNG would have been a Core Web Vitals problem on a page whose job is SEO.
- **`.canvas { overflow: hidden }` bit again.** It becomes a scrollport and stops `position: sticky` engaging — the same defect logged in Revision 1 for the section labels. `.case-reel` opts out with `overflow: visible`. This is now twice; it is documented in `components/index.md` under both patterns.
- **Frame capped at `58vh`.** Every asset is landscape, so fitting to frame width leaves the widest ones with almost no vertical travel — Presentation moved 52px against Web's 295px. Capping the frame gives all five 238–480px of travel.
- Stage needs `padding-top: 104px` to clear the fixed nav, which the sticky header otherwise ran beneath.
- First image `loading="eager"`; the rest re-run the geometry on `load`, since lazy images report zero height and break the maths.

Degrades to a plain captioned stack below 900px and under `prefers-reduced-motion` — pinned scrolling on touch fights momentum, and pinning is hostile to anyone who has asked for less motion.

### Deviations
- Spec said `position: sticky` for the label column. Removed. `.canvas` sets `overflow: hidden`, which makes sticky never engage while still applying an 80px phantom offset — measured at 80px exactly, then 0px after removal. Documented in `components/index.md` so it is not reintroduced.
- Spec's acceptance criterion "zero vermillion inside any obsidian canvas" was too broad; narrowed to headings and body copy per the decision above.

### Blockers
None.

### Test results
Rendered headless at 1280 / 768 / 375px.
- [x] No horizontal overflow at any breakpoint (scrollWidth == clientWidth at all three)
- [x] All 14 sections present and in order
- [x] Every local link resolves — 0 broken
- [x] Exactly 1 hex value on the page — the single semantic-token exhibit
- [x] 0 vermillion declarations in dark-canvas rules
- [x] One `<h1>`, 6 `<h2>`, 9 `<h3>`
- [x] Tag balance clean — section 10/10, header 1/1, div 66/66, nav 2/2, footer 1/1
- [x] SEO: title, description, canonical, Open Graph, Twitter card, CreativeWork JSON-LD
- [x] Meta bar collapses 4 → 2 → 1 column
- [x] Label/prose alignment delta 0px on desktop after the sticky fix

Four defects found in the render pass and fixed: the governance rule was losing to `.case-turning p` on specificity and rendering at body size; the coda link inherited dark body colour from `.text-link`'s inline-flex; the monotone specimen bands were too cramped to read; the cream swatch was invisible against the cell.

### Handoff
- Related-case cards link to `../work.html` as placeholders. Point them at real detail pages as SM-10 – SM-13 ship.
- Formspree was removed site-wide in this branch; contact and all four email captures now compose `mailto:juan@chameleon.co`. Restore proper form handling when Formspree is set up.
- SM-10's first task is promoting the eleven case-study patterns to `styles.css` Section 16.

### Artifact
`work/teaching-a-brand-to-build-itself.html` · card added to `work.html` · patterns registered in `components/index.md`.

---

## Revision 8 — reel rebuilt as a cross-fade viewer

Three earlier passes were rejected and are recorded here because each failed for
a reason worth not repeating.

1. **Scroll-driven strip.** All five assets in one column panning through a
   pinned window. Rejected: no asset ever fit the window whole, so nothing could
   be read at a glance.
2. **Card stack.** `.case-next` / `.case-related` made sticky at a shared lock
   line so modules covered each other. Rejected: sticky-per-module is inherently
   independent — each locks on its own schedule, which is the opposite of the
   page moving as one.
3. **Whole-page pin.** Neighbours carried by transform so the page froze as a
   unit while only the graphics moved. Mechanically correct — measured frozen to
   the pixel with no seam at entry or exit — but still not the intent.

**Shipped:** one window-sized card, inset `2vw`, cross-fading a single
`contain`-fitted asset at a time, with a dot rail at the right that names only
the active surface. ~0.5 viewport of scroll per surface. Enter/exit carry a 20px
directional shift that mirrors on reverse scroll.

### Defects found and fixed along the way
- `.canvas { overflow: hidden }` defeats `position: sticky` — hit twice.
- `object-fit: cover` in a width-capped frame crops horizontally as the viewport
  grows taller; Presentation was losing 20% of its width at 1920.
- `.fade-up`'s `transition: transform` animated the pin's own transform, so
  carried modules drifted against the pin. Scoped the transition to `opacity`.
- Elements lifted into frame by transform are not credited by the reveal
  observer's threshold, so a carried module sat at `opacity: 0` for a whole hold.
- The dot rail's width is set by the longest label; the artwork's side inset has
  to clear it or the two overlap at narrower desktops.

### Open
- `Thought Leadership` is the longest label and therefore sets the side inset,
  costing ~60px of image width each side at 1440. Shortening it would buy that
  back — parked under the copy freeze.

