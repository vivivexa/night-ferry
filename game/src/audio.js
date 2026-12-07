// Night Ferry — generated harbour sounds: bell, crank, horn, gull.
// Everything is synthesised with WebAudio; the game ships no audio files.

let ctx = null;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type, gain, when = 0) {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur);
}

export function ringBell() {
  tone(880, 1.4, 'sine', 0.18);
  tone(1318, 1.0, 'sine', 0.08);
  tone(587, 1.8, 'sine', 0.06, 0.05);
}

export function crankCreak() {
  tone(140, 0.18, 'sawtooth', 0.05);
  tone(110, 0.22, 'sawtooth', 0.04, 0.16);
  tone(165, 0.3, 'sawtooth', 0.05, 0.34);
}

export function oilSquirt() {
  tone(420, 0.12, 'triangle', 0.08);
  tone(300, 0.16, 'triangle', 0.06, 0.1);
}

export function keyTurn() {
  tone(1240, 0.08, 'square', 0.05);
  tone(830, 0.14, 'square', 0.05, 0.09);
}

export function ferryHorn() {
  tone(98, 1.6, 'sawtooth', 0.14);
  tone(147, 1.6, 'sawtooth', 0.07);
}

export function gullCry() {
  tone(1560, 0.16, 'sine', 0.06);
  tone(1180, 0.22, 'sine', 0.05, 0.14);
}

export function successChime() {
  tone(659, 0.3, 'sine', 0.09);
  tone(988, 0.45, 'sine', 0.09, 0.14);
}
