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

// Switching language. The copy on screen lifts away, the locale changes,
// and the new copy drops in behind it. `amount` spreads the stagger over
// a fixed span rather than per element, so a page showing thirty lines
// takes no longer to swap than one showing five.
export const localeSwap = {
  out: { duration: 0.22, amount: 0.16, shift: -10 },
  in: { duration: 0.35, amount: 0.3, shift: 12 },
} as const;

export const staggers = {
  chars: 0.02,
  items: 0.08,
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
