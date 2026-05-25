# Sprint 07 — Contact

**Spec ID:** SM-07
**Status:** ready
**Priority:** 7
**Builder type:** Website
**Dependencies:** SM-02R done ✓ — `styles.css` and `scripts.js` must exist at project root. Link both before writing any page CSS. Read `styles.css` token section and `components/index.md` first.
**URL:** `/contact` → `contact.html`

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

## Acceptance Criteria

- [ ] Four fields maximum (name, email, company, what are you working on)
- [ ] Submit button labeled as an action — not "Submit"
- [ ] Contact email present as fallback (linked)
- [ ] Confirmation state designed (not just browser default)
- [ ] Form submission handled — no page refresh on success
- [ ] No CAPTCHA, no consent checkboxes beyond legal requirement
- [ ] Copy feels like an invitation, not a gatekeeping form
- [ ] Page renders correctly at all breakpoints — single column on mobile
- [ ] Form is functional (test before marking done)

---

## Builder Notes

**Wireframe reference:** `Working Files/wireframes.html` → tab SM-07.
Unique treatment: vermillion body showing around obsidian canvas (full-page). 55/45 split (copy left / form right). Confirmation state shown in wireframe. Form must be functional before marking done — test submission before closing sprint.

*Builder writes execution notes here after build.*
