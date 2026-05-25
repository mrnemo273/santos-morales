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
**Classes:** `.btn`, `.btn--primary`, `.btn--primary-lg`, `.btn--ghost`, `.btn--ghost-dark`, `.btn--cream`, `.btn-pair`, `.arrow-btn`
**Description:** Full button system. All variants use semantic tokens — no hard-coded hex values.

| Variant | Surface | Use case |
|---|---|---|
| `.btn--primary` | Vermillion / cream | Standard CTA |
| `.btn--primary-lg` | Vermillion / cream | Hero/footer CTA |
| `.btn--ghost` | Transparent / cream border | On dark canvas |
| `.btn--ghost-dark` | Transparent / obsidian border | On light canvas |
| `.btn--cream` | Cream / obsidian | On vermillion backgrounds |
| `.arrow-btn` | Circle, stroke | Secondary directional |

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

*Updated: SM-02R — Shared CSS Architecture + Design System Token Reconciliation*
