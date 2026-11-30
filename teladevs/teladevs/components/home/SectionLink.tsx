import { Link } from "@/i18n/navigation";
import PanArrow, { arrowLeads } from "@/components/motion/PanArrow";

// Every home section ends in a way through to the full page, so the
// condensed version is never a dead end.
export default function SectionLink({
  href,
  transitionTypes,
  children,
}: {
  href: "/projects" | "/about" | "/contact";
  // Tags the navigation so a <ViewTransition> on either page can pick a
  // directional animation, and points the arrow the same way. Left off,
  // the link navigates with no animation.
  transitionTypes?: string[];
  children: React.ReactNode;
}) {
  const panType = transitionTypes?.[0];
  const arrow = <PanArrow panType={panType} />;

  return (
    <Link
      href={href}
      transitionTypes={transitionTypes}
      className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {arrowLeads(panType) && arrow}
      {children}
      {!arrowLeads(panType) && arrow}
    </Link>
  );
}
