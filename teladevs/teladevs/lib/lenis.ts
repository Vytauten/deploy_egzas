import type Lenis from "lenis";

// There is exactly one Lenis instance on the page, created and owned by
// <SmoothScroll />. Registering it here lets anything that needs to drive
// the scroll reach it without threading a provider through the whole tree.
let instance: Lenis | null = null;

export function registerLenis(next: Lenis | null) {
  instance = next;
}

// Returns to the top of the page the same way the reader's own scrolling
// behaves. Lenis is deliberately never started under prefers-reduced-motion,
// so its absence is the signal to jump rather than glide — not something to
// work around.
export function scrollToTop() {
  if (instance) {
    instance.scrollTo(0);
    return;
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}

// Puts Lenis where a caller says the page already is, without animating.
// A language switch re-inserts the whole page under it: the native offset
// is restored by hand, and this stops Lenis gliding back to the position
// it still believes it is at. Does nothing under prefers-reduced-motion,
// where Lenis is deliberately never started and the native scroll stands
// on its own.
export function syncLenisScroll(y: number) {
  instance?.scrollTo(y, { immediate: true, force: true });
}
