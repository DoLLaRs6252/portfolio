import type { Metadata, Viewport } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";

import { SiteShell } from "@/components/layout/SiteShell";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { SITE_LOADER_ENABLED } from "@/lib/loading";
import { LoadingProvider } from "@/lib/LoadingContext";
import { site, siteUrl } from "@/lib/site";

import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — ${site.headline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name} — ${site.headline}`,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.headline}`,
    description: site.description,
  },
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
    <html lang="en" className={`${interTight.variable} ${jetBrainsMono.variable}`}>
      <body
        suppressHydrationWarning
        className="paper-grain min-h-dvh font-sans antialiased"
      >
        <LoadingProvider>
          {SITE_LOADER_ENABLED ? <LoadingScreen /> : null}
          <SiteShell>{children}</SiteShell>
        </LoadingProvider>
      </body>
    </html>
  );
}
