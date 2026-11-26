import { ImageResponse } from "next/og";

import { BRAND_STAR_PATH, brandPalette } from "@/lib/brandPalette";
import { loadGoogleFont } from "@/lib/ogFont";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STACK_LINE = "NestJS · React · Next.js · Rails · Go";

export default async function OpenGraphImage(): Promise<ImageResponse> {
  const { cream, creamMuted, espresso, terracottaLight } = brandPalette;
  const firstName = site.firstName.toLowerCase();
  const lastName = site.lastName.toLowerCase();
  // Google Fonts subsets to just these glyphs, keeping the download tiny.
  const fontText = [site.headline, firstName, lastName, STACK_LINE].join("");
  const fonts = [
    ...(await loadGoogleFont("Inter Tight", 700, fontText)),
    ...(await loadGoogleFont("Inter Tight", 400, fontText)),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          fontFamily: "Inter Tight",
          fontWeight: 700,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "50%",
            padding: "48px 64px 8px",
            background: cream,
            color: espresso,
          }}
        >
          <div style={{ display: "flex", fontSize: 36, letterSpacing: -1 }}>
            {site.headline}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 168,
              lineHeight: 1,
              letterSpacing: -6,
            }}
          >
            {firstName}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "50%",
            padding: "20px 64px 48px",
            background: espresso,
            color: cream,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 112,
              lineHeight: 0.9,
              letterSpacing: -5,
            }}
          >
            {lastName}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 24,
              fontWeight: 400,
              color: creamMuted,
            }}
          >
            <span>{STACK_LINE}</span>
            <svg width="44" height="44" viewBox="0 0 32 32">
              <path d={BRAND_STAR_PATH} fill={terracottaLight} />
            </svg>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
