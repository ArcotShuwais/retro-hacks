import { useId, useState } from "react";
import type { Domain, EventData } from "../lib/types";
import { Field, Placeholder } from "./Placeholder";
import { Modal, ModalCloseButton } from "./Modal";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import {
  ArrowUpRight,
  BarChart3,
  Cpu,
  FileText,
  Link2,
  Lock,
  Network,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  cpu: Cpu,
  network: Network,
  link: Link2,
  chart: BarChart3,
};

function DomainModal({
  data,
  domain,
  onClose,
}: {
  data: EventData;
  domain: Domain;
  onClose: () => void;
}) {
  const titleId = useId();
  const copy = data.ui.domains;
  const Icon = ICONS[domain.icon] ?? FileText;

  return (
    <Modal open onClose={onClose} labelledBy={titleId} className="max-w-xl">
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-phosphor-dim/60 bg-black/35">
              <Icon className="h-6 w-6 text-amber" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-amber">
                {copy.modalKicker}
              </p>
              <h2
                id={titleId}
                className="mt-1 font-display text-3xl leading-none text-phosphor text-glow sm:text-4xl"
              >
                {domain.name}
              </h2>
            </div>
          </div>
          <ModalCloseButton label={copy.close} onClose={onClose} />
        </div>

        <div className="divider-rust my-5" aria-hidden="true" />

        {domain.problems.length > 0 ? (
          <div>
            <p className="mb-3 font-body text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-phosphor/65">
              {domain.problems.length} {copy.problemCount}
            </p>
            <ul className="space-y-3">
              {domain.problems.map((problem) => (
                <li key={problem.code} className="border border-phosphor-dim/45 bg-black/30 p-4">
                  <p className="font-body text-[0.68rem] font-bold tracking-[0.16em] text-amber">
                    {problem.code}
                  </p>
                  <h3 className="mt-1 font-display text-2xl leading-tight text-phosphor">
                    <Field data={data} value={problem.title} />
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-phosphor/80">
                    {problem.description ? (
                      <Field data={data} value={problem.description} />
                    ) : (
                      <Placeholder data={data} />
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex items-start gap-3 border border-dashed border-amber/60 bg-amber/[0.06] p-4 sm:p-5">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
            <p className="font-body text-sm font-semibold leading-relaxed text-amber sm:text-base">
              {copy.classified}
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}

export function Domains({ data }: { data: EventData }) {
  const { ui, domains } = data;
  const [openId, setOpenId] = useState<string | null>(null);
  const selected = domains.find((domain) => domain.id === openId) ?? null;
  const copy = ui.domains;

  return (
    <section id="domains" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading copy={ui.sections.domains} />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {domains.map((domain, index) => {
            const Icon = ICONS[domain.icon] ?? FileText;
            const code = `${copy.cardCodePrefix}-${String(index + 1).padStart(2, "0")}`;
            const spanClass =
              index < 2
                ? "lg:col-span-3"
                : index === domains.length - 1
                  ? "sm:col-span-2 lg:col-span-2"
                  : "lg:col-span-2";

            return (
              <Reveal
                key={domain.id}
                delay={index * 0.06}
                className={`h-full ${spanClass}`}
              >
                <article className="panel glitch-card flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center border border-phosphor-dim/60 bg-black/35">
                      <Icon className="h-6 w-6 text-amber" aria-hidden="true" />
                    </span>
                    <span className="font-body text-[0.62rem] font-semibold tracking-[0.2em] text-phosphor/55">
                      {code}
                    </span>
                  </div>

                  <h3 className="mt-5 flex-1 font-display text-3xl leading-[1.02] text-phosphor text-glow">
                    {domain.name}
                  </h3>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    {domain.problems.length > 0 ? (
                      <span className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-amber">
                        {domain.problems.length} {copy.problemCount}
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 font-body text-[0.62rem] uppercase tracking-[0.14em] text-phosphor/55">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <Placeholder data={data} className="!text-[0.62rem]" />
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenId(domain.id)}
                    aria-haspopup="dialog"
                    className="btn btn-sm glitch mt-5 w-full justify-between"
                  >
                    <span>{copy.viewButton}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {selected ? (
        <DomainModal data={data} domain={selected} onClose={() => setOpenId(null)} />
      ) : null}
    </section>
  );
}
