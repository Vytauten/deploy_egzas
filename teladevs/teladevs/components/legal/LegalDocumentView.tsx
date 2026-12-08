import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { controllerIsPlaceholder, policyUpdated } from "@/data/legal/controller";
import type { LegalDocument, LegalSection } from "@/data/legal/types";

// Renders a whole legal document. Both /privacy and /cookies are this
// component plus their own data, because they share every structural
// part — heading, intro, the updated line, numbered sections, the way
// back home — and writing that twice would guarantee the two pages
// drifting apart.

type Blocks = Partial<
  Record<NonNullable<LegalSection["block"]>, React.ReactNode>
>;

export default async function LegalDocumentView({
  document,
  blocks,
}: {
  document: LegalDocument;
  // Rendered content a section can call for by name — today only the
  // cookie table. Passed in rather than imported here so this component
  // stays unaware of /cookies specifically.
  blocks?: Blocks;
}) {
  const t = await getTranslations("cta");

  return (
    <main className="flex-1 px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-3xl">
        <header>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {document.heading}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {document.intro}
          </p>
          <p className="mt-6 font-mono text-xs tracking-wide text-muted">
            {document.updatedLabel}: {policyUpdated}
          </p>
        </header>

        {/* The controller's registered legal name is still a
            placeholder. This banner is deliberately loud and
            deliberately not translated into reassuring language: an
            unfinished privacy policy that looks finished is the failure
            worth preventing. It disappears on its own once
            data/legal/controller.ts is filled in. */}
        {controllerIsPlaceholder && (
          <p
            role="status"
            className="mt-8 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm leading-relaxed"
          >
            Ši politika dar nebaigta: trūksta įmonės teisinio pavadinimo. ·
            This policy is unfinished: the controller&apos;s registered legal
            name is missing.
          </p>
        )}

        <div className="mt-12 space-y-10 sm:mt-16">
          {document.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && (
                <ul className="mt-4 space-y-2 pl-5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="list-disc leading-relaxed text-muted"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {section.block && blocks?.[section.block]}

              {section.links && (
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      {link.external ? (
                        <a
                          href={link.href}
                          // noopener is the one that matters: without
                          // it the opened tab can reach back through
                          // window.opener.
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          {link.label} ↗
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* No pan transition on these two pages, and no PanArrow.
            components/motion/PanTransition.tsx places /projects, /about
            and /contact around home on one canvas; the legal pages are
            not rooms in that house, and giving them a direction would
            assert a spatial relationship the design never made. So the
            way back keeps the familiar pill shape without claiming a
            heading. */}
        <div className="mt-16 border-t border-border pt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t("backHome")}
          </Link>
        </div>
      </div>
    </main>
  );
}
