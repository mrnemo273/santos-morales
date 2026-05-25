# Sprint 05 — Insights Index

**Spec ID:** SM-05
**Status:** ready
**Priority:** 5
**Builder type:** Website
**Dependencies:** SM-02R done ✓ — `styles.css` and `scripts.js` must exist at project root. Link both before writing any page CSS. Read `styles.css` token section and `components/index.md` first. SM-06 (anchor article) must exist before publishing — index needs at least one article to populate. Page can be built in parallel; publishing is gated on SM-06.
**URL:** `/insights` → `insights.html`

---

## The Job

The archive of published arguments. Primary SEO and GEO discovery surface. Designed for depth, not scanning. A CMO who lands here through search should feel like they've found the firm that thinks the way they think — before they've read a single word of a piece.

Launches with three articles: the anchor piece + two supporting pieces (to be written post-sitemap, pre-launch).

---

## Page Structure

### 1. Navigation
Global nav. Active state on "Insights."

---

### 2. Hero Section

**Visual treatment:** Obsidian canvas. Tall but not full-height — this is an archive, not a landing page.

**Content:**
- Eyebrow: `Insights`
- Headline (Helvetica Neue, 900, ~72px): Something about what this section is — not a blog, not news, arguments. Published thinking on creativity at scale, Brand Systems, and the future of creative operations.
- Sub-copy (Inter, 16px, cream ~60%): The thesis in one sentence. Every piece here connects back to the same founding argument.

---

### 3. Featured Article — Anchor Piece

**Visual treatment:** Cream canvas. Featured hero treatment — this gets the most prominent placement. Use the "Split Content" grid from the design system: large feature on the left (1.5fr), supporting list on the right.

**Content — Featured (left):**
- Category label: `Founding Argument`
- Article title (Helvetica Neue, 800, 48px): "The Case for Brand Systems"
- Excerpt (Inter, 16px, 2–3 sentences): The opening of the piece — the scale problem, named plainly.
- Metadata: Date · Read time (~10 min)
- CTA: "Read the argument →" → `/insights/the-case-for-brand-systems`

**Content — Supporting articles list (right, 2 articles):**
Each supporting article gets:
- Category label
- Title (Helvetica Neue, 800, 22px)
- 1-sentence excerpt
- "Read →" link

*Supporting article titles TBD — to be written before launch. Likely candidates from content architecture: "We Stopped Making Brand Guides. Here's What We Make Instead." and one from the Tier 2 methodology pieces.*

---

### 4. Email Capture

**Visual treatment:** Obsidian canvas section. Full-width, directly below the featured article area. *(Updated per design system rule: canvas backgrounds are obsidian or cream only — no vermillion canvas.)*

**Content:**
- Heading (cream, Helvetica Neue, 800): An invitation to stay in the conversation. Not "subscribe to our newsletter" — something about getting the thinking as it develops.
- Sub-copy: One sentence about what they'll receive and at what cadence (one substantive piece per month).
- Form: Email input + "Get the thinking" button (cream bg, vermillion text)
- No checkboxes. No fine print beyond standard privacy assurance.

---

### 5. All Articles Grid

**Visual treatment:** Cream canvas. Vermillion-gap grid, 3 columns (desktop), 1 column (mobile).

**At launch:** 3 articles total (anchor + 2 supporting). Grid expands as new pieces publish.

**Per article card:**
- Category tag (pill, vermillion outline)
- Title (Helvetica Neue, 800, 22px)
- 1-sentence excerpt (Inter, 14px)
- Date + reading time (Inter, 12px, muted)
- Arrow CTA (circle arrow button, bottom right)

---

### 6. Footer

Global footer. No additional CTA needed — the email capture section serves that function on this page.

---

## SEO / GEO Considerations (Builder to implement)

- Page title: `Insights — Santos-Morales®`
- Meta description: "Published arguments on creativity at scale, Brand Systems, and the future of creative operations from Santos-Morales."
- Open Graph tags for social sharing
- Article schema markup on each article link
- Each article card should include enough copy for a search engine to understand the topic without clicking through

---

## Acceptance Criteria

- [ ] Anchor article in featured/hero position with distinct visual treatment
- [ ] At least 2 supporting articles present at launch (titles TBD)
- [ ] Email capture section present with simple form (email only)
- [ ] Article grid expands cleanly as new pieces are added (no hardcoded layout)
- [ ] Category pills / tags present on each card
- [ ] Reading time displayed on each card
- [ ] SEO meta tags implemented
- [ ] Open Graph tags for social sharing
- [ ] Page renders correctly at all breakpoints — 3-column collapses to 1 on mobile

---

## Builder Notes

**Wireframe reference:** `Working Files/wireframes.html` → tab SM-05.
Featured article split layout (1.5fr / 1fr), email capture section, and expandable 3-col article grid all shown in wireframe. Grid must be built to expand — no hardcoded article count.

*Builder writes execution notes here after build.*
