// Single source of truth for motion values, shared between GSAP and
// Framer Motion. GSAP consumes the `gsap` ease strings, Framer Motion
// the `fm` cubic-bezier tuples.

type Bezier = [number, number, number, number];

export const durations = {
  fast: 0.25,
  base: 0.6,
  slow: 0.9,
} as const;

export const eases = {
  out: { gsap: "power3.out", fm: [0.215, 0.61, 0.355, 1] as Bezier },
  inOut: { gsap: "power2.inOut", fm: [0.455, 0.03, 0.515, 0.955] as Bezier },
  ambient: { gsap: "sine.inOut", fm: [0.445, 0.05, 0.55, 0.95] as Bezier },
} as const;

// The light/dark crossfade, in milliseconds rather than seconds: its
// consumers are a CSS transition and the timer that switches it back off,
// not GSAP. Keep in step with --theme-fade in globals.css.
export const themeFadeMs = 500;

// Switching language. The new page mounts carrying the new copy, the old
// words are put back before it paints, and each line is then overwritten
// in place, left to right, behind a block cursor: a terminal redrawing
// itself rather than a fade.
//
// `speed` is characters a second within a line. `sweep` is the span the
// whole top-to-bottom stagger is spread over, so a page of thirty lines
// sweeps no slower than one of five. The clamps keep a long paragraph
// from outrunning the sweep and a two-word link from flickering past.
export const localeRewrite = {
  // U+258C left half block, written as an escape so the file stays plain
  // ASCII and no editor or terminal can mangle it.
  cursor: "▌",
  speed: 95,
  minDuration: 0.14,
  maxDuration: 0.4,
  sweep: 0.45,
} as const;

// `chars` was 0.02. The Lithuanian headline runs to about 46 characters,
// so that spent 0.9s on the stagger alone before the rest of the hero
// could begin — the reveal read as slow rather than deliberate, and the
// page sat without a visible call to action for well over a second.
// `lines` paces the entrance, `chars` the language switch. The headline
// is three short sentences, so on arrival it lands as three units rather
// than as 28 characters crossing the screen in a wave. A switch is the
// opposite case: the page around it is being rewritten character by
// character, so the headline sweeps left to right at `chars` to read as
// part of the same gesture.
export const staggers = {
  lines: 0.09,
  chars: 0.012,
  items: 0.08,
} as const;

// The headline's two jobs, kept apart because they mean different things.
// Arriving is allowed to take its time — nothing is being replaced. A
// language switch has to be finished inside localeRewrite.sweep, or the
// headline is still moving after the rest of the page has settled.
export const headline = {
  enter: durations.slow,
  swap: 0.22,
} as const;

// Scroll-driven reveals (ScrollTrigger). The entrance runs between
// `start` and `settle`; the exit mirrors it, running as the element's
// last edge rises into the fixed header. Both halves are scrubbed, so
// scrolling back up simply plays them in reverse.
//
// Raise `exitEnd` to let blocks linger longer under the header, or lower
// `exitStart` to delay the fade. These two values are the whole dial.
export const reveal = {
  distance: 28,
  start: "top 85%",
  settle: "top 65%",
  exitStart: "bottom top+=220",
  exitEnd: "bottom top+=72",
  scrub: 0.6,
} as const;

// Lenis inertial scrolling. `lerp` is the fraction of the remaining
// distance covered each frame: lower is heavier and glides longer.
export const smoothScroll = {
  lerp: 0.1,
  wheelMultiplier: 1,
  touchMultiplier: 1.6,
} as const;
