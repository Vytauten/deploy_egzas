"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/data/projects";
import ImagePlaceholder from "@/components/projects/ImagePlaceholder";
import { durations, eases } from "@/lib/motion";

function ArrowOutIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export default function ProjectCard({
  project,
  featured = false,
  priority = false,
}: {
  project: Project;
  featured?: boolean;
  // Set on the one card whose image is the Largest Contentful Paint, so
  // it is fetched immediately instead of waiting its turn behind the
  // lazy-loaded rest of the grid. Default false: marking several images
  // priority is the same as marking none.
  priority?: boolean;
}) {
  const t = useTranslations("projects");
  const tCommon = useTranslations("common");
  const reduceMotion = useReducedMotion();

  const image = project.images[0] ?? { src: null, aspect: 16 / 10 };
  const chips = [
    project.type ? t(`type.${project.type}`) : tCommon("todo"),
    ...(project.tech.length > 0 ? project.tech.slice(0, 3) : [tCommon("todo")]),
  ];

  const inner = (
    <div className="group">
      <div className="overflow-hidden rounded-3xl">
        <motion.div
          variants={
            reduceMotion ? {} : { rest: { scale: 1 }, hover: { scale: 1.03 } }
          }
          transition={{ duration: durations.base, ease: eases.out.fm }}
        >
          <ImagePlaceholder
            image={image}
            alt={project.name}
            sizes={
              featured
                ? "(min-width: 1152px) 1152px, 100vw"
                : "(min-width: 640px) 50vw, 100vw"
            }
            priority={priority}
            aspectOverride={featured ? 21 / 10 : undefined}
          />
        </motion.div>
      </div>
      <div className="mt-4 flex flex-col gap-1 px-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h2
            className={`font-semibold tracking-tight ${
              featured ? "text-xl sm:text-2xl" : "text-lg"
            }`}
          >
            {project.name}
          </h2>
          {!project.featured && (
            <span className="text-muted transition-colors group-hover:text-foreground">
              <ArrowOutIcon />
              <span className="sr-only">{t("externalLink")}</span>
            </span>
          )}
          {project.isPersonal && (
            <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs text-muted">
              {t("personalTag")}
            </span>
          )}
        </div>
        <p className="text-sm text-muted">
          {t(`items.${project.slug}.descriptor`)}
        </p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {chips.map((chip, index) => (
            <li
              key={`${chip}-${index}`}
              className="rounded-full bg-surface px-2.5 py-0.5 text-xs text-muted"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const linkClassName =
    "block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

  return (
    <motion.div initial="rest" whileHover="hover" animate="rest">
      {project.featured ? (
        <Link href={`/projects/${project.slug}`} className={linkClassName}>
          {inner}
        </Link>
      ) : (
        // Opens the live site in the same tab (deliberate choice).
        <a href={project.url} className={linkClassName}>
          {inner}
        </a>
      )}
    </motion.div>
  );
}
