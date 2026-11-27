import { Link } from "@/i18n/navigation";

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="transition-transform group-hover:translate-x-0.5"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

// Every home section ends in a way through to the full page, so the
// condensed version is never a dead end.
export default function SectionLink({
  href,
  transitionTypes,
  children,
}: {
  href: "/projects" | "/about" | "/contact";
  // Tags the navigation so a <ViewTransition> on either page can pick a
  // directional animation. Left off, the link navigates with no animation.
  transitionTypes?: string[];
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      transitionTypes={transitionTypes}
      className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {children}
      <ArrowIcon />
    </Link>
  );
}
