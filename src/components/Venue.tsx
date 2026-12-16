import type { EventData } from "../lib/types";
import { isMissing } from "../lib/format";
import { Field, Placeholder } from "./Placeholder";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Building2, MapPin, Navigation } from "lucide-react";

export function Venue({ data }: { data: EventData }) {
  const { ui, event, organiser } = data;
  const copy = ui.venue;
  const hasMap = !isMissing(event.mapEmbedUrl);

  return (
    <section id="venue" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading copy={ui.sections.venue} />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          <Reveal className="panel panel-rust flex flex-col p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <Building2 className="mt-1 h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-amber">
                  {copy.campusLabel}
                </p>
                <p className="mt-1.5 font-display text-3xl leading-[1.05] text-phosphor text-glow">
                  {organiser.institution}
                </p>
              </div>
            </div>

            <div className="divider-rust my-5" aria-hidden="true" />

            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-amber">
                  {copy.venueLabel}
                </p>
                <p className="mt-1.5 font-display text-3xl leading-tight text-phosphor">
                  <Field data={data} value={event.venue} />
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-dashed border-phosphor-dim/40 pt-4">
              <span className="flex items-center gap-1.5 font-body text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-phosphor/70">
                <Navigation className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                {event.formatLabel}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="panel p-2">
            {hasMap ? (
              <iframe
                src={event.mapEmbedUrl as string}
                title={copy.mapAria}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[300px] w-full border-0 sm:h-[360px] lg:h-full lg:min-h-[340px]"
              />
            ) : (
              <div
                role="img"
                aria-label={`${copy.mapTitle}: ${ui.placeholder}`}
                className="bg-grid relative flex h-[300px] w-full flex-col items-center justify-center gap-3 border border-dashed border-phosphor-dim/50 bg-black/35 p-5 text-center sm:h-[360px] lg:h-full lg:min-h-[340px]"
              >
                <MapPin className="h-10 w-10 text-amber" aria-hidden="true" />
                <p className="font-display text-3xl leading-none text-phosphor/85">
                  {copy.mapTitle}
                </p>
                <Placeholder data={data} className="text-sm" />
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
