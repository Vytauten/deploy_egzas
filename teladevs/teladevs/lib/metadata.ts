import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { type Locale } from "@/i18n/routing";

// Production origin, and the only place it is written down: robots.ts and
// sitemap.ts both build their absolute URLs from this, and the layout sets
// metadataBase from it, so every canonical, hreflang alternate and Open Graph
// URL on the site follows this one constant.
//
// teladev.lt is canonical (owner, 2026-12-09). It replaced teladevs.lt, which
// held the role from 2026-11-19 until the shorter domain was bought; the
// reason for a .lt is unchanged — the audience is Lithuanian local businesses,
// where the ccTLD is the stronger local signal — and the origin now matches
// the wordmark and the mailbox too. teladevs.lt and teladevs.com are both
// still owned and must 301 here at the server.
export const SITE_URL = "https://teladev.lt";

// Open Graph wants a language_TERRITORY pair, not the bare language tag
// the routing uses. lt_LT is the market; the English version is tagged
// en_GB rather than en_US because the audience it serves is European.
const OG_LOCALE: Record<Locale, string> = {
  lt: "lt_LT",
  en: "en_GB",
};

// Where app/[locale]/opengraph-image.tsx is served, relative to the
// locale segment.
const OG_IMAGE_PATH = "/opengraph-image";

// Canonical + hreflang alternates for a route, lt as x-default, plus the
// Open Graph and Twitter card fields.
//
// metadataBase is NOT set here. It belongs to the layout, which every
// route inherits — including the 404 at [locale]/[...rest], whose own
// generateMetadata returns almost nothing but which still inherits the
// Open Graph image from the [locale] segment. Setting the base per page
// left that route resolving its og:image against localhost.
//
// og:title and og:description are deliberately absent: Next inherits both
// from each page's own `title` and `description`
// (inheritFromMetadata in next/dist/lib/metadata/resolve-metadata.js), so
// setting them here would only create a second place to forget to update.
// The card image is attached by app/[locale]/opengraph-image.tsx through
// the file convention, which is why no `images` key appears either.
export async function localeAlternates(
  locale: Locale,
  href: string
): Promise<Pick<Metadata, "alternates" | "openGraph" | "twitter">> {
  const pathnameFor = (l: Locale) => getPathname({ locale: l, href });
  const otherLocale: Locale = locale === "lt" ? "en" : "lt";

  // Async only for this: the card's alt text has to describe the card,
  // which is set in the visitor's own language. Stating the image URL
  // here (see below) replaces the file convention's entry wholesale,
  // alt included, so the alt has to be rebuilt alongside it.
  const t = await getTranslations({ locale, namespace: "hero" });
  const imageAlt = `teladev — ${t("headline")}`;

  return {
    alternates: {
      canonical: pathnameFor(locale),
      languages: {
        lt: pathnameFor("lt"),
        en: pathnameFor("en"),
        "x-default": pathnameFor("lt"),
      },
    },
    openGraph: {
      type: "website",
      // The wordmark. It now happens to match the domain as well, but
      // it is stated here because it is the name a reader should see —
      // not derived from SITE_URL, which is an address.
      siteName: "teladev",
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE[otherLocale],
      url: pathnameFor(locale),
      // The card's URL has to be stated here rather than left to the
      // file convention. Next builds that URL from the route's file path
      // — app/[locale]/opengraph-image.tsx with locale "lt" gives
      // /lt/opengraph-image/card — but the prefix is "as-needed", so
      // Lithuanian is served unprefixed and /lt/... only 307s. Crawlers
      // that do not follow a redirect for og:image would have found
      // nothing. getPathname applies the same prefix rule the sitemap
      // uses, so both agree.
      images: [
        {
          url: getPathname({ locale, href: OG_IMAGE_PATH }),
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      // The generated card is 1200x630, which is the large-summary ratio.
      // Declaring `summary` instead would crop it to a square thumbnail.
      card: "summary_large_image",
    },
  };
}
