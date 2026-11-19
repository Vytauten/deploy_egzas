---
version: 1
slug: "app-locale-about-page-tsx"
primary_target: "app/[locale]/about/page.tsx"
related_targets: []
---

Scope: `/about` under the `[locale]` segment, both LT and EN. Visitor mode: Persuade.

Audience and job: an owner of a small Lithuanian business who has never commissioned a website, deciding whether to trust one supplier. Action: phone or email directly. Proof available: six live sites, five of them client work; no testimonials, metrics, or dates exist and none may be invented. Constraint: every string through next-intl, `lt.json` and `en.json` in sync; one person only, never implying a team.

Memorable moment: the stage sequence resolving on "After launch — you call the same person", which is the fear this page exists to answer.

Unresolved: real narrative copy is deferred to the end of the project, so this ships with authored placeholder prose marked as such.

## Direction contract

THESIS: /about earns trust by showing how a project actually runs, stage by stage. It refuses the studio about-page default — portrait, three adjectives, a wall of logos — because a first-time buyer's fear is the process and being abandoned after launch, not the supplier's taste.

OWN-WORLD: The incumbent system unchanged. Near-white and near-black token grounds, Geist sans with the mono wordmark, generous whitespace, tracking-tight display headings, muted secondary text, hairline rules instead of cards, large radii reserved for imagery. No new tokens, no card scaffold.

STORY: The visitor understands the five stages of working with teladevs, believes one named person carries all five, and leaves knowing exactly who they call after launch. They act by phoning or emailing directly.

FIRST VIEWPORT: Display-scale heading stating the promise of the process, a single-line subhead beneath it, and the first stage already crossing the fold so the sequence announces itself as a sequence. A quiet text link to contact sits in the viewport; the committing call to action waits at the page close, which the page has to earn.

FORM: Process spine — a numbered stage sequence, where the numbers carry real information because the order is the content. seed: none (pinned) — "The process spine".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
