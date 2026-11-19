"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useTranslations } from "next-intl";
import { durations, eases, reveal, staggers } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Order is the content here: the spine draws downward as the reader
// descends, so the sequence enacts the process it describes.
const STAGE_IDS = ["call", "design", "build", "launch", "after"] as const;

export default function ProcessStages() {
  const container = useRef<HTMLOListElement>(null);
  const t = useTranslations("about");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stages = gsap.utils.toArray<HTMLElement>(
          "[data-stage]",
          container.current
        );
        const segments = gsap.utils.toArray<HTMLElement>(
          "[data-spine]",
          container.current
        );
        if (stages.length === 0) return;

        // Hidden states are set pre-paint here, never in CSS, so the
        // content is whole for crawlers and with JavaScript disabled.
        gsap.set(stages, { autoAlpha: 0, y: reveal.distance });

        // One connector per gap, each filling as the reader passes it:
        // the spine draws downward and stops at the final marker.
        segments.forEach((segment) => {
          gsap.fromTo(
            segment,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: segment,
                start: "top 80%",
                end: "bottom 65%",
                scrub: 0.6,
              },
            }
          );
        });

        ScrollTrigger.batch(stages, {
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
    <ol ref={container} className="relative mx-auto mt-16 max-w-3xl sm:mt-24">
      {STAGE_IDS.map((id, index) => (
        <li key={id} data-stage className="relative pb-12 pl-14 last:pb-0">
          {index < STAGE_IDS.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute top-9 bottom-0 left-4 w-px -translate-x-1/2 bg-border"
            >
              <span
                data-spine
                className="block h-full w-full origin-top bg-foreground"
              />
            </span>
          )}
          <span className="absolute top-0 left-0 flex size-8 items-center justify-center rounded-full border border-border bg-background text-sm text-muted">
            <span aria-hidden="true">{index + 1}</span>
            <span className="sr-only">
              {t("stageLabel", { number: index + 1 })}
            </span>
          </span>
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {t(`stages.${id}.title`)}
          </h2>
          <p className="mt-2 max-w-prose leading-relaxed text-muted">
            {t(`stages.${id}.body`)}
          </p>
        </li>
      ))}
    </ol>
  );
}
