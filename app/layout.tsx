import type { Metadata } from "next";

import { AppContentGate } from "@/components/layout/AppContentGate";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { SITE_LOADER_ENABLED } from "@/lib/loading";
import { LoadingProvider } from "@/lib/LoadingContext";
import { site } from "@/lib/site";

import "./globals.css";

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
          {SITE_LOADER_ENABLED ? <LoadingScreen /> : null}
          <AppContentGate>{children}</AppContentGate>
        </LoadingProvider>
      </body>
    </html>
  );
}
