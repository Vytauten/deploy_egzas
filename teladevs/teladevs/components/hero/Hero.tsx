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
    // min-h with svh, not h-screen: 100vh on mobile Safari is the LARGE
    // viewport, taller than what you can actually see, which sliced the
    // bottom off the visual on a phone. svh is the small viewport, and
    // min- lets a tall stack grow instead of being cut.
    //
    // justify-center earns its place on tall monitors. The grid inside is
    // auto-height, so in a fixed full-height section it sat under the top
    // padding and left a quarter of the screen empty beneath it; centring
    // splits that space instead of pooling it at the bottom.
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-24">
      {/* key={locale} remounts the animator on language switch, so the old
          SplitText/timeline is reverted and the new string is split fresh.
          `relative` keeps the content above the absolutely positioned
          background layers. */}
      <HeroAnimator
        key={locale}
        className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-16"
      >
        <div className="flex flex-col items-start gap-6">
          <HeroHeadline text={tHero("headline")} />

          <p data-hero="subline" className="max-w-2xl text-lg text-muted">
            {tHero("subline")}
          </p>

          {/* These were pills: rounded-full, bordered, the exact geometry
              of the buttons below them. Five lookalike shapes in one
              column, two of them clickable, and a visitor could not tell
              which without trying — people did try. They say what is
              sold, so they stay; they just stop dressing as controls. */}
          <ul
            data-hero="chips"
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted"
          >
            {chips.map((chip, i) => (
              <li key={chip} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden="true" className="h-3 w-px bg-edge" />
                )}
                {chip}
              </li>
            ))}
          </ul>

          {/* Contact leads now. The filled, highest-contrast button used
              to be "view work" — the page's loudest signal pointed at
              browsing while the page exists to start conversations. */}
          <div data-hero="ctas" className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              transitionTypes={[PAN_UP]}
              className="raise rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background hover:bg-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {tCta("getInTouch")}
            </Link>
            {/* border-edge, not border-border: this outline is the only
                thing giving the control a shape, and --border sits at
                1.2:1 against the page — under the 3:1 that WCAG 1.4.11
                asks of a boundary carrying an affordance. */}
            <Link
              href="/projects"
              transitionTypes={[PAN_LEFT]}
              className="raise rounded-full border border-edge bg-surface px-6 py-3 text-sm font-medium hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {tCta("viewWork")}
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
