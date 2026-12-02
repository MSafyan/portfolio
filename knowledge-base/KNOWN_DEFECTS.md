# Known defects

Bugs found and deliberately left for later. Fix one → delete its entry and log the fix.

## Honeypot submissions are counted as enquiries

*Found 2026-12-02.*

- **What happens:** when a bot fills the hidden `company_website` field, `sendEnquiry`
  (`app/contact/actions.ts`) returns `{ status: "sent" }` without sending anything, by design.
  `ContactForm.tsx` fires `generate_lead` on any `"sent"` state, so a trapped bot is recorded in
  GA4 as an enquiry — and the site-stats dashboard counts it too (Enquiries = `generate_lead` +
  `contact_email_click`).
- **Seen:** 2 Dec 2026, 00:18 — new visitor from China, direct to `/contact`, `first_visit` →
  `form_start` → `generate_lead` in the same minute, no other page. No email arrived. Most likely
  the honeypot; not verified (the honeypot path logs nothing).
- **Effect:** enquiry count reads higher than reality; a GA4 lead cannot be trusted without a
  matching email.
- **Fix:** return a distinct state for the honeypot (e.g. `status: "sent", spam: true`) so the
  visitor still sees "sent" but `ContactForm` skips `generate_lead`. Optionally fire a separate
  `spam_blocked` event to see how often bots hit the form.
