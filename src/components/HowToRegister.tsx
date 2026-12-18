import type { EventData } from "../lib/types";
import { RegisterButton } from "./RegisterButton";
import { ClipboardList } from "lucide-react";

/** Short registration steps. Uses the same single Google Form link as the hero. */
export function HowToRegister({ data }: { data: EventData }) {
  const copy = data.ui.howToRegister;

  return (
    <div id="register" className="panel scroll-mt-24 p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-phosphor-dim/40 pb-4">
        <div>
          <p className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-amber">
            {copy.kicker}
          </p>
          <h3 className="mt-2 font-display text-3xl leading-none text-phosphor text-glow sm:text-4xl">
            {copy.title}
          </h3>
        </div>
        <span className="flex items-center gap-2 border border-amber/70 bg-amber/[0.08] px-2.5 py-1.5 font-body text-[0.6rem] font-bold uppercase tracking-[0.16em] text-amber">
          <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
          {copy.formBadge}
        </span>
      </div>

      <ol className="mt-5 space-y-3">
        {copy.steps.map((step, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-amber bg-amber/10 font-display text-xl leading-none text-amber">
              {index + 1}
            </span>
            <p className="pt-1 font-body text-sm leading-relaxed text-phosphor/90">{step}</p>
          </li>
        ))}
      </ol>

      <p className="mt-5 border-t border-dashed border-phosphor-dim/45 pt-4 font-body text-xs leading-relaxed text-phosphor/70">
        {copy.feeNote}
      </p>

      <div className="mt-5 flex justify-center">
        <RegisterButton data={data} variant="process" />
      </div>
    </div>
  );
}
