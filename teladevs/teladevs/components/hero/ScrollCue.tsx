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
// it told you to scroll and then refused to be touched. The words are
// gone and the moving hairline stays, so the cue now suggests rather
// than instructs — and with no text left it is purely decorative, hence
// aria-hidden on the whole thing.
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

        // A travelling fill inside the hairline, rather than a bouncing
        // arrow: it reads as direction without drawing attention.
        gsap.fromTo(
          "[data-cue-fill]",
          { yPercent: -100 },
          {
            yPercent: 200,
            duration: durations.slow * 2,
            ease: "none",
            repeat: -1,
            delay: 1.4,
          }
        );
      });
    },
    { scope: container }
  );

  // Only shown where the hero is two-column and the foot of the section
  // is genuinely empty. Below lg the visual fills that space, and a
  // stacked hero already reads as "there is more below".
  return (
    <div
      ref={container}
      data-scroll-cue
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-3"
    >
      {/* The track was --border, 1.2:1 against the page and effectively
          invisible, so the travelling fill had nothing to travel in and
          read as a stray tick floating under the words. --edge gives it
          a line to move along. */}
      <span
        aria-hidden="true"
        className="relative block h-8 w-px overflow-hidden bg-edge"
      >
        <span data-cue-fill className="absolute inset-x-0 h-1/2 bg-foreground" />
      </span>
    </div>
  );
}
