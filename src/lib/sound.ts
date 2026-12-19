import { isSoundOnLocal } from "./storage";

let ctx: AudioContext | null = null;
function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    try {
      ctx = new (
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      )();
    } catch {
      return null;
    }
  }
  return ctx;
}

function beep(freq: number, duration = 0.12, type: OscillatorType = "sine", vol = 0.15) {
  if (!isSoundOnLocal()) return;
  const c = getCtx();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.value = vol;
  o.connect(g).connect(c.destination);
  o.start();
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration);
  o.stop(c.currentTime + duration);
}

export const sfx = {
  place: () => beep(660, 0.1, "triangle"),
  wrong: () => beep(200, 0.15, "sawtooth", 0.08),
  win: () => {
    beep(523, 0.12, "triangle");
    setTimeout(() => beep(659, 0.12, "triangle"), 120);
    setTimeout(() => beep(784, 0.18, "triangle"), 240);
  },
  click: () => beep(440, 0.05, "sine", 0.08),
};
