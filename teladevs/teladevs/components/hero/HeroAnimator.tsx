"use client";

import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { durations, eases, staggers } from "@/lib/motion";

gsap.registerPlugin(useGSAP, SplitText);

export default function HeroAnimator({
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
        const headline =
          container.current?.querySelector<HTMLElement>("[data-hero-headline]");
        if (!headline) return;

        const eyebrow = container.current!.querySelector<HTMLElement>(
          '[data-hero="eyebrow"]'
        );
        const rest = gsap.utils
          .toArray<HTMLElement>("[data-hero]", container.current)
          .filter((el) => el.dataset.hero !== "eyebrow");
        const floats = gsap.utils.toArray<HTMLElement>(
          "[data-float]",
          container.current
        );

        // Initial states are set here (pre-paint), not via CSS classes,
        // so crawlers and no-JS users always see the full content.
        gsap.set([eyebrow, ...rest], { autoAlpha: 0, y: 24 });

        // autoSplit re-splits on font load/resize; the timeline returned
        // from onSplit is reverted and rebuilt automatically each time.
        SplitText.create(headline, {
          type: "words,chars",
          aria: "auto",
          autoSplit: true,
          onSplit: (self) => {
            const tl = gsap.timeline({ defaults: { ease: eases.out.gsap } });

            tl.to(eyebrow, { autoAlpha: 1, y: 0, duration: durations.fast })
              .from(
                self.chars,
                {
                  autoAlpha: 0,
                  yPercent: 60,
                  duration: durations.base,
                  stagger: staggers.chars,
                },
                "<0.1"
              )
              .to(
                rest,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: durations.base,
                  stagger: staggers.items,
                },
                "-=0.35"
              );

            return tl;
          },
        });

        // Ambient drift of the visual's shapes, after everything is in.
        floats.forEach((el, i) => {
          gsap.to(el, {
            y: 8 + i * 3,
            duration: durations.slow * (3 + i),
            ease: eases.ambient.gsap,
            delay: 1.2,
            repeat: -1,
            yoyo: true,
          });
        });
      });

      // Under (prefers-reduced-motion: reduce) no tweens run — the
      // server-rendered content simply stays fully visible.
    },
    { scope: container }
  );

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}
