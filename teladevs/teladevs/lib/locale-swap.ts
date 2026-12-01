import gsap from "gsap";
import { localeRewrite } from "@/lib/motion";
import { syncLenisScroll } from "@/lib/lenis";

// A language switch is a route change, so the new page arrives already
// carrying the new copy. The trick is to put the old words back before the
// browser paints it, then overwrite each line in place — left to right,
// behind a block cursor — so the reader watches the page rewrite itself
// rather than seeing it replaced.
//
// The switch keeps the same document, so this module's state survives it.
// What it does not keep is the DOM: React detaches the content and
// re-inserts it, which is why the scroll offset has to be carried across
// by hand rather than simply left alone.

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT"]);

// SplitText shatters the hero headline into per-character spans, re-splits
// it whenever a font loads, and replays its own reveal every time the
// locale changes — HeroAnimator is keyed on it. Its text nodes are neither
// stable enough to pair up nor ours to write, so the headline is left to
// the animation that already owns it.
const SPLIT_OWNED = "[data-hero-headline]";

type Snapshot = {
  // Null under prefers-reduced-motion: the copy is left to swap outright.
  // The rest of the snapshot still applies — carrying the theme and the
  // scroll across is correcting a glitch, not playing an animation.
  copy: Map<string, string> | null;
  scroll: number;
  rootClasses: string[];
  colorScheme: string;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Where a text node sits in the tree, rather than what number it is in the
// document. Pairing by document order is the obvious approach and the
// reason this needs saying: one headline with a different character count
// between the two languages would shift every node after it by one, and a
// line given the wrong string stays wrong — there is no later frame that
// corrects it. A path key simply fails to match instead, and an unmatched
// line keeps the correct new text.
//
// Each step counts only same-tag siblings, and the leaf counts only text
// nodes. Counting every sibling looks equivalent and is not: Next.js
// re-inserts its bootstrap scripts ahead of the content on a client
// navigation, which moves <header> from the third child of <body> to the
// seventeenth and breaks every key built the plain way.
function tagIndex(el: Element) {
  let index = 0;
  for (
    let sib = el.previousElementSibling;
    sib;
    sib = sib.previousElementSibling
  ) {
    if (sib.tagName === el.tagName) index++;
  }
  return index;
}

function textIndex(node: Text) {
  let index = 0;
  for (let sib = node.previousSibling; sib; sib = sib.previousSibling) {
    if (sib.nodeType === Node.TEXT_NODE) index++;
  }
  return index;
}

function keyOf(node: Text): string | null {
  const parent = node.parentElement;
  if (!parent) return null;

  const parts: string[] = [];
  let el: HTMLElement | null = parent;
  while (el && el !== document.body) {
    parts.push(el.tagName + ":" + tagIndex(el));
    el = el.parentElement;
  }

  return parts.reverse().join("/") + "#" + textIndex(node);
}

function copyNodes(): Text[] {
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        if (!node.nodeValue?.trim()) return NodeFilter.FILTER_REJECT;
        const parent = (node as Text).parentElement;
        if (!parent || SKIP_TAGS.has(parent.tagName)) {
          return NodeFilter.FILTER_REJECT;
        }
        if (parent.closest(SPLIT_OWNED)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    },
  );

  const found: Text[] = [];
  let node: Node | null;
  while ((node = walker.nextNode())) found.push(node as Text);
  return found;
}

function topOf(node: Text) {
  return node.parentElement?.getBoundingClientRect().top ?? 0;
}

function onScreen(node: Text) {
  const box = node.parentElement?.getBoundingClientRect();
  if (!box) return false;
  return (
    box.bottom > 0 &&
    box.top < window.innerHeight &&
    box.width > 0 &&
    box.height > 0
  );
}

// Written on the way out, read on the way in.
let pending: Snapshot | null = null;

function visibleCopy() {
  const copy = new Map<string, string>();
  for (const node of copyNodes()) {
    if (!onScreen(node)) continue;
    const key = keyOf(node);
    if (key) copy.set(key, node.nodeValue ?? "");
  }
  return copy;
}

// Records the words the reader can actually see at the moment they click,
// where the page was standing, and the state on <html> that no component
// owns. Offscreen lines are left out on purpose: they would be rewritten
// where nobody is looking, and on a long page they are most of the copy.
export function captureLocaleSwap() {
  const root = document.documentElement;

  pending = {
    copy: prefersReducedMotion() ? null : visibleCopy(),
    scroll: window.scrollY,
    rootClasses: root.className.split(/\s+/).filter(Boolean),
    colorScheme: root.style.colorScheme,
  };
}

export function runLocaleSwap() {
  const snapshot = pending;
  pending = null;
  if (!snapshot) return;

  // The dark class is put on <html> imperatively by next-themes, while the
  // layout renders that same element with a className of its own. A
  // language switch re-renders it, React writes its className over the top,
  // and the class is gone until next-themes puts it back on its own effect
  // a frame later — one painted frame of the light background, which is the
  // white flash. Restoring here lands inside the same commit, before the
  // browser paints, so that frame never exists.
  //
  // Only classes that went missing are added back, never any removed, so
  // whatever React meant to render still stands. Lenis marks the same
  // element, and gets the same treatment for free.
  //
  // The class restore is load-bearing in the EN -> LT direction in
  // particular, so it is not safe to drop as a belt-and-braces measure.
  // Lithuanian is unprefixed, so /en -> / is rewritten to /lt, which the
  // client router cannot match against the mounted tree: it re-renders from
  // the root layout upward, taking <html> with it. That is also the switch
  // that logs React's "encountered a script tag while rendering" warning,
  // because next-themes' inline script is re-created in the same pass; the
  // warning is dev-only and harmless, and the flash it hints at is what
  // this loop prevents. Measured over 180 frames in both themes, the
  // background holds a single colour across the switch. Remove the loop and
  // the white frame returns.
  const root = document.documentElement;
  for (const name of snapshot.rootClasses) {
    if (!root.classList.contains(name)) root.classList.add(name);
  }
  if (snapshot.colorScheme && !root.style.colorScheme) {
    root.style.colorScheme = snapshot.colorScheme;
  }

  // The reader's place comes back next, because everything below measures
  // against the viewport. Passing `scroll: false` to the router is not
  // enough on its own: the content is detached and re-inserted, so the
  // browser has nothing to hold the offset against and drops it to zero —
  // nothing scrolled, so there was no scrolling to suppress.
  if (snapshot.scroll > 0) {
    window.scrollTo(0, snapshot.scroll);
    // Lenis, if it survived the switch, is still holding its own idea of
    // where the page is and would glide back to it within a frame or two.
    syncLenisScroll(snapshot.scroll);
  }

  // Everything above corrects what the switch disturbed, and happens under
  // prefers-reduced-motion too. Only the rewrite itself is motion.
  if (!snapshot.copy?.size) return;

  const lines = [];
  for (const node of copyNodes()) {
    const key = keyOf(node);
    if (!key) continue;

    const from = snapshot.copy.get(key);
    const to = node.nodeValue ?? "";
    // No match means the tree moved under us; an identical string has
    // nothing to rewrite. Either way the new text is already correct, so
    // leaving it alone is the right answer rather than a fallback.
    if (from === undefined || from === to) continue;

    lines.push({ node, from, to, top: topOf(node) });
  }
  if (lines.length === 0) return;

  // Before the paint: the old words go back, so the rewrite is what
  // reveals the new language instead of trailing a flash of it.
  for (const line of lines) line.node.nodeValue = line.from;

  // Top to bottom, so the rewrite sweeps down the screen the way a
  // terminal redraws. The sweep is spread over a fixed span rather than
  // per line, so a page of thirty lines takes no longer than one of five.
  lines.sort((a, b) => a.top - b.top);

  const { speed, minDuration, maxDuration, sweep, cursor } = localeRewrite;
  const last = lines.length - 1;

  lines.forEach((line, i) => {
    const steps = Math.max(line.from.length, line.to.length);
    const head = { at: 0 };

    gsap.to(head, {
      at: steps,
      duration: gsap.utils.clamp(minDuration, maxDuration, steps / speed),
      ease: "none",
      delay: last === 0 ? 0 : (i / last) * sweep,
      onUpdate() {
        const at = Math.round(head.at);
        // New language to the left of the write head, whatever has yet to
        // be overwritten to the right: the line is replaced in place
        // rather than cleared and retyped into an empty gap.
        line.node.nodeValue =
          line.to.slice(0, at) + cursor + line.from.slice(at);
      },
      onComplete() {
        // Only ever nodeValue, never a style: the lines are handed back
        // exactly as a fresh load would render them, so hover states and
        // the scroll reveals are untouched.
        line.node.nodeValue = line.to;
      },
    });
  });
}
