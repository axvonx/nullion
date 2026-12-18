// SFX lab round 11 · chip copies of the real recordings (owner, round 11: "some of these feel too realistic to be
// played alongside the pixel artwork ... take the waveform of a real sound and approximate it with chiptune").
//
// Analysis: every 1/120 s, a 2048-point spectrum of the recording gives its three strongest partials and how much of
// its energy is not in them. Synthesis plays those on a NES-style chip: two pulse waves and a triangle hold the
// partials (snapped to C major, the game's key), a 15-bit LFSR noise channel carries the rest, its clock picked from
// the NES's 16 noise periods by the frame's brightness. Every value is held for the whole frame and every volume is
// one of 16 steps, as on the chip; the mix goes through the NES's output filters (high-pass 90 Hz, low-pass 14 kHz).
// Draft only: nothing here ships. If a pick ships, what ships is the frame table (a few hundred bytes), not audio.

const HOP_HZ = 120;
const N = 2048;
const CPU = 1789773;
const NOISE_PERIODS = [4, 8, 16, 32, 64, 96, 128, 160, 202, 254, 380, 508, 762, 1016, 2034, 4068];
/** C major from C1 to C8, Hz. */
const C_MAJOR: number[] = [];
for (let m = 24; m <= 108; m++) if ([0, 2, 4, 5, 7, 9, 11].includes(m % 12)) C_MAJOR.push(440 * 2 ** ((m - 69) / 12));
const snap = (f: number) => C_MAJOR.reduce((a, b) => (Math.abs(Math.log(b / f)) < Math.abs(Math.log(a / f)) ? b : a));

function fft(re: Float64Array, im: Float64Array) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      [re[i], re[j]] = [re[j]!, re[i]!];
      [im[i], im[j]] = [im[j]!, im[i]!];
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const a = (-2 * Math.PI) / len;
    for (let i = 0; i < n; i += len)
      for (let k = 0; k < len / 2; k++) {
        const c = Math.cos(a * k), s = Math.sin(a * k);
        const ur = re[i + k]!, ui = im[i + k]!;
        const vr = re[i + k + len / 2]! * c - im[i + k + len / 2]! * s;
        const vi = re[i + k + len / 2]! * s + im[i + k + len / 2]! * c;
        re[i + k] = ur + vr;
        im[i + k] = ui + vi;
        re[i + k + len / 2] = ur - vr;
        im[i + k + len / 2] = ui - vi;
      }
  }
}

/** One analysis frame: up to three partials (Hz, amplitude) and the noise channel's amplitude and clock. */
export interface ChipFrame {
  tones: { f: number; a: number }[];
  noise: number;
  noiseHz: number;
}

/** `rate`: the playback rate the option plays the copy at; pitches snap to C major where they will sound (f × rate). */
export function analyse(x: Float32Array, sr: number, rate = 1): ChipFrame[] {
  const hop = Math.round(sr / HOP_HZ);
  const win = new Float64Array(N).map((_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (N - 1)));
  const winPow = win.reduce((s, w) => s + w * w, 0);
  const lo = Math.ceil((50 * N) / sr), hi = Math.min(N / 2 - 2, Math.floor((16000 * N) / sr));
  // Pass 1: every frame's loudness (from the samples it holds, so a click stays a click) and spectrum (from the
  // window around it).
  const spectra: Float64Array[] = [], levels: number[] = [];
  for (let start = 0; start < x.length; start += hop) {
    let e = 0;
    for (let i = start; i < Math.min(start + hop, x.length); i++) e += x[i]! * x[i]!;
    levels.push(Math.sqrt(e / hop));
    const re = new Float64Array(N), im = new Float64Array(N);
    const c = start + hop / 2 - N / 2;
    for (let i = 0; i < N; i++) {
      const j = Math.round(c + i);
      re[i] = j >= 0 && j < x.length ? x[j]! * win[i]! : 0;
    }
    fft(re, im);
    const p = new Float64Array(N / 2);
    for (let k = lo; k <= hi; k++) p[k] = (re[k]! * re[k]! + im[k]! * im[k]!) / winPow;
    spectra.push(p);
  }
  // The recording's steady floor (room hiss, mic noise): each bin's 20th-percentile power over the frames. It comes
  // off every frame, so the chip plays the sound and not the room it was recorded in.
  const floor = new Float64Array(N / 2);
  if (spectra.length >= 10)
    for (let k = lo; k <= hi; k++) {
      const col = spectra.map((p) => p[k]!).sort((a, b) => a - b);
      // Capped at a tenth of the bin's loud frames (95th percentile): a sound that is itself steady (an air hiss, a
      // held bell) has a 20th percentile near its loudest, and must not be subtracted from itself.
      floor[k] = Math.min(col[Math.floor(col.length * 0.2)]!, 0.1 * col[Math.floor(col.length * 0.95)]!);
    }
  const frames: ChipFrame[] = [];
  for (let fi = 0; fi < spectra.length; fi++) {
    const p = spectra[fi]!;
    let before = 0, total = 0, cent = 0, logSum = 0;
    for (let k = lo; k <= hi; k++) {
      before += p[k]!;
      p[k] = Math.max(0, p[k]! - floor[k]!);
      total += p[k]!;
      cent += p[k]! * k;
      logSum += Math.log(p[k]! + 1e-20);
    }
    const rms = before > 0 ? levels[fi]! * Math.sqrt(total / before) : 0;
    if (total <= 0 || rms < 1e-5) {
      frames.push({ tones: [], noise: 0, noiseHz: 0 });
      continue;
    }
    const centroidHz = ((cent / total) * sr) / N;
    // Peaks: local maxima, strongest first, at least a semitone apart once snapped; a peak's power is its ±2 bins.
    const peaks: { f: number; pw: number }[] = [];
    for (let k = lo + 1; k < hi; k++)
      if (p[k]! > p[k - 1]! && p[k]! >= p[k + 1]!) {
        const [a, b, g] = [Math.log(p[k - 1]! + 1e-20), Math.log(p[k]! + 1e-20), Math.log(p[k + 1]! + 1e-20)];
        const d = (a - g) / (2 * (a - 2 * b + g) || 1);
        let pw = 0;
        for (let m = k - 2; m <= k + 2; m++) pw += p[m] ?? 0;
        peaks.push({ f: ((k + d) * sr) / N, pw });
      }
    peaks.sort((u, v) => v.pw - u.pw);
    const tones: { f: number; a: number }[] = [];
    let tonal = 0;
    for (const pk of peaks) {
      if (tones.length === 3) break;
      if (pk.f > 8000) continue; // above the chip's useful pulse range: left to the noise channel
      const f = snap(pk.f * rate) / rate;
      if (tones.some((t) => t.f === f)) continue;
      // A partial counts only if it stands out: under 4% of the frame's power, it is the noise's.
      if (pk.pw / total < 0.04) break;
      tones.push({ f, a: rms * Math.sqrt(pk.pw / total) });
      tonal += pk.pw;
    }
    const want = Math.min(CPU / NOISE_PERIODS[0]!, Math.max(CPU / NOISE_PERIODS[15]!, 4 * centroidHz));
    const noiseHz = CPU / NOISE_PERIODS.reduce((a, b) => (Math.abs(Math.log(CPU / b / want)) < Math.abs(Math.log(CPU / a / want)) ? b : a));
    // What the partials don't hold goes to the noise channel only as far as the frame really is noise: spectral
    // flatness scales it, on a log scale measured on these recordings (a bird's chirp 0.001, a bell 0.005, a clock
    // tick 0.01, a hatch slam 0.05: none to all), so a chirp whose pitch moves faster than the window
    // (its energy smeared across bins) stays a pulse sweep instead of turning into hiss.
    const flat = Math.exp(logSum / (hi - lo + 1)) / (total / (hi - lo + 1));
    frames.push({ tones, noise: rms * Math.sqrt(Math.max(0, 1 - tonal / total) * Math.min(1, Math.max(0, (Math.log10(flat + 1e-12) + 3) / 1.7))), noiseHz });
  }
  return frames;
}

export function synth(frames: ChipFrame[], sr: number, length: number): Float32Array {
  const hop = Math.round(sr / HOP_HZ);
  const out = new Float32Array(length);
  const top = Math.max(1e-9, ...frames.flatMap((f) => [...f.tones.map((t) => t.a), f.noise]));
  const vol = (a: number) => Math.round((a / top) * 15) / 15; // 16 volume steps, as on the chip
  // Channel 0: pulse 25 %, 1: pulse 50 %, 2: triangle (32 steps). Each keeps its phase across frames.
  const phase = [0, 0, 0];
  const duty = [0.25, 0.5];
  let lfsr = 1, noiseAcc = 0, noiseOut = 1;
  const last = [0, 0, 0, 0];
  for (let fi = 0; fi < frames.length; fi++) {
    const fr = frames[fi]!;
    // Lowest partial to the triangle (the NES's bass voice), the other two to the pulses.
    const byF = [...fr.tones].sort((u, v) => u.f - v.f);
    const ch: ({ f: number; a: number } | undefined)[] = byF.length === 3 ? [byF[1], byF[2], byF[0]] : [byF[0], byF[1], undefined];
    // Hysteresis: a silent channel needs step 2 to come on, so a fading tail steps down once instead of flickering.
    const v = ch.map((t, c) => {
      const s = t ? vol(t.a) : 0;
      return (last[c] ? s : s >= 2 / 15 ? s : 0);
    });
    const nv0 = vol(fr.noise);
    const nv = last[3] ? nv0 : nv0 >= 2 / 15 ? nv0 : 0;
    last.splice(0, 4, ...v, nv);
    for (let n = fi * hop; n < Math.min((fi + 1) * hop, length); n++) {
      let s = 0;
      for (let c = 0; c < 3; c++) {
        const t = ch[c];
        if (!t || !v[c]) continue;
        phase[c] = (phase[c]! + t.f / sr) % 1;
        if (c < 2) s += v[c]! * (phase[c]! < duty[c]! ? 1 : -1) * 0.5;
        else {
          const step = Math.floor(phase[c]! * 32);
          s += v[c]! * ((step < 16 ? 15 - step : step - 16) / 7.5 - 1);
        }
      }
      if (nv) {
        noiseAcc += fr.noiseHz / sr;
        while (noiseAcc >= 1) {
          noiseAcc -= 1;
          const bit = (lfsr ^ (lfsr >> 1)) & 1;
          lfsr = (lfsr >> 1) | (bit << 14);
          noiseOut = lfsr & 1 ? -1 : 1;
        }
        s += nv * noiseOut * 0.5;
      }
      out[n] = s;
    }
  }
  // The NES's output filters: high-pass 90 Hz, low-pass 14 kHz (one pole each).
  const hpA = 1 / (1 + (2 * Math.PI * 90) / sr), lpA = 1 - Math.exp((-2 * Math.PI * 14000) / sr);
  let hpX = 0, hpY = 0, lpY = 0;
  for (let n = 0; n < length; n++) {
    hpY = hpA * (hpY + out[n]! - hpX);
    hpX = out[n]!;
    lpY += lpA * (hpY - lpY);
    out[n] = lpY;
  }
  return out;
}

/** Loudest 100 ms, RMS: the chip copy is set to the recording's. */
export function loudest(x: Float32Array, sr: number): number {
  const w = Math.round(sr / 10);
  let best = 0, e = 0;
  for (let i = 0; i < x.length; i++) {
    e += x[i]! * x[i]!;
    if (i >= w) e -= x[i - w]! * x[i - w]!;
    best = Math.max(best, e);
  }
  return Math.sqrt(best / Math.min(w, x.length));
}

/** Per-frame level in dB (floored 50 dB under the loudest frame): to compare a copy's envelope with its source's. */
export function envelope(x: Float32Array, sr: number): number[] {
  const hop = Math.round(sr / HOP_HZ);
  const db: number[] = [];
  for (let s = 0; s < x.length; s += hop) {
    let e = 0;
    for (let i = s; i < Math.min(s + hop, x.length); i++) e += x[i]! * x[i]!;
    db.push(10 * Math.log10(e / hop + 1e-12));
  }
  const top = Math.max(...db);
  return db.map((d) => Math.max(d, top - 50));
}
export function correlation(a: number[], b: number[]): number {
  const n = Math.min(a.length, b.length);
  const ma = a.slice(0, n).reduce((s, v) => s + v, 0) / n, mb = b.slice(0, n).reduce((s, v) => s + v, 0) / n;
  let ab = 0, aa = 0, bb = 0;
  for (let i = 0; i < n; i++) {
    ab += (a[i]! - ma) * (b[i]! - mb);
    aa += (a[i]! - ma) ** 2;
    bb += (b[i]! - mb) ** 2;
  }
  return ab / Math.sqrt(aa * bb || 1);
}

/** The derived styles: NES resynthesis (above), one-voice arpeggio, Game Boy wavetable, NES DPCM. */
export type ChipStyle = 'nes' | 'arp' | 'wave' | 'dpcm';

function outputFilter(out: Float32Array, sr: number) {
  // The NES's (and roughly the Game Boy's) output stage: high-pass 90 Hz, low-pass 14 kHz, one pole each.
  const hpA = 1 / (1 + (2 * Math.PI * 90) / sr), lpA = 1 - Math.exp((-2 * Math.PI * 14000) / sr);
  let hpX = 0, hpY = 0, lpY = 0;
  for (let n = 0; n < out.length; n++) {
    hpY = hpA * (hpY + out[n]! - hpX);
    hpX = out[n]!;
    lpY += lpA * (hpY - lpY);
    out[n] = lpY;
  }
}
/** A 15-bit LFSR noise channel, clocked at `hz`. */
function lfsrNoise() {
  let lfsr = 1, acc = 0, out = 1;
  return (hz: number, sr: number) => {
    acc += hz / sr;
    while (acc >= 1) {
      acc -= 1;
      const bit = (lfsr ^ (lfsr >> 1)) & 1;
      lfsr = (lfsr >> 1) | (bit << 14);
      out = lfsr & 1 ? -1 : 1;
    }
    return out;
  };
}

/**
 * ARP: the classic chip answer to a chord on one voice: a single 12.5 % pulse steps through the frame's partials,
 * one per 60 Hz tick (the NES/C64 music driver's frame), at the frame's combined level; the noise channel as in NES.
 */
function synthArp(frames: ChipFrame[], sr: number, length: number): Float32Array {
  const hop = Math.round(sr / HOP_HZ);
  const out = new Float32Array(length);
  const lvl = frames.map((f) => Math.sqrt(f.tones.reduce((s, t) => s + t.a * t.a, 0)));
  const top = Math.max(1e-9, ...lvl, ...frames.map((f) => f.noise));
  const vol = (a: number) => Math.round((a / top) * 15) / 15;
  const noise = lfsrNoise();
  let phase = 0, on = 0, non = 0;
  for (let fi = 0; fi < frames.length; fi++) {
    const fr = frames[fi]!;
    const byA = [...fr.tones].sort((u, v) => v.a - u.a);
    const t = byA.length ? byA[Math.floor(fi / 2) % byA.length]! : undefined;
    const v0 = vol(lvl[fi]!), n0 = vol(fr.noise);
    const v = on ? v0 : v0 >= 2 / 15 ? v0 : 0, nv = non ? n0 : n0 >= 2 / 15 ? n0 : 0;
    on = v;
    non = nv;
    for (let n = fi * hop; n < Math.min((fi + 1) * hop, length); n++) {
      let s = 0;
      if (t && v) {
        phase = (phase + t.f / sr) % 1;
        s += v * (phase < 0.125 ? 1 : -1) * 0.5;
      }
      if (nv) s += nv * noise(fr.noiseHz, sr) * 0.5;
      out[n] = s;
    }
  }
  outputFilter(out, sr);
  return out;
}

/**
 * WAVE: the Game Boy's wave channel. Every 1/64 s (its frame sequencer), one cycle of the recording itself at its
 * strongest partial is cut out at a rising zero crossing, resampled to 32 steps of 4 bits, and looped at that pitch
 * (snapped to C major), so the copy keeps the recording's own timbre in a chip's grain. The channel has only four
 * volumes (0, 25, 50, 100 %); frames with no partial go to a noise channel (16 steps), as on the Game Boy.
 */
function synthWave(x: Float32Array, frames: ChipFrame[], sr: number, length: number): Float32Array {
  const hop = Math.round(sr / HOP_HZ);
  const out = new Float32Array(length);
  const lvl = frames.map((f) => Math.sqrt(f.tones.reduce((s, t) => s + t.a * t.a, 0)));
  const top = Math.max(1e-9, ...lvl, ...frames.map((f) => f.noise));
  // Nearest of the three on a log scale (a quarter covers everything down to −24 dB), so a tail fades in two steps
  // instead of stopping at half its length.
  const waveVol = (a: number) => (a / top < 0.0625 ? 0 : [0.25, 0.5, 1].reduce((b, c) => (Math.abs(Math.log(c * top / a)) < Math.abs(Math.log(b * top / a)) ? c : b)));
  const noise = lfsrNoise();
  const table = new Float32Array(32);
  let f0 = 0, phase = 0, nOn = 0;
  for (let fi = 0; fi < frames.length; fi++) {
    const fr = frames[fi]!;
    const strongest = [...fr.tones].sort((u, v) => v.a - u.a)[0];
    // A new table every 1/64 s (about every other frame), from the recording around this frame.
    if (fi % 2 === 0 && strongest) {
      // Cycle length at the measured (unsnapped) partial is unknown here (frames hold snapped pitches): the snapped
      // pitch is within a semitone, so cut one period of it; the loop then plays at exactly that pitch.
      f0 = strongest.f;
      const P = sr / f0;
      const c = Math.min(x.length - 2 - Math.ceil(P), fi * hop + hop / 2);
      let z = Math.max(0, Math.floor(c));
      for (let k = 0; k < P && z + 1 < x.length; k++, z++) if (x[z]! <= 0 && x[z + 1]! > 0) break;
      let mx = 0;
      for (let i = 0; i < 32; i++) {
        const pos = z + (i * P) / 32;
        const a = Math.floor(pos), w = pos - a;
        table[i] = (x[a] ?? 0) * (1 - w) + (x[a + 1] ?? 0) * w;
        mx = Math.max(mx, Math.abs(table[i]!));
      }
      for (let i = 0; i < 32; i++) table[i] = mx > 0 ? Math.round(((table[i]! / mx) * 7.5 + 7.5)) / 7.5 - 1 : 0; // 4 bits
    }
    const v = strongest ? waveVol(lvl[fi]!) : 0;
    const n0 = Math.round((fr.noise / top) * 15) / 15;
    const nv = nOn ? n0 : n0 >= 2 / 15 ? n0 : 0;
    nOn = nv;
    for (let n = fi * hop; n < Math.min((fi + 1) * hop, length); n++) {
      let s = 0;
      if (v && f0) {
        phase = (phase + f0 / sr) % 1;
        s += v * table[Math.floor(phase * 32)]! * 0.5;
      }
      if (nv) s += nv * noise(fr.noiseHz, sr) * 0.4;
      out[n] = s;
    }
  }
  outputFilter(out, sr);
  return out;
}

/**
 * DPCM: the NES's sample channel, which played real recordings: the waveform itself, as a 1-bit delta stream (each
 * bit moves a 7-bit counter up or down by 2) at the DMC's 11.2 kHz rate. Not resynthesised: the recording, on the chip.
 */
function synthDpcm(x: Float32Array, sr: number, length: number): Float32Array {
  const rate = 11186.1;
  const mx = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
  const out = new Float32Array(length);
  let counter = 64, nextT = 0, held = 0, env = 0;
  const decay = Math.exp(-1 / (0.01 * sr));
  for (let n = 0; n < length; n++) {
    env = Math.max(Math.abs(x[n]!), env * decay);
    // Where the recording is silent, the channel holds (a real sample ends; an encoder's 1010… idles as a whine).
    if (n >= nextT && env < 0.02 * mx) nextT += sr / rate;
    if (n >= nextT) {
      const target = 64 + (x[n]! / mx) * 60;
      counter = target > counter ? Math.min(127, counter + 2) : Math.max(0, counter - 2);
      held = (counter - 64) / 64;
      nextT += sr / rate;
    }
    out[n] = held;
  }
  outputFilter(out, sr);
  return out;
}

/** A chip copy of a recording (mono, the source's rate and length), at the recording's loudness. */
export function chipify(b: AudioBuffer, style: ChipStyle, rate = 1): { buf: AudioBuffer; envCorr: number } {
  const x = new Float32Array(b.length);
  for (let c = 0; c < b.numberOfChannels; c++) {
    const d = b.getChannelData(c);
    for (let i = 0; i < b.length; i++) x[i]! += d[i]! / b.numberOfChannels;
  }
  const sr = b.sampleRate;
  const frames = style === 'dpcm' ? [] : analyse(x, sr, rate);
  const y = style === 'nes' ? synth(frames, sr, b.length) : style === 'arp' ? synthArp(frames, sr, b.length) : style === 'wave' ? synthWave(x, frames, sr, b.length) : synthDpcm(x, sr, b.length);
  const ly = loudest(y, sr);
  if (!(ly > 0)) throw new Error(`the ${style} copy is silent`);
  const g = loudest(x, sr) / ly;
  for (let i = 0; i < y.length; i++) y[i]! *= g;
  const peak = y.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  if (peak > 0.99) for (let i = 0; i < y.length; i++) y[i]! *= 0.99 / peak;
  const buf = new AudioBuffer({ length: b.length, numberOfChannels: 1, sampleRate: sr });
  buf.copyToChannel(y, 0);
  return { buf, envCorr: correlation(envelope(x, sr), envelope(y, sr)) };
}
