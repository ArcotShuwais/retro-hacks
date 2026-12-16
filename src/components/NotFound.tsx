import { useEffect } from "react";
import type { EventData } from "../lib/types";
import { RadiationMark } from "./RadiationMark";
import { ArrowLeft } from "lucide-react";

/** 404 page rendered for any path other than "/" (and "/index.html"). */
export function NotFound({ data }: { data: EventData }) {
  const copy = data.ui.notFound;

  useEffect(() => {
    const previous = document.title;
    document.title = `${copy.documentTitle} | ${data.event.name}`;
    return () => {
      document.title = previous;
    };
  }, [copy.documentTitle, data.event.name]);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16 text-center sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
        <RadiationMark className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 text-amber opacity-[0.045]" />
      </div>

      <div className="flex items-center gap-2 font-body text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-amber">
        <RadiationMark className="h-5 w-5" />
        {copy.kicker}
      </div>

      <p className="flicker glitch mt-4 font-hero text-[clamp(5.5rem,24vw,14rem)] leading-none text-amber text-glow-amber">
        {copy.code}
      </p>

      <h1 className="mt-2 font-display text-5xl leading-none text-phosphor text-glow sm:text-6xl">
        {copy.title}
      </h1>

      <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-phosphor/75 sm:text-base">
        {copy.body}
      </p>

      <a href="/" className="btn btn-primary glitch mt-8">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {copy.cta}
      </a>

      <p className="mt-10 font-body text-[0.62rem] uppercase tracking-[0.18em] text-phosphor/65">
        {data.organiser.club} // {data.organiser.shortInstitution}
      </p>
    </main>
  );
}
