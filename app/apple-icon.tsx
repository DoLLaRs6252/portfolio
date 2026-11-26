import { ImageResponse } from "next/og";

import { BRAND_STAR_PATH, brandPalette } from "@/lib/brandPalette";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: brandPalette.espresso,
        }}
      >
        <svg width="120" height="120" viewBox="0 0 32 32">
          <path d={BRAND_STAR_PATH} fill={brandPalette.terracottaLight} />
        </svg>
      </div>
    ),
    size,
  );
}
