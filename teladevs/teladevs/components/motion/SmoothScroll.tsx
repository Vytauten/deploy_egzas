"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "@/i18n/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { smoothScroll } from "@/lib/motion";
import { registerLenis } from "@/lib/lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

// Inertial scrolling, driven from GSAP's ticker so Lenis and ScrollTrigger
// share one rAF loop instead of competing for frames.
//
// It never starts under prefers-reduced-motion: taking over the scroll is
// exactly the kind of motion that setting asks us to drop, and leaving it
// uninitialised means the browser's own scrolling is untouched rather than
// emulated. Renders nothing.
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      lerp: smoothScroll.lerp,
      wheelMultiplier: smoothScroll.wheelMultiplier,
      touchMultiplier: smoothScroll.touchMultiplier,
    });
    lenisRef.current = lenis;
    // Lets the header's logo send the page back to the top.
    registerLenis(lenis);

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    // Lag smoothing freezes the ticker's clock after a slow frame, which
    // would strand Lenis mid-glide. Off while Lenis owns the scroll.
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
      registerLenis(null);
    };
  }, []);

  // Client navigations change the route without a document load, so the
  // carried-over scroll offset has to be reset by hand.
  //
  // A language switch is the exception: the reader keeps their place. The
  // pathname here is the locale-less one, so a switch leaves it unchanged
  // and comparing against the previous value is what distinguishes the two
  // cases — a real navigation changes it, a language switch does not.
  //
  // Comparing values rather than counting runs matters more than it looks.
  // A switch remounts this component, and React's development double-invoke
  // runs the effect twice on mount, so a "skip the first run" flag is spent
  // by the first invocation and the second one resets the scroll anyway.
  // An unchanged pathname is skipped however many times it arrives.
  const lastRoute = useRef<string | null>(null);
  useEffect(() => {
    const previous = lastRoute.current;
    lastRoute.current = pathname;
    if (previous === null || previous === pathname) return;
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
