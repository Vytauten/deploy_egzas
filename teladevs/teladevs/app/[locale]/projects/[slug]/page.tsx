import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { localeAlternates } from "@/lib/metadata";
import { featuredProjects, getProject } from "@/data/projects";
import ContactCta from "@/components/projects/ContactCta";
import PanTransition from "@/components/motion/PanTransition";
import ImagePlaceholder from "@/components/projects/ImagePlaceholder";
import PrevNextNav from "@/components/projects/PrevNextNav";
import ScrollReveal from "@/components/motion/ScrollReveal";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

// Only featured projects get a case-study page.
export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(routing.locales, locale) || !project?.featured) {
    return {};
  }
  const t = await getTranslations({
    locale,
    namespace: `caseStudy.items.${slug}`,
  });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    ...(await localeAlternates(locale, `/projects/${slug}`)),
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project?.featured) {
    notFound();
  }
  setRequestLocale(locale);

  const t = await getTranslations("caseStudy");
  const tItem = await getTranslations(`caseStudy.items.${slug}`);
  const tCommon = await getTranslations("common");

  const [heroImage, ...galleryImages] = project.images;
  const todoChip = (
    <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs text-muted">
      {tCommon("todo")}
    </span>
  );

  // Client and role only. The year was dropped on the owner's
  // instruction (2026-12-04): the work is not dated anywhere on the site,
  // so a date here would be the one place a visitor could judge a project
  // by its age rather than by what it is.
  const meta = [
    { label: t("clientLabel"), value: tItem("client") },
    { label: t("roleLabel"), value: tItem("role") },
  ];

  return (
    <PanTransition>
      <main className="flex-1 pt-28 pb-16 sm:pt-36 sm:pb-24">
        <ScrollReveal>
          {/* Header */}
          <header className="mx-auto max-w-6xl px-4 sm:px-6">
            <h1
              data-reveal
              className="text-4xl font-semibold tracking-tight sm:text-6xl"
            >
              {project.name}
            </h1>
            <dl
              data-reveal
              className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm"
            >
              {meta.map((entry) => (
                <div key={entry.label}>
                  <dt className="text-muted">{entry.label}</dt>
                  <dd className="mt-1">
                    {entry.value === "TODO" || entry.value == null
                      ? todoChip
                      : entry.value}
                  </dd>
                </div>
              ))}
              <div>
                <dt className="text-muted">{t("liveLabel")}</dt>
                <dd className="mt-1">
                  <a
                    href={project.url}
                    className="underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {t("visitSite")}
                  </a>
                </dd>
              </div>
            </dl>
          </header>

          {/* Full-bleed hero image */}
          {heroImage && (
            <div data-reveal className="mt-12 sm:mt-16">
              <ImagePlaceholder
                image={heroImage}
                alt={project.name}
                sizes="100vw"
                priority
                aspectOverride={21 / 10}
              />
            </div>
          )}

          {/* Narrative */}
          <div className="mx-auto mt-20 flex max-w-3xl flex-col gap-20 px-4 sm:mt-28 sm:gap-28 sm:px-6">
            <section data-reveal>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {t("problemTitle")}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {tItem("problem")}
              </p>
            </section>

            <section data-reveal>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {t("builtTitle")}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {tItem("built")}
              </p>
            </section>

            <section data-reveal>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {t("techTitle")}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {(project.tech.length > 0
                  ? project.tech
                  : [tCommon("todo")]
                ).map((item, index) => (
                  <li
                    key={`${item}-${index}`}
                    className="rounded-full bg-surface px-3 py-1 text-sm text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Gallery: alternating image / text rows. The image column is a
              fixed 400px so full-page screenshots stay a readable height; the
              caption takes the rest of the width and sticks beside the shot. */}
          {galleryImages.length > 0 && (
            <div className="mx-auto mt-20 flex max-w-6xl flex-col gap-16 px-4 sm:mt-28 sm:gap-24 sm:px-6">
              {galleryImages.map((image, index) => {
                const imageRight = index % 2 === 1;
                return (
                  <section
                    key={index}
                    data-reveal
                    className={`grid gap-6 md:gap-12 ${
                      imageRight
                        ? "md:grid-cols-[1fr_400px]"
                        : "md:grid-cols-[400px_1fr]"
                    }`}
                  >
                    {/* self-start keeps the aspect ratio: a stretched grid item
                        would get a definite height and override it. */}
                    <ImagePlaceholder
                      image={image}
                      alt={`${project.name} ${index + 1}`}
                      sizes="(min-width: 768px) 400px, 100vw"
                      className={`self-start rounded-3xl ${imageRight ? "md:order-2" : ""}`}
                    />
                    {/* This wrapper stretches to the row height, giving the
                        paragraph inside room to stick past a tall screenshot. */}
                    <div>
                      <p className="text-lg leading-relaxed text-muted md:sticky md:top-32">
                        {tItem(`gallery${index + 1}`)}
                      </p>
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          {/* Outcome */}
          <div className="mx-auto mt-20 max-w-3xl px-4 sm:mt-28 sm:px-6">
            <section data-reveal>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {t("outcomeTitle")}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {tItem("outcome")}
              </p>
            </section>
          </div>

          {/* Prev/next + CTA */}
          <div className="mx-auto mt-20 flex max-w-3xl flex-col gap-20 border-t border-border px-4 pt-12 sm:mt-28 sm:gap-28 sm:px-6">
            <PrevNextNav slug={project.slug} />
            <ContactCta />
          </div>
        </ScrollReveal>
      </main>
    </PanTransition>
  );
}
