import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { type Locale } from "@/i18n/routing";

// Production origin. teladevs.lt is canonical (confirmed 2026-11-19): the
// audience is Lithuanian local businesses, where the .lt ccTLD is the stronger
// local signal. teladevs.com is also owned and should 301 here at the server.
export const SITE_URL = "https://teladevs.lt";

// Canonical + hreflang alternates for a route, lt as x-default.
export function localeAlternates(
  locale: Locale,
  href: string
): Pick<Metadata, "metadataBase" | "alternates"> {
  const pathnameFor = (l: Locale) => getPathname({ locale: l, href });

  return {
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: pathnameFor(locale),
      languages: {
        lt: pathnameFor("lt"),
        en: pathnameFor("en"),
        "x-default": pathnameFor("lt"),
      },
    },
  };
}
