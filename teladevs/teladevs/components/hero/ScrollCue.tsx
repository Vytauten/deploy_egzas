"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { durations, eases } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

// A quiet cue that the page continues below the full-height hero. It
// arrives after the hero timeline has finished, so it never competes
// with the headline. Under prefers-reduced-motion it is simply present.
//
// It used to read "Slinkite žemyn" while carrying pointer-events-none:
// it told you to scroll and then refused to be touched. With the words
// gone it suggests rather than instructs, and it is purely decorative,
// hence aria-hidden on the whole thing.
//
// The mark is a drawn chevron rather than a "⌄" character: a glyph is
// whatever face happens to render it, at whatever weight that face
// decided, which is not a decision this site gets to make.
export default function ScrollCue() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(container.current, { autoAlpha: 0 });
        gsap.to(container.current, {
          autoAlpha: 1,
          duration: durations.base,
          delay: 1.4,
          ease: eases.out.gsap,
        });

        // Falls and dissolves, rather than bouncing. A bounce is the
        // default for this component everywhere on the web, it pulls the
        // eye back up on every cycle, and the thing being signalled only
        // ever goes one way. This settles, then drops out of frame.
        const drift = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.5,
          delay: 1.4,
        });

        drift
          .fromTo(
            "[data-cue-chevron]",
            { y: -6, opacity: 0 },
            { y: 0, opacity: 1, duration: durations.base, ease: eases.out.gsap }
          )
          .to("[data-cue-chevron]", {
            y: 10,
            opacity: 0,
            duration: durations.slow,
            ease: eases.inOut.gsap,
          });
      });
    },
    { scope: container }
  );

  return (
    <div
      ref={container}
      data-scroll-cue
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center"
    >
      {/* text-muted, not --edge: this is a mark rather than a hairline,
          and a 1.5px stroke at an edge token's contrast disappears on a
          bright screen. One stroke width, round joins, currentColor —
          the same drawing rules any later icon on this site has to
          follow. */}
      <svg
        data-cue-chevron
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="block h-5 w-5 text-muted"
      >
        <path d="m5 9 7 7 7-7" />
      </svg>
    </div>
  );
}
