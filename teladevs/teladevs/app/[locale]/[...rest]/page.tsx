import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string; rest: string[] }>;
};

// A route whose only job is to fail, and it is not optional.
//
// This app's root layout is app/[locale]/layout.tsx — the whole site
// lives under a dynamic segment. Next's own docs call that out as the
// case where a 404 cannot be composed from layout.js + not-found.js
// (see not-found.md, "global-not-found.js"): an address matching no
// route never enters the [locale] segment at all, so the layout never
// renders, app/[locale]/not-found.tsx is never reached, and Next serves
// its built-in "404: This page could not be found." — in English, with
// no nav, no footer and no way back. Measured before this file existed:
// /nera-tokio-puslapio returned exactly that.
//
// Matching every remaining path under the locale, then throwing, is what
// brings the 404 inside the layout. The status code is still 404,
// because that is what notFound() sets — rendering the page here instead
// would have served the same words with a 200 and invited Google to
// index every mistyped URL on the site.
//
// The documented alternative, experimental global-not-found.js, bypasses
// rendering entirely: no layout, so no nav, no footer, no theme and no
// next-intl provider, all of which would have to be rebuilt inside it.
// Metadata is resolved from the matched segment before the component
// runs, so this still lands even though the component's only act is to
// throw — which is the only way to give the 404 a localised <title>.
// not-found.tsx cannot: Next never calls generateMetadata there, and a
// static export could only ever name one of the two languages.
//
// No canonical and no hreflang: this address is not a page, and pointing
// alternates at it would invite exactly the indexing that notFound()'s
// 404 and Next's automatic noindex are there to prevent.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "notFound" });
  return { title: t("metaTitle") };
}

export default async function CatchAllNotFound({ params }: Props) {
  const { locale } = await params;

  // Set before throwing, so not-found.tsx resolves its messages in the
  // language the visitor was browsing rather than the default.
  if (hasLocale(routing.locales, locale)) {
    setRequestLocale(locale);
  }

  notFound();
}
