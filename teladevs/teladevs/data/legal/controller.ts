// Who is legally answerable for the personal data this site touches.
//
// GDPR Art. 13(1)(a) requires a privacy policy to name the controller
// and give its contact details. The owner confirmed on 2026-12-08 that
// the controller is a registered company and supplied the company code;
// the registered legal name is still outstanding, so it remains a
// placeholder written to be impossible to miss on the rendered page
// rather than guessed at.
//
// PRODUCT.md records the remaining gap as a launch blocker.

import { contact } from "@/data/contact";

// Kept so the "unfinished policy" warning below has something to test
// against, and so a future edit that blanks the name cannot silently
// ship a policy with no controller in it.
const PLACEHOLDER_NAME = "[UŽPILDYTI: įmonės teisinis pavadinimas]";

// Supplied by the owner, 2026-12-08. The legal form is part of the
// registered name, which is why the comma is inside the string rather
// than added by whatever renders it — the same shape as the client name
// `Kristupo festivalis, VšĮ` in data/projects.ts.
//
// Typed as `string` rather than left to infer: `controller` below is
// `as const`, which would narrow this to its own literal and make the
// placeholder check further down a comparison between two literals that
// can never match — a compile error, and worse, a guard that stops
// guarding. Widening keeps the check meaningful if this is ever blanked.
const companyName: string = "Web sprendimai, MB";

export const controller = {
  companyName,
  companyCode: "306311865",
  // Reused, not restated: data/contact.ts is the single source of truth
  // for these three facts (see its own header), and a privacy policy
  // listing a different address from the footer is a contradiction a
  // visitor can see.
  email: contact.email,
  phone: contact.phone,
  address: contact.address,
} as const;

// True while the controller identity is still incomplete. The legal
// pages use this to render a visible warning, so a placeholder cannot
// quietly reach production looking like body copy. Filling in
// companyName above is all it takes to clear it.
export const controllerIsPlaceholder =
  controller.companyName === PLACEHOLDER_NAME;

// The date these documents last changed, shown as "Last updated".
//
// A deliberate exception to PRODUCT.md's rule that no dates appear on
// this site. That rule exists to stop invented delivery dates in
// marketing copy — it is about not fabricating a history. This date is
// real, and a privacy policy carrying no version date is a measurably
// weaker document: a visitor cannot tell whether they are reading the
// terms they agreed to. Recorded as an exception in PRODUCT.md.
//
// ISO 8601 in both locales on purpose: 2026-12-08 cannot be misread as
// the 12th of August, which "08/12/2026" can.
export const policyUpdated = "2026-12-08";

// The supervisory authority a visitor may complain to — GDPR
// Art. 13(2)(d).
//
// No email address here, deliberately. VDAI's own contact page masks it
// and the only address found (ada@ada.lt) appeared in a VDAI PDF rather
// than on the authority's contact page, so it is unverified. The
// article requires telling people the right to complain exists, not
// publishing the authority's mailbox — so this gives the name, the
// postal address and the website, all of which were confirmed.
export const supervisoryAuthority = {
  name: "Valstybinė duomenų apsaugos inspekcija",
  address: "L. Sapiegos g. 17, 10312 Vilnius",
  website: "https://vdai.lrv.lt",
} as const;
