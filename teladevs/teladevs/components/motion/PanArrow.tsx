import { PAN_DOWN, PAN_LEFT, PAN_RIGHT, PAN_UP } from "./PanTransition";

// A link that pans says so with its arrow: it points the way the camera
// will travel, and sits on the edge of the button facing that way, so the
// button reads as pulling the page in the direction the click will move
// it. Shared by every panning link, so the convention holds everywhere.
const ARROW = {
  [PAN_RIGHT]: { rotation: "", leads: false },
  [PAN_LEFT]: { rotation: "rotate-180", leads: true },
  [PAN_UP]: { rotation: "-rotate-90", leads: false },
  [PAN_DOWN]: { rotation: "rotate-90", leads: false },
} as const;

// Untagged links keep the plain rightward arrow they always had.
const DEFAULT = { rotation: "", leads: false } as const;

function settings(panType?: string) {
  return (panType && ARROW[panType as keyof typeof ARROW]) || DEFAULT;
}

// Whether the arrow belongs before the label rather than after it. Only a
// leftward arrow does: trailing, it would point back at its own text.
export function arrowLeads(panType?: string) {
  return settings(panType).leads;
}

export default function PanArrow({ panType }: { panType?: string }) {
  return (
    // Rotating the wrapper rather than the <svg> leaves the hover nudge
    // inside it in the rotated frame, so one `translate-x` carries the
    // arrow along its own direction whichever way it happens to face.
    <span
      className={`inline-flex ${settings(panType).rotation}`}
      aria-hidden="true"
    >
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
