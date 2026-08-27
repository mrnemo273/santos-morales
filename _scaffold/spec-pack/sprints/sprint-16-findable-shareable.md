# Sprint 16 — Findable & Shareable

**Spec ID:** SM-16
**Status:** ready
**Priority:** 1
**Builder type:** Website
**Dependencies:** None for Parts B–E. Part A is an asset handoff from Nemo; Part B ships with a generated default in the meantime.
**URLs touched:** all 10 pages, plus new `/sitemap.xml`, `/robots.txt`, `/404.html`

---

## The Job

The site's stated purpose is to be an SEO and GEO lead magnet. It currently has no social preview images, no favicon, one canonical tag across ten pages, no sitemap and no robots file. The case study just went live and people will start sharing it. This sprint closes the gap between "the site is good" and "the site is findable and looks good when shared."

Nothing here changes a word of visible copy. It is entirely head-of-document, two new root files, and one new page.

---

## Current State — Audited 2026-08-27

| Page | title | desc | canonical | og | twitter | JSON-LD |
|---|---|---|---|---|---|---|
| `index.html` | ✓ | ✓ | — | **—** | **—** | — |
| `about.html` | ✓ | ✓ | — | **—** | **—** | — |
| `how-we-work.html` | ✓ | ✓ | — | **—** | **—** | — |
| `work.html` | ✓ | ✓ | — | **—** | **—** | — |
| `insights.html` | ✓ | ✓ | — | ✓ | ✓ | — |
| `contact.html` | ✓ | ✓ | — | ✓ | ✓ | — |
| `work/teaching-a-brand-to-build-itself.html` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| `insights/the-case-for-brand-systems.html` | ✓ | ✓ | — | ✓ | ✓ | ✓ |
| `insights/we-stopped-making-brand-guides.html` | ✓ | ✓ | — | ✓ | ✓ | ✓ |
| `insights/the-tastemakers-new-job.html` | ✓ | ✓ | — | ✓ | ✓ | ✓ |

**`og:image`: 0 of 10 pages. Favicon: 0 of 10 pages.**

The four oldest pages — including the homepage, the most-shared URL on the site — carry no social tags whatsoever. A link to santos-morales.com posted in Slack or LinkedIn today renders as a bare grey text row.

---

## Part A — Asset Handoff (Nemo)

### A1 · Favicon master

**Deliver one file:** `favicon-master.svg` if a vector exists, otherwise `favicon-master.png` at **512 × 512**, square, no padding baked in.

Everything else is derived from it in-sprint — `.ico`, the 180px Apple touch icon, and the 192/512 PNGs. Do not produce those by hand.

**Design constraint worth stating up front:** the favicon renders at **16 × 16** in a browser tab. The full `Santos-Morales` wordmark is illegible at that size. The natural candidate is the existing `logo-short` treatment — `S-M` with the hyphen in vermillion — or the vermillion hyphen alone as a mark. Whatever it is, it needs to survive at 16px with two or three strokes. Test it by shrinking it in the design tool before sending.

Background: either transparent, or Warm Obsidian `#1A1714`. Avoid cream — it disappears against light browser chrome.

### A2 · Open Graph images

**Format:** PNG or JPG, **1200 × 630**, under 1 MB each, sRGB.

**Minimum to ship:** one file, `og-default.png` — the site-wide fallback every page uses until it has its own.

**Then, in priority order** — these are the URLs that actually get shared:

| File | Page |
|---|---|
| `og-default.png` | fallback for everything |
| `og-home.png` | `index.html` |
| `og-case-cc.png` | the Chameleon Collective case study |
| `og-article-brand-systems.png` | The Case for Brand Systems |
| `og-article-brand-guides.png` | We Stopped Making Brand Guides |
| `og-article-tastemakers.png` | The Tastemaker's New Job |

**Composition note:** LinkedIn and Slack crop to roughly 1.91:1 and often letterbox on mobile. Keep type inside a centred safe area of about **1080 × 540** and nothing meaningful within 60px of any edge. Text needs to read at thumbnail size — one line of display type, not a paragraph.

**Builder does not wait on this.** Ship Part B with generated in-brand defaults (obsidian ground, page title in Helvetica Neue, vermillion eyebrow, wordmark bottom-left, rendered headless at 1200×630). Swap in Nemo's artwork file-for-file as it arrives — the markup does not change.

---

## Part B — Social Meta, All Ten Pages

Add to every page missing them. Four pages need the whole block; six need only `og:image` and canonical.

```html
<link rel="canonical" href="https://santos-morales.com/[path]">

<meta property="og:type"        content="website">          <!-- "article" on articles + the case study -->
<meta property="og:site_name"   content="Santos-Morales®">
<meta property="og:title"       content="[page title]">
<meta property="og:description" content="[page description]">
<meta property="og:url"         content="https://santos-morales.com/[path]">
<meta property="og:image"       content="https://santos-morales.com/og/[file].png">
<meta property="og:image:width"  content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt"   content="[what the card shows]">

<meta name="twitter:card"        content="summary_large_image">
<meta name="twitter:title"       content="[page title]">
<meta name="twitter:description" content="[page description]">
<meta name="twitter:image"       content="https://santos-morales.com/og/[file].png">
```

**`og:image` must be an absolute URL.** Relative paths are the single most common reason a card renders blank — most scrapers will not resolve them. Same for `og:url` and canonical.

`og:title` and `og:description` may differ from `<title>` and the meta description: the `<title>` carries the "— Santos-Morales®" suffix for search results, while the card title should not repeat the site name, since `og:site_name` already shows it.

Images live in a new `/og/` directory at the project root.

### JSON-LD

Six pages have none. Add:
- `index.html` — `Organization`, with `name`, `url`, `logo`, `description`, and `sameAs` if there are social profiles to list.
- `about.html`, `how-we-work.html`, `work.html`, `insights.html`, `contact.html` — `WebPage`, with `isPartOf` pointing at the Organization.

Do not invent `sameAs` URLs, founder names, addresses, or ratings. Structured data that does not match the visible page is worse than none.

---

## Part C — Favicon Set

Derive from A1 and place at project root:

| File | Size | Purpose |
|---|---|---|
| `favicon.ico` | 16, 32, 48 multi-res | legacy tab icon |
| `favicon.svg` | vector | modern browsers, crisp at any size |
| `apple-touch-icon.png` | 180 × 180 | iOS home screen |
| `icon-192.png` / `icon-512.png` | as named | Android / PWA |
| `site.webmanifest` | — | name, short_name, icons, `theme_color` `#1A1714`, `background_color` `#EDEBD8` |

Markup in every page's `<head>`:

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#1A1714">
```

---

## Part D — sitemap.xml + robots.txt

**`/sitemap.xml`** — all ten pages, absolute URLs **with the `.html` extension**, since there is no `vercel.json` and therefore no clean-URL rewriting. A sitemap listing `/work` when the page is served at `/work.html` sends every crawler to a 404.

Each entry carries `<loc>` and `<lastmod>`. Skip `<priority>` and `<changefreq>` — Google ignores both.

**`/robots.txt`:**

```
User-agent: *
Allow: /

Sitemap: https://santos-morales.com/sitemap.xml
```

Nothing needs disallowing. Vercel sets `X-Robots-Tag: noindex` on preview deployments automatically — **verify this rather than assuming it**, by checking response headers on a preview URL. If it is absent, preview URLs can be indexed and compete with production.

**Maintenance:** the sitemap is hand-maintained. Add "update `sitemap.xml`" to the acceptance criteria of every future sprint that ships a page. This is recorded in the Case Study Template section of `components/index.md` as well.

---

## Part E — 404 Page

`/404.html`. Vercel serves it automatically for unmatched routes on a static project.

Obsidian canvas, global nav and footer, short display headline, one line of body, and links to Work, Insights and Contact. Voice per `voice-and-tone.md` — dry, not cute. No "Oops!", no broken-robot illustration.

---

## Acceptance Criteria

**Meta**
- [ ] All 10 pages carry canonical, full Open Graph, Twitter card, and `og:image`
- [ ] Every `og:image`, `og:url` and canonical is an **absolute** URL
- [ ] `og:type` is `article` on the three articles and the case study, `website` elsewhere
- [ ] Six pages gain JSON-LD; nothing in it is invented
- [ ] `og:description` differs from `<title>` where the title carries the site-name suffix

**Assets**
- [ ] `/og/` contains one image per page, or the default where no bespoke art exists yet
- [ ] Favicon set complete and linked in all 10 pages
- [ ] `site.webmanifest` valid

**Files**
- [ ] `sitemap.xml` lists all 10 pages with `.html` extensions and real `lastmod` dates
- [ ] `robots.txt` present and references the sitemap
- [ ] `404.html` present, on-brand, links to three destinations

**Verification**
- [ ] Every URL in the sitemap returns 200 — check each, do not assume
- [ ] Cards render correctly in LinkedIn Post Inspector and a Slack paste (**test on the live URL after deploy** — scrapers cannot see preview deployments behind auth)
- [ ] Favicon visible in a real browser tab at 16px, not just in the file
- [ ] Preview-deployment `X-Robots-Tag: noindex` confirmed by inspecting response headers
- [ ] `404.html` renders at 375px and 1280px

---

## Builder Notes

*(Builder fills this in. Sections: Decisions · Deviations · Blockers · Test results · Handoff · Artifact.)*
