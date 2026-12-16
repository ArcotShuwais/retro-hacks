import type { EventData } from "../lib/types";
import { formatFee } from "../lib/format";
import { Field } from "./Placeholder";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { RegisterButton } from "./RegisterButton";
import { ChevronDown, ChevronRight } from "lucide-react";

export function Process({ data }: { data: EventData }) {
  const { ui, process } = data;
  const copy = ui.process;

  return (
    <section id="process" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading copy={ui.sections.process} />

        <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
          {process.map((step, index) => {
            const stageNumber = `${copy.stagePrefix} ${String(index + 1).padStart(2, "0")}`;
            const isLast = index === process.length - 1;

            return (
              <Reveal key={`${step.stage}-${index}`} as="li" delay={index * 0.09} className="relative h-full">
                <article className="panel glitch-card flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3 border-b border-phosphor-dim/40 pb-3">
                    <span className="font-display text-4xl leading-none text-amber text-glow-amber">
                      {stageNumber}
                    </span>
                    <span className="border border-phosphor-dim/65 bg-black/30 px-2 py-1 font-body text-[0.6rem] font-bold uppercase tracking-[0.16em] text-phosphor/85">
                      {step.stage}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl leading-[1.02] text-phosphor text-glow">
                    {step.title}
                  </h3>
                  <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-phosphor/75">
                    {step.description ? (
                      <Field data={data} value={step.description} />
                    ) : (
                      <Field data={data} value={null} />
                    )}
                  </p>

                  <div className="mt-5 border-t border-dashed border-phosphor-dim/45 pt-4">
                    <p className="font-body text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-phosphor/60">
                      {copy.feeLabel}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      {typeof step.fee === "number" ? (
                        <span className="font-display text-4xl leading-none text-amber text-glow-amber">
                          {formatFee(step.fee)}
                        </span>
                      ) : (
                        <span className="font-display text-4xl leading-none text-phosphor/80">
                          {copy.noFee}
                        </span>
                      )}
                      {step.note ? (
                        <span className="font-body text-xs leading-snug text-phosphor/70">
                          {step.note}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </article>

                {!isLast ? (
                  <>
                    <span
                      className="absolute -bottom-[1.9rem] left-1/2 -translate-x-1/2 text-amber md:hidden"
                      aria-hidden="true"
                    >
                      <ChevronDown className="h-6 w-6" />
                    </span>
                    <span
                      className="absolute -right-[1.2rem] top-1/2 hidden -translate-y-1/2 text-amber md:block"
                      aria-hidden="true"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </span>
                  </>
                ) : null}
              </Reveal>
            );
          })}
        </ol>

        <Reveal delay={0.1} className="mt-10 flex justify-center md:mt-12">
          <RegisterButton data={data} variant="process" />
        </Reveal>
      </div>
    </section>
  );
}
