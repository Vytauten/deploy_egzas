import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import HeroAnimator from "@/components/hero/HeroAnimator";
import HeroHeadline from "@/components/hero/HeroHeadline";
import HeroVisual from "@/components/hero/HeroVisual";
import ScrollCue from "@/components/hero/ScrollCue";
import { PAN_LEFT, PAN_UP } from "@/components/motion/PanTransition";

export default async function Hero() {
  const locale = await getLocale();
  const tHero = await getTranslations("hero");
  const tChip = await getTranslations("chip");
  const tCta = await getTranslations("cta");

  const chips = [tChip("websites"), tChip("stores"), tChip("seo")];

  return (
    <section className="relative overflow-hidden px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-24 h-screen">
      {/* key={locale} remounts the animator on language switch, so the old
          SplitText/timeline is reverted and the new string is split fresh.
          `relative` keeps the content above the absolutely positioned
          background layers. */}
      <HeroAnimator
        key={locale}
        className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-16"
      >
        <div className="flex flex-col items-start gap-6">
          <div
            data-hero="eyebrow"
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-foreground">
              <span
                className="size-2 shrink-0 rounded-full bg-success"
                aria-hidden="true"
              />
              {tHero("availability")}
            </span>
            <span>{tHero("location")}</span>
          </div>

          <HeroHeadline text={tHero("headline")} />

          <p data-hero="subline" className="max-w-2xl text-lg text-muted">
            {tHero("subline")}
          </p>

          <ul data-hero="chips" className="flex flex-wrap gap-2">
            {chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-border bg-surface px-3 py-1 text-sm"
              >
                {chip}
              </li>
            ))}
          </ul>

          <div data-hero="ctas" className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              transitionTypes={[PAN_LEFT]}
              className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {tCta("viewWork")}
            </Link>
            <Link
              href="/contact"
              transitionTypes={[PAN_UP]}
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {tCta("getInTouch")}
            </Link>
          </div>

          {/* TODO: enable once real numbers exist — hero.stats expects
              {projects} and {years}. Do not invent values.
          <p data-hero="stats" className="text-sm text-muted">
            {tHero("stats", { projects: 0, years: 0 })}
          </p>
          */}
        </div>

        <div data-hero="visual">
          <HeroVisual />
        </div>
      </HeroAnimator>

      <ScrollCue />
    </section>
  );
}
