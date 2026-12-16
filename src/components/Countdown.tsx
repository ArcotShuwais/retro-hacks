import { useEffect, useState } from "react";
import type { EventData } from "../lib/types";
import { getCountdownInfo, pad2 } from "../lib/format";
import { SegmentedBar } from "./SegmentedBar";
import { Placeholder } from "./Placeholder";
import { Clock3 } from "lucide-react";

interface CountdownProps {
  data: EventData;
  className?: string;
}

/** Live mission clock. Handles TBA, upcoming, live and ended states. */
export function Countdown({ data, className = "" }: CountdownProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const info = getCountdownInfo(data.event, now);
  const c = data.ui.countdown;
  const status =
    info.state === "live"
      ? c.live
      : info.state === "ended"
        ? c.ended
        : info.state === "upcoming"
          ? ""
          : c.tbaLabel;

  const ariaLabel =
    info.state === "upcoming"
      ? `${c.ariaLabel}: ${info.days} ${c.days}, ${info.hours} ${c.hours}, ${info.minutes} ${c.minutes}, ${info.seconds} ${c.seconds}`
      : `${c.ariaLabel}: ${status}`;

  return (
    <div className={`panel p-4 sm:p-5 ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-phosphor-dim/45 pb-3">
        <div className="flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-amber" aria-hidden="true" />
          <h2 className="font-display text-2xl leading-none text-amber text-glow-amber sm:text-[1.7rem]">
            {c.title}
          </h2>
        </div>
        {info.state === "live" ? (
          <span className="flex items-center gap-2 font-body text-[0.65rem] font-bold tracking-[0.18em] text-amber">
            <span className="pulse-dot pulse-dot-amber" aria-hidden="true" />
            {c.live}
          </span>
        ) : (
          <span className="font-body text-[0.6rem] tracking-[0.18em] text-phosphor/60">
            {data.ui.brand.vault}
          </span>
        )}
      </div>

      <div role="timer" aria-live="off" aria-label={ariaLabel} className="pt-5">
        {info.state === "tba" ? (
          <div className="flex flex-col items-center gap-4 py-3 text-center">
            <span className="font-display text-5xl leading-none text-phosphor text-glow sm:text-6xl">
              {c.tbaLabel}
            </span>
            <Placeholder data={data} className="text-sm" />
            <p className="max-w-xs font-body text-[0.68rem] uppercase tracking-[0.14em] text-phosphor/65">
              {c.tbaSub}
            </p>
          </div>
        ) : info.state === "upcoming" ? (
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {[
              { value: info.days > 99 ? info.days : pad2(info.days), label: c.days },
              { value: pad2(info.hours), label: c.hours },
              { value: pad2(info.minutes), label: c.minutes },
              { value: pad2(info.seconds), label: c.seconds },
            ].map((unit) => (
              <div
                key={unit.label}
                className="border border-phosphor-dim/50 bg-black/35 px-1 py-3 text-center sm:px-2 sm:py-4"
              >
                <span className="block font-display text-3xl leading-none text-phosphor text-glow tabular-nums sm:text-4xl md:text-5xl">
                  {unit.value}
                </span>
                <span className="mt-2 block font-body text-[0.58rem] font-semibold tracking-[0.18em] text-phosphor/70">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        ) : info.state === "live" ? (
          <div className="flex flex-col items-center gap-2 py-3 text-center">
            <span className="flex items-center gap-3 font-display text-6xl leading-none text-amber text-glow-amber sm:text-7xl">
              <span className="pulse-dot pulse-dot-amber" aria-hidden="true" />
              {c.live}
            </span>
            <p className="font-body text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-amber/90">
              {c.liveSub}
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-3 text-center">
            <span className="font-display text-6xl leading-none text-phosphor/85 sm:text-7xl">
              {c.ended}
            </span>
            <p className="font-body text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-phosphor/65">
              {c.endedSub}
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 border-t border-phosphor-dim/35 pt-3">
        <div className="mb-2 flex items-center justify-between gap-3 font-body text-[0.58rem] uppercase tracking-[0.18em] text-phosphor/65">
          <span>
            {info.state === "live"
              ? c.progressLive
              : info.state === "ended"
                ? c.progressDone
                : info.state === "upcoming"
                  ? c.progressWait
                  : c.tbaSub}
          </span>
          {info.state === "live" && info.progress !== null ? (
            <span className="tabular-nums">{Math.round(info.progress * 100)}%</span>
          ) : info.state === "ended" ? (
            <span className="tabular-nums">100%</span>
          ) : null}
        </div>
        <SegmentedBar
          value={
            info.state === "upcoming" || info.state === "tba"
              ? null
              : info.state === "live"
                ? (info.progress ?? 0)
                : 1
          }
          label={c.ariaLabel}
        />
      </div>
    </div>
  );
}
