import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { EventData } from "../lib/types";
import { Field } from "./Placeholder";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { ChevronDown } from "lucide-react";

export function FAQ({ data }: { data: EventData }) {
  const { ui, faq } = data;
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading copy={ui.sections.faq} />

        <div className="mx-auto max-w-3xl space-y-3" role="list" aria-label={ui.faq.listAria}>
          {faq.map((item, index) => {
            const open = openIndex === index;
            const buttonId = `${baseId}-q-${index}`;
            const panelId = `${baseId}-a-${index}`;

            return (
              <Reveal key={index} delay={index * 0.04}>
                <div
                  role="listitem"
                  className={`border transition-colors ${
                    open
                      ? "border-amber/70 bg-amber/[0.04]"
                      : "border-phosphor-dim/50 bg-black/25"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="glitch flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
                    >
                      <span className="font-display text-2xl leading-tight text-phosphor sm:text-3xl">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-amber transition-transform duration-200 ${
                          open ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        key="content"
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-dashed border-phosphor-dim/35 px-4 py-4 font-body text-sm leading-relaxed text-phosphor/85 sm:px-5">
                          <Field data={data} value={item.answer} />
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
