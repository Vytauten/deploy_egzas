"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { durations, eases } from "@/lib/motion";

// Soft gradient layers behind the home page that drift subtly toward
// the pointer. Static under prefers-reduced-motion and on touch devices.
//
// Fixed to the viewport, not to a section: the blobs are sized in
// percentages, so a viewport-sized box keeps them exactly as they were
// in the full-height hero while the wash carries on down the page.
// Negative z-index puts it under all content but still above the canvas
// background that <body> propagates, so nothing needs a raised z-index.
//
// During the route pan the wash is lifted into its own snapshot layer so it
// holds still instead of sliding with the page. That lift also drops it out
// of the normal paint order, which globals.css puts back with an explicit
// z-index on the group.
//
// The name is set in CSS rather than through React's <ViewTransition>: an
// exiting ancestor boundary swallows a nested one, so React never captured
// this layer separately during the pan. A CSS name does capture it on every
// navigation, so globals.css drops the old layer by default and only lets
// it linger for the pan.
export default function HeroBackground() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover)",
        () => {
          const layers = gsap.utils.toArray<HTMLElement>(
            "[data-gradient]",
            container.current
          );
          const setters = layers.map((el, i) => ({
            x: gsap.quickTo(el, "x", {
              duration: durations.slow,
              ease: eases.out.gsap,
            }),
            y: gsap.quickTo(el, "y", {
              duration: durations.slow,
              ease: eases.out.gsap,
            }),
            // Layers further down the list move more (light parallax).
            depth: (i + 1) * 14,
          }));

          const onMove = (event: PointerEvent) => {
            const nx = (event.clientX / window.innerWidth) * 2 - 1;
            const ny = (event.clientY / window.innerHeight) * 2 - 1;
            for (const setter of setters) {
              setter.x(nx * setter.depth);
              setter.y(ny * setter.depth);
            }
          };

          window.addEventListener("pointermove", onMove, { passive: true });
          return () => window.removeEventListener("pointermove", onMove);
        }
      );
    },
    { scope: container }
  );

  return (
    <div
      ref={container}
      aria-hidden="true"
      style={{ viewTransitionName: "hero-gradient" }}
      className="fixed inset-0 -z-10 overflow-hidden"
    >
      {/* The warm layer used to be bg-success/10. --success is a semantic
          token — it means "this went well" — and borrowing it for scenery
          meant the page wash changed meaning along with the status colour;
          over the near-black dark background it also came out as a green
          cast fighting the blue. --decor-warm is its own decorative tone,
          and the cool/warm pair is what the hero's glass is lit by. */}
      <div
        data-gradient
        className="absolute -top-[10%] left-[-15%] h-[55%] w-[55%] rounded-full bg-[var(--decor-cool)] opacity-10 blur-3xl"
      />
      <div
        data-gradient
        className="absolute top-[5%] right-[-10%] h-[45%] w-[45%] rounded-full bg-[var(--decor-warm)] opacity-10 blur-3xl"
      />
      <div
        data-gradient
        className="absolute bottom-[-15%] left-[25%] h-[50%] w-[50%] rounded-full bg-[var(--decor-cool)] opacity-5 blur-3xl"
      />
    </div>
  );
}
