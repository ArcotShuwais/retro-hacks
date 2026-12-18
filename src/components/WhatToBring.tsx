import type { EventData } from "../lib/types";
import { Reveal } from "./Reveal";
import { AlertTriangle, Check, ClipboardList } from "lucide-react";

/** Packing checklist for teams. All text comes from event.json. */
export function WhatToBring({ data }: { data: EventData }) {
  const copy = data.whatToBring;
  if (!copy || copy.items.length === 0) return null;

  return (
    <Reveal className="mt-6">
      <aside aria-labelledby="what-to-bring-title" className="panel p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-phosphor-dim/40 pb-3">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-amber" aria-hidden="true" />
            <h3
              id="what-to-bring-title"
              className="font-display text-3xl leading-none text-amber text-glow-amber"
            >
              {copy.title}
            </h3>
          </div>
          <span className="font-body text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-phosphor/60">
            {copy.kicker}
          </span>
        </div>

        <p className="mt-4 font-body text-sm text-phosphor/80">{copy.intro}</p>

        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {copy.items.map((item, index) => (
            <li
              key={`${item}-${index}`}
              className="flex items-center gap-3 border border-phosphor-dim/45 bg-black/30 px-3 py-2.5"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-amber/70 bg-amber/10">
                <Check className="h-3.5 w-3.5 text-amber" strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="font-body text-sm text-phosphor/90">{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 flex items-start gap-2 border-l-2 border-amber/70 bg-amber/[0.05] px-3 py-2 font-body text-xs leading-relaxed text-phosphor/85">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
          <span>{copy.note}</span>
        </p>
      </aside>
    </Reveal>
  );
}
