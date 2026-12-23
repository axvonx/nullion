// Scratch sounds: rough placeholders to judge pace by, never the final audio. A board's cues name these.
let ac;
export const wake = () => { ac ??= new AudioContext(); void ac.resume(); };

function noise(dur, freq, gain) {
  const buf = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
  const src = ac.createBufferSource(), band = ac.createBiquadFilter(), vol = ac.createGain();
  src.buffer = buf; band.type = 'bandpass'; band.frequency.value = freq; vol.gain.value = gain;
  src.connect(band).connect(vol).connect(ac.destination); src.start();
}
function tone(from, to, dur, gain, type = 'square') {
  const osc = ac.createOscillator(), vol = ac.createGain(), t = ac.currentTime;
  osc.type = type; osc.frequency.setValueAtTime(from, t); osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  vol.gain.setValueAtTime(gain, t); vol.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(vol).connect(ac.destination); osc.start(); osc.stop(t + dur);
}
export const SOUNDS = {
  key: () => noise(0.04, 2600, 0.5),
  enter: () => { noise(0.08, 1100, 0.8); tone(130, 65, 0.12, 0.08); },
  print: () => tone(523, 523, 0.09, 0.05),
  glitch: () => { tone(740, 392, 0.08, 0.04); noise(0.06, 4000, 0.15); },
  land: () => tone(98, 49, 0.25, 0.25, 'triangle'),
  fall: () => tone(523, 65, 1, 0.05, 'sawtooth'),
  climb: () => tone(98, 784, 0.3, 0.05, 'sawtooth'),
};
