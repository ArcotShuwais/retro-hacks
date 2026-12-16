import type { EventData } from "../lib/types";
import { isMissing } from "../lib/format";
import { Field, Placeholder } from "./Placeholder";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { RadiationMark } from "./RadiationMark";
import { ArrowUp, ArrowUpRight, Briefcase, Camera, Mail } from "lucide-react";

export function Footer({ data }: { data: EventData }) {
  const { ui, event, organiser, contacts, socials } = data;
  const copy = ui.contact;
  const footer = ui.footer;

  const socialItems = [
    { key: "instagram" as const, icon: Camera, url: socials.instagram, label: copy.socialLabels.instagram },
    { key: "linkedin" as const, icon: Briefcase, url: socials.linkedin, label: copy.socialLabels.linkedin },
    { key: "email" as const, icon: Mail, url: socials.email, label: copy.socialLabels.email },
  ];

  const socialHref = (key: "instagram" | "linkedin" | "email", url: string) => {
    if (key === "email" && !url.startsWith("mailto:") && !url.startsWith("http")) {
      return `mailto:${url}`;
    }
    return url;
  };

  return (
    <footer id="contact" className="relative mt-6 border-t border-rust/70 bg-black/35">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <SectionHeading copy={ui.sections.contact} />

        <div className="grid gap-8 lg:grid-cols-3 lg:gap-10">
          <Reveal>
            <div className="flex items-start gap-3">
              <RadiationMark className="h-10 w-10 shrink-0 text-amber" />
              <div className="min-w-0">
                <p className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-amber">
                  {copy.clubLabel}
                </p>
                <p className="mt-1 font-display text-4xl leading-none text-phosphor text-glow">
                  {organiser.club}
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-phosphor/75">
                  {organiser.institution}
                </p>
              </div>
            </div>
            <p className="mt-5 font-body text-xs leading-relaxed text-phosphor/60">
              {event.name} — {event.subtitle}. {event.tagline}
            </p>
            <p className="mt-2 font-body text-[0.62rem] uppercase tracking-[0.16em] text-phosphor/55">
              {ui.brand.system} // {ui.brand.vault} // {event.formatLabel}
            </p>
          </Reveal>

          <Reveal delay={0.07}>
            <p className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-amber">
              {copy.coordinatorsLabel}
            </p>
            {contacts.length > 0 ? (
              <ul className="mt-3 space-y-3">
                {contacts.map((contact, index) => (
                  <li key={`${contact.name}-${index}`} className="panel p-4">
                    <p className="font-display text-2xl leading-none text-phosphor">
                      {contact.name}
                    </p>
                    {contact.role ? (
                      <p className="mt-1 font-body text-[0.65rem] uppercase tracking-[0.14em] text-phosphor/65">
                        {contact.role}
                      </p>
                    ) : null}
                    <div className="mt-2 space-y-1 font-body text-xs text-phosphor/80">
                      <p>
                        {isMissing(contact.phone) ? (
                          <Placeholder data={data} />
                        ) : (
                          <a href={`tel:${contact.phone}`} className="underline-offset-2 hover:text-amber hover:underline">
                            {contact.phone}
                          </a>
                        )}
                      </p>
                      <p>
                        {isMissing(contact.email) ? (
                          <Placeholder data={data} />
                        ) : (
                          <a href={`mailto:${contact.email}`} className="underline-offset-2 hover:text-amber hover:underline">
                            {contact.email}
                          </a>
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="panel mt-3 p-4">
                <Field data={data} value={null} />
              </div>
            )}
          </Reveal>

          <Reveal delay={0.14}>
            <p className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-amber">
              {copy.socialsLabel}
            </p>
            <ul className="mt-3 border-t border-phosphor-dim/35">
              {socialItems.map((item) => {
                const Icon = item.icon;
                const missing = isMissing(item.url);
                return (
                  <li
                    key={item.key}
                    className="flex items-center justify-between gap-3 border-b border-phosphor-dim/35 py-3.5"
                  >
                    <span className="flex items-center gap-2.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-phosphor/80">
                      <Icon className="h-4 w-4 text-amber" aria-hidden="true" />
                      {item.label}
                    </span>
                    {missing ? (
                      <Placeholder data={data} />
                    ) : (
                      <a
                        href={socialHref(item.key, item.url as string)}
                        target={item.key === "email" ? undefined : "_blank"}
                        rel={item.key === "email" ? undefined : "noopener noreferrer"}
                        className="glitch inline-flex items-center gap-1 font-body text-xs font-semibold uppercase tracking-[0.1em] text-amber underline-offset-4 hover:underline"
                      >
                        {item.key === "email" ? (item.url as string) : item.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <div className="divider-rust my-10" aria-hidden="true" />

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-body text-xs text-phosphor/70">{footer.copyright}</p>
            <p className="font-body text-[0.65rem] text-phosphor/65">{footer.disclaimer}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-body text-[0.62rem] uppercase tracking-[0.16em] text-phosphor/60">
              {footer.terminalHint.split("~")[0]}
              <kbd className="mx-1 inline-block border border-phosphor-dim/70 bg-black/40 px-1.5 py-0.5 font-body text-[0.7rem] font-bold text-amber">
                ~
              </kbd>
              {footer.terminalHint.split("~")[1]}
            </span>
            <a href="#top" className="btn btn-sm glitch">
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              {footer.backToTop}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
