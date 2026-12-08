"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { durations, eases } from "@/lib/motion";
import { panTypesBetween } from "@/components/motion/PanTransition";
import { useConsent } from "@/components/consent/ConsentProvider";

// The cookie choice. Shown when no decision is on record, and again when
// the footer's control reopens it.
//
// Accept and Reject are given the *same* styling, deliberately. The
// site's other button pairs use the primary/secondary treatment from
// app/[locale]/error.tsx, and that would have been the consistent
// choice here — but a prominent "accept" beside a faint "reject" is the
// specific pattern the EDPB and VDAI treat as invalidating consent,
// because it stops the choice being freely given. Compliance wins over
// the house style on this one component.
//
// It is also not a modal: no focus trap, no backdrop, no "accept to
// continue". The site stays readable and usable with the banner up,
// which is both the law's expectation and the honest reading of a
// visitor who ignores it.
export default function CookieBanner() {
  const t = useTranslations("consent");
  const { bannerOpen, accept, reject } = useConsent();
  const reduceMotion = useReducedMotion();
  // The banner rides on every page, so where this link travels from
  // depends on where the visitor happens to be — the same call the
  // header makes.
  const pathname = usePathname();

  // Identical for both choices — see the note above.
  const choiceClass =
    "raise rounded-full border border-edge bg-surface px-5 py-2.5 text-sm font-medium transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <AnimatePresence>
      {bannerOpen && (
        <motion.section
          // A region rather than a dialog: role="dialog" would promise
          // modal focus management that this does not and should not
          // do. Focus is never moved here either — stealing it from
          // whatever the visitor was reading is hostile, and they reach
          // the buttons early anyway because this is mounted ahead of
          // the nav in the layout.
          role="region"
          aria-label={t("bannerLabel")}
          // z-30 keeps it above the page but below the mobile menu
          // (overlay z-40, panel z-50), so an open menu is never
          // covered by it.
          //
          // Bottom *right* on desktop, measured rather than chosen: at
          // bottom-left it landed squarely on the hero's "Get in touch"
          // button, and because .sheet is semi-transparent the two read
          // through each other. The hero is left-aligned on every
          // breakpoint, so the right edge is the one place a fixed
          // panel does not cover the page's primary call to action.
          // Solid --surface rather than the .sheet glass used elsewhere.
          // .sheet is translucent and leans on backdrop-filter to stay
          // legible; on this site it is only ever used decoratively, in
          // the hero's stacked cards, never under body text sitting over
          // arbitrary page content. A consent notice has to be readable
          // even where backdrop-filter is unsupported or switched off,
          // and when it is not, the text behind shows straight through
          // the copy. --surface is opaque in both themes (#ffffff and
          // #14171c), so this cannot happen.
          className="fixed inset-x-4 bottom-4 z-30 rounded-2xl border border-border bg-surface p-5 shadow-xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-md"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{
            duration: reduceMotion ? 0 : durations.base,
            ease: eases.out.fm,
          }}
        >
          <h2 className="text-sm font-semibold tracking-tight">{t("title")}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{t("body")}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" onClick={accept} className={choiceClass}>
              {t("accept")}
            </button>
            <button type="button" onClick={reject} className={choiceClass}>
              {t("reject")}
            </button>
            <Link
              href="/cookies"
              transitionTypes={panTypesBetween(pathname, "/cookies")}
              className="ml-auto rounded-sm text-sm text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {t("more")}
            </Link>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
