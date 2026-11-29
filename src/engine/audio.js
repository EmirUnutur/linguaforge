/**
 * Procedural Web Audio UI Sound Effects (optional, toggleable in topbar)
 */

let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx && typeof window !== 'undefined') {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, { type = 'sine', gain = 0.08, delay = 0 } = {}) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  g.gain.setValueAtTime(0.001, now);
  g.gain.exponentialRampToValueAtTime(gain, now + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSfx(kind, enabled = true) {
  if (!enabled) return;
  try {
    if (kind === 'flip') {
      playTone(340, 0.07, { type: 'triangle', gain: 0.05 });
    } else if (kind === 'success') {
      playTone(523.25, 0.14, { type: 'sine', gain: 0.07, delay: 0 });
      playTone(659.25, 0.18, { type: 'sine', gain: 0.08, delay: 0.08 });
    } else if (kind === 'combo') {
      playTone(523.25, 0.12, { type: 'sine', gain: 0.07, delay: 0 });
      playTone(659.25, 0.12, { type: 'sine', gain: 0.07, delay: 0.07 });
      playTone(783.99, 0.16, { type: 'sine', gain: 0.08, delay: 0.14 });
      playTone(1046.5, 0.24, { type: 'triangle', gain: 0.07, delay: 0.21 });
    } else if (kind === 'miss') {
      playTone(210, 0.16, { type: 'sawtooth', gain: 0.045, delay: 0 });
      playTone(175, 0.18, { type: 'sawtooth', gain: 0.04, delay: 0.09 });
    } else if (kind === 'click') {
      playTone(460, 0.045, { type: 'sine', gain: 0.035 });
    }
  } catch {
    // Ignore audio context block before user gesture
  }
}
