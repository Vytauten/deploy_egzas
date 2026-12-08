import { Link } from "@/i18n/navigation";
import { controllerIsPlaceholder, policyUpdated } from "@/data/legal/controller";
import type {
  LegalDocument,
  LegalLink,
  LegalParagraph,
  LegalSection,
} from "@/data/legal/types";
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

const linkClass =
  "underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// One renderer for every link in a legal document, whether it sits in a
// sentence or in a section's list, so the two cannot drift apart.
//
// The href decides the behaviour:
//
// - mailto: and tel: hand off to the visitor's own mail client or
//   dialler. They must be plain anchors — next-intl's Link would try to
//   prefix them with a locale, and target="_blank" would open a blank
//   tab next to the compose window.
// - http(s) leaves the site, so it opens in a new tab with
//   rel="noopener" (without it the opened page can reach back through
//   window.opener) and carries a ↗ so the visitor knows before clicking.
// - anything else is an internal route and pans like the rest of the
//   site.
function renderLink(link: LegalLink, currentPath: string, className: string) {
  if (link.href.startsWith("mailto:") || link.href.startsWith("tel:")) {
    return (
      <a href={link.href} className={className}>
        {link.label}
      </a>
    );
  }

  if (/^https?:\/\//.test(link.href)) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {link.label} ↗
      </a>
    );
  }

  return (
    <Link
      href={link.href}
      // The two policies sit side by side on the canvas, so crossing
      // between them pans the way home and /about do.
      transitionTypes={panTypesBetween(currentPath, link.href)}
      className={className}
    >
      {link.label}
    </Link>
  );
}

// A paragraph is either a plain string or a run of segments, some of
// which are links. Splitting on that here keeps every paragraph that
// needs no links as a bare string in the data file.
function renderParagraph(paragraph: LegalParagraph, currentPath: string) {
  if (typeof paragraph === "string") {
    return paragraph;
  }

  return paragraph.map((segment, index) =>
    typeof segment === "string" ? (
      segment
    ) : (
      <span key={`${segment.href}-${index}`}>
        {renderLink(segment, currentPath, linkClass)}
      </span>
    ),
  );
}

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

              {section.paragraphs.map((paragraph, index) => (
                <p
                  // Index, because a paragraph is no longer always a
                  // string it can key itself by. The content is static
                  // and never reorders, so the index is stable.
                  key={index}
                  className="mt-4 leading-relaxed text-muted"
                >
                  {renderParagraph(paragraph, currentPath)}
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
                      {renderLink(link, currentPath, `text-sm ${linkClass}`)}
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
