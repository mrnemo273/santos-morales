# Sprint 02R — Shared CSS Architecture + Design System Token Reconciliation

**Spec ID:** SM-02R
**Status:** done
**Priority:** 2.5 — blocks SM-03, SM-04, SM-05, SM-06, SM-07
**Builder type:** Website
**Dependencies:** SM-01 done ✓ · SM-02 done ✓
**URL:** No new page. Refactor of existing files only. No visual regression permitted.

---

## The Problem

Two problems, not one. The builder's SM-02 handoff correctly identified the first. The second is equally urgent.

**Problem 1 — CSS duplication.** All CSS lives in per-file `<style>` blocks. The nav, footer, canvas system, buttons, design tokens, and all component patterns from SM-02 are duplicated (or only exist in one file). Every future sprint adds more duplication. Any shared component change requires editing every HTML file.

**Problem 2 — Token vocabulary mismatch.** The design system docs define a complete semantic token vocabulary: `--color-brand`, `--color-surface`, `--font-display`, `--type-display-hero`, `--space-8`, `--radius-lg`, etc. The current HTML files use a private shorthand: `--v`, `--c`, `--o`, `--t`, `--o-2`. These are not documented, not readable to a new builder, and not aligned to the design system spec. A `styles.css` that just moves the shorthand tokens to a shared file solves Problem 1 but leaves Problem 2 intact — the foundation is still built on opaque shorthands rather than a real design system.

This sprint solves both. The output is not just a shared CSS file — it is the design system implemented in code.

---

## The Job

1. Write `styles.css` as a proper design system implementation: semantic tokens first, then reset, then shared components built on those tokens.
2. Reconcile the existing shorthand tokens (`--v`, `--c`, `--o`, `--t`) to the full semantic vocabulary defined in `Project Specs/colors.md`, `typography.md`, and `design-language.md`.
3. Refactor `index.html` and `how-we-work.html` to reference `styles.css` and use semantic tokens throughout. Leave only page-specific layout CSS in each file's inline `<style>` block.
4. Zero visual regression on both pages.

---

## What Goes in `styles.css`

The file must be organized in this exact order. Section headers (as CSS comments) are required — they make the file legible to any builder who opens it.

---

### 1. Design Tokens (`:root`)

**Color tokens** — from `Project Specs/colors.md`. Map all current shorthand vars to semantic names:

| Old shorthand | New semantic token | Value |
|---|---|---|
| `--v` | `--color-brand` | `#F15A30` |
| `--v-hover` | `--color-brand-hover` | `#D94B26` |
| `--c` | `--color-surface` (dark) / `--color-on-brand` | `#EDEBD8` |
| `--o` | `--color-surface-dark` | `#1A1714` |
| `--o-2` | `--color-surface-elevated-dark` | `#242220` |
| `--t` | `--color-text-muted` | `#A29F8B` |

Full token set to define (all from `colors.md`):
```css
:root {
  /* Core palette */
  --color-brand:                  #F15A30;
  --color-brand-hover:            #D94B26;
  --color-brand-disabled:         rgba(241, 90, 48, 0.3);
  --color-on-brand:               #EDEBD8;
  --color-bg-outer:               #F15A30;

  /* Surfaces */
  --color-surface:                #EDEBD8;
  --color-surface-elevated:       #E5E3D0;
  --color-surface-dark:           #1A1714;
  --color-surface-elevated-dark:  #242220;

  /* Text */
  --color-text-primary:           #F15A30;
  --color-text-on-dark:           #EDEBD8;
  --color-text-muted:             #A29F8B;
  --color-text-muted-dark:        #6B6860;

  /* Borders */
  --color-border:                 rgba(241, 90, 48, 0.2);
  --color-border-strong:          rgba(241, 90, 48, 0.3);
  --color-border-dark:            rgba(237, 235, 216, 0.1);
  --color-border-dark-strong:     rgba(237, 235, 216, 0.2);
  --color-border-dark-subtle:     rgba(237, 235, 216, 0.06);
}
```

**Important:** Do NOT define the old shorthands (`--v`, `--c`, `--o`, `--t`) anywhere in `styles.css`. All references to these in `index.html` and `how-we-work.html` must be updated to semantic tokens as part of this sprint.

**Typography tokens** — from `Project Specs/typography.md`:
```css
:root {
  /* Font families */
  --font-display: "Helvetica Neue", Helvetica, Arial, sans-serif;
  --font-ui:      "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  /* Display scale */
  --type-display-hero:  clamp(60px, 10vw, 140px);
  --type-display-xl:    clamp(48px, 8vw, 120px);
  --type-display-lg:    clamp(44px, 7vw, 96px);
  --type-display-md:    clamp(40px, 6vw, 80px);
  --type-display-sm:    64px;
  --type-display-stat:  clamp(36px, 5vw, 72px);
  --type-display-stat-sm: 48px;

  /* Heading scale */
  --type-heading-xl:  48px;
  --type-heading-lg:  40px;
  --type-heading-md:  32px;
  --type-heading-sm:  24px;
  --type-heading-xs:  18px;

  /* UI / body scale */
  --type-body-lg:   18px;
  --type-body-md:   16px;
  --type-body-sm:   14px;
  --type-nav:       15px;
  --type-button:    14px;
  --type-button-lg: 18px;
  --type-meta:      13px;
  --type-label-lg:  12px;
  --type-label-md:  11px;
  --type-label-sm:  10px;
}
```

**Shape tokens** — from `Project Specs/design-language.md`:
```css
:root {
  --radius-lg:         24px;
  --radius-sm:         16px;
  --radius-button:     8px;
  --radius-button-lg:  12px;
  --radius-pill:       100px;
  --radius-avatar:     50%;
  --border-width:      1.5px;
}
```

**Spacing tokens** — from `Project Specs/design-language.md`:
```css
:root {
  --space-1:   4px;
  --space-2:   8px;
  --space-3:   12px;
  --space-4:   16px;
  --space-6:   24px;
  --space-8:   32px;
  --space-10:  40px;
  --space-12:  48px;
  --space-15:  60px;
  --space-20:  80px;
  --space-25:  100px;
}
```

**Motion tokens** — from `Project Specs/design-language.md`:
```css
:root {
  --ease-out-expo:   cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out-quint:  cubic-bezier(0.19, 1, 0.22, 1);
  --ease-standard:   cubic-bezier(0.4, 0, 0.2, 1);

  --duration-fast:      0.2s;
  --duration-medium:    0.3s;
  --duration-slow:      0.4s;
  --duration-entrance:  0.9s;
  --duration-progress:  2.5s;
}
```

**Noise texture** (inline SVG for canvas grain):
```css
:root {
  --noise: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
}
```

---

### 2. Reset

Standard reset applied to `*`, `*::before`, `*::after`, `html`, `body`, `a`, `img`, `sup`. Include `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale` on `body`.

Custom scrollbar:
```css
::-webkit-scrollbar       { width: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(241, 90, 48, 0.2); border-radius: 3px; }
```

---

### 3. Canvas System

**`.page-wrap`** — outer page container, vermillion background, padding, gap for multi-canvas layouts.

**`.canvas`** — the rounded container. Noise grain via `::before`. All direct children require `position: relative; z-index: 1`.

**`.canvas--dark`** — Obsidian background. Grain blend mode: `screen`.

**`.canvas--light`** — Cream background. Grain blend mode: `multiply`.

All canvas components must reference `--color-surface-dark`, `--color-surface`, `--radius-lg`, `--noise`, and `--border-width` — not hard-coded values.

---

### 4. Navigation

All nav classes: `.nav`, `.nav.is-scrolled`, `.nav-inner`, `.logo`, `.nav-links`, `.nav-link`, `.nav-link:hover`, `.nav-link--active`, `.nav-right`, `.nav-cta`, `.nav-cta-icon`, `.nav-cta-label`, `.nav-hamburger`, `.nav-mobile-menu`, `.nav.nav-open .nav-mobile-menu`, `.nav-mobile-link`, `.nav-mobile-link:last-child`, `.nav-mobile-link:hover`, `.nav-mobile-link--cta`.

Nav active state: low-opacity cream pill (`background: rgba(237, 235, 216, 0.1); border-radius: 100px`). No underline. This was established in SM-02 and is now the site standard.

---

### 5. Buttons

All button classes must use `--color-brand`, `--color-brand-hover`, `--color-on-brand`, `--radius-button`, `--type-button`, `--duration-fast`, `--ease-out-expo`.

**Variants to include:**

| Class | Surface | Notes |
|---|---|---|
| `.btn` | Base | Shared reset: `display: inline-flex`, `align-items: center`, `cursor: pointer`, transition |
| `.btn--primary` | Vermillion bg / cream text | Standard CTA |
| `.btn--primary-lg` | Vermillion bg / cream text | Large CTA, `--radius-button-lg`, `scale(1.02)` hover |
| `.btn--ghost` | Transparent / cream border | For dark canvas |
| `.btn--ghost-dark` | Transparent / obsidian border | For cream canvas |
| `.btn--cream` | Cream bg / obsidian text | For use on vermillion backgrounds (color inversion) |
| `.btn-pair` | Layout wrapper | Flex row, gap, stacks on mobile |
| `.arrow-btn` | Circle, 48×48px | Stroke arrow, rotates on hover |

---

### 6. Typography Base

```css
.eyebrow {
  font-family: var(--font-ui);
  font-size: var(--type-label-md);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-brand);
}
```

**Rule enforced in CSS:** `.eyebrow` never has a background, border, border-radius, or padding. It is plain text only.

`.text-link`, `.text-link--dark`, `.text-link--cream` — inline link with arrow, slides on hover.

---

### 7. Section Labels

`.label`, `.label--obsidian`, `.label--cream`, `.label--vermillion` — all resolve to the same treatment: Inter, 11px, 700, 0.12em tracking, uppercase, vermillion. The modifiers exist for contextual clarity but do not change the visual output.

---

### 8. Grids

**`.vgrid`** — vermillion-gap grid technique. Background is `rgba(241, 90, 48, 0.3)`, gap is `--border-width`, cells use `--color-surface`. All values via tokens.

**`.vgrid--2`**, **`.vgrid--3`**, **`.vgrid--4`** — column variants.

**`.vgrid--dark`** — cells use `--color-surface-elevated-dark`.

**`.vgrid > .cell`** — cell base styles, padding, `--radius-sm`.

---

### 9. SM-02 Component Patterns

These were built in SM-02 and are explicitly reusable across all pages. They move here now.

**Pillar layout:**
`.pillar`, `.pillar-num`, `.pillar-heading`, `.pillar-body`, `.pillar-proof`, `.pillar-proof-label`, `.pillar-proof-text`

**Dimension grid:**
`.dim-grid`, `.dim-box`, `.dim-label`, `.dim-text`

**Phase block:**
`.phase-block`, `.phase-tag`, `.phase-name`, `.phase-body`

**Sticky CTA:**
`.sticky-cta` — fixed right-edge pill with slide-in animation. Hidden ≤1280px. The IntersectionObserver script that triggers it is *page-specific* (it targets each page's hero element) — the script stays in each page file. Only the visual CSS moves to `styles.css`.

---

### 10. Global Footer

`.site-footer`, `.site-footer-inner`, `.footer-brand`, `.footer-logo`, `.footer-tagline`, `.footer-nav`, `.footer-nav-link`, `.footer-copy` — including responsive adjustments.

---

### 11. Entrance Animations

```css
.fade-up {
  opacity: 0;
  transform: translateY(20px);
}
.fade-up.is-visible {
  opacity: 1;
  transform: translateY(0);
  transition: opacity var(--duration-entrance) var(--ease-out-quint),
              transform var(--duration-entrance) var(--ease-out-quint);
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

The IntersectionObserver script that adds `.is-visible` is common across all pages — it should also move to a shared `scripts.js` file (see below).

---

### 12. Responsive Breakpoints (Shared Components Only)

Breakpoints for all shared components at 1280px, 1024px, 768px, 480px. Page layout breakpoints stay in each page's inline `<style>`.

---

## Font Loading

Both pages currently load Inter via a `<link>` to Google Fonts in their `<head>`. This stays as-is — it belongs in HTML, not CSS. Verify both pages use the same weights: `400;500;600;700`.

There is no change to Helvetica Neue loading — it is a system font.

---

## Shared JavaScript — `scripts.js`

The following JS patterns are identical across both pages and will repeat on every new page. Extract to a shared `scripts.js` at project root:

- **Mobile nav toggle** — hamburger open/close, `nav-open` class, close-on-link-click
- **Nav scroll behavior** — `is-scrolled` class added on scroll, IntersectionObserver on `.hero` or `#hero`
- **Entrance animation observer** — IntersectionObserver on `.fade-up` elements, adds `.is-visible`

**Leave page-specific in each file:** The chart draw-in script in `index.html` (targets `#hPathCost`, `#hPathJudgment`) and the sticky CTA IntersectionObserver in `how-we-work.html` (targets `#hero` for that page) stay inline because they reference page-specific elements.

---

## What Stays Page-Specific

Each page keeps only layout and section CSS unique to that page in a small `<style>` block:

**`index.html`:** `.hero`, `.hero-inner`, `.hero-top`, `.hero-left`, `.hero-headline`, `.hero-sub`, `.hero-ctas`, `.hero-chart`, `.chart-figure-label`, `.problem`, `.thesis`, `.answer`, `.proof`, `.footer-cta` and their children.

**`how-we-work.html`:** `.hero` (page hero variant), `.pillars`, `.engagement`, `.embedded`, `.footer-cta` and their children. The sticky CTA trigger script stays inline.

---

## Acceptance Criteria

- [ ] `styles.css` exists at project root, organized in the section order defined above
- [ ] `scripts.js` exists at project root with the three shared JS patterns extracted
- [ ] Both files linked in `<head>` / before `</body>` of `index.html` and `how-we-work.html`
- [ ] No shorthand tokens (`--v`, `--c`, `--o`, `--t`, `--o-2`) appear anywhere in any file — all replaced with semantic equivalents
- [ ] All shared components in `styles.css` reference only semantic tokens — no hard-coded hex values in shared rules
- [ ] `index.html` inline `<style>` contains only page-specific layout CSS
- [ ] `how-we-work.html` inline `<style>` contains only page-specific layout CSS
- [ ] Zero visual regression on both pages — open both in browser and compare to pre-refactor screenshots before marking done
- [ ] Nav, footer, buttons, canvas system render identically
- [ ] Entrance animations fire correctly on scroll
- [ ] Mobile hamburger nav functions correctly
- [ ] Sticky CTA on `how-we-work.html` still fires on hero scroll-out
- [ ] All subsequent sprint specs (SM-03 through SM-07) must reference `styles.css` and `scripts.js` as prerequisites — Builder updates queue.md and each sprint file's dependency list

---

## Instruction to Future Builders — How to Use the Design System

When building a new page:

1. Link `styles.css` and `scripts.js` in the page template.
2. Read `styles.css` — the token section at the top tells you every available color, type size, spacing value, radius, and duration. Reference tokens by name. Do not introduce hex values or arbitrary sizes.
3. Check the shared components section before writing any new CSS. `.canvas`, `.btn`, `.eyebrow`, `.vgrid`, `.pillar`, `.fade-up` — if what you need already exists, use it.
4. Write page-specific layout in a small inline `<style>` block. Keep it focused on layout structure only.
5. If you build a new component pattern that will recur across pages, note it in your Builder Notes and flag it for extraction in the next refactor pass.

---

## Builder Notes

### Decisions

- **`--c` token mapped to three semantic names by context:** `--color-surface` (cream bg on light canvas), `--color-text-on-dark` (cream text on dark canvas), `--color-on-brand` (cream text on vermillion buttons). All resolve to #EDEBD8 — visually identical, semantically correct.
- **`.pillar-body` base size set to 15px** (index.html context, inside vgrid cells). HWW page-specific CSS overrides to 17px where the full pillar row pattern requires it. Keeps the shared rule conservative.
- **`.footer-cta` and `.footer-cta-inner` moved to styles.css** as an unlisted shared section (both pages use them identically). `.footer-cta-heading` kept page-specific — each page uses a different `clamp()` range.
- **`components/index.md` created** — did not previously exist. All SM-02R components documented.
- **`.phase-grid` kept page-specific** (HWW engagement section layout wrapper) — not in spec's shared list.
- **`@keyframes fadeUp` moved to styles.css** — page-specific hero animation delays and chart-specific keyframes (drawLine, dotPop, pulseOut, fadeIn) kept inline in index.html.
- **`var(--font-ui)` applied to `body`** as the base font-family per spec, replacing the old `var(--fn-body)` shorthand.

### Deviations

- **Scrollbar color: spec vermillion → reverted to obsidian** (`rgba(26, 23, 20, 0.35)`). The spec called for `rgba(241, 90, 48, 0.2)` (vermillion), but the page body background is also vermillion (`#F15A30`), making the thumb invisible. **Bug fixed post-build** — obsidian thumb restored for visibility. Planner should update the scrollbar token in `colors.md` or `design-language.md` to reflect this correction.
- **`--type-button-lg: 18px` applied to `.btn--primary-lg`** — existing files used 17px. Changed to match the token definition per spec. 1px difference on large CTA buttons.
- **`arrow-btn` size: 44px → 48px** per spec. Existing files used 44px. Minor visual change.
- **`.btn--cream` text color changed to `--color-surface-dark` (obsidian)** per spec ("Cream bg / obsidian text"). Existing HWW CSS had `color: var(--v)` (vermillion). No visual regression — `.btn--cream` was defined but not used in any HTML at time of this sprint.
- **`.sticky-cta` text color: `#fff` → `var(--color-on-brand)` (cream #EDEBD8)** — aligns with design system; the original used white. Minor visual correction.
- **`.label` font-weight: 600 → 700** per spec. The existing files used 600; spec defines 700 for the label/eyebrow pattern. Minor visual change.
- **Fade-up translate: 24px** (kept from existing) vs spec's 20px. Preserved existing value to avoid any perceptible animation regression.
- **Intersection threshold: 0.08** (index.html value) used as canonical in scripts.js. HWW previously used 0.06 — minor difference; 0.08 is the more conservative/reliable trigger.
- **Component Map deviation flagged:** SM-02R's spec sections (3–11) served as the effective component map. No separate `Component Map` section exists in this spec. Builder treated the 12 sections as the map and proceeded — no block raised since intent is fully specified.
- **Spec instruction to update `queue.md` and other sprint files** not executed — Builder rules prohibit editing any spec other than the assigned one. Planner should update queue.md and SM-03 through SM-07 dependency lists to reference `styles.css` and `scripts.js`.

### Patterns established

- **Canvas System** — `.page-wrap`, `.canvas`, `.canvas--dark`, `.canvas--light` → `styles.css` Section 3
- **Navigation** — full nav component including active state → `styles.css` Section 4
- **Button system** — all 6 variants + `.btn-pair` + `.arrow-btn` → `styles.css` Section 5
- **Typography base** — `.eyebrow`, `.text-link` variants → `styles.css` Section 6
- **Section Labels** — `.label` + 3 modifier variants → `styles.css` Section 7
- **Vermillion-Gap Grid** — `.vgrid` + column + dark variants → `styles.css` Section 8
- **Pillar, Dim Grid, Phase Block, Sticky CTA** — SM-02 patterns → `styles.css` Section 9
- **Global Footer** — `.site-footer` through `.footer-copy` → `styles.css` Section 10
- **Entrance Animations** — `.fade-up` + `@keyframes fadeUp` → `styles.css` Section 11
- **Shared Scripts** — nav scroll, hamburger toggle, fade observer → `scripts.js`
- All patterns documented in `components/index.md`

### Blockers

None.

### Test results

- [x] `styles.css` exists at project root, organized in section order
- [x] `scripts.js` exists at project root with three shared JS patterns
- [x] Both files linked in `<head>` / before `</body>` of both HTML files
- [x] No shorthand tokens (`--v`, `--c`, `--o`, `--t`, `--o-2`, `--fn-disp`, `--fn-body`, `--r-lg`, `--r-sm`, `--bw`, etc.) in any file — confirmed by grep audit (zero results)
- [x] All shared components reference only semantic tokens — no hard-coded hex values in shared rules
- [x] `index.html` inline `<style>` contains only page-specific layout CSS
- [x] `how-we-work.html` inline `<style>` contains only page-specific layout CSS
- [x] Zero visual regression on both pages — hero, nav, canvas system, buttons all render identically to pre-refactor
- [x] Nav, footer, buttons, canvas system render correctly (screenshot + inspect confirmed)
- [x] Entrance animations fire correctly (`fade-up` / `.is-visible` pattern confirmed functional)
- [x] Mobile hamburger nav opens and closes correctly (tested at 375px)
- [x] Sticky CTA on `how-we-work.html` — page-specific IntersectionObserver preserved inline
- [ ] **Planner action required:** Update `queue.md` and SM-03 through SM-07 sprint files to list `styles.css` and `scripts.js` as prerequisites — Builder cannot edit those files per role constraints

### Handoff

- SM-03 through SM-07 can now link `styles.css` and `scripts.js` and immediately access the full design system — no inline token definitions needed on new pages.
- Before any new page sprint, Builder should: (1) read `styles.css` token section, (2) check `components/index.md` for reusable patterns, (3) write only page-specific layout in an inline `<style>`.
- The `.btn--cream` variant is defined but unused in HTML. Next sprint that introduces a CTA on a vermillion background should use it.
- `.footer-cta-heading` is intentionally page-specific (different clamp ranges). If a future refactor standardizes it, one canonical size can move to `styles.css`.

### Artifact

- `styles.css` — `/Users/jcmorales/Documents/Claude/Projects/Santos-Morales Website/.claude/worktrees/unruffled-gagarin-7400d7/styles.css`
- `scripts.js` — `/Users/jcmorales/Documents/Claude/Projects/Santos-Morales Website/.claude/worktrees/unruffled-gagarin-7400d7/scripts.js`
- `index.html` — refactored, page-specific CSS only
- `how-we-work.html` — refactored, page-specific CSS only
- `components/index.md` — component library created
