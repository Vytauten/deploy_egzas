@AGENTS.md

# teladev.lt — Web Developer Portfolio

Project context for Claude Code. Read this at the start of every session before making changes.

## Overview

Site for **teladev** — one web developer in Lithuania, working with local businesses. It replaces an existing WordPress site. Its jobs, in order:

1. Showcase client work as polished case studies
2. Attract client work (clear contact + services path)

All copy is **first person singular** ("aš" / "I"), in both locales. The site used company voice until 2026-11-19, a holdover from working with a partner; it is retired. Never reintroduce "mes"/"we" and never imply a team — the direct line to the person who actually builds the site is the positioning, not something to hide.

**[PRODUCT.md](PRODUCT.md) is the authority on product truth** — audience, positioning, confirmed facts, and what must never be fabricated. Where this file and PRODUCT.md disagree, PRODUCT.md wins.

There is a companion photography portfolio at `vlphotography.lt` (separate project). This site may link out to it, but they are not the same codebase.

> Fill in before launch: your display name, tagline, contact email/links, and the final list of projects to feature.

- Display name: teladev (lowercase wordmark; the site and the mailbox both moved to `teladev.lt` on 2026-12-09, and `teladevs.lt` and `teladevs.com` stay registered and redirect there)
- Tagline: padėsime Jūsų verslui vystytis skaitmeninėje erdveje
- contact email/links: phone - +370 620 31 139, email: info@teladev.lt, adress: Karmelitų g. 3, LT-01306 Vilnius.
- List of projects to be featured: 1: https://kristupofestivalis.lt 2: https://www.pokeliones.lt 3: https://vlphotography.lt 4: https://naudotikonteineriai.lt 5: https://monnaleona.lt 6: https://www.ntsvara.lt

## Tech stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Animation** — two libraries, by deliberate scope:
  - **GSAP** (with `@gsap/react`) for showpieces: the hero and any scroll-driven scenes. Timeline-orchestrated, sequenced motion. Use plugins freely (SplitText, ScrollTrigger, etc.) — the whole toolset is free now.
  - **Framer Motion** for component-level motion: enter/exit transitions, hover/gesture states, layout shifts, the theme toggle.
- **next-themes** for light/dark mode (toggle + system preference)
- **next-intl** for i18n — bilingual site, **Lithuanian (`lt`) is the default**, English (`en`) is secondary. `[locale]` App Router routing, JSON message files, LT/EN toggle in the nav.
- Deployment target: **Hostinger VPS** (self-hosted Node — not Vercel). `teladev.lt` is canonical; `teladevs.lt` and `teladevs.com` are also owned at Hostinger and must 301 to it. Self-hosting means `next/image` optimisation needs `sharp` installed and a `standalone` build output is likely wanted.

Keep dependencies lean. Don't add a library where a small amount of custom code does the job.

## Design goals

The whole point of the rebuild is that it looks intentional, not templated.

- **Motion**: smooth, tasteful animations and transitions — entrances, hover states, page-to-page transitions. Purposeful, never gratuitous. Nothing should feel janky or slow. The **hero is the centerpiece** — it should genuinely pop (GSAP timeline, e.g. a staggered SplitText headline reveal), while the rest of the site stays restrained around it.
- **Light & dark mode**: a real toggle, respecting `prefers-color-scheme` on first load, with the choice persisted.
- **Responsive**: mobile-first; must look considered on phone, tablet, and desktop.
- **Professional and modern**: clean typography, generous spacing, a restrained palette. Reads as a working developer's site. Site should not look like generic, it should look original.

### Non-negotiables

- Respect `prefers-reduced-motion` — animations must gracefully reduce/disable for users who ask for it. (Important given how motion-heavy this site is.) In GSAP, gate motion with `gsap.matchMedia()`; in Framer Motion, use the reduced-motion hook.
- Semantic HTML and keyboard-accessible navigation.
- Good Lighthouse scores — performance and accessibility both matter for a portfolio.
- Animations should not cause layout shift (watch CLS).
- No hardcoded user-facing strings — every piece of copy goes through next-intl message files (`messages/lt.json`, `messages/en.json`). Add per-locale metadata with `hreflang` alternates (`lt` as `x-default`) so both languages are indexed properly.

## Proposed structure

Adjust as the design develops:

- `/` — hero + brief intro, featured projects, CTA
- `/projects` — grid of ~5 client projects
- `/projects/[slug]` — individual case study (problem, role, stack, outcome, visuals)
- `/about` — background, skills, approach
- `/contact` — email + links, simple lead-capture CTA

## Content notes

- Around **5 client projects** are available to show publicly. Some existing ones are dated — curate and refresh rather than porting everything over.
- Case studies should read like proof of capability: the problem, what was built, the stack, and the result.
- Because the site should pull in client work, keep a visible, low-friction contact/hire path throughout.

## Conventions

- Components in `components/`, grouped by feature or type; one component per file, PascalCase filenames.
- Prefer Server Components by default; use Client Components (`"use client"`) only where interactivity requires it (theme toggle, motion, etc.).
- Colocate styles with Tailwind classes; extract shared design tokens (colors, spacing, motion timings) into config rather than hardcoding.
- Keep motion values (durations, easings) centralized so the feel stays consistent across the site — shared between GSAP and Framer Motion where possible.
- For GSAP in React, always animate inside the `useGSAP()` hook (from `@gsap/react`), scoped to a container ref — never raw `useEffect`. It handles cleanup on unmount, which matters with the App Router. Register any plugins once (e.g. `gsap.registerPlugin(useGSAP, SplitText)`).
- Hold the animation-library boundary: GSAP for hero/scroll showpieces, Framer Motion for component transitions and gestures. Don't reach for one where the other is the right tool, and flag it if the split starts to blur.
- All copy goes through translation keys — reference `t('...')`, never inline text. Keep `lt.json` and `en.json` in sync (same keys). The language toggle switches locale while keeping the user on the same page, and persists the choice via cookie.
- Watch GSAP SplitText + i18n: the split runs on the current text, so re-run it when the locale changes (LT and EN strings differ in length) and make sure switching language doesn't duplicate or break the timeline.

## How I'd like you to work

- Use **Plan mode** for anything beyond a small tweak — show the plan, let me comment, then build.
- Explain non-obvious design or architecture decisions briefly as you go.
- Show diffs for review; don't assume a direction on visual/UX choices — surface options when there's a real tradeoff.
- When adding a dependency, say why and what it costs.
