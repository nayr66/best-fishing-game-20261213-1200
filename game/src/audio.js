// audio.js — small synthesized sounds, no files, no network.
// Lantern chime, cast whoosh, bobber plip, bite chirp, reel, landed chime.
// Everything is oscillator and noise shaped on the fly.

let ctx = null;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type, gain, slideTo) {
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, ac.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + dur);
  amp.gain.setValueAtTime(gain || 0.08, ac.currentTime);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + dur);
}

function noiseBurst(dur, gain, filterFreq) {
  const ac = ensureContext();
  if (!ac) return;
  const len = Math.floor(ac.sampleRate * dur);
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = filterFreq || 900;
  const amp = ac.createGain();
  amp.gain.value = gain || 0.06;
  src.connect(filter).connect(amp).connect(ac.destination);
  src.start();
}

export const sounds = {
  chime() { tone(1560, 0.34, 'sine', 0.06, 780); setTimeout(() => tone(1040, 0.28, 'sine', 0.035, 620), 180); },
  cast() { noiseBurst(0.28, 0.05, 1400); },
  plip() { tone(620, 0.16, 'sine', 0.07, 240); },
  bite() { tone(1180, 0.1, 'square', 0.045); setTimeout(() => tone(1180, 0.12, 'square', 0.045), 110); },
  hook() { tone(340, 0.18, 'triangle', 0.1, 720); },
  reelClick() { noiseBurst(0.03, 0.025, 2600); },
  snap() { noiseBurst(0.12, 0.1, 3200); tone(180, 0.2, 'sawtooth', 0.05, 70); },
  landed(tier) {
    const base = 523 + tier * 60;
    [0, 4, 7, 12].forEach((step, i) =>
      setTimeout(() => tone(base * Math.pow(2, step / 12), 0.32, 'triangle', 0.08), i * 95));
  },
  coin() { tone(1568, 0.09, 'square', 0.04); setTimeout(() => tone(2093, 0.16, 'square', 0.04), 70); },
  denied() { tone(196, 0.18, 'square', 0.05, 147); },
};
