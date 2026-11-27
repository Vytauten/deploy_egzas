import { getTranslations } from "next-intl/server";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import ScrollReveal from "@/components/motion/ScrollReveal";
import SectionLink from "@/components/home/SectionLink";
import { PAN_LEFT } from "@/components/motion/PanTransition";

// The home page shows a taste, not the archive: the featured project at
// full width, then the next two in data order — two fills the grid row
// exactly, so no card is left stranded beside a gap. /projects stays the
// complete list; reorder data/projects.ts to change what surfaces here.
const HOME_PROJECT_COUNT = 2;

export default async function HomeWork() {
  const t = await getTranslations("projects");
  const tHome = await getTranslations("home");

  const featured = projects.filter((project) => project.featured);
  const rest = projects
    .filter((project) => !project.featured)
    .slice(0, HOME_PROJECT_COUNT);

  return (
    <section id="work" className="px-4 py-24 sm:px-6 sm:py-32">
      <ScrollReveal className="mx-auto max-w-6xl">
        <h2
          data-reveal
          className="text-3xl font-semibold tracking-tight sm:text-5xl"
        >
          {t("heading")}
        </h2>

        {/* These cards slide rather than wipe: each is taller than the
            viewport band its entrance runs across, so a clip would do most
            of its work off-screen. Sliding reads at any height, and carries
            the image and its caption up together as one block. */}
        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:mt-16 sm:grid-cols-2">
          {featured.map((project) => (
            <li key={project.slug} data-reveal className="sm:col-span-2">
              <ProjectCard project={project} featured />
            </li>
          ))}
          {rest.map((project) => (
            <li key={project.slug} data-reveal>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-12 sm:mt-16">
          <SectionLink href="/projects" transitionTypes={[PAN_LEFT]}>
            {tHome("allWork")}
          </SectionLink>
        </div>
      </ScrollReveal>
    </section>
  );
}
