type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 700;
  style: "normal";
};

/**
 * Loads a static Google Font subset for next/og (Satori needs raw TTF/OTF data,
 * not a CSS variable). Returns an empty list on failure so the image still
 * renders with the built-in fallback font.
 */
export async function loadGoogleFont(
  family: string,
  weight: OgFont["weight"],
  text: string,
): Promise<OgFont[]> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(cssUrl)).text();
    const fontUrl = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];

    if (!fontUrl) {
      return [];
    }

    const data = await (await fetch(fontUrl)).arrayBuffer();

    return [{ name: family, data, weight, style: "normal" }];
  } catch {
    return [];
  }
}
