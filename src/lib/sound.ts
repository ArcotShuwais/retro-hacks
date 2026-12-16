let audioContext: AudioContext | null = null;
let enabled = false;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioContext) audioContext = new Ctor();
  return audioContext;
}

export function setSoundEnabled(value: boolean): void {
  enabled = value;
  if (value) {
    const ctx = getContext();
    if (ctx && ctx.state === "suspended") {
      void ctx.resume();
    }
  }
}

export function isSoundEnabled(): boolean {
  return enabled;
}

/** Play a short original square-wave terminal beep. Silent when sound is off. */
export function playBeep(frequency = 620, duration = 0.045, volume = 0.025): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(frequency, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  } catch {
    // Audio is optional. Ignore playback errors.
  }
}
