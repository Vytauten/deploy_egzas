"use client";

import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import {
  durations,
  eases,
  headline as headlineTiming,
  staggers,
} from "@/lib/motion";
import { bindOneLetterWords } from "@/lib/typography";

gsap.registerPlugin(useGSAP, SplitText);

// Whether the hero has already made its entrance in this document.
//
// Hero is keyed on the locale, so a language switch remounts this
// component and React state is gone — but the module is not reloaded, so
// this survives, the same way lib/locale-swap.ts carries its snapshot
// across the switch.
//
// It exists because arriving and changing language are different events
// that were being animated identically. The entrance hides the subline,
// the first-step line and both buttons and brings them back over about a
// second; replayed on a switch that cost 1.1s of blank hero, and worse,
// it ran on top of the terminal rewrite in lib/locale-swap.ts, which had
// just put the old words back and was overwriting them character by
// character — underneath elements held at opacity 0. The effect was
// being computed and never seen. Now the entrance runs once and the
// switch gets its own, shorter move.
let hasEntered = false;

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

        // Read before it is set, and read once. autoSplit re-splits on
        // font load and on resize, calling onSplit again within the same
        // mount; deciding there instead would let a font arriving
        // mid-entrance switch the hero onto the other branch halfway
        // through.
        const isLanguageSwitch = hasEntered;
        hasEntered = true;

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
        // mask: "lines" wraps every line in its own clipping box, so a
        // line rises from behind its own edge instead of fading in. That
        // is the difference between typography arriving and a text effect
        // playing: nothing is ever translucent, the words are simply not
        // there yet. The headline is three short sentences and now lands
        // as three, where 28 separate characters fading up was the shape
        // every SplitText demo has.
        //
        // chars are split as well, and only the language switch uses
        // them — see the branch in onSplit.
        SplitText.create(headline, {
          type: "lines,chars",
          mask: "lines",
          linesClass: "hero-line",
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
            const tl = gsap.timeline({ defaults: { ease: eases.out.gsap } });

            // Changing language is not arriving, so it does not get the
            // arrival. Everything else on the page is being overwritten
            // character by character across localeRewrite.sweep, and the
            // headline sweeps left to right in step with it, so the whole
            // viewport changes language as one gesture instead of two
            // competing ones.
            //
            // Nothing is hidden here on purpose. The subline, the
            // first-step line and the buttons are already being rewritten
            // in place by lib/locale-swap.ts; holding them at opacity 0
            // was what threw that effect away.
            if (isLanguageSwitch) {
              tl.from(self.chars, {
                autoAlpha: 0,
                duration: headlineTiming.swap,
                stagger: staggers.chars,
              });
              return tl;
            }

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

            // No autoAlpha on the lines: the mask does the concealing, and
            // fading as well would put the text effect back on top of the
            // reveal that replaced it.
            tl.from(self.lines, {
              yPercent: 100,
              duration: headlineTiming.enter,
              stagger: staggers.lines,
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
