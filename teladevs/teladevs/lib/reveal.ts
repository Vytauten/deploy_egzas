import gsap from "gsap";
import { reveal } from "@/lib/motion";

// Three states: waiting below, resting, and gone upward.
const hidden = { autoAlpha: 0, y: reveal.distance };
const shown = { autoAlpha: 1, y: 0 };
const gone = { autoAlpha: 0, y: -reveal.distance };

// Reversible scroll reveal. An element rises into place as it enters from
// below and lifts away as its last edge reaches the header. Both halves
// are scrubbed to the scroll position rather than fired once, so scrolling
// up runs them backwards and the element comes back.
//
// The two tweens write the same properties, so the exit carries
// `immediateRender: false`. Without it GSAP would stamp the exit's own
// start values onto the element immediately, overriding an entrance that
// is still in progress.
export function attachReveal(elements: HTMLElement[]) {
  elements.forEach((element) => {
    gsap.fromTo(
      element,
      { ...hidden },
      {
        ...shown,
        // Linear: the scrub supplies the smoothing, an ease on top of it
        // would fight the reader's own scroll speed.
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: reveal.start,
          end: reveal.settle,
          scrub: reveal.scrub,
        },
      }
    );

    gsap.fromTo(
      element,
      { ...shown },
      {
        ...gone,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: element,
          start: reveal.exitStart,
          end: reveal.exitEnd,
          scrub: reveal.scrub,
        },
      }
    );
  });
}
