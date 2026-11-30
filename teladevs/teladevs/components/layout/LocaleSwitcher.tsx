"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { captureLocaleSwap } from "@/lib/locale-swap";

export default function LocaleSwitcher({
  onSwitch,
}: {
  onSwitch?: () => void;
}) {
  const t = useTranslations("nav");
  const activeLocale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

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
        const isActive = locale === activeLocale;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => switchTo(locale)}
            aria-current={isActive ? "true" : undefined}
            className={` cursor-pointer rounded-full px-2.5 py-1.5 uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              isActive
                ? "bg-foreground text-background"
                : "text-muted hover:text-foreground"
            }`}
          >
            {locale}
          </button>
        );
      })}
    </div>
  );
}
