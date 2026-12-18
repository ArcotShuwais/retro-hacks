import type { EventData, Registration } from "./types";

export const BOOT_STORAGE_KEY = "retro-hacks-booted-v1";

/** True when a value is missing and must show the themed placeholder. */
export function isMissing(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed === "" || trimmed.toUpperCase() === "TBA";
  }
  return false;
}

/** Parse an ISO date string. Returns null when the value is missing or invalid. */
export function parseDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatEventDate(value: string | null | undefined): string | null {
  const date = parseDate(value);
  if (!date) return null;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatFee(fee: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(fee);
}

export type RegisterState = "open" | "soon" | "closed";

/** Derive the registration state and button label from event.json. */
export function getRegisterState(
  registration: Registration,
  ui: EventData["ui"],
): { state: RegisterState; label: string; href: string | null } {
  const url = isMissing(registration.registrationFormUrl)
    ? null
    : (registration.registrationFormUrl as string);

  if (registration.status === "closed") {
    return { state: "closed", label: ui.register.closed, href: null };
  }

  if (registration.open && url) {
    return { state: "open", label: ui.register.open, href: url };
  }

  return { state: "soon", label: ui.register.soon, href: null };
}

export type CountdownState = "tba" | "upcoming" | "live" | "ended";

export interface CountdownInfo {
  state: CountdownState;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** 0..1 progress through the event. Null for TBA and upcoming. */
  progress: number | null;
  start: Date | null;
  end: Date | null;
}

export function getCountdownInfo(event: EventData["event"], now: Date): CountdownInfo {
  const start = parseDate(event.startDate);
  const empty: CountdownInfo = {
    state: "tba",
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    progress: null,
    start,
    end: null,
  };

  if (!start) return empty;

  const durationMs =
    (typeof event.durationHours === "number" && event.durationHours > 0
      ? event.durationHours
      : 24) *
    60 *
    60 *
    1000;

  const parsedEnd = parseDate(event.endDate);
  const end = parsedEnd && parsedEnd.getTime() > start.getTime()
    ? parsedEnd
    : new Date(start.getTime() + durationMs);

  const nowMs = now.getTime();
  const startMs = start.getTime();
  const endMs = end.getTime();

  if (nowMs < startMs) {
    const diff = startMs - nowMs;
    const totalSeconds = Math.floor(diff / 1000);
    return {
      state: "upcoming",
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
      progress: null,
      start,
      end,
    };
  }

  if (nowMs < endMs) {
    const progress = Math.min(1, Math.max(0, (nowMs - startMs) / (endMs - startMs)));
    return {
      state: "live",
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      progress,
      start,
      end,
    };
  }

  return {
    state: "ended",
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    progress: 1,
    start,
    end,
  };
}

export function pad2(value: number): string {
  return String(Math.max(0, value)).padStart(2, "0");
}
