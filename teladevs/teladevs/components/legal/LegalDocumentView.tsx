import { Link } from "@/i18n/navigation";
import { controllerIsPlaceholder, policyUpdated } from "@/data/legal/controller";
import type { LegalDocument, LegalSection } from "@/data/legal/types";
import { panTypesBetween, PAN_UP } from "@/components/motion/PanTransition";
import BackHomeLink from "@/components/layout/BackHomeLink";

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
  currentPath,
  blocks,
}: {
  document: LegalDocument;
  // Which of the two documents this is, as it appears in PanTransition's
  // PLACE map. Passed in rather than read from a hook: the page knows its
  // own route statically, and panTypesBetween is a pure function, so the
  // pan direction resolves on the server at build time instead of
  // dragging this whole component across the client boundary for it.
  currentPath: string;
  // Rendered content a section can call for by name — today only the
  // cookie table. Passed in rather than imported here so this component
  // stays unaware of /cookies specifically.
  blocks?: Blocks;
}) {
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
                          // The two policies sit side by side on the
                          // canvas, so crossing between them pans the
                          // way home and /about do.
                          transitionTypes={panTypesBetween(
                            currentPath,
                            link.href,
                          )}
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

        {/* Both legal pages sit on a shelf below home, so the way back
            is always upward — the reverse of the downward pan that
            reached them. Same component, same arrow convention as every
            other page around home. */}
        <div className="mt-16 border-t border-border pt-10">
          <BackHomeLink direction={PAN_UP} />
        </div>
      </div>
    </main>
  );
}
