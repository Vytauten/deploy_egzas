import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { localeAlternates } from "@/lib/metadata";
import { cookiePolicy, cookieTables } from "@/data/legal/cookies";
import LegalDocumentView from "@/components/legal/LegalDocumentView";
import CookieTable from "@/components/legal/CookieTable";
import ConsentSettingsButton from "@/components/consent/ConsentSettingsButton";
import PanTransition from "@/components/motion/PanTransition";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const document = cookiePolicy[locale];

  return {
    title: document.metaTitle,
    description: document.metaDescription,
    ...(await localeAlternates(locale, "/cookies")),
  };
}

export default async function CookiesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const safeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;

  // In the page rather than the layout, for the reason given in
  // PanTransition.tsx: a layout wrapper never unmounts, so the
  // navigation would crossfade instead of panning.
  return (
    <PanTransition>
      <LegalDocumentView
        document={cookiePolicy[safeLocale]}
        currentPath="/cookies"
        blocks={{
          cookieTable: <CookieTable table={cookieTables[safeLocale]} />,
          // The same control the footer carries, here in the section
          // that talks about changing your mind — so a visitor who came
          // to this page to do exactly that does not have to go looking
          // for it.
          consentSettings: (
            <div className="mt-5">
              <ConsentSettingsButton className="rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" />
            </div>
          ),
        }}
      />
    </PanTransition>
  );
}
