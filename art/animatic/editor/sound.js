// Scratch sounds: rough placeholders to judge pace and feel by, never the final audio. A board's cues name these, or its own.
let ac, bus;
/** Playback needs a gesture first. `into` lets a check render the same sounds offline. */
export function wake(into) {
  if (into || !ac) {
    ac = into ?? new AudioContext(); bus = ac.createGain(); bus.gain.value = 2.4; const guard = ac.createDynamicsCompressor(), room = ac.createDelay(1), back = ac.createGain(), dull = ac.createBiquadFilter(), wet = ac.createGain();
    room.delayTime.value = 0.13; back.gain.value = 0.28; dull.frequency.value = 2200; wet.gain.value = 0.16; guard.threshold.value = -14;
    bus.connect(guard).connect(ac.destination); bus.connect(room); room.connect(dull).connect(back).connect(room); dull.connect(wet).connect(guard); // a small dark room behind everything
  }
  if (ac.state === 'suspended' && !into) void ac.resume();
}
/** Gain and pan for one voice: up over `swell` of its length (0 = struck), then away. */
function voice(at, dur, gain, pan, swell) {
  const vol = ac.createGain(), pos = ac.createStereoPanner(), t = ac.currentTime + at, top = t + Math.max(0.002, dur * swell); pos.pan.value = Math.max(-1, Math.min(1, pan));
  vol.gain.setValueAtTime(0.0001, t); vol.gain.exponentialRampToValueAtTime(gain, top); vol.gain.exponentialRampToValueAtTime(0.0001, t + dur); vol.connect(pos).connect(bus); return [vol, t];
}
let hiss;
export const kit = {
  /** f slides to `to` over `glide` seconds (default: its whole length). cut: low-pass, sliding to cutTo. */
  tone({ f, to, dur, gain, type = 'triangle', at = 0, pan = 0, cut, cutTo, swell = 0, glide = dur }) {
    const [vol, t] = voice(at, dur, gain, pan, swell), osc = ac.createOscillator(); osc.type = type; osc.frequency.setValueAtTime(f, t); if (to) osc.frequency.exponentialRampToValueAtTime(to, t + glide);
    if (cut) { const low = ac.createBiquadFilter(); low.frequency.setValueAtTime(cut, t); if (cutTo) low.frequency.exponentialRampToValueAtTime(cutTo, t + dur); osc.connect(low).connect(vol); } else osc.connect(vol);
    osc.start(t); osc.stop(t + dur + 0.02);
  },
  noise({ dur, freq, to, q = 1, gain, at = 0, pan = 0, swell = 0 }) {
    if (hiss?.sampleRate !== ac.sampleRate) { hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = hiss.getChannelData(0); let r = 1; for (let i = 0; i < d.length; i++) { r = (r * 16807) % 2147483647; d[i] = (r / 2147483647) * 2 - 1; } }
    const [vol, t] = voice(at, dur, gain, pan, swell), src = ac.createBufferSource(), band = ac.createBiquadFilter(); src.buffer = hiss; src.loop = true; band.type = 'bandpass'; band.Q.value = q; band.frequency.setValueAtTime(freq, t); if (to) band.frequency.exponentialRampToValueAtTime(to, t + dur);
    src.connect(band).connect(vol); src.start(t, (at * 7.3 + freq / 977) % 0.9); src.stop(t + dur + 0.02);
  },
};
export const SOUNDS = {
  key: (S) => S.noise({ dur: 0.04, freq: 2600, gain: 0.5 }),
  enter: (S) => { S.noise({ dur: 0.08, freq: 1100, gain: 0.8 }); S.tone({ f: 130, to: 65, dur: 0.12, gain: 0.1 }); },
  land: (S) => S.tone({ f: 98, to: 49, dur: 0.25, gain: 0.25 }),
  fall: (S) => S.tone({ f: 523, to: 65, dur: 1, gain: 0.05, type: 'sawtooth' }),
  climb: (S) => S.tone({ f: 98, to: 784, dur: 0.3, gain: 0.05, type: 'sawtooth' }),
};
