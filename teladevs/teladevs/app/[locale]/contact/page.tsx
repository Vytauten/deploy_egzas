import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { localeAlternates } from "@/lib/metadata";
import ContactChannels from "@/components/contact/ContactChannels";
import PanTransition, { PAN_DOWN } from "@/components/motion/PanTransition";
import BackHomeLink from "@/components/layout/BackHomeLink";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "contact.meta" });

  return {
    title: t("title"),
    description: t("description"),
    ...(await localeAlternates(locale, "/contact")),
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <PanTransition>
      <main className="flex-1 px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {t("heading")}
          </h1>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">
            {t("subhead")}
          </p>

          <ContactChannels />

          <div className="mt-16 border-t border-border pt-10">
            <BackHomeLink direction={PAN_DOWN} />
          </div>
        </div>
      </main>
    </PanTransition>
  );
}
