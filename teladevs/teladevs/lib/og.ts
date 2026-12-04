import { readFile } from "node:fs/promises";
import path from "node:path";

// Shared ground for everything next/og renders: the tab icon, the Apple
// touch icon and the per-locale share card. One module so the three cannot
// drift into looking like three different brands.
//
// Satori — the renderer behind ImageResponse — resolves no CSS custom
// properties and loads no stylesheet, so these values cannot be imported
// from globals.css and are copied from it by hand. They are the .dark
// palette: a share card has no system preference to respect, and the dark
// face of this site is the one with more presence in a feed.
//
// Satori also supports flexbox only. There is no grid here, and a div with
// more than one child needs an explicit `display: "flex"` or it throws.
export const ogColors = {
  background: "#0b0d10", // --background, .dark
  foreground: "#edeef0", // --foreground, .dark
  muted: "#9aa1ab", // --muted, .dark
  accent: "#7c96fd", // --accent, .dark
  border: "#262a31", // --border, .dark
} as const;

// Geist Mono SemiBold, the wordmark's face. Committed to the repo because
// Satori cannot read the woff2 that next/font/google caches — see
// assets/fonts/README.md for the whole reason.
//
// Read from the filesystem rather than imported: these routes are
// prerendered, so this runs during `next build` and never at request time.
export async function loadWordmarkFont(): Promise<ArrayBuffer> {
  const file = path.join(
    process.cwd(),
    "assets",
    "fonts",
    "GeistMono-SemiBold.ttf"
  );
  const buffer = await readFile(file);
  return Uint8Array.from(buffer).buffer;
}

// The font name Satori matches against `fontFamily` in the JSX below it.
// It is a label local to the rendered image, not a system font lookup.
export const wordmarkFamily = "Geist Mono";

// One helper for both icons: same mark, same optical centring, two sizes.
// The glyph is the wordmark's first letter, which is the whole idea — the
// icon is `teladev` compressed until only one letter survives.
export function iconStyle(size: number) {
  return {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: ogColors.background,
    color: ogColors.foreground,
    fontFamily: wordmarkFamily,
    // Generous relative to the box: at 32px the mark has to survive being
    // shown at 16, where a timid letter turns into a smudge. A lowercase
    // `t` has an ascender but no descender and no x-height ink below the
    // baseline, so its drawn height is far less than the em it is set in —
    // which is why this multiplier is near 1 and still leaves margin.
    fontSize: Math.round(size * 0.92),
    lineHeight: 1,
  } as const;
}
