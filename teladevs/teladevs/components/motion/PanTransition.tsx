import { ViewTransition } from "react";

// The transition types the home page's section links tag their navigation
// with. Both sides of a pan read the type: home exits, the target enters.
export const PAN_LEFT = "pan-left";
export const PAN_RIGHT = "pan-right";
export const PAN_UP = "pan-up";

// Every panning page answers to every type, because home is the hinge: it
// exits leftward to /projects, rightward to /about and upward to /contact.
// The type comes from the link, so the page needs no say in which direction
// it travels.
const PAN_TYPES = {
  [PAN_LEFT]: PAN_LEFT,
  [PAN_RIGHT]: PAN_RIGHT,
  [PAN_UP]: PAN_UP,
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
