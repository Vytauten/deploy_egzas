import { getTranslations } from "next-intl/server";
import { STAGE_IDS } from "@/data/process";
import ScrollReveal from "@/components/motion/ScrollReveal";
import SectionLink from "@/components/home/SectionLink";
import { PAN_RIGHT } from "@/components/motion/PanTransition";

// The condensed process. This was five titles and nothing else, which
// left the section answering "what is this person like to work with"
// carrying one word per stage — the least substance on the page, in the
// place a hesitant visitor looks hardest. The bodies are the same strings
// /about renders, so there is no second copy of the words to keep in step.
//
// It sits on --band rather than the page ground. Three sections with the
// same padding, the same heading size and the same left edge read as one
// block repeated three times; a change of plane costs nothing and breaks
// that up. The heading steps down from Darbai's and the padding is
// tighter, because this section supports the work rather than rivals it.
export default async function HomeAbout() {
  const t = await getTranslations("about");
  const tHome = await getTranslations("home");

  return (
    <section
      id="about"
      className="bg-band px-4 py-24 sm:px-6 sm:py-28"
    >
      <ScrollReveal className="mx-auto max-w-6xl">
        <h2
          data-reveal
          className="text-2xl font-semibold tracking-tight sm:text-4xl"
        >
          {t("heading")}
        </h2>
        <p data-reveal className="mt-5 max-w-2xl text-lg text-muted">
          {t("subhead")}
        </p>

        <ol className="mt-12 grid gap-x-6 gap-y-10 sm:mt-16 sm:grid-cols-3 lg:grid-cols-5">
          {STAGE_IDS.map((id, index) => (
            // --border is a separator for the page ground, where it sits at
            // 1.2:1 and is meant to be half-seen. Against --band it falls to
            // about 1.07:1 and stops existing, so these use --edge, which
            // holds 2.9:1 there and still reads as a hairline.
            <li key={id} data-reveal className="border-t border-edge pt-4">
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
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t(`stages.${id}.body`)}
              </p>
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
