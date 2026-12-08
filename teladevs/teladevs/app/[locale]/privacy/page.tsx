import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { localeAlternates } from "@/lib/metadata";
import { privacyPolicy } from "@/data/legal/privacy";
import LegalDocumentView from "@/components/legal/LegalDocumentView";
import PanTransition from "@/components/motion/PanTransition";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  // From the document itself rather than from the message catalogue, so
  // the <title> and the page can never describe different things. See
  // data/legal/types.ts for why the prose lives outside next-intl.
  const document = privacyPolicy[locale];

  return {
    title: document.metaTitle,
    description: document.metaDescription,
    ...(await localeAlternates(locale, "/privacy")),
  };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  // The layout's hasLocale guard has already run by the time this
  // renders, but the narrowing is needed for the typed lookup.
  const document = hasLocale(routing.locales, locale)
    ? privacyPolicy[locale]
    : privacyPolicy[routing.defaultLocale];

  // The wrapper has to live in the page, never in the layout — a layout
  // wrapper never unmounts, so React treats the navigation as an update
  // and crossfades it instead of panning. See PanTransition.tsx.
  return (
    <PanTransition>
      <LegalDocumentView document={document} currentPath="/privacy" />
    </PanTransition>
  );
}
