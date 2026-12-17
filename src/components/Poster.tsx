import { useState } from "react";
import type { EventData } from "../lib/types";
import { isMissing } from "../lib/format";
import { ImageIcon } from "lucide-react";
import { RadiationMark } from "./RadiationMark";

/**
 * Official event poster spot.
 * Set `poster` in src/data/event.json to an image path in /public
 * (for example "/poster.png"). When it is null or the image fails to load,
 * a themed placeholder shows in the same 3:4 frame, so the layout never jumps.
 */
export function Poster({ data }: { data: EventData }) {
  const copy = data.ui.poster;
  const src = isMissing(data.poster) ? null : (data.poster as string);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = src !== null && failedSrc !== src;

  return (
    <figure className="panel panel-rust overflow-hidden">
      <div className="hazard-tape" aria-hidden="true" />

      <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-4">
        <span className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-amber">
          {copy.label}
        </span>
        <span className="pulse-dot pulse-dot-amber" aria-hidden="true" />
      </div>

      <div className="relative aspect-[3/4] w-full overflow-hidden border-y border-rust/70 bg-black/60">
        {showImage ? (
          <img
            src={src as string}
            alt={copy.alt}
            onError={() => setFailedSrc(src)}
            className="h-full w-full object-contain"
          />
        ) : (
          <div
            role="img"
            aria-label={`${copy.alt}: ${copy.placeholder}`}
            className="bg-grid relative flex h-full w-full flex-col items-center justify-center gap-4 p-5 text-center"
          >
            <RadiationMark className="absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 text-amber opacity-[0.07]" />
            <ImageIcon className="h-10 w-10 text-amber" aria-hidden="true" />
            <p className="relative font-display text-3xl leading-none text-phosphor/90 text-glow sm:text-4xl">
              {copy.title}
            </p>
            <span className="placeholder-tag relative text-xs sm:text-sm">{copy.placeholder}</span>
            <p className="relative font-body text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-phosphor/65">
              {copy.hint}
            </p>
          </div>
        )}
        <div className="poster-scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2.5 sm:px-4">
        <span className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-amber">
          {copy.hint}
        </span>
        <span className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-phosphor/75">
          {copy.caption}
        </span>
      </figcaption>

      <div className="hazard-tape" aria-hidden="true" />
    </figure>
  );
}
