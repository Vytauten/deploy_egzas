"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { durations, eases, reveal, staggers } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Reveals [data-reveal] descendants with a quiet fade + rise as they
// enter the viewport. Elements entering together are staggered. Under
// prefers-reduced-motion nothing is hidden or animated.
export default function ScrollReveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>(
          "[data-reveal]",
          container.current
        );
        if (items.length === 0) return;

        // Hidden states are applied pre-paint here, never via CSS, so
        // crawlers and no-JS users always see the full content.
        gsap.set(items, { autoAlpha: 0, y: reveal.distance });

        ScrollTrigger.batch(items, {
          start: reveal.start,
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: durations.base,
              ease: eases.out.gsap,
              stagger: staggers.items,
            }),
        });
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}
