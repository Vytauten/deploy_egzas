import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { localeAlternates } from "@/lib/metadata";
import HeroBackground from "@/components/hero/HeroBackground";
import Hero from "@/components/hero/Hero";
import HomeWork from "@/components/home/HomeWork";
import HomeAbout from "@/components/home/HomeAbout";
import HomeContact from "@/components/home/HomeContact";
import PanTransition from "@/components/motion/PanTransition";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("title"),
    description: t("description"),
    ...localeAlternates(locale, "/"),
  };
}

// One continuous scroll: hero, then condensed Work, About and Contact,
// each a way in to the full page rather than a copy of it. The standalone
// routes stay the canonical versions and keep their own metadata.
export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <PanTransition>
      <main className="relative flex-1">
        {/* Mounted here, not in Hero, so the gradient backs the whole scroll
            and only this route gets it. Other pages keep the flat surface. */}
        <HeroBackground />
        <Hero />
        <HomeWork />
        <HomeAbout />
        <HomeContact />
      </main>
    </PanTransition>
  );
}
