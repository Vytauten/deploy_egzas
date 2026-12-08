import type { MetadataRoute } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { SITE_URL } from "@/lib/metadata";
import { featuredProjects } from "@/data/projects";

// Every indexable address on the site, in both languages.
//
// The routes are derived rather than listed: `featuredProjects` is the
// same source /projects/[slug] builds its generateStaticParams from, so
// promoting a sixth case study puts it in the sitemap automatically, and
// a project that is only a link out never appears. Listing slugs by hand
// would have meant a sitemap that is right today and silently wrong the
// first time the work grid changes — and a sitemap advertising a URL
// that 404s is worse than no sitemap at all.
//
// URLs come from next-intl's getPathname rather than string
// concatenation, because the locale prefix is "as-needed": Lithuanian is
// unprefixed and English sits under /en. That rule is already written
// down once, in i18n/routing.ts, and this does not restate it.

function url(locale: Locale, href: string) {
  return new URL(getPathname({ locale, href }), SITE_URL).toString();
}

// One <url> per language version, each carrying the full set of
// alternates including itself and x-default — which is what Google's
// spec asks for, and what the pages already emit through
// localeAlternates(). Listing only the Lithuanian URL with English as a
// mere alternate would have left the sitemap disagreeing with the
// hreflang block on the pages themselves.
//
// x-default points at Lithuanian for the same reason it does there: it
// is the market language, not merely the default in the config.
function entries(href: string, priority: number): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(
      routing.locales.map((locale) => [locale, url(locale, href)]),
    ),
    "x-default": url(routing.defaultLocale, href),
  };

  return routing.locales.map((locale) => ({
    url: url(locale, href),
    // Build time, not content time, and worth being clear about: a
    // deploy that changes one page stamps every page. Real per-page
    // dates would have to be invented, and PRODUCT.md is explicit that
    // dates on this site are not invented — the projects carry no year
    // at all, by the owner's decision. This at least says something
    // true: nothing here is newer than this deploy.
    lastModified: new Date(),
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Priority says what the site is for, not how often a page changes:
    // home first, then the two pages that turn a visitor into a
    // conversation, then the case studies.
    ...entries("/", 1),
    ...entries("/projects", 0.8),
    ...entries("/contact", 0.8),
    ...entries("/about", 0.6),
    ...featuredProjects.flatMap((project) =>
      entries(`/projects/${project.slug}`, 0.6),
    ),
    // Indexable, but last in priority: these exist because the law asks
    // for them and because a visitor may want to check them, not to be
    // found in search. Leaving them out of the sitemap would be the
    // wrong instinct — a crawler finding a page linked from every
    // footer but absent from the sitemap gets two contradictory
    // signals.
    ...entries("/privacy", 0.3),
    ...entries("/cookies", 0.3),
  ];
}
