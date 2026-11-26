"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { attachReveal } from "@/lib/reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Reveals [data-reveal] descendants as they travel through the viewport:
// each rises in from below, holds while it crosses the screen, and lifts
// away as it reaches the header. Scrolling up brings it back.
//
// Under prefers-reduced-motion nothing is hidden and nothing animates.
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
        // Hidden states are applied pre-paint by the tweens, never via
        // CSS, so crawlers and no-JS users always see the full content.
        attachReveal(
          gsap.utils.toArray<HTMLElement>("[data-reveal]", container.current)
        );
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
