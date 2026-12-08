import { ViewTransition } from "react";

// The transition types a panning link tags its navigation with. Both
// sides of a pan read the type: one page exits, the other enters.
export const PAN_LEFT = "pan-left";
export const PAN_RIGHT = "pan-right";
export const PAN_UP = "pan-up";
export const PAN_DOWN = "pan-down";

// Every panning page answers to every type, because home is the hinge: it
// exits leftward to /projects, rightward to /about and upward to /contact,
// and each of those pages travels the opposite way to come back. The type
// comes from the link, so the page needs no say in which direction it
// travels — which is what lets the return trips reuse the outbound types:
// /projects -> home is the same rightward pan as home -> /about.
const PAN_TYPES = {
  [PAN_LEFT]: PAN_LEFT,
  [PAN_RIGHT]: PAN_RIGHT,
  [PAN_UP]: PAN_UP,
  [PAN_DOWN]: PAN_DOWN,
  default: "none",
};

// The pages sit around home on one canvas: /projects to its left, /about
// to its right, /contact above it. Clicking through pans the camera that
// way — one page slides out while the next slides in from the opposite
// edge, at the same speed, so the two read as one surface moving rather
// than two pages swapping.
//
// This has to live inside each page, never in the layout. A wrapper in the
// layout never unmounts, so React would treat the navigation as an update
// and crossfade it. Separate instances give a real exit and a real enter,
// which is what puts both snapshots on screen at once, moving together.
//
// `default: "none"` keeps every other navigation untouched — only a link
// carrying one of these types animates.
export default function PanTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ViewTransition enter={PAN_TYPES} exit={PAN_TYPES} default="none">
      {children}
    </ViewTransition>
  );
}

// Where each page sits on the canvas, in screens out from home. The links
// on a page know their own direction because they only ever start from
// there, but the header is on every page, so the way it travels depends on
// both ends. Writing the layout down once lets any pair work it out.
const PLACE: Record<string, readonly [number, number]> = {
  "/": [0, 0],
  "/projects": [-1, 0],
  "/about": [1, 0],
  "/contact": [0, 1],
  // The two legal documents sit on a shelf *below* home, opposite
  // /contact. Reaching them pans down from anywhere on the canvas, and
  // every way out of them pans back up — which is the reading the owner
  // asked for, and the one that matches where a visitor expects this
  // material to live: at the foot of the site, reached from the footer.
  //
  // Side by side on that shelf, so the two policies travel between each
  // other the way home and /about do. They cross-link in both
  // directions, and a pair of sibling documents swapping with no
  // movement at all would be the one dead navigation on the site.
  "/privacy": [0, -1],
  "/cookies": [1, -1],
};

export function panTypesBetween(
  from: string,
  to: string,
): string[] | undefined {
  // A case study is a room inside /projects, so it leaves from there.
  const origin =
    PLACE[from] ??
    (from.startsWith("/projects/") ? PLACE["/projects"] : undefined);
  const target = PLACE[to];
  if (!origin || !target) return undefined;

  const [fromX, fromY] = origin;
  const [toX, toY] = target;

  // Nothing to travel: the header's link to the page you are already on.
  if (fromX === toX && fromY === toY) return undefined;

  // Diagonals take their vertical half, which is how /about reaches
  // /contact today — up reads as the move, the sideways part is dropped.
  if (toY !== fromY) return [toY > fromY ? PAN_UP : PAN_DOWN];
  return [toX < fromX ? PAN_LEFT : PAN_RIGHT];
}
