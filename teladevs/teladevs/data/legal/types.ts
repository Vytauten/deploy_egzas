// Shapes for the two legal documents (/privacy and /cookies).
//
// Why these live in data/ rather than in messages/*.json, which is where
// every other string on this site lives: i18n/request.ts imports the
// whole message file, and app/[locale]/layout.tsx renders
// NextIntlClientProvider without a `messages` prop — so every key is
// serialised into every page's JS payload. The catalogue is ~7 KB today.
// Two full legal documents would roughly triple that on every page,
// including the homepage, which never renders a word of them.
//
// Nothing the i18n rule protects is given up: the text is still in one
// place per locale, still never hardcoded in a component, and the
// Record<Locale, …> typing below means a locale missing a document is a
// compile error rather than a blank page.

import type { Locale } from "@/i18n/routing";

// A link, either listed under a section or sitting inside a sentence.
//
// Links are structured data rather than markup inside the prose because
// the alternative is inventing a mini syntax ("[label](href)") and a
// parser for it — and a parser that runs over legal text is a parser
// that can mangle legal text.
//
// There is no `external` flag: how a link should behave is already in
// its href, and a flag that can disagree with the href is a flag that
// eventually will. The renderer classifies by scheme — `mailto:` and
// `tel:` open the visitor's own app, `http(s)` leaves the site in a new
// tab, anything else is an internal route that pans.
export type LegalLink = {
  label: string;
  href: string;
};

// A run inside a paragraph: either plain text or a link.
export type LegalInline = string | LegalLink;

// A paragraph is plain text, or — where something in the sentence has to
// be clickable, such as the controller's email and phone — an ordered
// run of segments. Keeping the plain-string form means the ninety-odd
// paragraphs that need no links stay as readable as they were.
export type LegalParagraph = string | LegalInline[];

export type LegalSection = {
  heading: string;
  paragraphs: LegalParagraph[];
  // Names a rendered block that belongs inside this section, after its
  // paragraphs — the cookie table, or the control that reopens the
  // consent banner.
  //
  // It exists so the table keeps its place in the reading order — it
  // belongs after "which cookies are set" and before "how to change
  // your mind", not bolted to the end of the page. The alternative was
  // splitting the section list into before-table and after-table
  // halves, which makes the document's order depend on two fields
  // instead of one.
  block?: "cookieTable" | "consentSettings";
  // Rendered as a bulleted list after the paragraphs. Used where the
  // document is genuinely enumerating things — the data subject rights,
  // the recipients — and prose would be a wall.
  bullets?: string[];
  links?: LegalLink[];
};

export type LegalDocument = {
  // Used by generateMetadata. Separate from `heading` because the <title>
  // wants the document's name and the page wants a readable h1; on these
  // two pages they happen to agree, but tying them together would mean
  // changing one to change the other.
  metaTitle: string;
  metaDescription: string;
  heading: string;
  // The line under the h1, before the first section.
  intro: string;
  // Rendered as "Last updated: …" — see data/legal/controller.ts for why
  // a date appears here at all, given PRODUCT.md's rule against dates.
  updatedLabel: string;
  sections: LegalSection[];
};

export type LegalDocuments = Record<Locale, LegalDocument>;

// One row of the cookie table on /cookies.
export type CookieRow = {
  // The literal cookie name as it appears in the browser, so a visitor
  // can match what this page says against what they actually have.
  name: string;
  purpose: string;
  provider: string;
  lifetime: string;
  category: string;
};

export type CookieTable = {
  // Column headers, so the table's text is localised with the document
  // it belongs to rather than split across two sources.
  columns: {
    name: string;
    purpose: string;
    provider: string;
    lifetime: string;
    category: string;
  };
  rows: CookieRow[];
};

export type CookieTables = Record<Locale, CookieTable>;
