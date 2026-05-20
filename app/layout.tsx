import type { Metadata } from "next";

import { site } from "@/lib/site";

import "./globals.css";
import { SmoothScrollProvider } from "@/components/animation/SmoothScrollProvider";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { LoadingProvider } from "@/lib/LoadingContext";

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
        suppressHydrationWarning
        className="min-h-dvh font-sans antialiased"
      >
        <LoadingProvider>
          <LoadingScreen />
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </LoadingProvider>
      </body>
    </html>
  );
}
