"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { captureLocaleSwap } from "@/lib/locale-swap";
import { durations, eases } from "@/lib/motion";

export default function LocaleSwitcher({
  onSwitch,
  // Which copy of the switcher this is. The nav renders one and the
  // mobile menu another, and on a phone with the menu open both are
  // mounted at once — a layoutId shared between them would be read as
  // one element in two places, and the pill would fly across the screen
  // to the switcher nobody can see. Given per call site rather than from
  // useId() so it survives the remount a language switch causes: the
  // animation depends on motion finding the same id on the way back.
  scope = "nav",
}: {
  onSwitch?: () => void;
  scope?: string;
}) {
  const t = useTranslations("nav");
  const activeLocale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  function switchTo(locale: Locale) {
    if (locale === activeLocale) return;

    // The words on screen are recorded before anything moves; the new
    // page puts them back and rewrites them in place. Closing the mobile
    // menu comes after the snapshot, so what is recorded is what the
    // reader was actually looking at when they clicked.
    captureLocaleSwap();
    onSwitch?.();

    // Same pathname, different locale — the proxy persists the choice in
    // the NEXT_LOCALE cookie. `scroll: false` leaves the reader where they
    // were: changing language is not arriving at a new page to read from
    // the top, and the rewrite happens around them.
    router.replace(pathname, { locale, scroll: false });
  }

  return (
    <div
      role="group"
      aria-label={t("langSwitch")}
      className="inline-flex items-center rounded-full border border-border p-0.5 text-xs font-medium cursor-pointer"
    >
      {routing.locales.map((locale) => {
        const isShown = locale === activeLocale;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => switchTo(locale)}
            aria-current={locale === activeLocale ? "true" : undefined}
            className="relative cursor-pointer rounded-full px-2.5 py-1.5 uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {/* One element shared between the two buttons, so it travels
                between them instead of one fading out while the other
                fades in. layoutId is what makes that a single continuous
                move; the pill used to be a background colour on whichever
                button was active, which can only ever cut. */}
            {isShown && (
              <motion.span
                layoutId={`locale-pill-${scope}`}
                className="absolute inset-0 bg-foreground"
                // In style rather than as a class so motion can correct it
                // frame by frame: a layout animation scales the box, and a
                // radius it does not know about is scaled with it, which
                // bulges the pill on the way across.
                style={{ borderRadius: 9999 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: durations.fast, ease: eases.out.fm }
                }
              />
            )}
            {/* Above the pill, and carrying the colour change itself: the
                label has to invert as the pill arrives under it. */}
            <span
              className={`relative z-10 transition-colors ${
                isShown ? "text-background" : "text-muted hover:text-foreground"
              }`}
            >
              {locale}
            </span>
          </button>
        );
      })}
    </div>
  );
}
