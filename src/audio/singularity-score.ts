/**
 * The Endless finale's score for the orbit look ("Amber", built in the sound lab, `.lavish/singularity-sound.html`).
 *
 * The hole wakes on a deep chorused pad and sub swell with a reverse shimmer; as it fades, its tail stretches into a
 * warm string ensemble on the same C and G, sagging and a little digital. Then the cascade: staggered descending runs
 * through C minor entering C7, G7, C6, G6 … each cycling down faster and faster with the pops, glass bells with the
 * ensemble growing under them, blurring into a choir that slides down (redshift) into the gulp. Pops are pops, faintly
 * tuned along the C/G cyclic descent; swallowed rings sink along it; the cursor falls on a fast run down the key. The
 * pop-out is a grand, bright C major bloom with a bell arpeggio: the one stark turn.
 *
 * Everything is 16/32-bit flavoured: one bus with a gentle lo-fi stage, a console-style echo and its own reverb.
 *
 * The bed (wake, cascade, choir, Landauer hit, cursor run, gulp swell) is far too dense to synthesize in real time: at
 * its peak the cascade starts ~270 notes a second and the live audio thread falls behind (the clock stalls, the sound
 * cuts out). It is the same every finale, so it is rendered offline once (`renderScoreBed`, ahead of time, building its
 * nodes in chunks at offline suspend points so the main thread never hitches) and played back as a buffer. Only the
 * per-run cues (joins, pops, swallows) are synthesized live, by a small lookahead scheduler.
 */

/** The fixed timeline, in seconds: the bed starts at 0 with the hole waking; the main pull starts at `wakeSec`. */
export interface ScoreBed {
  wakeSec: number;
  /** The wake holds at full level until `hold` (from the wake), then fades over `fade`. */
  hold: number;
  fade: number;
  /** The main pull's length, and its cue times (from the main pull's start). */
  pull: number;
  landauer: number;
  lastPop: number;
  cursorFall: number;
  gulp: number;
}

/** The per-run cues, in seconds from the main pull's start. */
export interface ScoreCues {
  joins: { t: number; kind: 'cursor' | 'entity' | 'card'; k: number; pan: number }[];
  /** Pops in pop order (j = 0 first). */
  pops: { t: number; j: number; pan: number }[];
  /** Swallows inside-out (k = 0 first). */
  swallows: { t: number; k: number; pan: number }[];
}

/** A bed placed in some context's time: `wake` is when the hole starts waking, `main` when the main pull starts. */
interface Placed extends ScoreBed {
  wake: number;
  main: number;
}

export interface ScoreHandle {
  stop(): void;
}

// ---------------------------------------------------------------------------------------------
// The synth (one score at a time: `S` is the context and bus the current job writes into)

export interface Bus {
  dry: AudioNode;
  wet: AudioNode;
  echo: AudioNode;
}
interface State {
  ctx: BaseAudioContext;
  bus: Bus;
  nodes: AudioScheduledSourceNode[];
}
let S: State | null = null;
const st = (): State => {
  if (!S) throw new Error('singularity score: synth used outside a job');
  return S;
};

const kits = new WeakMap<BaseAudioContext, { noise: AudioBuffer; ir: AudioBuffer }>();
function kit(ctx: BaseAudioContext) {
  let k = kits.get(ctx);
  if (k) return k;
  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const len = Math.floor(ctx.sampleRate * 2.6);
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  k = { noise, ir };
  kits.set(ctx, k);
  return k;
}

function crusher(ctx: BaseAudioContext, levels: number): WaveShaperNode {
  const n = 1024;
  const c = new Float32Array(n);
  for (let i = 0; i < n; i++) c[i] = Math.round(((i * 2) / n - 1) * levels) / levels;
  const w = ctx.createWaveShaper();
  w.curve = c;
  return w;
}

/**
 * The score's bus: a compressor and a gentle lo-fi stage (about 12-bit, ~32 kHz bandwidth) into `dest`, with a 2.6 s
 * reverb (`wet`) and a 0.26 s console echo (`echo`). The sound engine's world sounds ring out on one too.
 */
export function makeBus(ctx: BaseAudioContext, dest: AudioNode): { bus: Bus; out: GainNode } {
  const out = ctx.createGain();
  out.connect(dest);
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 4;
  comp.connect(out);
  const lofi = ctx.createBiquadFilter();
  lofi.type = 'lowpass';
  lofi.frequency.value = 12500;
  lofi.Q.value = 0.5;
  lofi.connect(comp);
  const crush = crusher(ctx, 2048);
  crush.connect(lofi);
  const dry = ctx.createGain();
  dry.connect(crush);
  const verb = ctx.createConvolver();
  verb.buffer = kit(ctx).ir;
  verb.connect(lofi);
  const wet = ctx.createGain();
  wet.gain.value = 0.6;
  wet.connect(verb);
  const echo = ctx.createGain();
  const dl = ctx.createDelay(1);
  dl.delayTime.value = 0.26;
  const fb = ctx.createGain();
  fb.gain.value = 0.38;
  const elp = ctx.createBiquadFilter();
  elp.type = 'lowpass';
  elp.frequency.value = 2800;
  echo.connect(dl);
  dl.connect(elp);
  elp.connect(fb);
  fb.connect(dl);
  elp.connect(lofi);
  return { bus: { dry, wet, echo }, out };
}

function env(g: GainNode, at: number, dur: number, peak: number, a = 0.005, curve: 'exp' | 'lin' = 'exp') {
  g.gain.setValueAtTime(0.0001, at);
  g.gain.linearRampToValueAtTime(peak, at + Math.max(0.002, a));
  if (curve === 'exp') g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  else g.gain.linearRampToValueAtTime(0.0001, at + dur);
}
function out(node: AudioNode, pan = 0, rev = 0.2, echo = 0): StereoPannerNode {
  const { ctx, bus } = st();
  const p = ctx.createStereoPanner();
  p.pan.value = Math.max(-1, Math.min(1, pan));
  node.connect(p);
  p.connect(bus.dry);
  if (rev > 0) {
    const s = ctx.createGain();
    s.gain.value = rev;
    p.connect(s);
    s.connect(bus.wet);
  }
  if (echo > 0) {
    const s = ctx.createGain();
    s.gain.value = echo;
    p.connect(s);
    s.connect(bus.echo);
  }
  return p;
}
function started<T extends AudioScheduledSourceNode>(n: T, at: number, end: number): T {
  n.start(at);
  n.stop(end);
  st().nodes.push(n);
  return n;
}
function gainNode(dest: AudioNode, v: number): GainNode {
  const g = st().ctx.createGain();
  g.gain.value = v;
  g.connect(dest);
  return g;
}
function osc(dest: AudioNode, type: OscillatorType, at: number, dur: number, freqs: (f: AudioParam) => void): OscillatorNode {
  const o = st().ctx.createOscillator();
  o.type = type;
  freqs(o.frequency);
  o.connect(dest);
  return started(o, at, at + dur + 0.05);
}

interface ToneOpts {
  f: number;
  f2?: number;
  type?: OscillatorType;
  at: number;
  dur: number;
  g?: number;
  a?: number;
  pan?: number;
  rev?: number;
  echo?: number;
  lp?: number;
  lp2?: number;
  q?: number;
  curve?: 'exp' | 'lin';
  detune?: number;
}
function tone({ f, f2, type = 'sine', at, dur, g = 0.2, a = 0.005, pan = 0, rev = 0.2, echo = 0, lp, lp2, q = 0.7, curve = 'exp', detune = 0 }: ToneOpts) {
  const { ctx } = st();
  const o = ctx.createOscillator();
  o.type = type;
  o.detune.value = detune;
  o.frequency.setValueAtTime(f, at);
  if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(1, f2), at + dur);
  const gn = ctx.createGain();
  env(gn, at, dur, g, a, curve);
  let n: AudioNode = o;
  if (lp) {
    const fl = ctx.createBiquadFilter();
    fl.type = 'lowpass';
    fl.Q.value = q;
    fl.frequency.setValueAtTime(lp, at);
    if (lp2) fl.frequency.exponentialRampToValueAtTime(lp2, at + dur);
    o.connect(fl);
    n = fl;
  }
  n.connect(gn);
  out(gn, pan, rev, echo);
  started(o, at, at + dur + 0.05);
}
interface NoiseOpts {
  at: number;
  dur: number;
  g?: number;
  type?: BiquadFilterType;
  f?: number;
  f2?: number;
  q?: number;
  a?: number;
  pan?: number;
  rev?: number;
  curve?: 'exp' | 'lin';
}
function noise({ at, dur, g = 0.2, type = 'bandpass', f = 1000, f2, q = 1, a = 0.005, pan = 0, rev = 0.2, curve = 'exp' }: NoiseOpts) {
  const { ctx } = st();
  const s = ctx.createBufferSource();
  s.buffer = kit(ctx).noise;
  s.loop = true;
  const fl = ctx.createBiquadFilter();
  fl.type = type;
  fl.Q.value = q;
  fl.frequency.setValueAtTime(f, at);
  if (f2) fl.frequency.exponentialRampToValueAtTime(f2, at + dur);
  const gn = ctx.createGain();
  env(gn, at, dur, g, a, curve);
  s.connect(fl);
  fl.connect(gn);
  out(gn, pan, rev);
  s.start(at, Math.random());
  s.stop(at + dur + 0.05);
  st().nodes.push(s);
}
function fm({ f, f2, ratio = 2, index = 200, at, dur, g = 0.15, a = 0.005, pan = 0, rev = 0.4 }: { f: number; f2?: number; ratio?: number; index?: number; at: number; dur: number; g?: number; a?: number; pan?: number; rev?: number }) {
  const { ctx } = st();
  const c = ctx.createOscillator();
  const m = ctx.createOscillator();
  const mg = ctx.createGain();
  c.frequency.setValueAtTime(f, at);
  if (f2) c.frequency.exponentialRampToValueAtTime(f2, at + dur);
  m.frequency.setValueAtTime(f * ratio, at);
  if (f2) m.frequency.exponentialRampToValueAtTime(f2 * ratio, at + dur);
  mg.gain.setValueAtTime(index, at);
  mg.gain.exponentialRampToValueAtTime(Math.max(1, index * 0.1), at + dur);
  m.connect(mg);
  mg.connect(c.frequency);
  const gn = ctx.createGain();
  env(gn, at, dur, g, a);
  c.connect(gn);
  out(gn, pan, rev);
  started(c, at, at + dur + 0.05);
  started(m, at, at + dur + 0.05);
}
function thud(at: number, f: number, f2: number, dur: number, g: number, pan = 0) {
  tone({ f, f2, at, dur, g, pan, rev: 0.1 });
}
function crunch(at: number, pan: number, g: number) {
  thud(at, 145, 54, 0.09, 0.24 * g, pan);
  noise({ at, dur: 0.032, g: 0.14 * g, f: 1800, f2: 480, q: 1.8, pan, rev: 0.1 });
}

/** A sampled-sounding ensemble note: detuned voices with a shared vibrato, filtered, soft attack and release. */
function ensemble(o: { f: number; f2?: number; at: number; dur: number; g: number; a?: number; lp?: number; lp2?: number; q?: number; pan?: number; rev?: number; echo?: number; voices?: number; vib?: number; vibDepth?: number; type?: OscillatorType }) {
  const { f, f2, at, dur, g, a = 0.04, lp = 2600, lp2, q = 0.9, pan = 0, rev = 0.4, echo = 0.15, voices = 4, vib = 5.2, vibDepth = 9, type = 'sawtooth' } = o;
  const { ctx } = st();
  const o1 = ctx.createGain();
  env(o1, at, dur, g, a);
  const fl = ctx.createBiquadFilter();
  fl.type = 'lowpass';
  fl.Q.value = q;
  fl.frequency.setValueAtTime(lp, at);
  if (lp2) fl.frequency.exponentialRampToValueAtTime(lp2, at + dur);
  fl.connect(o1);
  out(o1, pan, rev, echo);
  const lfo = ctx.createOscillator();
  lfo.frequency.value = vib;
  const ld = ctx.createGain();
  ld.gain.setValueAtTime(0, at);
  ld.gain.linearRampToValueAtTime(vibDepth, at + Math.min(0.4, dur * 0.6));
  lfo.connect(ld);
  started(lfo, at, at + dur + 0.05);
  for (let v = 0; v < voices; v++) {
    const vo = osc(gainNode(fl, 1 / voices), type, at, dur, (fr) => {
      fr.setValueAtTime(f, at);
      if (f2) fr.exponentialRampToValueAtTime(f2, at + dur);
    });
    vo.detune.value = (v - (voices - 1) / 2) * 7;
    ld.connect(vo.detune);
  }
}
/** A glassy FM bell. */
function glass({ f, f2, at, dur, g, pan = 0, rev = 0.6, echo = 0.25 }: { f: number; f2?: number; at: number; dur: number; g: number; pan?: number; rev?: number; echo?: number }) {
  fm({ f, f2, ratio: 3.5, index: f * 0.9, at, dur: dur * 2.2, g: g * 0.8, a: 0.003, pan, rev });
  tone({ f: f * 2, at, dur: dur * 1.2, g: g * 0.2, pan, rev, echo });
}

/** Run `fn` with everything it schedules scaled by k. */
function withTrim(k: number, fn: () => void) {
  const s = st();
  const saved = s.bus;
  const scaled = (n: AudioNode) => gainNode(n, k);
  s.bus = { dry: scaled(saved.dry), wet: scaled(saved.wet), echo: scaled(saved.echo) };
  try {
    fn();
  } finally {
    s.bus = saved;
  }
}

// ---------------------------------------------------------------------------------------------
// The music

const KEY = [0, 2, 3, 5, 7, 8, 10]; // C natural minor
const inKey = (m: number) => KEY.includes(((m % 12) + 12) % 12);
const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
function runFrom(top: number): number[] {
  const r = [top];
  let m = top;
  while (r.length < 8) {
    m--;
    if (inKey(m)) r.push(m);
  }
  return r;
}
const CYC_TOPS = [84, 79, 72, 67, 60, 55];
/** The C/G cyclic descent as one sequence: run n of 8 notes down from C6, G5, C5, G4, C4, G3 … */
const cyc = (n: number) => runFrom(CYC_TOPS[Math.floor(n / 8) % CYC_TOPS.length]!)[n % 8]!;
const CHORD = [130.81, 155.56, 196, 233.08, 261.63, 392];

/** Amber's level trims for its wake, runs and choir (from the lab), and the wake track's own trim. */
const TRIM = { wake: 2.5 * 0.75, note: 0.5, choir: 0.48 };

type Later = (at: number, fn: () => void) => void;

/** The choir's envelope: swells in as the runs blur, holds, slides down (redshift) and slows into the gulp. */
function choirBus(main: number, tl: Placed, peak: number) {
  const { ctx } = st();
  const last = tl.lastPop;
  const first = 0.15;
  const d = tl.pull;
  const cg = ctx.createGain();
  cg.gain.setValueAtTime(0.0001, main);
  cg.gain.setValueAtTime(0.0001, main + first + (last - first) * 0.15);
  cg.gain.linearRampToValueAtTime(peak, main + last + 0.3);
  cg.gain.setValueAtTime(peak, main + d - 0.15);
  cg.gain.exponentialRampToValueAtTime(0.0001, main + d);
  const clp = ctx.createBiquadFilter();
  clp.type = 'lowpass';
  clp.frequency.setValueAtTime(900, main);
  clp.frequency.setValueAtTime(900, main + last);
  clp.frequency.exponentialRampToValueAtTime(2200, main + tl.cursorFall);
  clp.frequency.exponentialRampToValueAtTime(90, main + d);
  const trem = ctx.createGain();
  trem.gain.value = 0.7;
  trem.connect(clp);
  clp.connect(cg);
  out(cg, 0, 0.85);
  const lfo = ctx.createOscillator();
  lfo.frequency.setValueAtTime(0.5, main);
  lfo.frequency.setValueAtTime(0.5, main + last);
  lfo.frequency.exponentialRampToValueAtTime(10, main + d);
  const depth = ctx.createGain();
  depth.gain.value = 0.3;
  lfo.connect(depth);
  depth.connect(trem.gain);
  started(lfo, main, main + d);
  return { input: trem as AudioNode, slideAt: last + 0.4 };
}
function padChoir(main: number, tl: Placed, peak: number, type: OscillatorType = 'sawtooth', voices = 2): { input: AudioNode; slideAt: number } {
  const { ctx } = st();
  const cb = choirBus(main, tl, peak);
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 4.8;
  const ld = ctx.createGain();
  ld.gain.value = 8;
  lfo.connect(ld);
  started(lfo, main, main + tl.pull);
  CHORD.forEach((f, i) => {
    for (let v = 0; v < voices; v++) {
      const o = osc(gainNode(cb.input, 0.1), type, main, tl.pull, (fr) => {
        fr.setValueAtTime(f, main);
        fr.setValueAtTime(f, main + cb.slideAt);
        fr.setTargetAtTime(f * 0.5, main + cb.slideAt, 1.1);
      });
      o.detune.value = (v - (voices - 1) / 2) * 12 + (i - 2) * 2;
      ld.connect(o.detune);
    }
  });
  return cb;
}
function formantChoir(input: AudioNode, main: number, slideAt: number, pull: number, level: number) {
  const { ctx } = st();
  for (const f of CHORD) {
    const src = ctx.createBufferSource();
    src.buffer = kit(ctx).noise;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 28;
    bp.frequency.setValueAtTime(f, main);
    bp.frequency.setValueAtTime(f, main + slideAt);
    bp.frequency.setTargetAtTime(f * 0.5, main + slideAt, 1.1);
    src.connect(bp);
    bp.connect(gainNode(input, level));
    started(src, main, main + pull);
  }
}

/** One cascade note: glass bells with the warm ensemble growing under them as the runs speed up. */
function note(f: number, at: number, dur: number, g: number, pan: number, acc: number, after: boolean) {
  glass({ f, f2: after ? f * 0.97 : undefined, at, dur: dur * (1.4 + 2 * acc), g: g * 1.3 * (1 - 0.45 * acc), pan, rev: 0.45 + 0.5 * acc });
  if (acc > 0.35) {
    ensemble({ f, f2: after ? f * 0.97 : undefined, at, dur: dur * (1.6 + 2.6 * acc), g: g * 0.9 * Math.min(1, (acc - 0.35) / 0.4), a: 0.02, lp: 1800 + 2200 * acc, pan: -pan * 0.6, rev: 0.6, echo: 0.2, voices: 3 });
  }
}
const blip = (f: number, at: number, dur: number, g: number, pan: number, f2?: number) => glass({ f, f2, at, dur: dur * 1.5, g: g * 1.2, pan, rev: 0.5 });

/** The cascade: staggered descending runs entering C7, G7, C6, G6 …, each cycling down again, faster with the pops. */
function cascade(main: number, tl: Placed, later: Later) {
  const first = 0.15;
  const last = tl.lastPop;
  const stop = last + 1.1;
  [96, 103, 84, 91, 72, 79, 60, 67].forEach((top, k) => {
    const run = runFrom(top);
    let t = first + k * 0.15;
    let i = 0;
    while (t < stop) {
      const acc = Math.pow(Math.min(1, Math.max(0, (t - first) / (last - first))), 1.25);
      const pan = (i % 2 ? 0.7 : -0.7) * (k % 2 ? 1 : -1);
      const dur = 0.22 - 0.19 * acc;
      const fade = t > last ? Math.max(0, 1 - (t - last) / (stop - last)) : 1;
      const reg = top >= 96 ? 0.6 : top >= 84 ? 0.85 : 1;
      const pos = i % run.length;
      const shape = 0.65 + 0.35 * Math.sin((pos / (run.length - 1)) * Math.PI);
      const g = 0.08 * reg * shape * fade * (1 + 0.2 * acc) * Math.min(1, 0.6 + (t - first) / 0.6);
      if (g > 0.002) {
        const f = hz(run[pos]!);
        const at = main + t;
        const after = t > last;
        later(at, () => withTrim(TRIM.note, () => {
          note(f, at, dur, g, pan, acc, after);
          if (acc > 0.45) note(f / 2, at, dur, g * 0.45 * Math.min(1, (acc - 0.45) / 0.3), -pan * 0.5, acc, after);
        }));
      }
      t += dur;
      i++;
    }
  });
}

/** The wake: Glass's opening, its tail stretching into the warm string ensemble (sagging, a little digital). */
function wake(t0: number, tl: Placed) {
  const { hold, fade } = tl;
  const W = tl.main - tl.wake;
  const tail = hold + fade + 1.4;
  for (const [f, enter] of [[32.7, 0.1], [65.41, 0.6], [98, 1.2], [130.81, 1.8]] as const) {
    ensemble({ f, at: t0 + enter, dur: hold + 0.9 - enter, g: 0.08, a: 1.6, lp: 400, lp2: 2200, q: 1.4, rev: 0.85, echo: 0.2, type: 'square', voices: 3, vib: 0.6, vibDepth: 14 });
  }
  noise({ at: t0, dur: hold + 1.0, type: 'lowpass', f: 60, f2: 140, g: 0.3, a: hold * 0.7, rev: 0.3, curve: 'lin' });
  noise({ at: t0 + W * 0.5, dur: hold - W * 0.5 + 0.4, type: 'highpass', f: 2500, f2: 6500, g: 0.05, a: hold - W * 0.5 + 0.3, rev: 0.95 });
  const s = st();
  const dry = s.bus.dry;
  const crushed = crusher(s.ctx, 40);
  const split = s.ctx.createGain();
  split.gain.value = 0.5;
  split.connect(crushed);
  crushed.connect(dry);
  split.connect(dry);
  s.bus = { ...s.bus, dry: split };
  try {
    for (const [f, d] of [[65.41, 0], [98, 0.35], [130.81, 0.7], [196, 1.05]] as const) {
      ensemble({ f, f2: f * 0.93, at: t0 + hold - 1.0 + d, dur: tail - hold + 1.0 - d, g: 0.075, a: 1.0, lp: 900, lp2: 2600, q: 1.1, rev: 0.8, echo: 0.35, voices: 4, vib: 3.2, vibDepth: 16 });
    }
  } finally {
    s.bus = { ...s.bus, dry };
  }
}

/** A pop: a quick cork-like chirp up and back down around f, a click, a little body. */
function popSound(f: number, at: number, g: number, pan: number) {
  tone({ f: f * 0.6, f2: f * 1.25, at, dur: 0.014, g: g * 0.7, a: 0.001, pan, rev: 0.15 });
  tone({ f: f * 1.25, f2: f * 0.7, at: at + 0.012, dur: 0.075, g, a: 0.002, pan, rev: 0.3 });
  noise({ at, dur: 0.01, type: 'highpass', f: 3500, g: g * 0.8, pan, rev: 0.05 });
  thud(at, 160, 70, 0.05, g * 0.6, pan);
}

// ---------------------------------------------------------------------------------------------
// Scheduling

/** Run each job about LOOKAHEAD s before its time, so nodes are created just in time. */
const LOOKAHEAD = 0.7;
function scheduler(ctx: BaseAudioContext, bus: Bus) {
  const jobs: { at: number; fn: () => void }[] = [];
  const state: State = { ctx, bus, nodes: [] };
  const runUntil = (horizon: number) => {
    jobs.sort((a, b) => a.at - b.at);
    while (jobs.length && jobs[0]!.at <= horizon) {
      const job = jobs.shift()!;
      S = state;
      try {
        job.fn();
      } finally {
        S = null;
      }
    }
  };
  return {
    later: ((at, fn) => jobs.push({ at, fn })) as Later,
    runUntil,
    stopNodes() {
      jobs.length = 0;
      for (const n of state.nodes) {
        try {
          n.stop();
        } catch {
          // already stopped
        }
      }
    },
  };
}

/** A scheduler driven by a timer against a live context's clock. */
function liveScheduler(ctx: BaseAudioContext, bus: Bus) {
  const sch = scheduler(ctx, bus);
  const run = () => sch.runUntil(ctx.currentTime + LOOKAHEAD);
  const timer = setInterval(run, 100);
  return {
    later: sch.later,
    run,
    stop() {
      clearInterval(timer);
      sch.stopNodes();
    },
  };
}

/** How long the bed runs past the end of the pull (reverb and echo tails). */
const BED_TAIL = 3;
/** Offline, nodes are built this many seconds of render time apart (a suspend point each). */
const OFFLINE_CHUNK = 0.5;

/** Render the bed offline at `sampleRate` (stereo; time 0 = the hole starts waking). */
export async function renderScoreBed(bed: ScoreBed, sampleRate: number): Promise<AudioBuffer> {
  const len = bed.wakeSec + bed.pull + BED_TAIL;
  const ctx = new OfflineAudioContext(2, Math.ceil(len * sampleRate), sampleRate);
  const { bus } = makeBus(ctx, ctx.destination);
  const sch = scheduler(ctx, bus);
  const tl: Placed = { ...bed, wake: 0.02, main: 0.02 + bed.wakeSec };
  const main = tl.main;
  const { later } = sch;
  later(tl.wake, () => withTrim(TRIM.wake, () => wake(tl.wake, tl)));
  later(main, () => withTrim(TRIM.choir, () => {
    const cb = padChoir(main, tl, 0.3, 'square', 3);
    formantChoir(cb.input, main, cb.slideAt, tl.pull, 0.3);
    padChoir(main, tl, 0.22);
  }));
  cascade(main, tl, later);
  later(main + tl.landauer, () => {
    blip(65.41, main + tl.landauer, 0.6, 0.14, 0, 32.7);
    thud(main + tl.landauer, 90, 30, 0.6, 0.35);
  });
  later(main + tl.cursorFall, () => {
    const at = main + tl.cursorFall;
    const run = [...runFrom(96), ...runFrom(84).slice(1)];
    run.forEach((m, k) => blip(hz(m), at + k * 0.024, 0.07, 0.085 * (1 - k / 30), 0));
    const lastF = hz(run.at(-1)!);
    tone({ f: lastF, f2: lastF / 6, at: at + run.length * 0.024, dur: 0.3, g: 0.06, a: 0.005, rev: 0.5 });
  });
  later(main + tl.gulp - 0.6, () => {
    const at = main + tl.gulp - 0.6;
    const d = main + tl.pull - at;
    noise({ at, dur: d, f: 600, f2: 2600, q: 0.6, g: 0.25, a: d - 0.01, rev: 0.9, curve: 'lin' });
    for (const f of [130.81, 196, 261.63]) tone({ f: f * 0.5, f2: f * 0.25, type: 'sawtooth', at, dur: d, g: 0.05, a: d - 0.02, lp: 1200, curve: 'lin', rev: 0.6 });
  });
  // Build the first stretch now, then each next stretch at a suspend point (the render pauses while it is built).
  sch.runUntil(LOOKAHEAD);
  for (let t = OFFLINE_CHUNK; t < len; t += OFFLINE_CHUNK) {
    const at = t;
    void ctx.suspend(at).then(() => {
      sch.runUntil(at + LOOKAHEAD);
      void ctx.resume();
    });
  }
  return ctx.startRendering();
}

/**
 * Play the score: the pre-rendered bed (`bed`, resolving to its buffer) from `wake`, and the per-run cues live from
 * `main`. If the bed is still rendering at `wake`, it joins late at the matching offset so it stays in time.
 */
export function playSingularityScore(ctx: BaseAudioContext, dest: AudioNode, bed: Promise<AudioBuffer>, cues: ScoreCues, wake: number, main: number): ScoreHandle {
  const { bus, out: busOut } = makeBus(ctx, dest);
  const sch = liveScheduler(ctx, bus);
  const { later } = sch;
  let stopped = false;
  let src: AudioBufferSourceNode | null = null;
  void bed.then((buf) => {
    if (stopped) return;
    const now = ctx.currentTime + 0.02;
    const offset = Math.max(0, now - wake);
    if (offset >= buf.duration) return;
    src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(busOut);
    src.start(Math.max(now, wake), offset);
  });
  for (const e of cues.joins) {
    later(main + e.t, () => blip(1760 * Math.pow(2, -e.k / 12), main + e.t, e.kind === 'cursor' ? 0.14 : 0.06, e.kind === 'cursor' ? 0.08 : 0.04, e.pan));
  }
  const n = cues.pops.length + 1;
  for (const e of cues.pops) {
    later(main + e.t, () => {
      const soft = Math.pow(e.j / Math.max(1, n - 2), 1.6);
      popSound(hz(cyc(e.j)), main + e.t, 0.1 * (1 - soft * 0.5), e.pan);
      crunch(main + e.t, e.pan, 0.22 * (1 - soft * 0.6));
    });
  }
  for (const e of cues.swallows) {
    later(main + e.t, () => {
      const f = hz(cyc(e.k) - 12);
      const at = main + e.t;
      blip(f, at, 0.35, 0.032, e.pan, f * 0.84);
      tone({ f: f / 2, f2: f / 4, at, dur: 0.5, g: 0.03, a: 0.01, pan: e.pan, rev: 0.6 });
    });
  }
  sch.run();

  return {
    stop() {
      stopped = true;
      sch.stop();
      const now = ctx.currentTime;
      busOut.gain.cancelScheduledValues(now);
      busOut.gain.setValueAtTime(busOut.gain.value, now);
      busOut.gain.linearRampToValueAtTime(0, now + 0.05);
      src?.stop(now + 0.06);
    },
  };
}

/** The pop-out at `at`: a grand, bright C major bloom with a bell arpeggio (the one stark turn). */
export function playSingularityBloom(ctx: BaseAudioContext, dest: AudioNode, at: number): ScoreHandle {
  const { bus, out: busOut } = makeBus(ctx, dest);
  const sch = liveScheduler(ctx, bus);
  sch.later(at, () => {
    thud(at, 120, 32, 0.9, 0.6);
    noise({ at, dur: 1.6, type: 'highpass', f: 3500, f2: 1200, g: 0.16, a: 0.004, rev: 0.95 });
    const voicing = [65.41, 130.81, 196, 261.63, 329.63, 392, 523.25, 587.33, 659.25, 783.99, 1046.5]; // C2 … C6, add 9
    voicing.forEach((f, i) => {
      const pan = (i / (voicing.length - 1) - 0.5) * 1.4;
      const g = i < 2 ? 0.05 : 0.026;
      ensemble({ f, at: at + 0.015 * i, dur: 4.2, g: g * 0.9, a: 0.08, lp: 1800, lp2: 4500, type: 'square', voices: 3, vib: 0.8, vibDepth: 10, pan, rev: 0.95, echo: 0.2 });
      ensemble({ f, at: at + 0.015 * i, dur: 4.2, g: g * 0.9, a: 0.04, lp: 1500, lp2: 5200, pan: -pan, rev: 0.9, echo: 0.1 });
    });
    [0, 4, 7, 12, 16, 19, 24, 28].forEach((sm, i) => tone({ f: 523.25 * Math.pow(2, sm / 12), type: 'triangle', at: at + 0.04 + i * 0.045, dur: 1.6 - i * 0.1, g: 0.07, pan: (i - 3.5) * 0.22, rev: 0.85 }));
    fm({ f: 1046.5, ratio: 3.01, index: 260, at: at + 0.08, dur: 3.2, g: 0.09, rev: 0.95 });
    fm({ f: 1318.5, ratio: 2.01, index: 180, at: at + 0.2, dur: 2.8, g: 0.06, pan: 0.4, rev: 0.95 });
    [72, 76, 79, 84, 88, 91, 96, 100, 103, 108].forEach((m, k) => glass({ f: hz(m), at: at + 0.06 + k * 0.07, dur: 0.9, g: 0.06, pan: k % 2 ? 0.6 : -0.6, rev: 0.9, echo: 0.3 }));
  });
  sch.run();
  return {
    stop() {
      sch.stop();
      const now = ctx.currentTime;
      busOut.gain.cancelScheduledValues(now);
      busOut.gain.setValueAtTime(busOut.gain.value, now);
      busOut.gain.linearRampToValueAtTime(0, now + 0.05);
    },
  };
}
