import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  PAN_DOWN,
  PAN_LEFT,
  PAN_RIGHT,
} from "@/components/motion/PanTransition";

// The way back to home from one of the pages around it. Each page sits on
// its own side of the canvas, so each travels a different way home: from
// /projects the camera pans right, from /about left, from /contact down —
// in every case the reverse of the trip that got the visitor there.
type HomeDirection = typeof PAN_LEFT | typeof PAN_RIGHT | typeof PAN_DOWN;

// The arrow points the way the camera will travel, and sits on the edge of
// the button facing that way, so it reads as pulling the page in the
// direction the click will actually move it.
const ARROW = {
  [PAN_RIGHT]: { rotation: "", leads: false },
  [PAN_LEFT]: { rotation: "rotate-180", leads: true },
  [PAN_DOWN]: { rotation: "rotate-90", leads: false },
} satisfies Record<HomeDirection, { rotation: string; leads: boolean }>;

function ArrowIcon({ rotation }: { rotation: string }) {
  return (
    // Rotating the wrapper rather than the <svg> leaves the hover nudge
    // inside it in the rotated frame, so one `translate-x` carries the
    // arrow along its own direction whichever way it happens to face.
    <span className={`inline-flex ${rotation}`} aria-hidden="true">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform group-hover:translate-x-0.5"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

export default async function BackHomeLink({
  direction,
}: {
  direction: HomeDirection;
}) {
  const t = await getTranslations("cta");
  const { rotation, leads } = ARROW[direction];
  const arrow = <ArrowIcon rotation={rotation} />;

  return (
    <Link
      href="/"
      transitionTypes={[direction]}
      className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {leads && arrow}
      {t("backHome")}
      {!leads && arrow}
    </Link>
  );
}
