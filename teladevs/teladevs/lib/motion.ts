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

export const staggers = {
  chars: 0.02,
  items: 0.08,
} as const;

// Scroll-driven reveals (ScrollTrigger): rise distance and trigger point.
export const reveal = {
  distance: 28,
  start: "top 85%",
} as const;
