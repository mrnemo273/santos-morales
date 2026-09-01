# Component Library — Santos-Morales®

> Canonical record of all reusable components. Every new component built by the Builder is logged here.
> Source of truth: `styles.css`. This file documents what exists and where.

---

## Design Tokens

All tokens defined in `styles.css` Section 1 (`:root`).

| Category | Token prefix | Count |
|---|---|---|
| Colors | `--color-*` | 16 |
| Typography | `--font-*`, `--type-*` | 22 |
| Shape | `--radius-*`, `--border-width` | 7 |
| Spacing | `--space-*` | 11 |
| Motion | `--ease-*`, `--duration-*` | 8 |
| Texture | `--noise` | 1 |

---

## Components

### Canvas System
**File:** `styles.css` — Section 3
**Classes:** `.page-wrap`, `.canvas`, `.canvas--dark`, `.canvas--light`
**Description:** Outer page wrapper and rounded content containers with noise grain texture. Foundation of every page layout.
**Variants:** `--dark` (obsidian bg, cream text), `--light` (cream bg, obsidian text)

---

### Navigation
**File:** `styles.css` — Section 4
**Classes:** `.nav`, `.nav.is-scrolled`, `.nav-inner`, `.logo`, `.logo-hyphen`, `.logo-full`, `.logo-short`, `.nav-links`, `.nav-link`, `.nav-link--active`, `.nav-right`, `.nav-cta-icon`, `.nav-hamburger`, `.nav-mobile-menu`, `.nav.nav-open .nav-mobile-menu`, `.nav-mobile-link`, `.nav-mobile-link--active`, `.nav-mobile-link--cta`
**Description:** Fixed floating nav with scroll-shrink behavior, active state pill, and mobile hamburger. JS behavior lives in `scripts.js`.

---

### Buttons
**File:** `styles.css` — Section 5
**Classes:** `.btn`, `.btn--primary`, `.btn--primary-lg`, `.btn--ghost`, `.btn--ghost-dark`, `.btn--cream`, `.btn-pair`, `.arrow-btn`, `.arrow-btn--sm`, `.arrow-btn--xs`
**Description:** Full button system. All variants use semantic tokens — no hard-coded hex values.

| Variant | Surface | Use case |
|---|---|---|
| `.btn--primary` | Vermillion / cream | Standard CTA |
| `.btn--primary-lg` | Vermillion / cream | Hero/footer CTA |
| `.btn--ghost` | Transparent / cream border | On dark canvas |
| `.btn--ghost-dark` | Transparent / obsidian border | On light canvas |
| `.btn--cream` | Cream / obsidian | On vermillion backgrounds |
| `.arrow-btn` | Circle, stroke, 48px | Secondary directional |
| `.arrow-btn--sm` | Circle, stroke, 36px | Compact directional (card CTAs) |
| `.arrow-btn--xs` | Circle, stroke, 28px | Tight spaces (article grid) |

---

### Typography Base
**File:** `styles.css` — Section 6
**Classes:** `.eyebrow`, `.text-link`, `.text-link--dark`, `.text-link--cream`
**Description:** Shared type treatments. `.eyebrow` is text-only — no background, border, or padding permitted.

---

### Section Labels
**File:** `styles.css` — Section 7
**Classes:** `.label`, `.label--obsidian`, `.label--cream`, `.label--vermillion`
**Description:** All modifiers produce identical output (Inter 11px 700 0.12em uppercase vermillion). Modifiers exist for contextual clarity in markup.

---

### Vermillion-Gap Grid
**File:** `styles.css` — Section 8
**Classes:** `.vgrid`, `.vgrid--2`, `.vgrid--3`, `.vgrid--4`, `.vgrid--dark`, `.vgrid > .cell`
**Description:** Grid system using vermillion background as a 1.5px gap — creates the brand-colored divider line between cells.

---

### Pillar Layout
**File:** `styles.css` — Section 9
**Classes:** `.pillar`, `.pillar-num`, `.pillar-heading`, `.pillar-body`, `.pillar-proof`, `.pillar-proof-label`, `.pillar-proof-text`
**Description:** Full-width pillar row (2-col grid: number + content). Used on How We Work. `.pillar-num` and `.pillar-heading` also used inside `.vgrid > .cell` on homepage.
**First used:** SM-02 (how-we-work.html)

---

### Dimension Grid
**File:** `styles.css` — Section 9
**Classes:** `.dim-grid`, `.dim-box`, `.dim-label`, `.dim-text`
**Description:** 2-col grid of labeled dimension boxes. Used inside pillar content areas to split Judgment / Process dimensions.
**First used:** SM-02 (how-we-work.html)

---

### Phase Block
**File:** `styles.css` — Section 9
**Classes:** `.phase-block`, `.phase-tag`, `.phase-name`, `.phase-body`
**Description:** Engagement phase card with tag, large name, and body text. Used on dark canvas.
**First used:** SM-02 (how-we-work.html)

---

### Sticky CTA
**File:** `styles.css` — Section 9
**Classes:** `.sticky-cta`, `.sticky-cta.is-visible`
**Description:** Fixed right-edge pill. Visual CSS only — the IntersectionObserver trigger is page-specific (stays inline in each page that uses it). Hidden below 1280px.
**First used:** SM-02 (how-we-work.html)

---

### Footer CTA Section
**File:** `styles.css` — Shared Sections (between 9 and 10)
**Classes:** `.footer-cta`, `.footer-cta-inner`
**Description:** Shared padding and max-width wrapper for the pre-footer CTA section. `.footer-cta-heading` is page-specific (different clamp sizes per page).

---

### Global Footer
**File:** `styles.css` — Section 10
**Classes:** `.site-footer`, `.site-footer-inner`, `.footer-brand`, `.footer-logo`, `.footer-tagline`, `.footer-nav`, `.footer-nav-link`, `.footer-copy`
**Description:** 3-column footer grid: brand | nav links | copyright. Stacks to 1-column on mobile.

---

### Entrance Animations
**File:** `styles.css` — Section 11 + `scripts.js`
**Classes:** `.fade-up`, `.fade-up.is-visible`
**Keyframe:** `@keyframes fadeUp`
**Description:** Scroll-triggered fade-up. CSS defines transition, JS (`fadeObserver` in `scripts.js`) adds `.is-visible` on intersection. Wrapped in `prefers-reduced-motion: no-preference`.

---

## Shared Scripts

**File:** `scripts.js`

| Pattern | Description |
|---|---|
| Nav scroll behavior | Adds `.is-scrolled` on scroll > 20px, closes mobile menu on scroll |
| Mobile hamburger | Toggles `.nav-open`, swaps bars/X icon, closes on link click |
| Fade observer | `IntersectionObserver` on `.fade-up` → adds `.is-visible` at 8% threshold |

---

---

### About Hero
**File:** `about.html` — page `<style>`
**Classes:** `.about-hero`, `.about-hero-body`, `.about-hero-headline`, `.about-hero-sub`
**Description:** Obsidian canvas with `border: 3px solid var(--color-brand)`. This page only — not a reusable pattern. `min-height: 520px`, content aligned to bottom.
**First used:** SM-03 (about.html)

---

### Founding Insight Section
**File:** `about.html` — page `<style>`
**Classes:** `.founding-insight`, `.founding-insight-inner`, `.founding-insight-body`
**Description:** Prose-only cream section. No grid. Inter 18px, 1.8 line-height, max-width 760px. 2 paragraphs max. Could be reused on any page requiring long-form prose on cream.
**First used:** SM-03 (about.html)

---

### Philosophy Section
**File:** `about.html` — page `<style>`
**Classes:** `.philosophy`, `.philosophy-inner`, `.philosophy-heading`, `.philosophy-pullquote`, `.philosophy-body`, `.philosophy-portfolio`
**Description:** Obsidian canvas with pull-quote treatment. `.philosophy-pullquote` uses `border-left: 3px solid var(--color-brand)` + brand-colored display type at `clamp(22px, 2.4vw, 34px)`. Italic `.philosophy-portfolio` for supporting proof statements.
**First used:** SM-03 (about.html)

---

### Capabilities Grid
**File:** `about.html` — page `<style>`
**Classes:** `.capabilities`, `.capabilities-header`, `.capabilities-intro`, `.capabilities-grid-wrap`, `.cap-cell`, `.cap-name`, `.cap-body`
**Description:** Cream section wrapping `.vgrid--2`. `.cap-cell` adds flex layout inside `.vgrid > .cell`. `.cap-name` is HN 800 28px. Page-specific override collapses `.vgrid--2` to 1-column at ≤768px.
**Note:** `styles.css` has no global `.vgrid--2` mobile collapse rule — each page using this grid needs a page-level override until a CSS maintenance sprint adds it globally.
**First used:** SM-03 (about.html)

---

### Embedded + Portfolio Layout
**File:** `about.html` — page `<style>`
**Classes:** `.embedded-portfolio`, `.embedded-portfolio-inner`, `.embedded-col--left`, `.embedded-col--right`, `.embedded-body`, `.embedded-intro`
**Description:** Side-by-side flex layout on a cream canvas continuation. `border-top: 1.5px solid rgba(26,23,20,0.08)` separates it from the section above. Left col max-width 440px, right col 380px. Stacks to column on mobile.
**First used:** SM-03 (about.html)

---

### Credential Tags
**File:** `about.html` — page `<style>`
**Classes:** `.creds`, `.cred-tag`
**Description:** Client credential names as styled text tags. Pill-shaped, cream-surface variant (bg `rgba(26,23,20,0.05)`, border `rgba(26,23,20,0.12)`). Text-only — no logos. Analogous to `.proof-tag` (dark-surface variant in proof section on homepage).
**First used:** SM-03 (about.html)

---

### Stat Bar
**File:** `work.html` — page `<style>`
**Classes:** `.stat-bar`, `.stat-cell`, `.stat-num`, `.stat-label`
**Description:** 3-column outcomes bar. Gap between cells uses the `--border-width` separator on a dark background — same vermillion-gap pattern adapted to a light canvas. `.stat-num` uses `--type-display-stat` (clamp 36–72px) at weight 400 for the directional indicator (↑↓ arrows or number). `.stat-label` is uppercase Inter 10px 700. Directional data only — no invented percentages.
**Note:** Built page-specific in SM-04. Reuse by copying the CSS block; the pattern is portable to any light canvas needing an outcome summary.
**First used:** SM-04 (work.html)

---

### Work Hero
**File:** `work.html` — page `<style>`
**Classes:** `.work-hero`, `.work-hero-body`, `.work-hero-headline`, `.work-hero-sub`
**Description:** Obsidian canvas hero, content anchored to bottom-left. `min-height: 420px`. Headline: HN 900, clamp(44px, 5.5vw, 80px), −0.045em tracking. Sub-copy: Inter 400, 18px, cream 60%. Same structural pattern as `.about-hero` but without the vermillion border treatment.
**First used:** SM-04 (work.html)

---

### System Cards
**File:** `work.html` — page `<style>`
**Classes:** `.system-cards`, `.system-card`, `.system-card-name`, `.system-card-body`
**Description:** Stacked card list for enumerating system elements inside the featured case. Subtle bg `rgba(26,23,20,0.04)` with matching border. Name: HN 800, 14px. Body: Inter 400, 14px, 60% opacity. Used inside `.system-grid` (2-col on desktop, 1-col mobile).
**First used:** SM-04 (work.html)

---

### Category Pill
**File:** `styles.css` — Section 13
**Classes:** `.cat-pill`
**Description:** Vermillion outline pill tag. Inter 11px 600, 0.08em letter-spacing, uppercase. `border: var(--border-width) solid var(--color-brand)`, `border-radius: var(--radius-pill)`, `padding: 4px 12px`. Use for content-type or category labeling on any canvas.
**First used:** SM-05 (insights.html) · Promoted to global: SM-06

---

### Featured Split
**File:** `insights.html` — page `<style>`
**Classes:** `.feat-split`, `.feat-anchor`, `.feat-supporting-stack`, `.feat-supporting-card`
**Description:** 1.5fr/1fr grid with vermillion gap (brand bg + `gap: var(--border-width)`). Anchor article dominates left; two supporting articles stack right. Collapses to single-column on mobile. Not built on `.vgrid` base — custom class to support non-equal columns.
**First used:** SM-05 (insights.html)

---

### Email Capture Section
**File:** `insights.html` — page `<style>`
**Classes:** `.email-capture-inner`, `.email-form`, `.email-form-input`, `.email-form-submit`, `.email-privacy`
**Description:** Centered obsidian canvas section. Heading (HN 800, clamp 28–44px) + sub-copy + inline email/button form. Button: vermillion bg, cream text. Form stacks vertically on mobile. Privacy line at 11px 35% opacity cream.
**First used:** SM-05 (insights.html)

---

### Insights Hero
**File:** `insights.html` — page `<style>`
**Classes:** `.insights-hero-inner`
**Description:** Shorter obsidian hero (min-height 280px desktop / 200px mobile), flex-column justify-center. Eyebrow + H1 (HN 900, clamp 42–72px) + sub-copy (Inter 16px, 60% cream). Intentionally shorter than landing-page heroes — signals archive, not a pitch.
**First used:** SM-05 (insights.html)

---

---

### Article Header
**File:** `styles.css` — Section 14 *(promoted SM-08)*
**Classes:** `.art-header-inner`, `.art-title`, `.art-deck`, `.art-byline`, `.art-byline-sep`
**Description:** Obsidian canvas header for long-form articles. Flex column, content anchored to bottom (`justify-content: flex-end`). Min-height 440px desktop / 320px mobile. Title: HN 900, clamp(40–72px), −0.045em tracking. Deck: Inter 400, clamp(16–18px), 62% cream opacity. Byline: Inter 500 13px, 45% cream opacity, flex row with separators. `.cat-pill` requires `align-self: flex-start` when used in this header (flex stretch override). Global — all article pages link `styles.css` and inherit.
**First used:** SM-06 (insights/the-case-for-brand-systems.html)

---

### Article Body
**File:** `styles.css` — Section 14 *(promoted SM-08)*
**Classes:** `.article-body-canvas`, `.article-col`, `.art-body`, `.art-section-head`, `.art-pullquote`, `.art-closing`
**Description:** Reading column on cream canvas. `.article-col` is max-width 720px centered with generous padding. Body text: Inter 18px 400, line-height 1.75. Section heads: HN 800, 28px, vermillion, −0.02em tracking, 56px top margin. Pull quote: HN 700, clamp(22–28px), vermillion, centered, bordered top+bottom (1.5px brand color), 48px vertical margins. Closing: italic Inter 14px, 50% opacity, link in brand color. **No `fade-up` on this canvas** — element is too tall for the 8% IntersectionObserver threshold to fire on mobile.
**First used:** SM-06 (insights/the-case-for-brand-systems.html)

---

### Article Footer
**File:** `styles.css` — Section 14 *(promoted SM-08)*
**Classes:** `.art-footer-inner`, `.art-related-grid`, `.art-related-card`, `.art-related-title`, `.art-related-meta`, `.art-cta-bar`, `.art-cta-question`, `.art-email-row`, `.art-email-label`, `.art-email-form`, `.art-email-input`, `.art-email-submit`
**Description:** Three components in a 720px column on cream canvas: (1) 2-col related articles grid using vermillion-gap pattern; (2) inline CTA bar — subtle bg, ghost-dark button, flex row; (3) inline email capture — label + compact input/button form. Collapses to single-column on mobile; CTA bar and email row stack vertically. Token fixes applied on promotion: `--radius-card` → `--radius-sm`; `--color-surface-light` → `--color-surface` (both were undefined in SM-06 build).
**First used:** SM-06 (insights/the-case-for-brand-systems.html)

---

### ArtDiagram
**File:** `styles.css` — Section 14
**Classes:** `.art-diagram`, `.art-diagram figcaption`
**Description:** `<figure>` wrapper for inline editorial SVG diagrams within the article body column. Full width of `.article-col` (max 720px); diagrams do not break out. `margin: 48px 0`. Figcaption: Inter 12px, obsidian 50% opacity, 0.04em tracking. All SVGs use `viewBox` + `width="100%"` for responsive scaling. Brand tokens for SVG fill: obsidian `#1A1714`, cream `#EDEBD8`, brand `#F15A30`.
**Variants:** ArtDiagram is container-only; diagram types (comparison table, system stack, line chart) are defined per-SVG, not as CSS variants.
**First used:** SM-08

---

### Article Card
**File:** `insights.html` — page `<style>`
**Classes:** `.article-card`, `.article-card-title`, `.article-card-excerpt`, `.article-card-footer`, `.article-card-meta`
**Description:** Flex-column card used as `.vgrid > .cell` children inside the `.articles-section-inner` grid. Structure: category pill → title (HN 800 18px, −0.01em) → excerpt (Inter 14px, 60% opacity) → footer row (meta at 11px 40% + arrow-btn). No hardcoded article count — grid expands as cards are added. Article card section uses `.vgrid.vgrid--2`, collapses to 1-col at ≤768px.
**First used:** SM-08 (insights.html)

---

### Utilities
**File:** `styles.css` — Section 15

| Class | Description |
|---|---|
| `.sr-only` | Visually hides content while keeping it accessible to screen readers. Absolute position, 1×1px, clipped. Use on labels, icon alt text, and any element that assistive tech needs but the design doesn't show. |

---


### Case Study Template
**File:** `work/teaching-a-brand-to-build-itself.html` — page `<style>`
**Status:** page-level. Promote to `styles.css` Section 16 as the first task of SM-10.

Reusable structure for all `/work/[slug]` detail pages. Section order: Case Hero → Situation → Pull Quote → System Stack → *Architecture* → *Practices* → Turning Point → Pull Quote → What Changed + Stats → *What's Next* → Related → CTA → Footer. Sections in italics are optional and can be dropped without leaving a layout gap.

| Pattern | Classes | Notes |
|---|---|---|
| CaseHeroFigure | `.case-fig`, `.chart-figure-label`, `.case-fig-svg`, `.case-fig-svg--wide`, `.case-fig-svg--narrow`, `.case-fig-axis`, `.case-fig-axis-item`, `.fan-line`, `.fan-node`, `.fan-el` | Editorial "Fig. 0X" graphic in the hero, mirroring `index.html`'s `hero-chart`: rules top and bottom, cream on obsidian, one solid vermillion node as the only bold element, everything else **1px hairline at 0.14–0.45 opacity**. A centred subject fans out both ways — what the system holds on the left, what it produces on the right. **All labels are SVG `<text>` at 13.5 units or larger** (~12px desktop, and the narrow variant drops labels entirely rather than shrinking them) — never 9px SVG labels, which is the SM-09 defect. **Two SVGs swapped at 700px** (1000×340 and 424×312); the narrow one carries icons only, with the end captions in HTML. Honours `prefers-reduced-motion`. |
| CaseHero | `.case-hero`, `.case-hero-inner`, `.case-title`, `.case-deck`, `.case-meta`, `.case-meta-label`, `.case-meta-value` | Obsidian canvas, content bottom-anchored, min-height 480px / 380px / 320px. `.cat-pill` needs `align-self: flex-start` or it stretches. Meta bar 4-col → 2-col at 900px → 1-col at 560px. |
| CaseSplit | `.case-sec`, `.case-sec-inner`, `.case-split`, `.case-sticky`, `.case-head`, `.case-prose` | 240px label column + prose. **Do not use `position: sticky` here** — `.canvas` sets `overflow: hidden`, so sticky never engages and only adds a phantom top offset. `.case-sticky` is `align-self: start`. |
| CasePullquote | `.case-pullquote`, `.case-pullquote-inner` | Full-width band between sections, vermillion on cream, rules top and bottom. Never inside a prose column. |
| CaseSystemStack | `.case-step`, `.case-step-num`, `.case-step-name`, `.case-step-body`, `.case-coda` | Vertical numbered stack, variable block count — not hardcoded. Numbers HN 300. Coda is a bordered closing paragraph. |
| CaseTierDiagram | `.case-tier`, `.case-tier-name`, `.case-tier-load`, `.case-tier-body`, `.case-chips`, `.case-chip`, `.case-flow`, `.case-flow-label`, `.case-flow-step`, `.case-flow-arrow` | The framework diagram: tier name + load rule on the left, explanation + contents chips on the right. Closes with a resolution strip. Written so a reader maps their own organisation onto it — a framework, not an inventory. |
| CasePracticeGrid | `.case-practices`, `.case-practice-cell`, `.case-practice-name`, `.case-practice-body` | `.vgrid--2` on an elevated surface for principles/best practices. Heading above the grid, not beside it. |
| CaseDiagram | `.case-dia`, `.case-dia-cap` | Framed, captioned diagram slot inside a practice cell. Every diagram is drawn in CSS from design-system tokens — no images, no screenshots, nothing to go stale. Four variants below. |
| DiaTokenSheet | `.dia-tok`, `.dia-tok-row`, `.dia-tok-chip`, `.dia-tok-chip--type`, `.dia-tok-chip--type-b`, `.dia-tok-chip--space`, `.dia-tok-name`, `.dia-tok-role` | Token vocabulary shown by **role**: colour swatches, type specimens, and a spacing mark, each with its semantic name and job. **The only place a client's raw value may appear.** Show tokens at role level — never enumerate a client's full palette or type stack. |
| DiaStack | `.dia-stack`, `.dia-stack-card`, `.dia-stack-card-label`, `.dia-stack-rule`, `.dia-stack-lines`, `.dia-stack-line` | A short highlighted card sitting on a body of faint rules — the memorizable list on top of the exhaustive document. |
| DiaDecision | `.dia-dec`, `.dia-dec-q`, `.dia-dec-row`, `.dia-dec-mark`, `.dia-dec-row--no` | Question plus branches; `--no` strikes through the branch that must not be taken. |
| DiaChecklist | `.dia-check`, `.dia-check-row`, `.dia-check-box`, `.dia-check-ship` | Ticked checklist with a closing status line. |
| CaseTurningPoint | `.case-turning`, `.case-turning-head`, `.case-rule` | Obsidian canvas, cream type only — vermillion appears solely on the eyebrow label. `.case-rule` must be written `.case-turning p.case-rule` to beat `.case-turning p` on specificity. |
| CaseChanged | `.case-outcome`, `.case-outcome-icon` | Vertical stack of bordered outcome blocks: 34px Font Awesome icon column + content; `strong` is the vermillion lead phrase. Icons are vermillion at 23px, aligned to the lead phrase — brighter than the muted icon treatment on `index.html` because they sit in the same element group as vermillion text. **Use `fa-regular` (outline), not `fa-solid`** — solid glyphs read heavy against the site's 1.5px line work. Font Awesome Free carries only 163 icons in Regular, so pick from that set rather than choosing an icon first and hoping it has an outline variant. Light and Thin are Pro-only. |
| CaseStats | `.case-stats`, `.case-stat-num`, `.case-stat-label`, `.case-stats-note` | 3-col → 1-col at 900px. Numbers HN **400**, not a display weight. Counts only — no invented metrics. |
| CaseNext | `.case-next` | Optional. Elevated surface, short. |
| CaseReel | `.case-reel`, `.case-reel-track`, `.case-reel-stage`, `.case-reel-frame`, `.reel-item`, `.case-reel-dots`, `.reel-dot`, `.reel-dot-label` | Pinned cross-fade viewer. A tall track with a `position: sticky` card inset `2vw` — the same padding the page gives every canvas — so it reads as a window-sized version of the surrounding modules. Scroll position selects which surface shows; nothing pans or hijacks the wheel. Assets are `contain`-fitted so each is whole and centred. Four things it depends on: `.case-reel` must set `overflow: visible` to escape `.canvas`'s `overflow: hidden`, which otherwise becomes a scrollport and stops sticky engaging; the item's side inset (`clamp(200px, 15vw, 240px)`) reserves a column for the dot rail so artwork never runs under the labels — the longest label sets that floor; the top inset is `104px` to clear the fixed nav; and the card background must match the assets' own ground (`#0A0A0A` here, not the site's obsidian) or the image edge shows. Enter/exit carry a 20px directional shift, mirrored on reverse scroll, applied by committing the start frame with the transition suppressed. Labels fade rather than unmount so the rail keeps a fixed width and the dots never shift. Dots are real buttons that scroll to their surface. Below 900px the rail moves to the bottom with the active name above it; `prefers-reduced-motion` drops the mechanism entirely for a plain stack. |
| CaseRelated | `.case-related`, `.case-related-card`, `.case-related-client`, `.case-related-desc` | `.vgrid--2` of linked cards. |
| CaseInlineLink | `.case-inline-link` | Inline prose link. Use instead of `.text-link`, which is `display: inline-flex` and breaks inline flow. |

**First used:** SM-15 (`work/teaching-a-brand-to-build-itself.html`)

---

*Updated: SM-15 — Case Study Template · 2026-08-27*
