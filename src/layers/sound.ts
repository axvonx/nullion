import type { SoundProfile } from '#src/audio/layer-sound';
import type { LayerId } from '#src/core/layers';

/** What each layer sounds like: its synth timbre and the recipes of its small sounds (docs/sound.md), top of the stack first. */

const application: SoundProfile = {
  timbre: { wave: 'triangle', filterHz: 5200, q: 0.8, gainScale: 1.0, reverbWet: 0.24 },
  critterCall: (snd, t, p) => {
    // Cheerful little 2–3 note pixel songbird chirp
    const base = 1180 + Math.random() * 260;
    snd.voice({ freq: base, toFreq: base * 1.32, at: t, dur: 0.055, wave: 'triangle', gain: 0.21, pan: p });
    snd.voice({ freq: base * 1.18, toFreq: base * 1.48, at: t + 0.065, dur: 0.065, wave: 'triangle', gain: 0.19, pan: p });
    if (Math.random() > 0.45) {
      snd.voice({ freq: base * 1.45, toFreq: base * 1.25, at: t + 0.14, dur: 0.05, wave: 'triangle', gain: 0.15, pan: p });
    }
  },
  artifact: (snd, t, pan) => {
    // Distant soft UI notification pop / gentle two-note triangle pip
    snd.voice({ freq: 784, at: t, dur: 0.05, wave: 'triangle', gain: 0.055, pan });
    if (Math.random() > 0.45) {
      snd.voice({ freq: 1046.5, at: t + 0.055, dur: 0.07, wave: 'triangle', gain: 0.045, pan });
    }
  },
};

const internet: SoundProfile = {
  timbre: { wave: 'triangle', filterHz: 5200, q: 0.8, gainScale: 1.0, reverbWet: 0.24 },
  critterCall: application.critterCall,
};

const browser: SoundProfile = {
  timbre: { wave: 'triangle', filterHz: 5200, q: 0.8, gainScale: 1.0, reverbWet: 0.24 },
  critterCall: application.critterCall,
};

const runtime: SoundProfile = {
  timbre: { wave: 'pulse25', filterHz: 3600, q: 1.4, gainScale: 0.92, reverbWet: 0.2 },
  critterCall: (snd, t, p) => {
    // Bouncy helper-blob upward boing / bloop
    const base = 360 + Math.random() * 90;
    snd.voice({ freq: base, toFreq: base * 1.75, at: t, dur: 0.095, wave: 'pulse25', filterHz: 2200, q: 2.2, gain: 0.21, pan: p });
    snd.voice({ freq: base * 1.5, at: t + 0.08, dur: 0.045, wave: 'triangle', gain: 0.15, pan: p });
  },
  artifact: (snd, t, pan) => {
    // Tiny rising GC spark / glassy FM micro-chime
    snd.fmVoice({ carrierHz: 520 + Math.random() * 240, toCarrierHz: 880, modRatio: 2.5, modIndex: 110, at: t, dur: 0.09, gain: 0.055, pan });
  },
};

const bytecode: SoundProfile = {
  timbre: { wave: 'pulse25', filterHz: 3600, q: 1.4, gainScale: 0.92, reverbWet: 0.2 },
  critterCall: runtime.critterCall,
};

const jit: SoundProfile = {
  timbre: { wave: 'pulse25', filterHz: 3600, q: 1.4, gainScale: 0.92, reverbWet: 0.2 },
  critterCall: runtime.critterCall,
};

const libraries: SoundProfile = {
  timbre: { wave: 'pulse25', filterHz: 3600, q: 1.4, gainScale: 0.92, reverbWet: 0.2 },
  critterCall: (snd, t, p) => {
    // Same blob vocabulary, toned down a few notes and softer
    const base = 260 + Math.random() * 60;
    snd.voice({ freq: base, toFreq: base * 1.45, at: t, dur: 0.105, wave: 'triangle', filterHz: 1400, q: 1.5, gain: 0.19, pan: p });
  },
  artifact: runtime.artifact,
};

const linker: SoundProfile = {
  timbre: { wave: 'pulse25', filterHz: 3600, q: 1.4, gainScale: 0.92, reverbWet: 0.2 },
  critterCall: libraries.critterCall,
};

const userspace: SoundProfile = {
  timbre: { wave: 'pulse12', filterHz: 2800, q: 2.0, gainScale: 0.86, reverbWet: 0.16 },
  critterCall: (snd, t, p) => {
    // Mischievous low crunchy daemon mutter / double chuckle
    const base = 175 + Math.random() * 45;
    snd.voice({ freq: base, toFreq: base * 0.82, at: t, dur: 0.055, wave: 'pulse12', filterHz: 1100, gain: 0.2, pan: p, crush: true });
    snd.voice({ freq: base * 1.15, toFreq: base * 0.9, at: t + 0.068, dur: 0.065, wave: 'pulse12', filterHz: 1200, gain: 0.18, pan: p, crush: true });
  },
  artifact: (snd, t, pan) => {
    // Rapid 2-pip bit-crushed IRQ / bus-trace packet burst + tiny static tick
    snd.noiseBurst({ at: t, dur: 0.016, type: 'bandpass', filterHz: 2400, gain: 0.06, pan, crush: true });
    snd.voice({ freq: 440 + Math.floor(Math.random() * 4) * 110, at: t, dur: 0.032, wave: 'pulse12', gain: 0.065, pan, crush: true });
    snd.voice({ freq: 660 + Math.floor(Math.random() * 3) * 90, at: t + 0.042, dur: 0.028, wave: 'pulse12', gain: 0.05, pan: -pan * 0.5, crush: true });
  },
};

const kernel: SoundProfile = {
  timbre: { wave: 'pulse12', filterHz: 2800, q: 2.0, gainScale: 0.86, reverbWet: 0.16 },
  critterCall: (snd, t, p) => {
    // Robotic thread-bot servo blip + crisp 2-pip IRQ chirp
    snd.fmVoice({ carrierHz: 480, toCarrierHz: 720, modRatio: 2.5, modIndex: 140, at: t, dur: 0.065, gain: 0.19, pan: p, crush: true });
    snd.voice({ freq: 880, at: t + 0.07, dur: 0.028, wave: 'pulse12', gain: 0.17, pan: p, crush: true });
  },
  artifact: userspace.artifact,
  cross: (snd, t) => {
    snd.thud(t, 140, 50, 0.18, 0.42);
    snd.noiseBurst({ at: t, dur: 0.22, type: 'bandpass', filterHz: 2400, toFilterHz: 260, q: 2.2, gain: 0.36, crush: true });
  },
};

const kernelEntry: SoundProfile = {
  timbre: { wave: 'pulse12', filterHz: 2800, q: 2.0, gainScale: 0.86, reverbWet: 0.16 },
  critterCall: kernel.critterCall,
};

const kernelVfs: SoundProfile = {
  timbre: kernelEntry.timbre,
  critterCall: kernel.critterCall,
  // A pipe valve opening, then the fifth Ab-Eb: the lookup lands.
  cross: (k, t) => {
    k.noiseBurst({ at: t, dur: 0.12, type: 'bandpass', filterHz: 300, q: 1.5, gain: 0.4 });
    k.thud(t, 110, 55, 0.25, 0.4);
    k.voice({ freq: 207.65, at: t + 0.14, dur: 0.09, wave: 'square', gain: 0.1, filterHz: 2600 });
    k.voice({ freq: 311.13, at: t + 0.24, dur: 0.12, wave: 'square', gain: 0.1, filterHz: 2600 });
  },
  // The capsule seating in its flange: a dull clunk and one note of the layer's chord.
  setpiece: (k, t, pan) => {
    k.thud(t, 140, 70, 0.25, 0.25);
    k.noiseBurst({ at: t, dur: 0.05, type: 'bandpass', filterHz: 2000, q: 1.5, gain: 0.12, pan });
    const notes = [207.65, 261.63, 311.13, 392];
    k.voice({ freq: notes[Math.floor(Math.random() * 4)]! * 2, at: t + 0.12, dur: 0.08, wave: 'square', gain: 0.06, filterHz: 2600, pan });
  },
};

const kernelMm: SoundProfile = {
  ...kernel,
  // A low thud, then a riffle of pages.
  cross: (k, t) => {
    k.thud(t, 98, 49, 0.25, 0.4);
    for (let i = 0; i < 14; i++) k.noiseBurst({ at: t + 0.02 + i * 0.022, dur: 0.018, type: 'bandpass', filterHz: 3500, q: 3, gain: 0.12 });
  },
};

const kernelBlock: SoundProfile = {
  timbre: kernelEntry.timbre,
  critterCall: kernel.critterCall,
  // A latch, a heavy thud, then a short run of ticks: bios going down the queue.
  cross: (k, t) => {
    k.noiseBurst({ at: t, dur: 0.06, type: 'bandpass', filterHz: 900, q: 4, gain: 0.5 });
    k.thud(t, 98, 49, 0.25, 0.35);
    for (let i = 0; i < 6; i++) k.noiseBurst({ at: t + 0.08 + i * 0.03, dur: 0.025, type: 'bandpass', filterHz: 4200, q: 6, gain: 0.08 });
  },
  // A coupling: the clank, and the G-Bb of the bed on a buffer's ring.
  setpiece: (k, t, pan) => {
    k.noiseBurst({ at: t, dur: 0.05, type: 'bandpass', filterHz: 1600, q: 8, gain: 0.35, pan });
    k.noiseBurst({ at: t + 0.03, dur: 0.08, type: 'bandpass', filterHz: 700, q: 5, gain: 0.22, pan });
    for (const f of [196, 233.08]) k.voice({ freq: f, at: t, dur: 0.35, wave: 'sawtooth', gain: 0.04, filterHz: 1800, pan });
  },
};

const kernelSched: SoundProfile = {
  timbre: kernel.timbre,
  critterCall: kernel.critterCall,
  // Two clock ticks, then the F an octave up: the reader goes to sleep.
  cross: (k, t) => {
    k.noiseBurst({ at: t, dur: 0.03, type: 'bandpass', filterHz: 2500, q: 8, gain: 0.25 });
    k.noiseBurst({ at: t + 0.22, dur: 0.03, type: 'bandpass', filterHz: 1800, q: 8, gain: 0.25 });
    k.voice({ freq: 349.23, at: t + 0.45, dur: 0.9, wave: 'sine', gain: 0.1 });
    k.voice({ freq: 698.46, at: t + 0.45, dur: 0.5, wave: 'sine', gain: 0.03 });
  },
  // A car passing: the escapement's soft tick.
  setpiece: (k, t, pan) => {
    k.noiseBurst({ at: t, dur: 0.04, type: 'bandpass', filterHz: 1100, q: 5, gain: 0.16, pan });
  },
};

const kernelArch: SoundProfile = {
  timbre: { wave: 'pulse12', filterHz: 2800, q: 2.0, gainScale: 0.86, reverbWet: 0.16 },
  critterCall: kernel.critterCall,
};

const drivers: SoundProfile = {
  timbre: { wave: 'pulse12', filterHz: 2800, q: 2.0, gainScale: 0.86, reverbWet: 0.16 },
  critterCall: (snd, t, p) => {
    // Fast bus-beetle click-clack skitter
    for (let k = 0; k < 3; k++) {
      snd.noiseBurst({ at: t + k * 0.032, dur: 0.014, type: 'highpass', filterHz: 2800 + k * 400, gain: 0.17, pan: p, crush: true });
      snd.voice({ freq: 640 + k * 140, at: t + k * 0.032, dur: 0.02, wave: 'square', gain: 0.14, pan: p, crush: true });
    }
  },
  artifact: userspace.artifact,
};

const busFabric: SoundProfile = {
  timbre: { wave: 'pulse12', filterHz: 2800, q: 2.0, gainScale: 0.86, reverbWet: 0.16 },
  critterCall: drivers.critterCall,
};

const firmware: SoundProfile = {
  timbre: { wave: 'square', filterHz: 4200, q: 1.0, gainScale: 0.84, reverbWet: 0.1 },
  critterCall: (snd, t, p) => {
    // Sentinel drone: distant miniature 1000 Hz POST ping + relay click
    snd.noiseBurst({ at: t, dur: 0.012, type: 'highpass', filterHz: 3200, gain: 0.16, pan: p, reverb: 0 });
    snd.voice({ freq: 1000, at: t + 0.012, dur: 0.045, wave: 'square', gain: 0.18, pan: p, reverb: 0.1 });
  },
  artifact: (snd, t, pan) => {
    // Distant miniature BIOS POST micro-beep or relay tick
    if (Math.random() > 0.4) {
      snd.voice({ freq: 1000, at: t, dur: 0.038, wave: 'square', gain: 0.06, pan, reverb: 0.1 });
    } else {
      snd.noiseBurst({ at: t, dur: 0.014, type: 'highpass', filterHz: 3200, gain: 0.07, pan, reverb: 0 });
    }
  },
  cross: (snd, t) => {
    snd.noiseBurst({ at: t, dur: 0.018, type: 'highpass', filterHz: 3000, gain: 0.22, reverb: 0 });
    snd.voice({ freq: 1000, at: t + 0.015, dur: 0.15, wave: 'square', gain: 0.34, attack: 0.002, reverb: 0.15 });
  },
};

const ringMinus1: SoundProfile = {
  timbre: { wave: 'pulse25', filterHz: 1500, q: 2.4, gainScale: 0.82, reverbWet: 0.32 },
  critterCall: (snd, t, p) => {
    // Twin mirror-wisps: stereo-crossing detuned FM shimmer (left ↔ right)
    snd.fmVoice({ carrierHz: 440, modRatio: 2, modIndex: 110, at: t, dur: 0.16, gain: 0.18, pan: p, toPan: -p, swell: true });
    snd.fmVoice({ carrierHz: 447, modRatio: 2, modIndex: 110, at: t + 0.04, dur: 0.16, gain: 0.16, pan: -p, toPan: p, swell: true });
  },
  artifact: (snd, t) => {
    // Faint stereo-echoing dual-voice VM mirror ping
    snd.fmVoice({ carrierHz: 440, modRatio: 2, modIndex: 90, at: t, dur: 0.12, gain: 0.06, pan: -0.65, swell: true });
    snd.fmVoice({ carrierHz: 447, modRatio: 2, modIndex: 90, at: t + 0.09, dur: 0.12, gain: 0.05, pan: 0.65, swell: true });
  },
  cross: (snd, t) => {
    snd.fmVoice({ carrierHz: 440, modRatio: 2, modIndex: 140, at: t, dur: 0.32, gain: 0.24, pan: -0.6, toPan: 0.6, swell: true });
    snd.fmVoice({ carrierHz: 448, modRatio: 2, modIndex: 140, at: t + 0.03, dur: 0.32, gain: 0.24, pan: 0.6, toPan: -0.6, swell: true });
  },
};

const vmm: SoundProfile = {
  timbre: { wave: 'pulse25', filterHz: 1500, q: 2.4, gainScale: 0.82, reverbWet: 0.32 },
  critterCall: ringMinus1.critterCall,
};

const ept: SoundProfile = {
  timbre: { wave: 'pulse25', filterHz: 1500, q: 2.4, gainScale: 0.82, reverbWet: 0.32 },
  critterCall: ringMinus1.critterCall,
};

const ringMinus2: SoundProfile = {
  timbre: { wave: 'pulse25', filterHz: 1300, q: 2.2, gainScale: 0.8, reverbWet: 0 },
  cross: (snd, t) => {
    snd.voice({ freq: 380, toFreq: 48, at: t, dur: 0.14, wave: 'square', filterHz: 1400, toFilterHz: 240, gain: 0.34, reverb: 0 });
    snd.noiseBurst({ at: t + 0.12, dur: 0.025, type: 'highpass', filterHz: 2600, gain: 0.28, reverb: 0 });
  },
};

const smram: SoundProfile = {
  timbre: { wave: 'pulse25', filterHz: 1300, q: 2.2, gainScale: 0.8, reverbWet: 0 },
};

const ringMinus3: SoundProfile = {
  timbre: { wave: 'square', filterHz: 6000, q: 0.7, gainScale: 0.88, reverbWet: 0, short: true },
  critterCall: (snd, t, p) => {
    // Stark 1-bit piezo bit-mote snap
    snd.voice({ freq: Math.random() > 0.5 ? 1760 : 880, at: t, dur: 0.02, wave: 'square', gain: 0.19, pan: p, crush: true, reverb: 0 });
  },
  artifact: (snd, t, pan) => {
    // Stark 1-bit piezo micro-snap / bit-flip tick
    snd.voice({ freq: Math.random() > 0.5 ? 1760 : 880, at: t, dur: 0.018, wave: 'square', gain: 0.065, pan, crush: true, reverb: 0 });
  },
  cross: (snd, t) => {
    snd.noiseBurst({ at: t, dur: 0.02, type: 'highpass', filterHz: 4000, gain: 0.3, crush: true, reverb: 0 });
    snd.voice({ freq: 1760, at: t, dur: 0.045, wave: 'square', gain: 0.32, attack: 0.001, reverb: 0 });
    snd.voice({ freq: 880, at: t + 0.06, dur: 0.035, wave: 'square', gain: 0.26, attack: 0.001, reverb: 0 });
  },
};

const meMinixUser: SoundProfile = {
  timbre: { wave: 'pulse12', filterHz: 3400, q: 2.6, gainScale: 0.78, reverbWet: 0.08, short: true },
  critterCall: (snd, t, p) => {
    snd.voice({ freq: 920 + Math.random() * 240, toFreq: 680, at: t, dur: 0.04, wave: 'pulse12', gain: 0.17, pan: p, crush: true });
  },
};

const meMinixKern: SoundProfile = {
  timbre: { wave: 'pulse12', filterHz: 3400, q: 2.6, gainScale: 0.78, reverbWet: 0.08, short: true },
  critterCall: meMinixUser.critterCall,
};

const uarch: SoundProfile = {
  timbre: { wave: 'square', filterHz: 5400, q: 1.2, gainScale: 0.82, reverbWet: 0.06, short: true },
  critterCall: (snd, t, p) => {
    snd.voice({ freq: 1320, at: t, dur: 0.022, wave: 'square', gain: 0.17, pan: p, reverb: 0.05 });
  },
};

const microcode: SoundProfile = {
  timbre: uarch.timbre,
  critterCall: uarch.critterCall,
  // A tape winding up to speed, the click of the slot, and the C pedal under an Ab: the patch is in.
  cross: (k, t) => {
    k.voice({ freq: 200, toFreq: 1400, at: t, dur: 0.45, wave: 'sawtooth', gain: 0.05, filterHz: 3000 });
    k.noiseBurst({ at: t + 0.46, dur: 0.02, type: 'bandpass', filterHz: 5000, q: 2, gain: 0.3 });
    k.voice({ freq: 65.41, at: t + 0.4, dur: 1.2, wave: 'triangle', gain: 0.15, filterHz: 300 });
    k.voice({ freq: 207.65, at: t + 0.5, dur: 0.6, wave: 'square', gain: 0.025, filterHz: 1200 });
  },
};

const rtl: SoundProfile = {
  timbre: { wave: 'square', filterHz: 5400, q: 1.2, gainScale: 0.82, reverbWet: 0.06, short: true },
  critterCall: uarch.critterCall,
};

const cmos: SoundProfile = {
  timbre: { wave: 'triangle', filterHz: 3200, q: 1.8, gainScale: 0.82, reverbWet: 0.18 },
  critterCall: (snd, t, p) => {
    snd.fmVoice({ carrierHz: 660, modRatio: 3.1, modIndex: 120, at: t, dur: 0.09, gain: 0.18, pan: p });
  },
};

const litho: SoundProfile = {
  timbre: { wave: 'sine', filterHz: 2600, q: 1.2, gainScale: 0.76, reverbWet: 0.38 },
  critterCall: (snd, t, p) => {
    const f = 880 + Math.random() * 320;
    snd.voice({ freq: f, toFreq: f * 1.12, at: t, dur: 0.14, wave: 'sine', gain: 0.16, pan: p, reverb: 0.35 });
  },
};

const bandgap: SoundProfile = {
  timbre: { wave: 'sine', filterHz: 2600, q: 1.2, gainScale: 0.76, reverbWet: 0.38 },
  critterCall: litho.critterCall,
};

const landauer: SoundProfile = {
  timbre: { wave: 'sine', filterHz: 2600, q: 1.2, gainScale: 0.76, reverbWet: 0.38 },
  critterCall: (snd, t, p) => {
    const f = 110;
    snd.voice({ freq: f, toFreq: f * 1.12, at: t, dur: 0.14, wave: 'sine', gain: 0.16, pan: p, reverb: 0.35 });
  },
};

export const LAYER_SOUND: Record<LayerId, SoundProfile> = {
  internet,
  browser,
  application,
  bytecode,
  jit,
  runtime,
  libraries,
  linker,
  userspace,
  'kernel-entry': kernelEntry,
  'kernel-vfs': kernelVfs,
  'kernel-mm': kernelMm,
  'kernel-block': kernelBlock,
  'kernel-sched': kernelSched,
  kernel,
  'kernel-arch': kernelArch,
  drivers,
  'bus-fabric': busFabric,
  firmware,
  vmm,
  'ring-1': ringMinus1,
  ept,
  'ring-2': ringMinus2,
  smram,
  'ring-3': ringMinus3,
  'me-minix-user': meMinixUser,
  'me-minix-kern': meMinixKern,
  microcode,
  uarch,
  rtl,
  cmos,
  litho,
  bandgap,
  landauer,
};
