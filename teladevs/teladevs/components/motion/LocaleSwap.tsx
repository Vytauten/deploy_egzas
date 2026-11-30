"use client";

import { useEffect } from "react";
import { runLocaleEntrance } from "@/lib/locale-swap";

// Runs the second half of a language switch. Changing locale changes the
// route, so the page unmounts and a fresh one mounts with the new copy —
// this sits in the layout and plays that new copy in, but only when the
// switch is what brought it here. On an ordinary page load it does
// nothing. Renders nothing.
export default function LocaleSwap() {
  useEffect(() => {
    runLocaleEntrance();
  }, []);

  return null;
}
