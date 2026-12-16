import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { EventData } from "./lib/types";
import { getEventData } from "./lib/getEventData";
import { BOOT_STORAGE_KEY } from "./lib/format";
import { playBeep } from "./lib/sound";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";

import { CRTOverlay } from "./components/CRTOverlay";
import { BootScreen } from "./components/BootScreen";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Domains } from "./components/Domains";
import { Process } from "./components/Process";
import { Schedule } from "./components/Schedule";
import { Rules } from "./components/Rules";
import { Venue } from "./components/Venue";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { RegisterButton } from "./components/RegisterButton";
import { Terminal } from "./components/Terminal";
import { NotFound } from "./components/NotFound";

function isHomePath(): boolean {
  if (typeof window === "undefined") return true;
  const path = window.location.pathname;
  return path === "/" || path === "/index.html";
}

function readBooted(): boolean {
  try {
    return window.sessionStorage.getItem(BOOT_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [data, setData] = useState<EventData | null>(null);
  const [failed, setFailed] = useState(false);
  const [booted, setBooted] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    getEventData()
      .then((result) => {
        if (active) setData(result);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!data) return;
    if (reduced) {
      setBooted(true);
      return;
    }
    setBooted(readBooted());
  }, [data, reduced]);

  // Terminal beeps for interactive elements when sound is on (off by default).
  useEffect(() => {
    if (!data) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target || typeof target.closest !== "function") return;
      const el = target.closest('button, a[href], [role="tab"]');
      if (el) playBeep(540 + Math.random() * 180, 0.035);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [data]);

  const onBootDone = () => {
    try {
      window.sessionStorage.setItem(BOOT_STORAGE_KEY, "1");
    } catch {
      // sessionStorage can be blocked. The site still works.
    }
    setBooted(true);
  };

  let content: React.ReactNode;

  if (failed) {
    content = (
      <div className="flex min-h-screen items-center justify-center bg-bg p-6 text-center font-body text-sm text-phosphor">
        {data?.ui.error ?? "DATA LINK OFFLINE. RELOAD THE TERMINAL TO TRY AGAIN."}
      </div>
    );
  } else if (!data || booted === null) {
    content = <div className="min-h-screen bg-bg" aria-busy="true" />;
  } else if (!isHomePath()) {
    content = <NotFound data={data} />;
  } else if (!booted) {
    content = <BootScreen data={data} onDone={onBootDone} />;
  } else {
    content = (
      <>
        <a href="#main" className="skip-link">
          {data.ui.skipToContent}
        </a>
        <div className="pb-24 md:pb-0">
          <Navbar data={data} />
          <main id="main">
            <Hero data={data} />
            <About data={data} />
            <Domains data={data} />
            <Process data={data} />
            <Schedule data={data} />
            <Rules data={data} />
            <Venue data={data} />
            <FAQ data={data} />
          </main>
          <Footer data={data} />
        </div>
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-phosphor-dim/60 bg-bg/95 p-3 backdrop-blur-md md:hidden">
          <RegisterButton data={data} variant="sticky" />
        </div>
        <Terminal data={data} />
      </>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <CRTOverlay />
      {content}
    </MotionConfig>
  );
}
