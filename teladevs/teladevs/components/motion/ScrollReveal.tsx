"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { clip, durations, eases, reveal, staggers } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Reveals descendants as they enter the viewport, in two flavours:
//
//   [data-reveal]  a quiet fade + rise, for text and small parts.
//   [data-clip]    a clip-path wipe that uncovers the block bottom-to-top,
//                  for media-led blocks. Only the paint changes, so a tall
//                  image never shifts its neighbours while it arrives.
//
// Elements entering together are staggered. Under prefers-reduced-motion
// nothing is hidden and nothing animates.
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
        const clips = gsap.utils.toArray<HTMLElement>(
          "[data-clip]",
          container.current
        );

        // Hidden states are applied pre-paint here, never via CSS, so
        // crawlers and no-JS users always see the full content.
        if (items.length > 0) {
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
        }

        if (clips.length > 0) {
          gsap.set(clips, { clipPath: clip.hidden });

          ScrollTrigger.batch(clips, {
            start: reveal.start,
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                clipPath: clip.shown,
                duration: durations.wipe,
                ease: eases.quart.gsap,
                stagger: staggers.items,
                // Leaving an inset() on the element would make it a
                // containing block forever, trapping sticky descendants.
                clearProps: "clipPath",
              }),
          });
        }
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
