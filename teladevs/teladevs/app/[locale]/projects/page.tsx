import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { localeAlternates } from "@/lib/metadata";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import ScrollReveal from "@/components/motion/ScrollReveal";
import PanTransition, { PAN_RIGHT } from "@/components/motion/PanTransition";
import BackHomeLink from "@/components/layout/BackHomeLink";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "projects.meta" });

  return {
    title: t("title"),
    description: t("description"),
    ...(await localeAlternates(locale, "/projects")),
  };
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects");

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <PanTransition>
      <main className="flex-1 px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-24">
        <ScrollReveal className="mx-auto max-w-6xl">
          <h1
            data-reveal
            className="text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            {t("heading")}
          </h1>
          <p data-reveal className="mt-4 max-w-2xl text-lg text-muted">
            {t("intro")}
          </p>
          <ul className="mt-12 grid gap-x-6 gap-y-12 sm:mt-16 sm:grid-cols-2">
            {/* The first featured card spans both columns at the top of
                the grid, so its screenshot is this page's Largest
                Contentful Paint. Only that one gets `priority` — Next
                warns when the LCP image is lazy-loaded, and marking the
                whole grid priority would put every screenshot in the
                critical path and help none of them. */}
            {featured.map((project, index) => (
              <li key={project.slug} data-reveal className="sm:col-span-2">
                <ProjectCard
                  project={project}
                  featured
                  priority={index === 0}
                />
              </li>
            ))}
            {rest.map((project) => (
              <li key={project.slug} data-reveal>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>

          {/* Deliberately not [data-reveal]: the reveal only settles once
              an element's top passes 65% of the viewport, and the last
              element on a page never scrolls that high, so it would sit
              here half-faded. */}
          <div className="mt-16 border-t border-border pt-10">
            <BackHomeLink direction={PAN_RIGHT} />
          </div>
        </ScrollReveal>
      </main>
    </PanTransition>
  );
}
