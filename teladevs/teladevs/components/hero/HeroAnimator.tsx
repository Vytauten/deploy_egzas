"use client";

import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { durations, eases, staggers } from "@/lib/motion";
import { bindOneLetterWords } from "@/lib/typography";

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
        const headline = container.current?.querySelector<HTMLElement>(
          "[data-hero-headline]",
        );
        if (!headline) return;

        const rest = gsap.utils.toArray<HTMLElement>(
          "[data-hero]",
          container.current,
        );
        const floats = gsap.utils.toArray<HTMLElement>(
          "[data-float]",
          container.current,
        );

        // autoSplit re-splits on font load/resize; the timeline returned
        // from onSplit is reverted and rebuilt automatically each time.
        SplitText.create(headline, {
          type: "words,chars",
          aria: "auto",
          autoSplit: true,
          // Re-binds the one-letter words, because SplitText unbinds them.
          // With reduceWhiteSpace on — the default — it runs every text
          // node through `replace(/\s+/g, " ")` (SplitText.js:87), and
          // JavaScript's \s includes U+00A0, so the non-breaking spaces
          // HeroHeadline rendered are collapsed into ordinary ones and
          // "I" is free to end a line again. prepareText is the hook that
          // runs immediately after that collapse, so binding here is the
          // last word on the text and survives every autoSplit re-split
          // on font load and resize.
          //
          // The alternative, reduceWhiteSpace: false, would preserve the
          // character but also stop collapsing real whitespace, turning
          // any double space or newline in a future headline into empty
          // word elements. This changes nothing but the one character.
          prepareText: bindOneLetterWords,
          onSplit: (self) => {
            // Hiding the subline, chips and buttons happens HERE, inside
            // onSplit, and the placement is the whole point. Run before
            // the split, as it was, and a SplitText throw — a font edge
            // case, a locale remount landing badly — leaves all of them
            // at autoAlpha 0 with nothing left to restore them. The page
            // keeps a plausible headline and silently loses both calls to
            // action, so it does not look broken to anyone. Inside, a
            // throw means they were never hidden and the server-rendered
            // content simply stands.
            //
            // Set here rather than in CSS so crawlers and no-JS visitors
            // always get the full content.
            gsap.set(rest, { autoAlpha: 0, y: 24 });

            const tl = gsap.timeline({ defaults: { ease: eases.out.gsap } });

            tl.from(self.chars, {
              autoAlpha: 0,
              yPercent: 60,
              duration: durations.base,
              stagger: staggers.chars,
            }).to(
              rest,
              {
                autoAlpha: 1,
                y: 0,
                duration: durations.base,
                stagger: staggers.items,
              },
              // An absolute position, not an offset from the headline's
              // end. The two languages differ in length, so an offset
              // made the buttons arrive at a different time in Lithuanian
              // than in English; this starts them at 0.3s in both. They
              // used to wait on the full char stagger and appear around
              // 1.3s, by which point a visitor on mobile data has already
              // decided whether the page is empty.
              0.3,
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
    { scope: container },
  );

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}
