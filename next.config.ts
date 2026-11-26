import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  // Serve PDFs (the CV) as downloads, so browsers that ignore the `download`
  // attribute (iOS, in-app and embedded browsers) don't replace the page with them.
  async headers() {
    return [
      {
        source: "/:file.pdf",
        headers: [{ key: "Content-Disposition", value: "attachment" }],
      },
    ];
  },
};

export default nextConfig;
