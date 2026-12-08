import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  PAN_DOWN,
  PAN_LEFT,
  PAN_RIGHT,
  PAN_UP,
} from "@/components/motion/PanTransition";
import PanArrow, { arrowLeads } from "@/components/motion/PanArrow";

// The way back to home from one of the pages around it. Each page sits on
// its own side of the canvas, so each travels a different way home: from
// /projects the camera pans right, from /about left, from /contact down,
// and from the legal pages on the shelf below home, up — in every case
// the reverse of the trip that got the visitor there.
type HomeDirection =
  | typeof PAN_LEFT
  | typeof PAN_RIGHT
  | typeof PAN_DOWN
  | typeof PAN_UP;

export default async function BackHomeLink({
  direction,
}: {
  direction: HomeDirection;
}) {
  const t = await getTranslations("cta");
  const arrow = <PanArrow panType={direction} />;

  return (
    <Link
      href="/"
      transitionTypes={[direction]}
      className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {arrowLeads(direction) && arrow}
      {t("backHome")}
      {!arrowLeads(direction) && arrow}
    </Link>
  );
}
