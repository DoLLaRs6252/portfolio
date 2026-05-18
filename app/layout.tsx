import type { Metadata } from "next";

import { site } from "@/lib/site";

import "./globals.css";
import { SmoothScroll } from "@/components/animation/SmoothScroll";

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactElement {
  return (
    <html lang="en">
      <body
        className='min-h-dvh font-sans antialiased'
      >
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
