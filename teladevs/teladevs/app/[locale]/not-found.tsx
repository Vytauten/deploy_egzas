import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PAN_LEFT, PAN_UP } from "@/components/motion/PanTransition";

// The 404, rendered inside the locale layout — so it arrives with the
// nav, the footer, the theme and the right language, rather than as the
// bare English "This page could not be found." that Next ships.
//
// Reached through [...rest]/page.tsx, which exists because this app's
// root layout sits under a dynamic segment. See the comment there.
//
// No <h1>: the heading here is the page's only heading, and it is the
// 404 message, so h1 is exactly right.
export default async function NotFound() {
  const t = await getTranslations("notFound");
  const tNav = await getTranslations("nav");
  const tCta = await getTranslations("cta");

  return (
    <main className="relative flex flex-1 flex-col justify-center px-4 py-28 sm:px-6 sm:py-36">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-mono text-sm tracking-widest text-muted">
          {t("code")}
        </p>

        {/* Display scale, like the hero: the one page a visitor reaches by
            accident should still look like the rest of the site rather
            than like something that fell over. */}
        <h1 className="font-display mt-4 max-w-[14ch] text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
          {t("title")}
        </h1>

        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted">
          {t("body")}
        </p>

        {/* Three ways out, in the order they are likely to be wanted:
            back to the start, then the two things a visitor who mistyped
            an address was probably looking for. */}
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="raise rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background hover:bg-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {tCta("backHome")}
          </Link>
          {/* border-edge rather than border-border: the outline is the
              only thing giving these a shape, and --border sits under the
              3:1 that WCAG 1.4.11 asks of a boundary carrying an
              affordance. Same reasoning as the hero's second button. */}
          <Link
            href="/projects"
            transitionTypes={[PAN_LEFT]}
            className="raise rounded-full border border-edge bg-surface px-6 py-3 text-sm font-medium hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {tNav("works")}
          </Link>
          <Link
            href="/contact"
            transitionTypes={[PAN_UP]}
            className="raise rounded-full border border-edge bg-surface px-6 py-3 text-sm font-medium hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {tNav("contact")}
          </Link>
        </div>
      </div>
    </main>
  );
}
