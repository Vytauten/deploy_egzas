"use client";

import { useEffect, useLayoutEffect } from "react";
import { runLocaleSwap } from "@/lib/locale-swap";

// The second half of a language switch. Changing locale changes the route,
// so the page unmounts and a fresh one mounts carrying the new copy; this
// sits in the layout and puts back the three things that mount discards —
// the theme class on <html>, the scroll offset, and the words themselves —
// then rewrites the copy over what the reader was already looking at. On an
// ordinary page load it does nothing.
//
// A layout effect rather than a plain one, and all three depend on it. It
// runs in the same commit that re-rendered the page but before the browser
// paints, which is the only moment that leaves no visible frame: later, the
// theme has already flashed light and the new language has already shown
// itself. useLayoutEffect does nothing while server rendering, so this
// falls back to useEffect there purely to keep React from warning about it.
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function LocaleSwap() {
  useBeforePaint(() => {
    runLocaleSwap();
  }, []);

  return null;
}
