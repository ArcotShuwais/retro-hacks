import { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { EventData } from "../lib/types";
import { Field, Placeholder } from "./Placeholder";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { CalendarClock, Clock3 } from "lucide-react";

export function Schedule({ data }: { data: EventData }) {
  const { ui, schedule } = data;
  const copy = ui.schedule;
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (schedule.length === 0) {
    return (
      <section id="schedule" className="relative py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading copy={ui.sections.schedule} />
          <div className="panel flex flex-col items-center gap-3 p-8 text-center">
            <CalendarClock className="h-9 w-9 text-amber" aria-hidden="true" />
            <Placeholder data={data} className="text-base" />
          </div>
        </div>
      </section>
    );
  }

  const safeActive = Math.min(active, schedule.length - 1);
  const day = schedule[safeActive];

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % schedule.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + schedule.length) % schedule.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = schedule.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="schedule" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading copy={ui.sections.schedule} />

        <Reveal>
          <div
            role="tablist"
            aria-label={copy.tabsAria}
            className="flex flex-wrap gap-2 border-b border-phosphor-dim/45 pb-3"
          >
            {schedule.map((entry, index) => {
              const selected = index === safeActive;
              return (
                <button
                  key={`${entry.day}-${index}`}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`schedule-tab-${index}`}
                  aria-selected={selected}
                  aria-controls={`schedule-panel-${index}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={[
                    "glitch border px-4 py-2 font-display text-2xl leading-none tracking-wide transition-colors sm:px-5",
                    selected
                      ? "border-amber bg-amber text-[#160f00] shadow-[0_0_18px_rgba(255,176,0,0.3)]"
                      : "border-phosphor-dim/60 bg-black/30 text-phosphor/80 hover:border-phosphor hover:text-phosphor",
                  ].join(" ")}
                >
                  {entry.day}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          role="tabpanel"
          id={`schedule-panel-${safeActive}`}
          aria-labelledby={`schedule-tab-${safeActive}`}
          className="mt-6"
        >
          <motion.div
            key={safeActive}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="panel p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-phosphor-dim/40 pb-4">
              <h3 className="font-display text-4xl leading-none text-amber text-glow-amber">
                {day.day}
              </h3>
              <span className="font-body text-xs uppercase tracking-[0.16em] text-phosphor/70">
                <Field data={data} value={day.date} />
              </span>
            </div>

            {day.items.length > 0 ? (
              <ol className="mt-2">
                {day.items.map((item, index) => (
                  <li
                    key={index}
                    className="relative grid gap-2 border-b border-dashed border-phosphor-dim/35 py-5 pl-6 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-6"
                  >
                    <span
                      className="absolute left-0 top-[1.55rem] h-2.5 w-2.5 border border-phosphor bg-bg shadow-[0_0_8px_rgba(51,255,102,0.6)]"
                      aria-hidden="true"
                    />
                    <div className="flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.12em] text-amber">
                      <Clock3 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        <Field data={data} value={item.time} />
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-2xl leading-tight text-phosphor">
                        <Field data={data} value={item.title} />
                      </h4>
                      {item.description !== undefined && item.description !== null ? (
                        <p className="mt-1.5 font-body text-sm leading-relaxed text-phosphor/70">
                          <Field data={data} value={item.description} />
                        </p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="mt-5">
                <Placeholder data={data} />
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
