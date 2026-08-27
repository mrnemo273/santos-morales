# Sprint 07 — Contact

**Spec ID:** SM-07
**Status:** blocked — Formspree endpoints pending
**Priority:** 7
**Builder type:** Website
**Dependencies:** SM-02R done ✓ — `styles.css` and `scripts.js` must exist at project root. Link both before writing any page CSS. Read `styles.css` token section and `components/index.md` first.
**URL:** `/contact` → `contact.html`
**PR:** https://github.com/mrnemo273/santos-morales/pull/9 — built and pushed, pending Formspree setup before merge

> ⚑ **Before merging PR #9:** Replace the two Formspree placeholder IDs in the codebase:
> - `contact.html` — replace `REPLACE_CONTACT_FORM_ID` with the live contact form endpoint
> - `insights.html` + `insights/the-case-for-brand-systems.html` — replace `REPLACE_SUBSCRIBE_FORM_ID` with the live subscribe endpoint
> Create both forms at formspree.io (free tier). Recommended names: `contact` and `insights-subscribe`.

---

## The Job

Start the conversation. The CMO who arrives here has already been convinced — by the homepage argument, by a case study, by an Insights article. The page's job is to not undo that. Simple, direct, human. The copy earns the click; the form doesn't scare it off.

The wrong contact page adds friction: lengthy forms, required fields that feel like a questionnaire, automated confirmation emails that feel like a CRM. Avoid all of it.

---

## Page Structure

### 1. Navigation
Global nav. No active state (Contact is the CTA target, not a nav item — but include it in nav as "Start a Conversation").

---

### 2. Hero / Main Section

**Visual treatment:** Full-page. Vermillion body, obsidian canvas. This page is simple enough to be a single section — no need for multiple canvas sections.

**Left side (on desktop — ~55% width):**

- Eyebrow: `Let's Talk`
- Heading (Helvetica Neue, 900, ~72px, cream): Something that names the conversation accurately. Not "Get in touch." Not "Ready to get started?" Something like: "Tell us what you're working on." Or "The right place to start is a conversation." The copy should feel like an invitation between equals — not a contact form gatekeeping a sales process.
- Sub-copy (Inter, 18px, cream ~65%): 2–3 sentences. Who this is for, what the conversation looks like, what they can expect. Example direction: "If your creative operation is under more pressure than it was two years ago and you've started to think the infrastructure might be the problem — that's the conversation to have. We'll spend 30 minutes understanding what's happening, and tell you honestly whether we think we can help."
- Contact email below copy (as fallback): Inter, 16px, cream, linked — `juan@santosmorales.com` (or current placeholder)

**Right side (on desktop — ~45% width):**

The form. Simple. Four fields maximum:

1. Name (text input)
2. Email (email input)
3. Company (text input)
4. What are you working on? (textarea, ~4 rows) — Label this like a question, not a field label. The placeholder text should feel like an invitation: "Describe what's happening — the challenge, the scale, where things feel broken."

Submit button: "Send it →" — vermillion bg, cream text, full-width on the form column.

No required asterisks on every field. No CAPTCHA. No checkboxes for consent beyond what's legally required.

---

### 3. Confirmation State

When the form submits successfully, replace the form with:

- Heading: "We got it."
- Body: Something brief and human. "We'll read what you sent and be back within one business day."
- No automated email (unless system requires it — if so, keep it minimal: "Thanks for reaching out. We'll be in touch soon. — Santos-Morales®")

---

### 4. Footer

Global footer. Minimal — the page is already simple.

---

## Form Implementation Notes

- Form submission: use Formspree, Netlify Forms, or equivalent static-site form handler — no backend required
- Success/error states both need to be handled in the UI
- Error state: inline validation on the specific field, not a page-level error message
- On mobile: fields stack, form takes full width, heading moves above

---

## Form Handler — Decide First, Then Retrofit

**This is a prerequisite. Choose the form handler before writing a line of contact form HTML.**

The site currently has two email capture forms using `action="#"` placeholders — both need to be wired to whatever handler this sprint establishes:

1. `insights.html` — the full obsidian email capture section (`.email-form`)
2. `insights/the-case-for-brand-systems.html` — the inline article footer email capture (`.art-email-form`)

**Decision:** Formspree is the recommended handler — free tier covers this use case, no backend required, works on Vercel, and the endpoint is a single `action` attribute swap. Netlify Forms is equally valid if the project is deploying via Netlify.

**Steps:**
1. Create the Formspree account / Netlify form name. Get the endpoint URL.
2. Build and test the contact form against that endpoint first — confirm submissions land before touching other pages.
3. Once confirmed working, update both email capture forms:
   - `insights.html`: set `action="[endpoint]"` on `.email-form`, add `method="POST"`, add any required hidden fields (e.g. Formspree's `_subject`)
   - `insights/the-case-for-brand-systems.html`: same on `.art-email-form`
4. Test all three forms. All three must return success state before marking this sprint done.

**Separate Formspree endpoints** are recommended for contact vs. email capture (different notification routing). Name them clearly: `contact`, `insights-subscribe`.

**If Formspree free tier is not viable** (e.g. volume limits, privacy requirement), document the chosen alternative in Builder Notes with reasoning before proceeding.

---

## Acceptance Criteria

**Form handler:**
- [ ] Handler chosen and documented in Builder Notes (Formspree, Netlify Forms, or named alternative with reasoning)
- [ ] `insights.html` email capture wired to live endpoint — tested and confirmed working
- [ ] `insights/the-case-for-brand-systems.html` email capture wired to live endpoint — tested and confirmed working

**Contact page:**
- [ ] Four fields maximum (name, email, company, what are you working on)
- [ ] Submit button labeled as an action — not "Submit"
- [ ] Contact email present as fallback (linked)
- [ ] Confirmation state designed (not just browser default)
- [ ] Form submission handled — no page refresh on success
- [ ] Error state handled inline per field — not a page-level message
- [ ] No CAPTCHA, no consent checkboxes beyond legal requirement
- [ ] Copy feels like an invitation, not a gatekeeping form
- [ ] Page renders correctly at all breakpoints — single column on mobile
- [ ] Contact form tested end-to-end — submission confirmed before marking done

---

## Builder Notes

**Wireframe reference:** `Working Files/wireframes.html` → tab SM-07.

### Decisions
- **Form handler: Formspree.** Recommended by spec; free tier covers this use case, no backend required, works on Vercel. Confirmed as the right call — single `action` attribute swap, AJAX-friendly via `Accept: application/json` header pattern.
- **Two separate Formspree endpoints.** `contact` (for contact.html) and `insights-subscribe` (for both email capture forms). Different notification routing and list management. Named clearly in HTML comments.
- **AJAX submission with in-place confirmation.** Used `fetch()` + `FormData` on all three forms — no page refresh on success. Contact form: hides form, shows `.contact-confirm`. Email captures: hides form, shows inline "You're on the list." text.
- **Inline validation on contact form.** Name, email (format-checked), and message are validated client-side before submission. Inline error display per field. Email captures left with native `required` only — single field, low friction.
- **Nav CTA ghost override.** On this page only, the nav CTA ("Start a Conversation") switches from filled vermillion to ghost outline — per wireframe annotation. Implemented via page-level CSS override on `.nav .btn--primary.nav-cta`.
- **Body background: vermillion.** The vermillion frame effect (obsidian canvas outlined in 3px brand color on a vermillion body) reuses the same technique as `about.html`'s hero. No new pattern needed.

### Deviations
- **`align-items: start` on the 2-col grid.** Spec shows a vertically centered grid split. Changed to `align-items: start` so the form column doesn't stretch to match the copy column height — cleaner on shorter viewports where the form is taller.
- **Confirmation style: inline, not styled box.** Wireframe shows a boxed confirmation state below the form section. Built as a simple heading + paragraph swap in the form column instead — less chrome, same clarity. The wireframe annotation was for context, not a hard visual requirement.

### Patterns established
- **`.c-field`, `.c-label`, `.c-input`, `.c-textarea`, `.c-error`** — Form field system for dark canvas. Subtle translucent bg, `rgba(237,235,216,0.05)`, border `rgba(237,235,216,0.15)`, focus state lifts both. Error state turns border vermillion. All in `contact.html` page `<style>`. **Promote to `styles.css` as Section 15 when a second form-heavy page ships.**
- **`.contact-confirm`, `.confirm-head`, `.confirm-body`** — In-place confirmation state component. Page-specific for now. Reuse pattern when needed.
- **Formspree AJAX pattern** — `fetch(form.action, { method:'POST', body: new FormData(form), headers:{'Accept':'application/json'} })` — established on all three forms. Standard going forward for any static-site form.

### Blockers
- **Live Formspree endpoints not yet created.** Three acceptance criteria require live endpoints that cannot be satisfied until the user creates a Formspree account and registers two forms (`contact`, `insights-subscribe`). All form HTML is built and correct — only the form IDs need to be swapped in.
  - `contact.html` → replace `REPLACE_CONTACT_FORM_ID`
  - `insights.html` → replace `REPLACE_SUBSCRIBE_FORM_ID`
  - `insights/the-case-for-brand-systems.html` → replace `REPLACE_SUBSCRIBE_FORM_ID` (same endpoint as insights.html)
- **End-to-end submission testing pending.** All three forms cannot be marked tested until live endpoints are in place.

### Test results
- [x] Four fields maximum (name, email, company, what are you working on)
- [x] Submit button labeled as an action — "Send it →"
- [x] Contact email present as fallback (linked, `juan@santosmorales.com`)
- [x] Confirmation state designed — in-place replacement, no page refresh
- [x] Error state handled inline per field — not a page-level message
- [x] No CAPTCHA, no consent checkboxes beyond legal requirement
- [x] Copy feels like an invitation — "Tell us what you're working on."
- [x] Page renders correctly at all breakpoints — single column on mobile, copy above form
- [x] Nav CTA ghost override active on this page only
- [ ] Handler documented (Formspree) ✓ — **endpoints not yet live, IDs are placeholders**
- [ ] `insights.html` email capture wired — **HTML + JS complete, endpoint pending**
- [ ] `insights/the-case-for-brand-systems.html` email capture wired — **HTML + JS complete, endpoint pending**
- [ ] Contact form tested end-to-end — **pending live Formspree endpoint**

### Handoff
- **Formspree setup is the only remaining gate.** Everything is built and wired. Create a free Formspree account, register two forms, and swap the two placeholder IDs. All three forms will be live immediately.
- **Form field CSS (`.c-field` system) should be promoted to `styles.css`** when a second page with a form ships (SM-08 or later). The pattern is solid and reusable.
- **`insights.html` footer links already reference `/contact.html`** — confirmed correct.
- **`.art-email-form` confirmation text** on the article page uses `rgba(26,23,20,0.55)` — cream canvas context, dark muted text. Matches the existing `.art-closing` opacity treatment.

### Artifact
- `contact.html` — `/contact`
- Modified: `insights.html` (email capture wired)
- Modified: `insights/the-case-for-brand-systems.html` (email capture wired)
