"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PAN_UP } from "@/components/motion/PanTransition";

// What a visitor sees when a page throws. Without this file they get
// Next's own error screen: English, unstyled, and with no way back.
//
// It sits inside [locale], so it renders within the locale layout and
// arrives with the nav, the footer, the theme and the right language —
// the same reasoning as not-found.tsx, and deliberately the same shape,
// so the two pages read as one family rather than two accidents.
//
// Error boundaries must be Client Components, hence useTranslations
// rather than getTranslations.
export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  // Next 16.2 introduced unstable_retry and now recommends it over
  // reset(): reset only re-renders the boundary's children, while retry
  // re-fetches them, which is what a failed server render needs.
  unstable_retry: () => void;
}) {
  const t = useTranslations("error");
  const tNav = useTranslations("nav");

  return (
    <main className="relative flex flex-1 flex-col justify-center px-4 py-28 sm:px-6 sm:py-36">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-mono text-sm tracking-widest text-muted">
          {t("eyebrow")}
        </p>

        <h1 className="font-display mt-4 max-w-[14ch] text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
          {t("title")}
        </h1>

        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted">
          {t("body")}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="raise rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background hover:bg-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t("retry")}
          </button>
          {/* border-edge, not border-border: --border is a separator at
              1.2:1 and too faint to carry a control's shape. Same call as
              the 404 and the hero's second button. */}
          <Link
            href="/contact"
            transitionTypes={[PAN_UP]}
            className="raise rounded-full border border-edge bg-surface px-6 py-3 text-sm font-medium hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {tNav("contact")}
          </Link>
        </div>

        {/* The digest, when Next provides one. It is the only handle a
            visitor can quote on the phone that maps to anything in the
            server log — worth showing on a site whose whole promise is
            that you reach the person who built it. Never the error
            message itself: that can carry internals. */}
        {error.digest && (
          <p className="mt-10 font-mono text-xs text-muted">
            {t("reference")}: {error.digest}
          </p>
        )}
      </div>
    </main>
  );
}
