/** Layer `kernel-sched`: the scheduler, where the reader sleeps until the disk answers and another task runs. */
import { ent, type EntityDef } from '../render/v4/kit';
import { text, variants } from '../text';
import { kernel } from './kernel';
import { plainBed } from './shared/bed';
import { R, TAU, disc, frame, line, mod, rect } from './shared/draw-kit';
import { K, G, L, copyEntity, kernelBackground, room } from './shared/kernel-room';
import { C } from './shared/mid-props';
import type { LayerArt } from './types';

/** The layer's accent: the manifold brackets, the car roofs and the clock face. */
const SCH = '#0000aa';

const PROPS: EntityDef[] = [
  ent('ks-vruntime', [[24, 14]], (p) => {
    // CFS's vruntime: a bank of odometers, one per task, the lowest one lit
    p.r(0, 0, 24, 11, C.d);
    p.r(0, 0, 24, 1, C.l);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) p.r(2 + k * 5, 2 + r * 3, 4, 2, r === 1 ? C.Y : C.W);
    p.r(21, 4, 2, 2, C.G);
    p.r(2, 11, 3, 3, C.d);
    p.r(19, 11, 3, 3, C.d);
  }),
  ent('ks-nice', [[14, 16]], (p) => {
    // nice: a dial from -20 (red) to 19 (green)
    p.disc(7, 6, 6, C.l);
    p.disc(7, 6, 5, C.d);
    p.disc(7, 6, 2, C.b);
    p.l(7, 6, 10, 2, C.W);
    p.p(2, 6, C.R);
    p.p(12, 6, C.g);
    p.r(5, 12, 4, 2, C.d);
    p.r(2, 14, 10, 2, C.d);
    p.r(2, 14, 10, 1, C.l);
  }),
  ent('ks-balance', [[28, 14]], (p) => {
    // load balancing: a seesaw with a heavy run queue on one end
    p.r(12, 8, 4, 6, C.d);
    p.r(10, 13, 8, 1, C.d);
    p.l(1, 9, 26, 5, C.l);
    p.l(1, 10, 26, 6, C.n);
    p.r(2, 4, 6, 5, C.b);
    p.r(2, 4, 6, 1, C.B);
    p.r(20, 0, 6, 5, C.b);
    p.r(20, 0, 6, 1, C.B);
    p.r(20, 5, 6, 1, C.k);
  }),
  ent('ks-idle', [[16, 20]], (p) => {
    // the idle task: an empty rocking chair
    p.r(2, 0, 2, 13, C.n);
    p.r(2, 0, 2, 1, C.Y);
    p.r(4, 2, 1, 1, C.n);
    for (let y = 2; y < 11; y += 3) p.r(4, y, 7, 1, C.n);
    p.r(2, 11, 12, 2, C.n);
    p.r(2, 11, 12, 1, C.Y);
    p.r(12, 7, 2, 4, C.n);
    p.r(3, 13, 1, 4, C.n);
    p.r(12, 13, 1, 4, C.n);
    p.l(0, 17, 15, 18, C.l);
    p.r(0, 18, 16, 1, C.d);
  }),
  ent('ks-switchto', [[16, 24]], (p) => {
    // switch_to: a coat rack, one task's coat hung up and the next one's waiting
    p.r(7, 2, 2, 20, C.n);
    p.r(7, 2, 1, 20, C.Y);
    p.r(3, 22, 10, 2, C.n);
    p.r(3, 2, 10, 1, C.n);
    p.r(1, 3, 5, 9, C.b);
    p.r(1, 3, 5, 1, C.B);
    p.r(3, 5, 1, 4, C.k);
    p.r(10, 3, 5, 7, C.r);
    p.r(10, 3, 5, 1, C.R);
  }),
  ent('ks-rrwheel', [[24, 20]], (p) => {
    // round robin: a wheel of six tasks turning past one CPU socket
    p.disc(9, 9, 8, C.d);
    p.disc(9, 9, 6, C.k);
    p.disc(9, 9, 2, C.l);
    const cols = [C.R, C.Y, C.G, C.C, C.B, C.M];
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU;
      p.r(9 + Math.round(Math.cos(a) * 7) - 1, 9 + Math.round(Math.sin(a) * 7) - 1, 3, 3, cols[k]!);
    }
    p.r(18, 6, 6, 7, C.l);
    p.r(19, 7, 4, 5, C.k);
    p.r(20, 8, 2, 3, C.c);
    p.r(4, 18, 10, 2, C.d);
  }),
];

/** Kernel's scheduler furnace, the anchor A1's table gives this layer with the scheduler props. */
const ANCHORS: EntityDef[] = [copyEntity(kernel, 'kernel', 'kr-furnace', 'ks')];

/** The paternoster's cars: speed (px per second of art time) and the spacing one time slice covers. */
const CAR_SPEED = 8;
const CAR_GAP = 30;

export const kernelSched: LayerArt = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Scheduling_(computing)',
  blurb: text('layers.kernel-sched.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
  topicTags: ['os', 'concurrency'],
  library: {
    own: PROPS,
    anchors: ANCHORS,
    borrow: { from: 'kernel', prefix: 'ks', upTo: 20, pick: ['kr-schedwheel', 'kr-metronome', 'kr-mutex', 'kr-semaphore', 'kr-watchdog'] },
    density: 4.2,
    anchorCount: 1,
    far: 0.4,
  },
  fog: [0, 0, 24],
  background: kernelBackground('85,85,255'),
  setpiece: {
    base: (e) => {
      // A paternoster with the time-slice clock between its shafts: the hand sweeps one slice per car, so the clock
      // and the cars are one mechanism (S3: one motion). A platform on the left is the CPU the cars stop at.
      const { ctx, t, cx, top, bot } = e;
      room(e, SCH);
      const x0 = cx - 78;
      const x1 = cx + 78;
      const y0 = top + 18;
      const y1 = bot - 18;
      rect(ctx, x0 - 8, y0, x1 - x0 + 16, y1 - y0, G);
      frame(ctx, x0 - 8, y0, x1 - x0 + 16, y1 - y0, K);
      rect(ctx, x0 - 7, y0 + 1, x1 - x0 + 14, 1, L);
      rect(ctx, x0 - 2, y0 + 6, 42, y1 - y0 - 12, K);
      rect(ctx, x1 - 40, y0 + 6, 42, y1 - y0 - 12, K);
      const runH = y1 - y0 - 12;
      const carH = 22;
      const loop = 2 * runH;
      const off = mod(t * CAR_SPEED, CAR_GAP);
      for (let k = -1; k * CAR_GAP < loop; k++) {
        const s = mod(k * CAR_GAP + off, loop);
        const up = s < runH;
        const y = up ? y1 - 6 - s - carH : y0 + 6 + (s - runH);
        if (y < y0 + 6 || y + carH > y1 - 6) continue;
        const x = up ? x0 : x1 - 38;
        rect(ctx, x, y, 38, carH, G);
        frame(ctx, x, y, 38, carH, K);
        rect(ctx, x + 1, y + 1, 36, 1, SCH);
        rect(ctx, x + 4, y + carH - 10, 6, 8, L);
        rect(ctx, x + 14, y + carH - 10, 6, 8, L);
      }
      const fr = 26;
      const fy = R((y0 + y1) / 2);
      // the event: a car moving one slot on, which ticks the dial's hand
      e.eventAt(cx, fy);
      disc(ctx, cx, fy, fr + 3, K);
      disc(ctx, cx, fy, fr, SCH);
      disc(ctx, cx, fy, fr - 3, G);
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * TAU - Math.PI / 2;
        line(ctx, cx + Math.cos(a) * (fr - 3), fy + Math.sin(a) * (fr - 3), cx + Math.cos(a) * (fr - 7), fy + Math.sin(a) * (fr - 7), K);
      }
      const ha = ((t * CAR_SPEED) / CAR_GAP) * (TAU / 8) - Math.PI / 2;
      line(ctx, cx, fy, cx + Math.cos(ha) * (fr - 6), fy + Math.sin(ha) * (fr - 6), L);
      disc(ctx, cx, fy, 2, L);
      rect(ctx, cx - 2, fy + fr + 3, 4, y1 - fy - fr - 3, G);
      rect(ctx, cx - 2, y0, 4, fy - fr - 3 - y0, G);
      const py = fy + 18;
      rect(ctx, x0 - 60, py, 52, 6, G);
      frame(ctx, x0 - 60, py, 52, 6, K);
      rect(ctx, x0 - 59, py + 1, 50, 1, L);
    },
    // A car passing the CPU platform: one time slice.
    event: (t) => Math.floor((t * CAR_SPEED) / CAR_GAP),
  },
  critters: { ...kernel.critters, exitLabels: variants('layers.kernel-sched.exit') },
  sound: {
    timbre: kernel.sound.timbre,
    root: 'F2',
    ambienceLevel: 0.06,
    drones: plainBed('F2', 7),
    critterExit: { freq: 400, crush: true },
    critterCall: kernel.sound.critterCall,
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
  },
};
