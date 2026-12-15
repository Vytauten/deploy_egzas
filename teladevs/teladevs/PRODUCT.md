# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary and only confirmed audience: **owners of small and medium businesses in Lithuania**, buying a first website, a replacement for an ageing one, or an online store. They are evaluating whether one supplier can be trusted with their business's web presence, and delivered work persuades them more than process talk.

Explicitly **not** target audiences, confirmed 2026-11-19, so future work does not drift back toward them:

- potential employers or recruiters (see the retired goal under Product Purpose)
- agencies looking to subcontract
- clients outside Lithuania, as a primary audience

## Product Purpose

teladev.lt replaces an existing WordPress site. Its jobs, in order:

1. Showcase client work as polished case studies.
2. Attract client work through a clear contact and services path.

Success is enquiries from Lithuanian business owners who arrived, believed the work, and made contact.

**Retired goal:** CLAUDE.md lists "be discoverable and credible to potential employers" as job #3. The owner confirmed on 2026-11-19 that this is no longer an audience. It sits awkwardly with studio voice and should not be reinstated from the older document without a new decision.

## Positioning

**A direct line to the person who builds it.** The one who designs the site and writes its code is the one the client talks to — no account manager, no handoff, no relay.

This is truthful precisely because teladev is one developer, and since 2026-11-19 the site says so in its own voice rather than hiding behind a plural. A multi-person agency cannot copy the claim without lying, which is what makes it defensible.

**Design authorship varies by project** (owner, 2026-11-27): some sites the owner designs; for others an external designer is hired. The code and the client relationship are the owner's either way, which is what the claim above promises — so **the claim stays exactly as written** and is not to be softened or re-flagged. What does not vary: per-project copy may never claim authorship of a design that was someone else's, so a case study names the designer's role when one was hired (see Kristupo festivalis).

## Operating Context

- **One person, end to end.** Design, build, launch, and aftercare are delivered by the same individual.
- **Services offered**, as stated in shipped copy: websites (*Tinklapiai*), online stores (*El. parduotuvės*), and SEO.
- **Bilingual.** Lithuanian is the default and the market language; English is secondary and serves readers rather than a second market.
- **Contact channels** are phone, email, and a physical address in Vilnius.
- **Showing work means linking out.** Most projects are live client sites, so the work grid sends visitors to the real thing rather than keeping them on-site.
- **Market:** the work to date is with local Lithuanian businesses. The hero's former *"projektai visoje ES"* / *"projects across the EU"* claim was removed on 2026-11-19 to match that truth.

## Capabilities and Constraints

Built and working:

- Routes `/` (hero), `/projects`, and `/projects/[slug]`. `/about` and `/contact` are linked from the nav but **not yet built** and currently 404.
- Only `kristupo-festivalis` is a featured case study; the other five projects link straight to their live sites. The template supports promoting more later.
- Every user-facing string goes through next-intl message files; `lt.json` and `en.json` stay in sync, with no hardcoded copy.
- Locale routing: `lt` unprefixed at the root, `en` under `/en`, the choice persisted in a `NEXT_LOCALE` cookie, and hreflang alternates with `lt` as `x-default`.
- Light and dark themes, honouring system preference with a persisted toggle.
- **Analytics and cookie consent** (2026-12-08). The owner chose **GA4 behind an opt-in banner** over a cookieless alternative. The design decision worth keeping: **the Google script is not placed on the page at all until consent is granted** — not loaded-then-suppressed via Consent Mode. A visitor who refuses or ignores the banner causes **zero requests to any Google domain** (verified against a built server: no `googletagmanager` in the HTML, and `NEXT_LOCALE` the only cookie set). Consent Mode v2 is still declared, with the three ad signals **denied permanently** since the site runs no Google Ads. Withdrawing consent deletes the `_ga*` cookies rather than merely stopping new measurement. The decision is stored in a **6-month cookie, not `localStorage`** — localStorage never expires, so consent written there would never lapse. `/privacy` and `/cookies` carry the two policies; the footer links both and carries a one-click control that reopens the banner, so withdrawing costs no more clicks than agreeing did.
- **Open after launch: GA4 data retention.** Both policies state **14 months**, which is the maximum GA4 allows; the GA console defaults to **2 months**. The owner decided on 2026-12-08 to set it **first thing after launch** rather than before. Until then the policies overstate retention — which is the safe direction (data is deleted sooner than promised, not kept longer), but it is still an inaccuracy with a known owner and a known fix. **Do not "correct" the policies to 2 months**: the 14-month figure is the target, and the console is what changes.
- **`NEXT_PUBLIC_GA_ID` is inlined at build time, not read at boot.** Setting it on the VPS and restarting does nothing — the value must be present when `npm run build` runs, so changing it needs a rebuild. When it is empty the site runs with no analytics, no banner and no Google requests, which is the correct state for development and a quiet, safe failure in production. See `.env.example`, which is committed via a `!.env.example` negation because `.gitignore`'s `.env*` would otherwise swallow it.
- **Deployment:** self-hosted on a **Hostinger VPS** running Node — not Vercel. `teladev.lt`, `teladevs.lt` and `teladevs.com` are all owned at Hostinger. **`teladev.lt` is canonical** (owner, 2026-12-09), replacing `teladevs.lt`, which held the role from 2026-11-19 until the shorter domain was bought. The reason for a `.lt` is unchanged — the audience is Lithuanian local businesses, where the ccTLD is the stronger local signal — and the origin now matches the wordmark and the mailbox as well. It is written down in exactly one place, `SITE_URL` in `lib/metadata.ts`; robots, the sitemap and `metadataBase` all derive from it, so nothing else should ever spell a domain out. **`teladevs.lt` and `teladevs.com` must both 301 to `teladev.lt` at the server** — `teladevs.lt` especially, since it was itself canonical until this move and anything already pointing at it has to survive. **The nginx configuration that does it is committed at `deploy/nginx/`**, with the cutover order in `deploy/README.md`; it is the one place outside `SITE_URL` where a domain is spelled out, because nginx cannot import TypeScript. The redirects **cannot go live early**: the old WordPress portfolio still answers on `teladevs.lt` and `teladevs.com`, and goes dark the moment their A records move to the VPS (owner, 2026-12-15 — the WordPress site is deleted after launch, while both domains stay registered and keep redirecting indefinitely). Two prerequisites are easy to miss and both are in the runbook: the old domains need **their own certificates**, because a browser completes the TLS handshake before it is ever told to redirect, and `teladevs.com`'s **MX records must not be touched** when its A record moves, or `info@teladevs.com` stops receiving. The `HOSTNAME` the server starts with has to be the new origin too; see the deployment trap below. The published mailbox is **info@teladev.lt** (owner, 2026-12-09). Self-hosting means `next/image` optimisation needs `sharp`, which is **already satisfied**: it is an `optionalDependencies` entry of next 16.2.12, installs with it, and is traced into the build output — **nothing to add to `package.json`**. `output: "standalone"` is **set** (2026-12-04), with `outputFileTracingRoot` pinned to this folder because `day-1` one level up has its own lockfile; without the pin the bundle traces thirteen unrelated dependencies. Deploy is `node .next/standalone/server.js` after copying `public` and `.next/static` in, as the Next docs require. **Deployment trap, found by measurement:** if the `HOSTNAME` the server is started with does not match the `Host` header it is reached by, next-intl's locale rewrite is treated as cross-origin and downgraded to a redirect — every unprefixed Lithuanian URL then redirects to itself in an infinite loop, while `/en` keeps working. Behind the reverse proxy the two must agree.

Explicitly undecided — **do not invent values for these**:

- `year` is **resolved by removal** (owner, 2026-12-04): the owner does not want project years shown at all. The field was deleted from the `Project` type, from all six entries in `data/projects.ts`, from the case-study meta row, and the `caseStudy.yearLabel` message was removed from both locales. **Do not reintroduce a year, a date or a "delivered in" line anywhere** — not on a card, not in a case study, not in metadata.
- `tech` is **resolved: all six are WordPress builds** (confirmed 2026-11-19).
- `type` is **resolved for all six** (owner, 2026-12-02). The kinds are `website`, `store`, `rental` and `portfolio`, and what separates them is **what the site lets a visitor do**: a store has prices and a working checkout; a rental catalogue is browsable online but nothing is sold — the goods go out and come back; a portfolio shows work as its own end. **Monna Leona is a rental catalogue, not a store** (*Nuomos katalogas* / *Rental catalog*) — it has an add-to-cart, but the dresses are **rented**, so the cart is a reservation. **VL Photography is a portfolio.** The field is a union type mapped through next-intl, so an invented value fails to compile and no English word can leak onto the Lithuanian page.
- The six `/projects` card descriptors are **reviewed and approved as they stand** (owner, 2026-12-04): *"those in the website are right."* They were drafted by Claude on 2026-11-19 from the live sites' visible content and claim nothing about scope, results or dates. This also closes the open question about the Monna Leona descriptor calling the client a dress *label* — the owner read it against the confirmed rental model and kept it. **Treat all six as owner copy now; do not redraft them without being asked.**
- `projects.intro`, `projects.meta.description`, the case-study CTA and the Kristupas `metaDescription` were **written by Claude on 2026-11-26** from facts already established here (six sites, five client and one personal, all WordPress) plus the approved first-person positioning. They assert no outcome, metric or date, and need the owner's review.
- The hero stat line (`{projects}+ delivered`, `{years} experience`) has no real numbers and is deliberately not rendered.
- **`app/global-error.tsx` carries hardcoded Lithuanian copy and inline styles** (2026-12-04) — the only hardcoded user-facing strings in the codebase, and a deliberate exception rather than an oversight. It replaces the root layout when that layout itself throws, so it has no `NextIntlClientProvider`, no message catalogue and no guaranteed stylesheet; the i18n runtime is one of the things that may have failed, so the locale is not knowable. It falls back to the default language and to the `.dark` palette written out as inline values. **Do not "fix" it by routing it through next-intl or Tailwind.**
- **`assets/fonts/GeistMono-SemiBold.ttf` is committed to the repo** (2026-12-04, SIL OFL 1.1, licence alongside it). Satori — which renders the `next/og` tab icon and share card — reads only `ttf`/`otf`, while `next/font/google` self-hosts woff2, so none of the site's own loaded faces can be reused. Geist Mono is the wordmark's face, so the icon matches the `teladev` in the nav. See `assets/fonts/README.md`.
- **The data controller is resolved** (owner, 2026-12-08): **`Web sprendimai, MB`, įmonės kodas `306311865`**, registered at `Karmelitų g. 3, LT-01306 Vilnius`. Recorded in `data/legal/controller.ts`; the address is reused from `data/contact.ts` rather than restated. The legal form is **part of the registered name**, so the comma lives inside the string — the same shape as `Kristupo festivalis, VšĮ`. This closes what was a launch blocker, and the "this policy is unfinished" warning on both legal pages has cleared itself. **The trading name `teladev` is not the controller**: the wordmark, the mailbox `info@teladev.lt` and the legal entity are three different names and all three are correct as they stand.
- **Legal prose lives in `data/legal/*`, not in `messages/*.json`** (2026-12-08) — a deliberate, measured exception to the rule that all copy goes through next-intl. `i18n/request.ts` imports the whole message file and `app/[locale]/layout.tsx` renders `NextIntlClientProvider` with no `messages` prop, so **every key is serialised into every page's JS payload** (confirmed by finding `consent.bannerLabel` in the homepage's RSC flight payload). The catalogue is ~7 KB; two full legal documents would roughly triple that on every page, including the homepage, which renders none of it. Nothing the rule protects is lost: the text is still one place per locale, still never inline in a component, and `Record<Locale, LegalDocument>` makes a missing locale a compile error. **The split, so later work does not drift: interactive consent UI → next-intl; the body of the two legal documents → `data/legal/*`.**
- **The legal pages carry a date** (`policyUpdated` in `data/legal/controller.ts`), which is an exception to the no-dates rule above. That rule exists to stop invented delivery dates in marketing copy — it forbids fabricating a history. This date is real, and a privacy policy with no version date is a measurably weaker document, because a visitor cannot tell whether they are reading the terms they agreed to. ISO 8601 in both locales so `2026-12-08` cannot be misread as 12 August.
- **The consent banner's Accept and Reject buttons are styled identically**, breaking the primary/secondary pairing used everywhere else on the site (`app/[locale]/error.tsx`). A prominent accept beside a faint reject is the specific pattern the EDPB and VDAI treat as invalidating consent. **Do not "fix" this to match the house style.**
- `client` and `role` for Kristupo festivalis were **filled in by the owner** (confirmed in the working tree on 2026-11-26): client `Kristupo festivalis, VšĮ`, role `Programuotojas` / `Programmer`. The role is **programmer, not designer** — so nothing on the site may claim authorship of that site's design. The three gallery captions were written to describe what the design does without claiming who decided it, and must stay that way.
- `problem`, `built` and `outcome` for Kristupo festivalis were **stated by the owner on 2026-11-27** and written up by Claude from those facts alone: the festival wanted a new, modern site; an external **web designer supplied the design as Photoshop mockups**; the owner **programmed** it; the client can **manage the content themselves**. No metric, date or outcome number was added. The whole case study is now real copy.
- The five process stages on `/about` were **reviewed by the owner on 2026-12-04**. Four are approved as written — including stage 2, which promises the client sees designs before any code is written: that is now a confirmed description of how the owner works, not a Claude guess. The **Build** stage was redrafted on the owner's instruction to say the site is *modern* and *responsive (mobile ready)* as well as fast and search-ready, and the owner **approved that draft in both locales on 2026-12-04** (*"the drafts are good, both en and lt"*). All five stages are now owner-approved copy. Each asserts how the work is done and claims no timeline, price or outcome.

## Brand Commitments

- **Name:** teladev, displayed as the lowercase wordmark `teladev`. Renamed from `teladevs` on 2026-12-01 (owner): the trailing "s" read as a plural and implied a team, which is the last trace of the retired company voice. `teladev.lt` **was bought before launch** (owner, 2026-12-09), and the mailbox and the site both moved onto it the same day: the wordmark, the origin and the published address now read alike, which is what the rename was for. The older **`teladevs.lt` and `teladevs.com` stay registered and must redirect** to the new origin. The npm package name followed on 2026-12-09 and reads `teladev` too, in `package.json` and in the lockfile's root entry; it is not published, so the rename costs nothing. The **working folder is still `day-1/teladevs/teladevs`** and stays that way: `outputFileTracingRoot` is pinned to that path, so renaming it would touch the build config for no visible gain.
- **Voice:** **first-person singular** — *"aš"* / *"I"* — across every surface and both locales. Confirmed 2026-11-19. The site previously used company voice (*"mes"* / *"we"*), which dated from a period when the owner worked with a partner; that arrangement ended and the plural was retired because a solo developer describing himself as "we" and then as "one person" on the next page reads as a contradiction. **Never reintroduce plural voice, and never imply a team, headcount, or colleagues.**
- **Tagline** (CLAUDE.md): *"padėsime Jūsų verslui vystytis skaitmeninėje erdveje"*.
- **Contact facts:** +370 620 31 139 · info@teladev.lt · Karmelitų g. 3, LT-01306 Vilnius.
- **vlphotography.lt** is the owner's own photography portfolio, in a separate codebase. It appears in the work grid tagged as a personal project and must never be presented as client work.

## Evidence on Hand

Real assets available:

- Six live sites with captured landing-page screenshots at `public/projects/*.jpg` (2304×1440): kristupofestivalis.lt, pokeliones.lt, naudotikonteineriai.lt, monnaleona.lt, ntsvara.lt, vlphotography.lt.
- Five are client builds; vlphotography.lt is the owner's own project.
- `public/Kristupas.png` is an earlier, now unreferenced screenshot still in the repo.
- **No photograph of the owner exists yet.** A portrait on `/about` is wanted and is **deliberately deferred until after launch** (owner, 2026-12-04) — the photo is still being worked on. `/about` ships without one, and there is **no placeholder portrait, no silhouette, no stock image and no illustrated avatar** standing in for it: the page is designed to read as finished without a face. Do not add a photo slot, an empty frame or a layout that visibly waits for an image.

Absences that future work **must not fabricate**: no testimonials, client quotes, metrics, outcome numbers, traffic or revenue figures, awards, press mentions, delivery dates, named client contacts, or case-study interior screenshots.

## Product Principles

1. **Proof before persuasion.** The work shown does the arguing. A claim that no evidence on hand supports does not ship.
2. **One person, said plainly.** The site speaks as *I*, not *we*. Being one developer is the product's advantage, not a weakness to dress up — the moment the copy inflates, the positioning it is selling stops being true.
3. **Lithuanian first.** LT is the default language and the market; EN serves readers who need it and never outranks LT.
4. **Nothing invented.** Placeholders stay visible until real facts replace them — a visible TODO beats a plausible fiction.
5. **Access is the product.** The differentiator is reaching the builder directly, so anything that adds distance, gatekeeping, or anonymity works against what is being sold.

## Accessibility & Inclusion

Standing commitments, carried over from CLAUDE.md's non-negotiables and confirmed as binding:

- All motion is gated behind `prefers-reduced-motion`; the site is fully usable and legible with motion off.
- Semantic HTML, keyboard-accessible navigation, and visible focus states.
- Animation causes no layout shift (CLS).
- Performance and accessibility are both judged by Lighthouse, not vibes.
- Lithuanian diacritics (ą č ė į š ų ū ž) must render correctly in every typeface used.
