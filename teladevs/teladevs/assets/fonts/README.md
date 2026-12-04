# Fonts for generated images

`GeistMono-SemiBold.ttf` is here for one reason: **Satori, which renders
`next/og` images, cannot read `woff2`.**

`next/font/google` self-hosts the site's faces as woff2 only, so none of
the fonts the site itself loads — Geist, Geist Mono, Syne — can be reused
when generating the tab icon or the Open Graph card. The only usable font
file that ships with Next is `Geist-Regular.ttf`, bundled inside
`next/dist/compiled/@vercel/og`, which the share card does use for its
body text.

Geist Mono is committed because the **wordmark is set in it** (`font-mono`
in `components/layout/Nav.tsx` and `Footer.tsx`). A generated icon in any
other face would not match the `teladev` a visitor reads in the nav.

- **Weight:** SemiBold, matching the wordmark's `font-semibold`.
- **Source:** `fonts/GeistMono/ttf/GeistMono-SemiBold.ttf` from
  <https://github.com/vercel/geist-font> (static instance, no `fvar` axis —
  Satori's variable-font support is not something to depend on).
- **Licence:** SIL Open Font License 1.1, `OFL.txt` alongside. The licence
  requires it to travel with the font, which is why it is in this folder
  and not only in a commit message.
- **Verified on install:** TrueType, and all 18 Lithuanian glyphs
  (Ą ą Č č Ę ę Ė ė Į į Š š Ų ų Ū ū Ž ž) present in the `cmap`.

Read at build time by `lib/og.ts`. Deliberately **not** in `public/` — it
is an input to the build, not an asset to serve.
