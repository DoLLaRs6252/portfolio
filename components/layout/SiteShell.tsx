"use client";

import { SmoothScrollProvider } from "@/components/animation/SmoothScrollProvider";

type SiteShellProps = {
  children: React.ReactNode;
};

export function SiteShell({ children }: SiteShellProps): React.ReactElement {
  return <SmoothScrollProvider>{children}</SmoothScrollProvider>;
}
