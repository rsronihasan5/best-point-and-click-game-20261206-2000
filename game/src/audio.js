// audio.js — one job: every sound, made with WebAudio. No audio files.
let audioCtx = null;

export function ensureAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, dur, type, vol, when = 0) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const t = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function playClick(muted) { if (!muted) tone(660, 0.06, 'square', 0.04); }
export function playPickup(muted) { if (!muted) { tone(523, 0.09, 'sine', 0.08); tone(784, 0.12, 'sine', 0.08, 0.07); } }
export function playSuccess(muted) {
  if (muted) return;
  [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'sine', 0.09, i * 0.09));
}
export function playTick(muted) { if (!muted) tone(1200, 0.03, 'square', 0.02); }
export function playThud(muted) { if (!muted) tone(140, 0.12, 'triangle', 0.1); }
export function playChime(muted) {
  if (muted) return;
  // midnight: twelve bell strikes, deep and slow
  for (let i = 0; i < 12; i++) {
    tone(196, 1.6, 'sine', 0.14, i * 0.55);
    tone(392, 1.2, 'sine', 0.06, i * 0.55);
  }
}
export function playMeow(muted) {
  if (muted) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(620, t);
  osc.frequency.linearRampToValueAtTime(880, t + 0.18);
  osc.frequency.linearRampToValueAtTime(540, t + 0.4);
  gain.gain.setValueAtTime(0.07, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t); osc.stop(t + 0.5);
}
