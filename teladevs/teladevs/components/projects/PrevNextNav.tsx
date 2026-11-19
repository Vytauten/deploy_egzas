import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { featuredProjects } from "@/data/projects";

// Prev/next between featured case studies. With a single featured
// project it falls back to a lone "all projects" link; real prev/next
// appears automatically once more projects are promoted to featured.
export default async function PrevNextNav({ slug }: { slug: string }) {
  const t = await getTranslations("caseStudy");
  const index = featuredProjects.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? featuredProjects[index - 1] : undefined;
  const next =
    index < featuredProjects.length - 1
      ? featuredProjects[index + 1]
      : undefined;

  const linkClassName =
    "rounded-md px-1 py-2 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  if (!prev && !next) {
    return (
      <nav data-reveal aria-label={t("backToAll")} className="text-muted">
        <Link href="/projects" className={linkClassName}>
          ← {t("backToAll")}
        </Link>
      </nav>
    );
  }

  return (
    <nav
      data-reveal
      aria-label={`${t("prevLabel")} / ${t("nextLabel")}`}
      className="flex items-center justify-between gap-4 text-muted"
    >
      {prev ? (
        <Link href={`/projects/${prev.slug}`} className={linkClassName}>
          <span className="block text-xs">{t("prevLabel")}</span>
          <span className="block font-medium text-foreground">{prev.name}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={`/projects/${next.slug}`}
          className={`${linkClassName} text-right`}
        >
          <span className="block text-xs">{t("nextLabel")}</span>
          <span className="block font-medium text-foreground">{next.name}</span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
