import { ImageResponse } from "next/og";
import {
  iconStyle,
  loadWordmarkFont,
  wordmarkFamily,
} from "@/lib/og";

// The tab icon. Replaces the create-next-app favicon.ico, which was the
// Next.js logo and would have shipped as this site's mark.
//
// A lowercase `t` in Geist Mono SemiBold — the face and weight the
// wordmark is actually set in (components/layout/Nav.tsx). Anything else
// would make the tab icon disagree with the `teladev` in the nav.

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(
    (
      <div style={iconStyle(size.width)}>t</div>
    ),
    {
      ...size,
      fonts: [
        {
          name: wordmarkFamily,
          data: await loadWordmarkFont(),
          weight: 600,
          style: "normal",
        },
      ],
    }
  );
}
