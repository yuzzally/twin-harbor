// Tiny WebAudio synth: harbour bells for finds, a soft thud for misses,
// a little arpeggio when a scene is cleared. No audio files.
let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, dur, type, gain, when = 0, slideTo = null) {
  const ac = ensure();
  if (!ac || muted) return;
  const t = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

export const audio = {
  get muted() { return muted; },
  toggleMute() { muted = !muted; return muted; },
  unlock() { ensure(); },
  found(combo = 1) {
    const base = 660 + Math.min(combo, 8) * 55;
    tone(base, 0.28, "sine", 0.16);
    tone(base * 1.5, 0.34, "sine", 0.11, 0.07);
    tone(base * 2, 0.2, "triangle", 0.05, 0.07);
  },
  miss() { tone(180, 0.22, "triangle", 0.13, 0, 110); },
  hint() { tone(1180, 0.16, "sine", 0.08); tone(1560, 0.22, "sine", 0.07, 0.1); },
  click() { tone(520, 0.07, "triangle", 0.06); },
  clear() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.42, "sine", 0.13, i * 0.11)); },
  fail() { [392, 330, 262].forEach((f, i) => tone(f, 0.4, "triangle", 0.11, i * 0.16)); },
};
