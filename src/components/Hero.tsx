import type { EventData } from "../lib/types";
import { Countdown } from "./Countdown";
import { RegisterButton } from "./RegisterButton";
import { Typewriter } from "./Typewriter";
import { Reveal } from "./Reveal";
import { RadiationMark } from "./RadiationMark";
import { ChevronDown } from "lucide-react";

export function Hero({ data }: { data: EventData }) {
  const { event, ui } = data;

  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-10 sm:pt-14 md:pb-24 md:pt-16">
      {/* Wasteland backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]" />
        <div className="absolute -top-32 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-phosphor/[0.08] blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rust/20 blur-3xl" />
        <RadiationMark className="absolute -right-24 top-24 hidden h-[30rem] w-[30rem] rotate-12 text-phosphor opacity-[0.055] lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-rust to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="flex items-center gap-2 font-body text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-amber">
                  <RadiationMark className="h-5 w-5" />
                  {ui.hero.presents}
                </span>
                <span className="border border-phosphor-dim/70 bg-black/30 px-2 py-1 font-body text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-phosphor/80">
                  {ui.hero.badge}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-6">
                <span className="flicker glitch block font-hero text-[clamp(2.1rem,7.2vw,4.9rem)] leading-[1.02] text-amber text-glow-amber">
                  {event.name}
                </span>
                <span className="glitch mt-1 block font-hero text-[clamp(2.5rem,9.4vw,6.6rem)] uppercase leading-[0.95] text-phosphor text-glow">
                  {event.subtitle}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-5 min-h-[2.4em] max-w-xl font-display text-2xl leading-tight text-phosphor/95 sm:text-3xl md:text-4xl">
                <Typewriter text={event.tagline} speed={34} startDelay={260} />
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <RegisterButton data={data} variant="hero" />
                <span className="font-body text-[0.62rem] uppercase tracking-[0.18em] text-phosphor/60">
                  {event.formatLabel}
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.14} y={28}>
            <Countdown data={data} />
          </Reveal>
        </div>

        <div className="mt-12 flex justify-center md:mt-16">
          <a
            href="#about"
            className="glitch inline-flex items-center gap-2 font-body text-[0.62rem] uppercase tracking-[0.24em] text-phosphor/65 transition-colors hover:text-amber"
          >
            {ui.hero.scroll}
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
