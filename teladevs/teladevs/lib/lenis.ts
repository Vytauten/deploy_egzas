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
