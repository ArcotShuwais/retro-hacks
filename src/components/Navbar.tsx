import { useEffect, useState } from "react";
import type { EventData } from "../lib/types";
import { setSoundEnabled } from "../lib/sound";
import { RegisterButton } from "./RegisterButton";
import { RadiationMark } from "./RadiationMark";
import { Menu, Volume2, VolumeX, X } from "lucide-react";

export function Navbar({ data }: { data: EventData }) {
  const { ui, event } = data;
  const [soundOn, setSoundOn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-phosphor-dim/60 bg-bg/92 backdrop-blur-md">
      <div className="h-[2px] w-full bg-rust" aria-hidden="true" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2.5" aria-label={`${event.name} — ${event.subtitle}`}>
          <RadiationMark className="h-8 w-8 shrink-0 text-amber" />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-[1.55rem] leading-none text-phosphor text-glow">
              {event.subtitle.toUpperCase()}
            </span>
            <span className="mt-1 hidden truncate font-body text-[0.52rem] font-semibold uppercase tracking-[0.18em] text-phosphor/60 sm:block">
              {ui.brand.system} // {ui.brand.vault}
            </span>
          </span>
        </a>

        <nav aria-label={ui.nav.ariaLabel} className="hidden items-center gap-4 lg:flex xl:gap-5">
          {ui.nav.links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link glitch">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            className="btn btn-sm glitch px-2.5"
            aria-pressed={soundOn}
            aria-label={soundOn ? ui.nav.soundDisable : ui.nav.soundEnable}
            title={soundOn ? ui.nav.soundDisable : ui.nav.soundEnable}
          >
            {soundOn ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden xl:inline">
              {soundOn ? ui.nav.soundOnLabel : ui.nav.soundOffLabel}
            </span>
          </button>

          <div className="hidden sm:block">
            <RegisterButton data={data} variant="nav" />
          </div>

          <button
            type="button"
            className="btn btn-sm glitch px-2.5 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? ui.nav.menuClose : ui.nav.menuOpen}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-phosphor-dim/50 bg-bg/97 px-4 pb-5 pt-4 backdrop-blur-md lg:hidden"
        >
          <nav aria-label={ui.nav.ariaLabel} className="grid grid-cols-2 gap-x-4 gap-y-1">
            {ui.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="glitch border-b border-phosphor-dim/25 py-2.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-phosphor/85 hover:text-amber"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 sm:hidden">
            <RegisterButton data={data} variant="menu" className="w-full" />
          </div>
        </div>
      ) : null}
    </header>
  );
}
