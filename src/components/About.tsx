import type { EventData } from "../lib/types";
import { formatEventDate } from "../lib/format";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Field } from "./Placeholder";
import { Poster } from "./Poster";
import { CalendarDays, Clock, MapPin, Trophy, Users } from "lucide-react";

export function About({ data }: { data: EventData }) {
  const { ui, event, organiser, about } = data;
  const facts = ui.about.facts;
  const startLabel = formatEventDate(event.startDate);

  const rows = [
    { icon: CalendarDays, label: facts.date, value: startLabel },
    { icon: MapPin, label: facts.venue, value: event.venue },
    {
      icon: Clock,
      label: facts.duration,
      value: `${event.durationHours} ${facts.durationSuffix}`,
    },
    { icon: Trophy, label: facts.format, value: event.formatLabel },
    {
      icon: Users,
      label: facts.organiser,
      value: `${organiser.club}, ${organiser.shortInstitution}`,
    },
  ];

  return (
    <section id="about" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading copy={ui.sections.about} />

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          {/* Poster spot: stacks above the text on mobile, sits beside it on desktop. */}
          <div id="poster" className="lg:sticky lg:top-24 lg:self-start">
            <Reveal delay={0.05}>
              <Poster data={data} />
            </Reveal>
          </div>

          <div>
            <Reveal>
              <div className="space-y-4">
                {about.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? "font-body text-base leading-relaxed text-phosphor/95 sm:text-lg"
                        : "font-body text-sm leading-relaxed text-phosphor/75 sm:text-base"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 flex items-center gap-3" aria-hidden="true">
                <span className="h-px flex-1 bg-gradient-to-r from-rust to-transparent" />
                <span className="font-display text-xl text-rust">
                  // {event.operator} // {event.vault}
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-rust to-transparent" />
              </div>
            </Reveal>

            <Reveal delay={0.12} className="panel panel-rust mt-8 p-5 sm:p-6">
              <p className="mb-2 font-body text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-amber">
                {event.operator} // {event.vault}
              </p>
              <dl>
                {rows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.label}
                      className="flex items-start gap-3 border-b border-phosphor-dim/30 py-3 last:border-b-0"
                    >
                      <Icon className="mt-1 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                      <dt className="w-24 shrink-0 font-body text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-phosphor/65">
                        {row.label}
                      </dt>
                      <dd className="min-w-0 flex-1 font-display text-2xl leading-tight text-phosphor">
                        <Field data={data} value={row.value} />
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
