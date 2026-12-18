import type { EventData, Rule } from "../lib/types";
import { Field } from "./Placeholder";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { WhatToBring } from "./WhatToBring";
import {
  AlertTriangle,
  Bot,
  Coffee,
  GitBranch,
  Hammer,
  Home,
  Hourglass,
  Laptop,
  MapPin,
  ScrollText,
  Users,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  alert: AlertTriangle,
  home: Home,
  coffee: Coffee,
  scroll: ScrollText,
  pending: Hourglass,
  hammer: Hammer,
  git: GitBranch,
  laptop: Laptop,
  pin: MapPin,
  bot: Bot,
  users: Users,
};

function DangerRule({ data, rule }: { data: EventData; rule: Rule }) {
  return (
    <div className="hazard-box overflow-hidden">
      <div className="hazard-tape" aria-hidden="true" />
      <div className="flex items-start gap-4 p-5 sm:p-6">
        <AlertTriangle className="mt-0.5 h-7 w-7 shrink-0 text-danger text-glow-danger" aria-hidden="true" />
        <div className="min-w-0">
          {rule.label ? (
            <h3 className="font-display text-3xl leading-none text-danger text-glow-danger">
              {rule.label}
            </h3>
          ) : null}
          <p className="mt-2 font-body text-sm font-medium leading-relaxed text-phosphor/95 sm:text-base">
            {rule.text ? <Field data={data} value={rule.text} /> : <Field data={data} value={null} />}
          </p>
        </div>
      </div>
      <div className="hazard-tape" aria-hidden="true" />
    </div>
  );
}

export function Rules({ data }: { data: EventData }) {
  const { ui, rules } = data;
  const dangerRules = rules.filter((rule) => rule.type === "danger");
  const infoRules = rules.filter((rule) => rule.type !== "danger" && rule.type !== "pending");
  const pendingRules = rules.filter((rule) => rule.type === "pending");

  return (
    <section id="rules" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading copy={ui.sections.rules} />

        {dangerRules.length > 0 ? (
          <div className="space-y-4">
            {dangerRules.map((rule, index) => (
              <Reveal key={`danger-${index}`}>
                <DangerRule data={data} rule={rule} />
              </Reveal>
            ))}
          </div>
        ) : null}

        {infoRules.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {infoRules.map((rule, index) => {
              const Icon = ICONS[rule.icon ?? ""] ?? ScrollText;
              return (
                <Reveal key={`info-${index}`} delay={index * 0.07} className="h-full">
                  <article className="panel glitch-card flex h-full flex-col p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-phosphor-dim/60 bg-black/35">
                        <Icon className="h-5 w-5 text-amber" aria-hidden="true" />
                      </span>
                      {rule.label ? (
                        <h3 className="font-body text-[0.65rem] font-bold uppercase tracking-[0.18em] text-amber">
                          {rule.label}
                        </h3>
                      ) : null}
                    </div>
                    <p className="mt-4 font-body text-sm leading-relaxed text-phosphor/90">
                      {rule.text ? <Field data={data} value={rule.text} /> : <Field data={data} value={null} />}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        ) : null}

        <WhatToBring data={data} />

        {pendingRules.length > 0 ? (
          <div className="mt-6 space-y-4">
            {pendingRules.map((rule, index) => (
              <Reveal key={`pending-${index}`}>
                <div className="flex flex-col items-center gap-3 border border-dashed border-amber/60 bg-amber/[0.05] p-5 text-center sm:flex-row sm:justify-center sm:gap-4 sm:p-6">
                  <Hourglass className="h-6 w-6 shrink-0 text-amber" aria-hidden="true" />
                  <div>
                    {rule.label ? (
                      <p className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-phosphor/60">
                        {rule.label}
                      </p>
                    ) : null}
                    <p className="mt-1 font-display text-2xl leading-none text-amber text-glow-amber sm:text-3xl">
                      {rule.text ? <Field data={data} value={rule.text} /> : ui.rules.pending}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
