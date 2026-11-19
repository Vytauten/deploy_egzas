"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { durations, eases } from "@/lib/motion";

// Soft gradient layers behind the hero that drift subtly toward the
// pointer. Static under prefers-reduced-motion and on touch devices.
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
      className="absolute inset-0 overflow-hidden"
    >
      <div
        data-gradient
        className="absolute -top-[10%] left-[-15%] h-[55%] w-[55%] rounded-full bg-accent/10 blur-3xl"
      />
      <div
        data-gradient
        className="absolute top-[5%] right-[-10%] h-[45%] w-[45%] rounded-full bg-success/10 blur-3xl"
      />
      <div
        data-gradient
        className="absolute bottom-[-15%] left-[25%] h-[50%] w-[50%] rounded-full bg-accent/5 blur-3xl"
      />
    </div>
  );
}
