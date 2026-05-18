import { HeroReveal } from "@/components/animation/HeroReveal";
import { site } from "@/lib/site";

export function HeroSection(): React.ReactElement {
  return (
    <div className="flex items-center min-h-screen border-b border-black/8 py-20 dark:border-white/15 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        {/* <p className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          {site.heroEyebrow}
        </p> */}
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {site.name}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {site.headline}
        </p>
      </div>
    </div>
  );
}
