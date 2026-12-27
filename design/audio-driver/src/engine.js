// The sound engine: builds the whole graph in any audio context (live, or offline for the WAV and the checks) and plays notes into it.
import * as D from './dsp.js';
import { HITS, INST } from './voices.js';
import { filter, DIRT_CURVE, CRUNCH_CURVE } from './fx.js';
import { notesIn, toneAt, LEN, STEPS } from './song.js';
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), hz = (p, oct) => 55 * 2 ** (oct - 1 + p / 12);
const curve = (f, n = 2048) => { const c = new Float32Array(n); for (let i = 0; i < n; i++) c[i] = f((i / (n - 1)) * 2 - 1); return c; };
const drive = (k) => curve((x) => Math.tanh(k * x) / Math.tanh(k));
const cache = new Map(), once = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); }; // the computed sounds are made once per sample rate
const DUCK = { low: [0.08, 0.07], mid: [0.62, 0.045], top: [0.85, 0.04] }; // how far each group drops under a kick, and how slowly it comes back
const ROUTE = { thump: null, perc: null, ride: 'top', drops: null, bass: 'low', hats: 'top', clap: null, kick: null, fx: 'top' }; // the rest go through the wall
export const stepSecs = (song) => 60 / song.bpm / 4;

export class Engine {
  /** samples: { name: AudioBuffer } of the recordings */
  constructor(ctx, song, samples, out = ctx.destination) {
    this.ctx = ctx; this.song = song; this.live = new Set(); this.onNote = null;
    const sr = ctx.sampleRate, buf = (a) => { const l = Array.isArray(a) ? a : [a], b = ctx.createBuffer(l.length, l[0].length, sr); l.forEach((x, i) => b.copyToChannel(x, i)); return b; };
    const slam = samples.slam, one = (k, f) => buf(once(k + sr, f)); this.one = one; const crash = once('crash' + sr, () => D.crash(sr));
    this.buf = buf; this.sr = sr; this.raw = Object.fromEntries(Object.entries(samples).map(([k, b]) => [k, b.getChannelData(0)])); this.curves = new Map(); this.last = {}; this.B = { crash: buf(crash), back: one('back', () => D.reverse(crash)), noise: one('noise', () => D.noise(sr, 2)), ...samples, slam };
    const G = (v = 1) => { const g = ctx.createGain(); g.gain.value = v; return g; }, F = (type, f, q = 0.7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
    const W = (c, over = '4x') => { const w = ctx.createWaveShaper(); w.curve = c; w.oversample = over; return w; }, chain = (...a) => { for (let i = 0; i + 1 < a.length; i++) a[i].connect(a[i + 1]); return a[a.length - 1]; };
    Object.assign(this, { G, F, W, chain }); this.setKickKey(song.key);
    // key: one number, in cents, added to every oscillator and every filter that follows pitch
    this.key = ctx.createConstantSource(); this.key.offset.value = song.key * 100; this.key.start();
    // ---- master: glue, soft clip, the stuck buffer, limit
    const sum = (this.sum = G(0.44)), glue = ctx.createDynamicsCompressor(); Object.entries({ threshold: -14, knee: 8, ratio: 2.4, attack: 0.012, release: 0.11 }).forEach(([k, v]) => (glue[k].value = v));
    const clip = W(curve((x) => { return Math.tanh(x * 1.35) * 0.93; }), '4x'), tilt = F('highshelf', 5200); tilt.gain.value = 1.5; const rumble = F('highpass', 22), dp = F('peaking', 42, 0.8);
    const lo = F('lowshelf', 130), mi = F('peaking', 900, 0.7), slotA = G(1), slotB = G(1), mDry = G(1), mWet = G(0), mW = W(curve(DIRT_CURVE.soft)), mIn = G(2.2); const mShelf = F('highshelf', 110), mOut = G(1); chain(sum, rumble, dp, lo, mi, glue, tilt, slotA); chain(slotB, mShelf, mOut, mDry, clip); chain(mOut, mIn, mW, mWet, clip); this.crM = { slot2: slotB, shelf: mShelf, chop: mOut };
    this.M = { dp, a: slotA, b: slotB, lo, mi, tilt, glue, dry: mDry, wet: mWet, w: mW, type: 'soft' }; this.shapes = {}; this.lfos = [];
    // a real stuck buffer: the last moment runs round in a delay line while nothing new gets in
    const stuck = (len) => { const inp = G(1), pass = G(1), wet = G(0), feed = G(0), into = G(1), d = ctx.createDelay(0.5), o = G(1); d.delayTime.value = len; inp.connect(pass).connect(o); inp.connect(into).connect(d); d.connect(feed).connect(d); d.connect(wet).connect(o);
      return { inp, o, d, at: (t, secs) => { const e = t + secs; for (const [p, on, off] of [[pass.gain, 0, 1], [into.gain, 0, 1], [feed.gain, 1, 0], [wet.gain, 1, 0]]) { p.setValueAtTime(off, t); p.linearRampToValueAtTime(on, t + 0.002); p.setValueAtTime(on, e - 0.002); p.linearRampToValueAtTime(off, e); } } }; };
    const st = stepSecs(song); this.stuckA = stuck(st); this.stuckB = stuck(1024 / 44100); // a buffer of 1024 frames is a common size: 43 rounds a second, the buzz of a hung machine
    const lim = ctx.createDynamicsCompressor(); Object.entries({ threshold: -2.5, knee: 0, ratio: 20, attack: 0.001, release: 0.06 }).forEach(([k, v]) => (lim[k].value = v)); this.volume = G(0.9);
    { const sp = ctx.createChannelSplitter(2), mg = ctx.createChannelMerger(2), g = [[0, 0], [1, 1], [0, 1], [1, 0]].map(([a, b], i) => { const q = G(i < 2 ? 1 : 0); sp.connect(q, a); q.connect(mg, 0, b); return q; }); clip.connect(sp); mg.connect(this.stuckA.inp); this.M.wide = g; } this.stuckA.o.connect(this.stuckB.inp); this.stuckB.o.connect(lim); lim.connect(this.volume); this.volume.connect(out);
    this.an = ctx.createAnalyser(); this.an.fftSize = 4096; this.an.smoothingTimeConstant = 0.75; this.volume.connect(this.an);
    // ---- groups that duck under the kick
    this.under = G(1); this.under.connect(sum); // the bass and the rumble step aside while a drop falls
    this.duck = {}; for (const k of Object.keys(DUCK)) { this.duck[k] = G(1); this.duck[k].connect(k === 'low' ? this.under : sum); }
    // the wall: nothing tuned gets above about 3.4 kHz (take: "a ceiling at 3 kHz")
    const w1 = F('lowpass', 3700, 0.6), w2 = F('lowpass', 4300, 0.8), wall = chain(w1, w2); const wallIn = F('lowpass', 3700, 0.6); wallIn.connect(wall); wall.connect(sum); this.wall = [wallIn, w1, w2];
    // ---- rooms and echo
    const room = (o) => { const c = ctx.createConvolver(); c.normalize = false; c.buffer = o; return c; };
    const small = (this.small = G(1)), hall = (this.hall = G(1)), echo = (this.echo = G(1));
    chain(small, room(one('room 0.5, 9000, 2500, 7, 3', () => D.room(sr, 0.5, 9000, 2500, 7, 3))), G(0.5), this.duck.top); this.hallConv = room(this.hallIR('hall')); this.hallType = 'hall'; this.hallOut = G(0.4); chain(hall, F('highpass', 220), this.hallConv, this.hallOut, this.duck.mid);
    const dl = ctx.createDelay(1.5), dr = ctx.createDelay(1.5), fb = G(0.46), bp = F('bandpass', 1300, 0.55), sat = W(drive(1.6), 'none'), pl = ctx.createStereoPanner(), pr = ctx.createStereoPanner(); pl.pan.value = -0.55; pr.pan.value = 0.55; this.dl = dl; this.dr = dr; this.fb = fb; dl.delayTime.value = dr.delayTime.value = st * 3;
    chain(echo, bp, dl, sat, pl, this.duck.mid); chain(sat, dr, pr, this.duck.mid); chain(dr, fb, bp);
    // the rumble: the kick through a dark room, low-passed, driven, and ducked by the kick itself, so it swells into the next one
    const rumIn = (this.rumIn = G(1)), rum = (this.rum = G(0.5)); chain(rumIn, room(one('room 0.9, 700, 160, 3, 11', () => D.room(sr, 0.9, 700, 160, 3, 11))), F('lowpass', 170, 0.8), F('highpass', 38), G(3), W(drive(2.4)), F('lowpass', 210), rum, this.duck.low);
    // ---- one channel per track: tone filter, level, meter
    this.ch = {}; for (const [k, tr] of Object.entries(song.tracks)) { const inp = G(1), dry = G(1), wet = G(0), into = G(5), body = G(1), lev = G(0), slot = G(1), slot2 = G(1), chop = G(1), pan = ctx.createStereoPanner(), dk = G(1), an = ctx.createAnalyser(); an.fftSize = 2048; an.smoothingTimeConstant = 0.7; let f = null, shaper;
      if (k === 'kick') f = F('highpass', 20, 0.8); else if (tr.kind === 'drum') f = F('lowpass', 16000, 0.6); inp.connect(dry).connect(body); chain(inp, into, (shaper = W(curve(DIRT_CURVE.soft))), k === 'bass' || k === 'kick' || k === 'drops' || k === 'thump' ? F('lowpass', 2600) : F('highpass', 160), wet, body); if (f) body.connect(f).connect(slot); else body.connect(slot); chain(chop, lev); const shelf = F('highshelf', 110); chain(slot2, shelf, chop); lev.connect(an);
      const tone = ctx.createConstantSource(); tone.offset.value = 0; tone.start();
      pan.channelCount = 2; pan.channelCountMode = 'explicit'; /* a one-channel sound would lose 3 dB in the middle */ chain(lev, pan, dk, k === 'bass' ? this.under : k in ROUTE ? sum : wallIn); const sends = {}; for (const [q, to] of Object.entries({ room: small, hall, echo })) { sends[q] = G(0); lev.connect(sends[q]).connect(to); } this.ch[k] = { inp, f, lev, an, tone, dry, wet, shelf, slot, slot2, chop, pan, dk, sends, shaper, type: 'soft' }; }
    this.ch.kick.lev.connect(G(0.8)).connect(rumIn);
    this.mix(0, true);
  }
  setKickKey(key) { const f = 55 * 2 ** (key / 12); this.root = f; this.rootKey = key; this.boomBuf = this.one('boom' + key, () => D.boom(this.sr, f)); }
  hallIR(id) { const p = { hall: [2.6, 5200, 900, 4, 5], tunnel: [5.5, 3400, 1300, 9, 21], cellar: [0.8, 2600, 500, 8, 8], plate: [1.8, 11000, 4200, 0, 13], silo: [7, 2600, 300, 3, 17] }[id]; if (!p) throw new Error('no room ' + id); return this.buf(once('room ' + p + this.sr, () => D.room(this.sr, ...p))); }
  /** a slow or fast mover; period in steps. All of them start together with the music, so they line up with it and with the loop */
  mover(key, to) { const o = this.ctx.createOscillator(), g = this.G(0); o.connect(g); if (this.t0 !== undefined) o.start(this.ctx.currentTime); const m = (this.shapes[key] = { o, g, type: 'sine', to }); this.lfos.push(o); return m; }
  /** put a filter of this type between two points, or only turn its knobs */
  filt(key, a, b, x, t, now) { const F0 = (this.fs ??= {}), old = F0[key], T = now ? 0 : t; let m = this.shapes[key]; if (!m) m = this.mover(key); if (!old || old.type !== x.filt) { const f = filter(this.ctx, x.filt), fade = this.G(now ? 1 : 0); a.connect(f.i); f.o.connect(fade).connect(b); for (const [p, k] of f.move) { const g = this.G(k); m.g.connect(g).connect(p); } if (old) { old.fade.gain.setTargetAtTime(0, t, 0.008); setTimeout(() => { a.disconnect(old.f.i); old.fade.disconnect(); old.f.stop?.(); }, 80); fade.gain.setTargetAtTime(1, t, 0.008); } F0[key] = { type: x.filt, f, fade }; }
    F0[key].f.set(x.cut, x.res, T); this.move(m, x.wobShape, x.wobRate, x.wob * 3000, T); }
  move(m, shape, steps, depth, t) { if (m.type !== shape) { m.o.type = shape; m.type = shape; } m.o.frequency.setValueAtTime(1 / (stepSecs(this.song) * steps), t); m.g.gain.setTargetAtTime(depth, t, 0.01); }
  effects(t, now) { const s = this.song, X = s.master, M = this.M, T = now ? 0 : t, go = (p, v) => (now ? (p.value = v) : p.setTargetAtTime(v, t, 0.015));
    for (const [k, tr] of Object.entries(s.tracks)) { const c = this.ch[k], x = tr.fx; if (c.type !== x.dirtType) { c.shaper.curve = this.dirtCurve(x.dirtType); c.type = x.dirtType; } this.filt(k, c.slot, c.slot2, x, t, now); for (const q of ['room', 'hall', 'echo']) go(c.sends[q].gain, x[q]); go(c.pan.pan, x.pan); this.crunch(c, x, go); let m = this.shapes[k + ' chop']; if (!m) { m = this.mover(k + ' chop'); const l = this.F('lowpass', 260); m.g.connect(l).connect(c.chop.gain); } this.move(m, 'square', x.chopRate, x.chop / 2, T); go(c.chop.gain, 1 - x.chop / 2); }
    this.crunch(this.crM, X, go); this.filt('master', M.a, M.b, X, t, now); if (M.type !== X.dirtType) { M.w.curve = this.dirtCurve(X.dirtType); M.type = X.dirtType; } go(M.dry.gain, 1 - X.dirt * 0.8); go(M.wet.gain, X.dirt * 1.5); go(M.dp.gain, (X.deep - 0.5) * 24); go(M.lo.gain, (X.low - 0.5) * 24); go(M.mi.gain, (X.mid - 0.5) * 24); go(M.tilt.gain, 1.5 + (X.high - 0.5) * 24);
    go(M.glue.threshold, -4 - 20 * X.glue); go(M.glue.ratio, 1 + 2.8 * X.glue); go(this.rum.gain, X.rumble); const ce = 8 ** (X.ceiling - 0.5); this.wall.forEach((f, i) => go(f.frequency, Math.min(18000, (i === 2 ? 4300 : 3700) * ce))); const w = X.width * 2; M.wide.forEach((g, i) => go(g.gain, i < 2 ? (1 + w) / 2 : (1 - w) / 2));
    if (this.hallType !== X.hallType) { this.hallConv.buffer = this.hallIR(X.hallType); this.hallType = X.hallType; } go(this.hallOut.gain, X.hall * 0.8); go(this.fb.gain, X.echoBack); const d = stepSecs(s) * X.echoTime; go(this.dl.delayTime, d); go(this.dr.delayTime, d); }
  /** crunch: a second, dirtier copy of the sound above a chosen low point, so what is under it stays clean. Built the first time it is turned up */
  crunch(c, x, go) { if (!c.cr) { if (!(x.crunch > 0)) return; const h = this.F('highpass', 110), p = this.F('peaking', 900, 1.1), g = this.G(1), w = this.W(curve(CRUNCH_CURVE[x.crunchType]), '2x'), d = this.F('highpass', 90), l = this.F('lowpass', 5200), o = this.G(0); this.chain(c.slot2, h, p, g, w, d, l, o, c.chop); c.cr = { h, p, g, w, d, o, type: x.crunchType }; }
    const r = c.cr, f = 30 * 14 ** x.crunchLow; if (r.type !== x.crunchType) { const q = CRUNCH_CURVE[x.crunchType]; if (!q) throw new Error('no crunch ' + x.crunchType); r.w.curve = curve(q); r.type = x.crunchType; } go(r.h.frequency, f); go(r.d.frequency, Math.max(25, f * 0.8)); go(c.shelf.frequency, f * 1.4); go(c.shelf.gain, -10 * x.crunch); go(r.p.frequency, 250 * 16 ** x.bite); go(r.p.gain, 9); go(r.g.gain, 0.6 + 3 * x.crunch); go(r.o.gain, 0.6 * x.crunch); }
  dirtCurve(id) { const f = DIRT_CURVE[id]; if (!f) throw new Error('no dirt ' + id); return curve(f); }
  begin(t) { if (this.t0 === undefined) { this.t0 = t; for (const o of this.lfos) o.start(t); } }
  /** play a note by hand: it sounds until the returned function is called (a drum hit just rings out) */
  hold(k, p, v = 0.9) { const t = this.ctx.currentTime, drum = this.song.tracks[k].kind === 'drum', to = this.G(1), had = new Set(this.live); this.begin(t); to.connect(this.ch[k].inp); this.note(k, { s: 0, l: drum ? 4 : 96, p, v, to }, t + 0.004); const mine = [...this.live].filter((q) => !had.has(q)); let done = drum; if (drum) setTimeout(() => to.disconnect(), 6000);
    return () => { if (done) return; done = true; const e = Math.max(this.ctx.currentTime, t + 0.05); to.gain.setValueAtTime(1, e); to.gain.linearRampToValueAtTime(0, e + 0.07); for (const q of mine) { q.stop(e + 0.08); } setTimeout(() => to.disconnect(), 400); }; }
  /** a hit by its id, made the first time it is asked for; kicks are made again for each key */
  hit(id) { const h = HITS[id]; if (!h) throw new Error('no hit ' + id); return this.one('hit ' + id + (h[1] === 'Kicks' || h[1] === 'Deep' || h[1] === 'Barrels' ? this.rootKey : ''), () => h[2](this.sr, this.raw, this.root)); }
  sat(k) { if (!this.curves.has(k)) this.curves.set(k, drive(k)); return this.curves.get(k); }
  /** how often a second something happens that takes n steps */
  rate(n) { return 1 / (stepSecs(this.song) * n); }
  /** new key: everything that is sounding glides there in a moment; the kick is made again at the new pitch */
  setKey(key) { this.song.key = key; this.key.offset.setTargetAtTime(key * 100, this.ctx.currentTime, 0.035); this.setKickKey(key); }
  setBpm() { const t = this.ctx.currentTime, s = stepSecs(this.song); this.stuckA.d.delayTime.value = s; this.effects(t, false); }
  /** levels, mute and solo */
  mix(t = this.ctx.currentTime, now = false) { const T = this.song.tracks, any = Object.values(T).some((x) => x.solo); for (const [k, tr] of Object.entries(T)) { const v = (this.only ? k !== this.only : tr.mute || (any && !tr.solo)) ? 0 : tr.level ** 1.6, g = this.ch[k].lev.gain; now ? (g.value = v) : g.setTargetAtTime(v, t, 0.015); const c = this.ch[k], d = tr.dirt; for (const [p, w] of [[c.dry.gain, 1 - d * 0.75], [c.wet.gain, d]]) now ? (p.value = w) : p.setTargetAtTime(w, t, 0.015); } this.effects(t, now); }
  osc(type, f, det = 0) { const o = this.ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; this.key.connect(o.detune); return o; }
  play(b, t, dest, v = 1, { rate = 1, pan = 0, len = 0, fade = 0.02, off = 0 } = {}) {
    const s = this.ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = rate; const g = this.G(v); s.connect(g); if (pan) { const p = this.ctx.createStereoPanner(); p.pan.value = pan; g.connect(p).connect(dest); } else g.connect(dest);
    s.start(t, off); if (len) { g.gain.setValueAtTime(v, t + Math.max(0, len - fade)); g.gain.linearRampToValueAtTime(0, t + len); s.stop(t + len + 0.01); } this.keep(s); return { s, g }; }
  keep(s) { this.live.add(s); s.onended = () => this.live.delete(s); }
  /** the tone lines, once a step */
  tones(step, t, first) { const st = stepSecs(this.song); for (const [k, tr] of Object.entries(this.song.tracks)) { const v = toneAt(tr, step), c = this.ch[k], p = c.f ? c.f.frequency : c.tone.offset; const to = k === 'kick' ? 20 * (30 ** (1 - v)) : c.f ? 1800 * 2 ** (v * 3.3) : lerp(-2600, 2100, v); first ? p.setValueAtTime(to, t) : p.setTargetAtTime(to, t, st * 0.7); } }
  /** Play one note of a track at time t. x: the note; secs: its length */
  note(k, x, t) {
    const { ctx, ch, B, G, F, W, chain, song } = this, st = stepSecs(song), fx = song.tracks[k].fx, kind = song.tracks[k].kind, secs = x.l * st * (kind === 'note' ? 4 ** (fx.len - 0.5) : 1), c = x.to ?? ch[k].inp, v = x.v, tune = 2 ** (song.key / 12), bend = 2 ** (fx.pitch / 12), R = (b, o = {}) => { const rate = (o.rate ?? 1) * bend; return this.play(b, t, c, v, { ...o, rate, len: o.len || (fx.len < 0.5 && k !== 'fx' ? (b.duration / rate) * Math.max(0.05, fx.len * 2) : 0) }); };
    if (fx.sub > 0 && k !== 'fx') this.subUnder(k, kind === 'note' ? hz(x.p + fx.pitch, 1) : 55 * bend, t, kind === 'note' ? Math.min(secs, 2) : 0.3, v * fx.sub, fx.subFall, x.to);
    if (k === 'drops' && !x.to && !song.tracks.drops.mute && (!this.only || this.only === 'drops')) { const p = this.under.gain; p.setTargetAtTime(1 - 0.65 * v, t, 0.01); p.setTargetAtTime(1, t + secs * 0.7, 0.06 + secs * 0.08); }
    if (k === 'kick') { const id = song.tracks.kick.hits[x.p], b = this.hit(id); if (x.p === 1 && HITS[id][1] !== 'Deep') { const f = F('highpass', 260, 0.8); f.connect(c); this.play(b, t, f, v * 0.8, { rate: bend }); } else R(b);
      if (!song.tracks.kick.mute && !x.to && (!this.only || this.only === 'kick')) for (const [g, [to, back]] of Object.entries(DUCK)) { const p = this.duck[g].gain, dep = x.p === 1 ? lerp(to, 1, 0.6) : lerp(1, to, v); p.setTargetAtTime(dep, Math.max(ctx.currentTime, t - 0.004), 0.003); p.setTargetAtTime(1, t + (g === 'low' ? 0.1 : 0.055), back); }
      if (!song.tracks.kick.mute && !x.to && (!this.only || this.only === 'kick')) for (const [q, o] of Object.entries(song.tracks)) { const d = o.fx.duck * (x.p === 1 ? 0.4 : v); if (d < 0.01) continue; const p = ch[q].dk.gain, low = q === 'bass'; p.setTargetAtTime(1 - d, Math.max(ctx.currentTime, t - 0.004), 0.003); p.setTargetAtTime(1, t + (low ? 0.1 : 0.055), low ? 0.07 : 0.045); } return; }
    const tr = song.tracks[k];
    if (tr.hits) return R(this.hit(tr.hits[x.p]), { pan: k === 'hats' ? [-0.16, 0.12, 0.22][x.p] : [0, 0.12, -0.3][x.p], rate: 1 + 0.02 * (((x.s * 7) % 5) - 2) * (k === 'hats' ? 1 : 0.2) });
    if (tr.kind === 'note') { const f = hz(x.p + fx.pitch, tr.oct), from = x.g ? this.last[k] ?? null : null; this.last[k] = f; const i = INST[tr.inst]; if (!i) throw new Error('no instrument ' + tr.inst); return i[2](this, c, f, from, t, secs, v, ch[k].tone); }
    if (k === 'fx') { const N = (type, f0, f1, q, a0, a1, s = secs) => { const n = ctx.createBufferSource(); n.buffer = B.noise; n.loop = true; const f = F(type, f0, q), g = G(0); f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + s); g.gain.setValueAtTime(Math.max(1e-4, a0), t); g.gain.exponentialRampToValueAtTime(Math.max(1e-4, a1), t + s); g.gain.setTargetAtTime(0, t + s, 0.012); chain(n, f, g, c); n.start(t); n.stop(t + s + 0.1); this.keep(n); };
      const T = (f0, f1, a0, a1) => { const o = this.osc('sawtooth', f0), o2 = this.osc('sawtooth', f0, 14), g = G(0), f = F('bandpass', 700, 0.8); for (const q of [o, o2]) { q.frequency.setValueAtTime(f0, t); q.frequency.exponentialRampToValueAtTime(f1, t + secs); q.connect(f); q.start(t); q.stop(t + secs + 0.1); this.keep(q); } f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(2600, t + secs); g.gain.setValueAtTime(a0, t); g.gain.linearRampToValueAtTime(a1, t + secs); g.gain.setTargetAtTime(0, t + secs, 0.012); chain(f, g, c); };
      switch (x.p) {
        case 0: this.play(this.boomBuf, t, c, v); return this.play(B.slam, t, c, v * 0.35, { rate: 0.5 * tune });
        case 1: return R(B.crash);
        case 2: N('bandpass', 350, 7500, 1.3, 0.012 * v, 0.55 * v); return T(110, 440, 0.0, 0.16 * v);
        case 3: N('bandpass', 6500, 260, 1.1, 0.5 * v, 0.004); return;
        case 4: this.stuckA.d.delayTime.setValueAtTime(st, t); return this.stuckA.at(t, secs);
        case 5: return this.stuckB.at(t, secs);
        case 6: return R(B.modem, { len: Math.min(secs, 2.6), fade: 0.3 });
        case 7: return R(x.v > 0.45 ? B.floppy : B.floppy2, { len: Math.min(secs, 1.1) });
        case 8: return R(B.zap);
        case 9: return R(B.scratch, { rate: 0.95 });
        case 10: return R(B.back, { off: Math.max(0, 2.6 - secs) });
        default: throw new Error('no machine noise ' + x.p); } }
    throw new Error('no track ' + k);
  }
  /** a sine under a note, folded into the lowest octave: it starts higher and sinks by up to an octave more. It goes round the track's own filter */
  subUnder(k, f, t, secs, v, drop, to) { const key = 2 ** (this.song.key / 12); while (f * key > 78) f /= 2; while (f * key < 39) f *= 2; const o = this.osc('sine', f), g = this.G(0), s = Math.max(0.14, secs), end = Math.max(30 / key, f * 2 ** -drop); o.frequency.setValueAtTime(f * 2 ** (drop * 1.6), t); o.frequency.setTargetAtTime(f, t, 0.02); o.frequency.setTargetAtTime(end, t + s * 0.35, s * 0.35); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.9, t + 0.005); g.gain.setTargetAtTime(0, t + s * 0.8, 0.03 + s * 0.12); this.chain(o, this.W(this.sat(1.8), 'none'), g, to ?? this.ch[k].slot2); o.start(t); o.stop(t + s * 2 + 0.3); this.keep(o); }
  when(step) { const st = stepSecs(this.song), i = Math.floor(step), sw = i % 2 ? (this.song.swing - 0.5) * 2 : 0; return (step + sw) * st; } // swing: every second 16th comes late
  /** everything that starts in [from, to) steps; t0 is the time of step 0 of this round */
  span(from, to, t0, first = false) { this.begin(t0 + this.when(from)); const late = []; for (const [k, tr] of Object.entries(this.song.tracks)) notesIn(tr, from, to, (x, at) => late.push([k, x, at])); for (let s = Math.ceil(from); s < to; s++) this.tones(s, t0 + this.when(s), first && s === Math.ceil(from));
    late.sort((a, b) => a[2] - b[2] || (b[1].g ? -1 : 0)); for (const [k, x, at] of late) { const t = t0 + this.when(at); this.note(k, x, t); this.onNote?.(k, x, at, t); }
    if (first) for (const { k, x, left } of this.held(from)) this.note(k, { ...x, l: left, g: 0 }, t0 + this.when(from)); }
  held(step) { const o = [], c = Math.floor(step / STEPS); for (const [k, tr] of Object.entries(this.song.tracks)) { const p = tr.arr[c]; if (!p || tr.kind !== 'note') continue; for (const x of tr.patterns[p]) { const a = c * STEPS + x.s; if (x.l > 4 && a < step && a + x.l > step + 1) o.push({ k, x, left: a + x.l - step }); } } return o; }
  /** Fade out and let go of everything. A new Engine is made for the next play. */
  close(fade = 0.03) { const t = this.ctx.currentTime, g = this.volume.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + fade); const all = [...this.live, this.key, ...this.lfos, ...Object.values(this.ch).map((c) => c.tone)]; if (this.t0 === undefined) for (const o of this.lfos) o.start(t); for (const s of all) s.stop(t + fade + 0.02); this.live.clear(); setTimeout(() => { this.volume.disconnect(); this.sum.disconnect(); }, fade * 1000 + 80); }
}

/** The whole track as samples, played twice and cut from the second round, so its tails run over the join: a perfect loop. loops: how many rounds of it to return */
export async function render(song, samples, { sr = 44100, only = null, solo = null, from = 0, to = LEN, watch = null } = {}) {
  const st = stepSecs(song), len = (to - from) * st, pre = Math.min(LEN, 64), Off = globalThis.OfflineAudioContext, ctx = new Off(2, Math.ceil((pre * st + len + 0.05) * sr), sr), copy = structuredClone(song);
  if (solo) for (const [k, t] of Object.entries(copy.tracks)) { t.solo = false; t.mute = !solo.includes(k); }
  const e = new Engine(ctx, copy, samples), lead = 0.05; // a run-up of one section: the end of the loop, so what still rings is there
  const a = ((from - pre) % LEN + LEN) % LEN, all = pre + to - from, put = (i) => i < pre ? e.span((a + i) % LEN, (a + i) % LEN + 1, lead + i * st - ((a + i) % LEN) * st, i === 0) : e.span(from + i - pre, from + i - pre + 1, lead + (pre - from) * st);
  // its notes are handed over a little ahead, as when it plays: all at once, every one of them costs time from the start
  const CH = 8, HEAD = 160; let i1 = 0; const more = (n) => { for (; i1 < Math.min(all, n); i1++) put(i1); }; more(HEAD); for (let c = 1; (c - 1) * CH + HEAD < all; c++) ctx.suspend(lead + c * CH * st).then(() => { more(c * CH + HEAD); ctx.resume(); });
  watch?.(() => ctx.currentTime / (ctx.length / sr)); const b = await ctx.startRendering(), i0 = Math.round((lead + pre * st) * sr), n = Math.round(len * sr); return [b.getChannelData(0).slice(i0, i0 + n), b.getChannelData(1).slice(i0, i0 + n)];
}
