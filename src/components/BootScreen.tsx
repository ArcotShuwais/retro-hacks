import { useEffect, useRef, useState } from "react";
import type { EventData } from "../lib/types";
import { SegmentedBar } from "./SegmentedBar";
import { RadiationMark } from "./RadiationMark";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

interface BootScreenProps {
  data: EventData;
  onDone: () => void;
}

/** Fake terminal boot sequence. Skippable with Esc or the skip button. */
export function BootScreen({ data, onDone }: BootScreenProps) {
  const reduced = usePrefersReducedMotion();
  const boot = data.boot;
  const lines = boot.lines;
  const [visibleCount, setVisibleCount] = useState(1);
  const [ready, setReady] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (reduced) {
      onDoneRef.current();
      return;
    }

    const step = 270;
    const timers: number[] = [];

    for (let index = 2; index <= lines.length; index += 1) {
      timers.push(
        window.setTimeout(() => setVisibleCount(index), (index - 1) * step),
      );
    }
    const finishAt = lines.length * step + 120;
    timers.push(window.setTimeout(() => setReady(true), finishAt));
    timers.push(window.setTimeout(() => onDoneRef.current(), finishAt + 720));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onDoneRef.current();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [reduced, lines.length]);

  const shown = lines.slice(0, Math.min(visibleCount, lines.length));
  const progress = lines.length === 0 ? 1 : shown.length / lines.length;

  return (
    <div
      className="fixed inset-0 z-[500] flex items-center justify-center bg-bg p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={boot.ariaLabel}
    >
      <div className="w-full max-w-2xl">
        <div className="mb-4 flex items-center gap-3">
          <RadiationMark className="h-8 w-8 text-amber" />
          <p className="font-display text-2xl text-amber text-glow-amber sm:text-3xl">
            {boot.title}
          </p>
        </div>

        <div className="panel p-5 sm:p-8">
          <div
            className="min-h-[13rem] space-y-1 font-body text-sm leading-relaxed text-phosphor sm:min-h-[15rem] sm:text-base"
            aria-live="polite"
          >
            {shown.map((line, index) => (
              <p key={index} className={index === shown.length - 1 ? "text-phosphor" : "text-phosphor/80"}>
                {line}
              </p>
            ))}
            {!ready ? (
              <span className="tw-caret" aria-hidden="true" />
            ) : (
              <p className="pt-2 font-display text-2xl text-amber text-glow-amber">
                {boot.ready}
              </p>
            )}
          </div>

          <SegmentedBar value={progress} label={boot.title} className="mt-5" />

          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="font-body text-[0.65rem] uppercase tracking-[0.2em] text-phosphor/60">
              {Math.round(progress * 100)}%
            </span>
            <button type="button" onClick={onDone} className="btn btn-sm glitch" autoFocus>
              {boot.skip}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
