import { themeFadeMs } from "@/lib/motion";

// Marks the document while the palette is changing, which is what turns
// the colour transition in globals.css on. It is switched off again a
// moment later so the transition covers the theme switch and nothing
// else: left on, it would slow every hover to the same beat.
//
// Nothing here checks prefers-reduced-motion. The CSS does, so under that
// setting the attribute is simply inert, and there is one place to look
// for the answer rather than two that could drift apart.
let timer: number | undefined;

export function startThemeFade() {
  const root = document.documentElement;
  root.dataset.themeFading = "";

  window.clearTimeout(timer);
  // Outlasts the fade slightly, so nothing is cut off mid-interpolation.
  timer = window.setTimeout(() => {
    delete root.dataset.themeFading;
  }, themeFadeMs + 100);
}
