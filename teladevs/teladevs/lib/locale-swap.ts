import gsap from "gsap";
import { eases, localeSwap } from "@/lib/motion";

// The copy itself, not the boxes holding it: moving the words is what
// reads as the language being replaced, where moving containers would
// read as the layout being rebuilt. Scoped to <main>, so the header stays
// the fixed frame it is during a route pan.
const COPY = "main :is(h1, h2, h3, h4, p, li, a, button, img)";

// The hero runs its own staggered reveal whenever the locale changes —
// HeroAnimator is keyed on it — so on the way in its elements are left to
// it rather than animated a second time on top.
const HERO = "[data-hero], [data-hero-headline]";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function onScreen(el: Element) {
  const box = el.getBoundingClientRect();
  return (
    box.bottom > 0 &&
    box.top < window.innerHeight &&
    box.width > 0 &&
    box.height > 0
  );
}

function targets({ keepHero }: { keepHero: boolean }) {
  let found = Array.from(document.querySelectorAll<HTMLElement>(COPY)).filter(
    onScreen,
  );
  if (keepHero) {
    found = found.filter((el) => !el.closest(HERO));
  }
  // A card's link wraps its own image and heading, so without this the
  // nested ones would be faded twice over and end up darker than the rest.
  return found.filter(
    (el) => !found.some((other) => other !== el && other.contains(el)),
  );
}

// Set on the way out, read on the way in. A locale switch is a client
// navigation, so this module is still here when the new page mounts.
let pendingEntrance = false;

export function runLocaleExit(switchLocale: () => void) {
  if (prefersReducedMotion()) {
    switchLocale();
    return;
  }

  const copy = targets({ keepHero: false });
  pendingEntrance = true;

  if (copy.length === 0) {
    switchLocale();
    return;
  }

  const { duration, amount, shift } = localeSwap.out;
  gsap.to(copy, {
    autoAlpha: 0,
    y: shift,
    duration,
    ease: eases.out.gsap,
    stagger: { amount },
    onComplete: switchLocale,
  });
}

export function runLocaleEntrance() {
  if (!pendingEntrance) return;
  pendingEntrance = false;
  if (prefersReducedMotion()) return;

  const copy = targets({ keepHero: true });
  if (copy.length === 0) return;

  const { duration, amount, shift } = localeSwap.in;
  gsap.fromTo(
    copy,
    { autoAlpha: 0, y: shift },
    {
      autoAlpha: 1,
      y: 0,
      duration,
      ease: eases.out.gsap,
      stagger: { amount },
      // Hands the elements back with no inline styles, so hover states and
      // the scroll reveal behave exactly as they would on a fresh load.
      clearProps: "all",
    },
  );
}
