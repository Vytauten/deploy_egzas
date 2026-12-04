import { ImageResponse } from "next/og";
import { iconStyle, loadWordmarkFont, wordmarkFamily } from "@/lib/og";

// The home-screen icon, for a visitor who saves the site to an iPhone.
// Same mark as app/icon.tsx at the size Apple asks for; iOS applies its
// own rounded mask, so this stays a full square with no corner radius of
// its own and no transparency.

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(<div style={iconStyle(size.width)}>t</div>, {
    ...size,
    fonts: [
      {
        name: wordmarkFamily,
        data: await loadWordmarkFont(),
        weight: 600,
        style: "normal",
      },
    ],
  });
}
