import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { localeAlternates } from "@/lib/metadata";
import ProcessStages from "@/components/about/ProcessStages";
import PanTransition from "@/components/motion/PanTransition";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "about.meta" });

  return {
    title: t("title"),
    description: t("description"),
    ...localeAlternates(locale, "/about"),
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const tCta = await getTranslations("cta");

  return (
    <PanTransition>
      <main className="flex-1 px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-24">
        <header className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {t("heading")}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {t("subhead")}
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t("contactLink")}
          </Link>
        </header>

        <ProcessStages />

        <section className="mx-auto mt-24 max-w-3xl border-t border-border pt-12 sm:mt-32">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {t("closeTitle")}
          </h2>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
            {t("closeBody")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {tCta("getInTouch")}
            </Link>
            <Link
              href="/projects"
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {tCta("viewWork")}
            </Link>
          </div>
        </section>
      </main>
    </PanTransition>
  );
}
