import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { localeAlternates } from "@/lib/metadata";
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
    ...(await localeAlternates(locale, "/")),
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
        {/* The blurred gradient wash that used to back this page is gone.
            Soft colour blobs behind frosted glass are the house style of
            every template this site is trying not to resemble, and it
            washed the whole scroll rather than just the hero. The page is
            a flat surface now and the typography carries it.

            HeroBackground.tsx stays in the repo, unreferenced. */}
        <Hero />
        <HomeWork />
        <HomeAbout />
        <HomeContact />
      </main>
    </PanTransition>
  );
}
