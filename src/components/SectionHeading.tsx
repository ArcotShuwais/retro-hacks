import type { SectionCopy } from "../lib/types";
import { Reveal } from "./Reveal";
import { Typewriter } from "./Typewriter";

export function SectionHeading({
  copy,
  fileNumber,
}: {
  copy: SectionCopy;
  fileNumber?: string;
}) {
  return (
    <Reveal className="mb-8 md:mb-12">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-amber" aria-hidden="true" />
        <p className="font-body text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-amber">
          {copy.kicker}
          {fileNumber ? <span className="sr-only">{fileNumber}</span> : null}
        </p>
      </div>
      <h2 className="mt-3 font-display text-4xl leading-[0.95] text-phosphor text-glow sm:text-5xl md:text-6xl">
        <Typewriter text={copy.title} speed={22} />
      </h2>
      {copy.intro ? (
        <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-phosphor/75 sm:text-base">
          {copy.intro}
        </p>
      ) : null}
    </Reveal>
  );
}
