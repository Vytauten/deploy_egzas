import { getTranslations } from "next-intl/server";
import { STAGE_IDS } from "@/data/process";
import ScrollReveal from "@/components/motion/ScrollReveal";
import SectionLink from "@/components/home/SectionLink";
import { PAN_RIGHT } from "@/components/motion/PanTransition";

// The condensed process: the five stage titles in order, without their
// bodies. The sequence is the point here; /about carries the detail.
export default async function HomeAbout() {
  const t = await getTranslations("about");
  const tHome = await getTranslations("home");

  return (
    <section id="about" className="px-4 py-24 sm:px-6 sm:py-32">
      <ScrollReveal className="mx-auto max-w-6xl">
        <h2
          data-reveal
          className="text-3xl font-semibold tracking-tight sm:text-5xl"
        >
          {t("heading")}
        </h2>
        <p data-reveal className="mt-5 max-w-2xl text-lg text-muted">
          {t("subhead")}
        </p>

        <ol className="mt-12 grid gap-x-6 gap-y-10 sm:mt-16 sm:grid-cols-3 lg:grid-cols-5">
          {STAGE_IDS.map((id, index) => (
            <li key={id} data-reveal className="border-t border-border pt-4">
              <span className="font-mono text-sm text-muted">
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="sr-only">
                  {t("stageLabel", { number: index + 1 })}
                </span>
              </span>
              <h3 className="mt-2 text-lg font-medium tracking-tight">
                {t(`stages.${id}.title`)}
              </h3>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-12 sm:mt-16">
          <SectionLink href="/about" transitionTypes={[PAN_RIGHT]}>
            {tHome("fullProcess")}
          </SectionLink>
        </div>
      </ScrollReveal>
    </section>
  );
}
