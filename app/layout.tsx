import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";

import { SiteShell } from "@/components/layout/SiteShell";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { SITE_LOADER_ENABLED } from "@/lib/loading";
import { LoadingProvider } from "@/lib/LoadingContext";
import { site } from "@/lib/site";

import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#e1dcc9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactElement {
  return (
    <html lang="en" className={interTight.variable}>
      <body
        suppressHydrationWarning
        className="min-h-dvh font-sans antialiased"
      >
        <LoadingProvider>
          {SITE_LOADER_ENABLED ? <LoadingScreen /> : null}
          <SiteShell>{children}</SiteShell>
        </LoadingProvider>
      </body>
    </html>
  );
}
