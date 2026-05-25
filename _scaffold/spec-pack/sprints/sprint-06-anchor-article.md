# Sprint 06 — Anchor Article

**Spec ID:** SM-06
**Status:** done
**Priority:** 6
**Builder type:** Copy + Website
**Dependencies:** SM-02R done ✓ — `styles.css` and `scripts.js` must exist at project root. Link both before writing any page CSS. Read `styles.css` token section and `components/index.md` first. Title locked.
**URL:** `/insights/the-case-for-brand-systems` → `insights/the-case-for-brand-systems.html`

---

## The Job

Two deliverables in one sprint: the article copy and the article page template. This sprint also includes two CSS promotions carried over from SM-05 — do these before building the page.

The copy is the founding argument — the piece that defines the category, earns the search ranking, and pre-qualifies every lead who reads it. It should be long enough to be taken seriously (1,500–2,500 words), specific enough to cite real examples, and argued sharply enough that someone could disagree with it.

The page template is the reading experience — designed for long-form, not scanning. Editorial. Generous whitespace. The Santos-Morales typographic system applied to reading.

---

## CSS Promotions — Do This First

Two utilities are currently in `insights.html` page-level CSS. Promote both to `styles.css` before building the article page — SM-07 (Contact) will also need them, and they should not be duplicated page-by-page.

**1. Arrow button size modifiers**

Find the `.arrow-btn--sm` and `.arrow-btn--xs` rules in `insights.html` and move them into `styles.css`, alongside the existing `.arrow-btn` base class. Then remove them from `insights.html`.

```css
.arrow-btn--sm {
  width: 36px;
  height: 36px;
}
.arrow-btn--xs {
  width: 28px;
  height: 28px;
}
```

Register both modifiers in `components/index.md` under the existing `ArrowButton` entry.

**2. `.sr-only` utility**

Find the `.sr-only` rule in `insights.html` and move it into `styles.css` in the utilities section. Then remove it from `insights.html`.

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

Verify `insights.html` still renders correctly at 375px and 1280px after removing both rules.

---

## Part A — The Copy

**Title:** The Case for Brand Systems

**Target length:** 1,500–2,500 words

**GEO / SEO targets:** "creativity at scale," "brand systems," "brand consistency AI," "creative operations strategy," "why does all marketing look the same"

**Tone:** Economist register. Partner who's been in the room at the highest levels telling you what they actually saw. Specific over vague. Argues for something — not "here are five perspectives" but "here is what we believe and why." Uncomfortable where necessary.

---

### Article Structure

**Opening — The Scale Problem (lead with the felt experience)**

Don't open on theory. Open on the observable failure mode every CMO recognizes. Brands have more design needs than at any point in history. The channels keep multiplying. The volume demands are not going down. And the model the creative industry built to handle this — the brief, the agency, the campaign, the approval chain — wasn't designed for this scale. It shows.

Specific details to include:
- The volume: ads, social, websites, internal comms, events, email — all demanding content constantly
- The disposability: social posts seen and forgotten in days, display ads that run for a week, content built at significant cost with a short shelf life
- The slowdown: approvals, feedback loops, opinions from stakeholders, each handoff diluting the original intention
- The result: creative teams buried in production instead of ideas, brands that look different everywhere, budgets disappearing into non-scaling work

Do not frame this as "AI changed everything." The scale problem predates AI. AI accelerated it.

---

**The Thesis**

> The value of judgment went up the moment the cost of production went down.

Argue this out fully. When production was expensive, judgment was secondary — fewer things, made more carefully, by fewer people. Now that production is cheap and effectively infinite, judgment is the scarce resource. Knowing which of a hundred AI-generated concepts is worth building. Knowing what's right for the brand. Knowing when to hold the standard and when to evolve it.

The organizations that figure out creativity at scale won't do it by generating more. They'll do it by getting better at judgment — and encoding that judgment into systems that the whole organization can access.

---

**What Brand Systems Are**

Specific and plain. Not theoretical.

A Brand System is the full infrastructure: Figma design systems, Canva and Creative Cloud libraries, AI agents, brief templates, automated pipelines, performance feedback loops. The combination — not any single component — is what makes creativity at scale possible.

What it's not:
- Not just AI (AI is one component)
- Not just design systems (though those are part of it)
- Not brand guidelines (those describe the brand; Brand Systems are the brand)
- Not a technology platform you buy

Use the proof cases to make this concrete:

**Example 1 (the two-year embedded engagement):** Walk through one or two of the specific components — the champion templates derived from performance data, the Airtable pipeline with automated tollgates, the brief agents. Make it specific enough to be credible. The client name is redacted but everything else is real.

**Example 2 (the cc-design-system skill):** A 48-page brand PDF encoded into a Claude skill. Multiple team members use it. The output is consistently on-brand. The creative director's standards are in the tool, not just their head. This is what Brand Systems look like at the output layer.

---

**Why Judgment and Process Become More Important, Not Less**

The counter-intuitive argument: as production volume scales, the need for creative judgment and operational rigor *increases*, not decreases.

At lower volumes, proximity managed consistency. The creative director was in the room. The approval process was the last line of defense. That doesn't scale. When the creative director can't be in every room, judgment has to be in the system.

And when the system is generating volume — more ads, more variants, more content — the cost of a bad decision compounds. Getting the standard wrong at scale produces a lot of wrong output fast. The stakes of judgment go up with the volume.

This is why Santos-Morales' four pillars all carry both a judgment dimension and a process dimension. The Standard requires creative authority to define it and operational rigor to make it executable. The Architecture requires design judgment to know what belongs in the system and process discipline to build and maintain it. The Engine requires creative interpretation of performance signal and process automation to keep it running. The Stewardship requires taste — knowing when to evolve the brand — and process to ensure changes propagate correctly.

---

**The Closing — A Different Kind of Partner**

End on the offer. Not a sales pitch — an accurate description of what Santos-Morales does and who it's for.

The CMO who has felt everything described in this piece is the right reader. They're not looking for another agency or another AI tool. They're looking for someone who understands that the creative infrastructure is the problem — and has actually rebuilt one.

Close with a specific invitation. Not generic "get in touch" — something that names the conversation: if your creative operation isn't keeping up with the demands on it, and you've started to think the problem might be structural, that's the right conversation to have.

---

## Part B — The Article Page Template

This template will be reused for all future Insights articles.

### Page Structure

**1. Navigation** — Global nav. Active state on "Insights."

**2. Article Header**

**Visual treatment:** Obsidian canvas. Tall but not full-height.

- Category tag (pill)
- Title (Helvetica Neue, 900, ~80px, cream, tight tracking)
- Sub-heading or deck (Inter, 20px, cream ~70%, 1 sentence summarizing the argument)
- Byline: Santos-Morales® · Date · Reading time
- No hero image required — the title is the visual

**3. Article Body**

**Visual treatment:** Cream canvas. Max-width 720px centered. Generous padding.

Typography for long-form reading:
- Body text: Inter, 18px, weight 400, line-height 1.7, color: dark (not vermillion)
- Section headings: Helvetica Neue, 800, 28px, vermillion, tracking -0.02em
- Pull quotes: Helvetica Neue, 700, 28px, vermillion, centered, with light border treatment
- No bullet-point lists — if a list is needed, use numbered paragraphs or narrative flow

**4. Article Footer**

- Related articles (2 cards)
- CTA: "Want to talk about your creative operation?" → `/contact`
- Email capture: "Get future pieces from Santos-Morales" (same as Insights index)

---

## Acceptance Criteria

**CSS Promotions:**
- [ ] `.arrow-btn--sm` and `.arrow-btn--xs` moved from `insights.html` to `styles.css` and removed from page CSS
- [ ] `.sr-only` moved from `insights.html` to `styles.css` and removed from page CSS
- [ ] Both registered/updated in `components/index.md`
- [ ] `insights.html` verified at 375px and 1280px after removal

**Copy:**
- [ ] 1,500–2,500 words
- [ ] Opens on the scale problem — not on theory or the firm
- [ ] The thesis stated explicitly
- [ ] Both proof cases cited with specific operational details
- [ ] Four pillars referenced with both judgment and process dimensions
- [ ] Closing ends with a specific, named invitation — not generic CTA
- [ ] No AI hype — AI appears in service of the argument
- [ ] No language implying humans are replaced
- [ ] Economist register throughout — no startup vocabulary

**Page:**
- [ ] Article header uses obsidian canvas with cream type
- [ ] Body text max-width 720px — reading width, not page width
- [ ] Pull quote component present and styled
- [ ] Related articles appear at the bottom
- [ ] CTA to Contact present
- [ ] Email capture present
- [ ] SEO meta tags: title, description, Open Graph, Article schema
- [ ] Page renders correctly at all breakpoints

---

## Builder Notes

### Decisions

- Article body canvas does not use `fade-up`. The 8% IntersectionObserver threshold requires 8% of element height visible simultaneously — for a ~13,800px tall article on a 812px mobile viewport, this is mathematically impossible (max possible intersection = 812px / 13,800px = 5.87%). Removed `fade-up` from the body canvas only; the article footer canvas (677px tall) retains `fade-up` and triggers correctly.
- `.cat-pill` promoted from `insights.html` page CSS to `styles.css` Section 13 during this sprint. The component's own note said "promote when a second page needs it." The article page is that second page. Removed from `insights.html` page CSS. `components/index.md` updated.
- Article header uses `align-self: flex-start` on `.cat-pill` to prevent flex column stretch from expanding the pill to full container width. Added as a scoped rule inside `.art-header-inner` rather than globally — other contexts (card grids, prose flow) don't have this issue.
- `insights/the-case-for-brand-systems.html` is one level deep from root; all asset paths use `../` prefix. Nav links, footer links, CSS, and JS all resolve correctly.

### Deviations

- Spec lists section head size as "28px" and wireframe annotation says "22px." Spec values used (28px body heads, 18px body text) — wireframe note reflects scaled-down preview dimensions. No functional difference.
- Email capture on article footer is a simplified inline version (label + form row) rather than the full obsidian section used on insights.html. The wireframe shows this inline treatment explicitly. The full obsidian email section pattern remains page-specific to insights.html.

### Patterns established

- **ArticleHeader** — `insights/the-case-for-brand-systems.html` page `<style>`. Classes: `.art-header-inner`, `.art-title`, `.art-deck`, `.art-byline`, `.art-byline-sep`. Obsidian canvas, content flex-end anchored, min-height 440px desktop / 320px mobile. Reuse for all future Insights article pages.
- **ArticleBody** — page `<style>`. Classes: `.article-body-canvas`, `.article-col`, `.art-body`, `.art-section-head`, `.art-pullquote`, `.art-closing`. Reading column max-width 720px centered. Body Inter 18px 1.75 line-height. Section heads HN 800 28px vermillion. Pull quote HN 700 28px vermillion, centered, bordered top+bottom. Closing italic rule with brand link.
- **ArticleFooter** — page `<style>`. Classes: `.art-footer-inner`, `.art-related-grid`, `.art-related-card`, `.art-related-title`, `.art-related-meta`, `.art-cta-bar`, `.art-cta-question`, `.art-email-row`, `.art-email-label`, `.art-email-form`, `.art-email-input`, `.art-email-submit`. Three components: 2-col related grid (vermillion gap, same pattern as `.vgrid`), CTA bar (ghost-dark button, inline), email capture (label + inline form).
- **CatPill** — promoted to `styles.css` Section 13. Now global.

### Blockers

None.

### Test results

- [x] `.arrow-btn--sm` and `.arrow-btn--xs` moved from `insights.html` to `styles.css`, removed from page CSS
- [x] `.sr-only` moved from `insights.html` to `styles.css`, removed from page CSS
- [x] Both registered/updated in `components/index.md`
- [x] `insights.html` verified at 375px and 1280px after removal — all components render correctly
- [x] Copy: ~1,900 words, within spec range
- [x] Opens on the scale problem — first word is "The brief"
- [x] Thesis stated explicitly ("The value of judgment went up...")
- [x] Both proof cases present with specific operational detail
- [x] Four pillars referenced with judgment + process dimensions
- [x] Closing ends with specific named invitation ("That is the right conversation to have")
- [x] No AI hype — AI appears in service of the argument
- [x] No language implying humans are replaced
- [x] Economist register throughout
- [x] Article header: obsidian canvas, cream type, content anchored to bottom
- [x] Body text max-width 720px — reading width, not page width
- [x] Pull quote component present and styled
- [x] Related articles at bottom (2-col grid)
- [x] CTA to Contact present
- [x] Email capture present
- [x] SEO: title, meta description, Open Graph (Article type), Twitter Card, Article JSON-LD schema with GEO keywords
- [x] All breakpoints render correctly

### Handoff

- Email capture form (both on insights.html and the article page) has no backend connected — placeholder `action="#"`. SM-07 (Contact) will need to decide on form handling strategy; email capture should follow whatever pattern that sprint establishes.
- The article footer email capture pattern (inline label + form row) and the insights.html email capture pattern (full obsidian section) are diverged. A future CSS sprint should either consolidate or explicitly document both variants in `components/index.md`.
- Related article cards currently link to `../insights.html` as placeholder. Update hrefs when SM-08 (supporting articles) ships.
- `ArticleHeader`, `ArticleBody`, and `ArticleFooter` patterns are in `insights/the-case-for-brand-systems.html` page CSS. Promote to `styles.css` as a dedicated article layout section when a second article ships (SM-08).

### Artifact

`insights/the-case-for-brand-systems.html` — verified at 375px and 1280px.
