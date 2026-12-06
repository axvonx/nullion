/** Layer `kernel-block`: the block layer, where a page-cache miss becomes bios queued for the disk. */
import { ent, type EntityDef } from '../render/v4/kit';
import { text, variants } from '../text';
import { kernel } from './kernel';
import { kernelEntry } from './kernel-entry';
import { plainBed } from './shared/bed';
import { R, disc, frame, mod, rect } from './shared/draw-kit';
import { K, G, L, kernelBackground, room } from './shared/kernel-room';
import { C } from './shared/mid-props';
import type { LayerArt } from './types';

/** The layer's accent: the manifold brackets, the sleepers and the wagons. */
const BLK = '#aa5500';

const PROPS: EntityDef[] = [
  ent('kb-bio', [[12, 10]], (p) => {
    // struct bio: a stencilled crate, one I/O request's pages
    p.r(0, 0, 12, 10, C.n);
    p.r(0, 0, 12, 1, C.Y);
    p.r(0, 0, 1, 10, C.Y);
    p.r(0, 4, 12, 1, C.k);
    p.r(3, 2, 6, 1, C.k);
    p.r(4, 6, 4, 2, C.Y);
  }),
  ent('kb-plug', [[16, 20]], (p) => {
    // blk_plug: a bung in a drain, holding bios back so they leave together
    p.r(2, 0, 12, 12, C.d);
    p.r(2, 0, 1, 12, C.l);
    p.r(4, 2, 8, 8, C.k);
    p.r(5, 10, 6, 4, C.n);
    p.r(5, 10, 6, 1, C.Y);
    p.r(7, 8, 2, 2, C.l);
    p.r(4, 14, 8, 2, C.d);
    p.r(0, 16, 16, 4, C.d);
    p.r(0, 16, 16, 1, C.l);
  }),
  ent('kb-tagboard', [[22, 16]], (p) => {
    // blk-mq tags: a board of numbered tags on hooks, a few hooks empty
    p.r(0, 0, 22, 14, C.n);
    p.r(0, 0, 22, 1, C.Y);
    for (let r = 0; r < 2; r++)
      for (let k = 0; k < 5; k++) {
        p.p(2 + k * 4, 2 + r * 6, C.l);
        if ((r * 5 + k) % 4 !== 3) {
          p.r(1 + k * 4, 3 + r * 6, 3, 4, C.l);
          p.p(2 + k * 4, 5 + r * 6, C.k);
        }
      }
    p.r(3, 14, 2, 2, C.n);
    p.r(17, 14, 2, 2, C.n);
  }),
  ent('kb-split', [[20, 18]], (p) => {
    // bio_split: a guillotine that cuts a bio too big for the device in two
    p.r(0, 13, 20, 5, C.d);
    p.r(0, 13, 20, 1, C.l);
    p.r(1, 0, 2, 13, C.d);
    p.r(17, 0, 2, 13, C.d);
    p.r(1, 0, 18, 2, C.l);
    p.r(3, 5, 14, 2, C.l);
    p.r(3, 7, 14, 1, C.W);
    p.r(5, 10, 5, 3, C.n);
    p.r(11, 10, 5, 3, C.n);
  }),
  ent('kb-wbt', [[18, 20]], (p) => {
    // writeback throttling: a valve wheel and a pressure gauge on a pipe
    p.r(0, 12, 18, 4, C.d);
    p.r(0, 12, 18, 1, C.l);
    p.r(7, 6, 4, 6, C.d);
    p.r(3, 4, 12, 2, C.r);
    p.r(8, 2, 2, 2, C.l);
    p.disc(14, 2, 3, C.l);
    p.disc(14, 2, 2, C.W);
    p.p(14, 1, C.r);
    p.r(2, 16, 3, 4, C.d);
    p.r(13, 16, 3, 4, C.d);
  }),
];

const ANCHORS: EntityDef[] = [
  ent('kb-pallet', [[52, 40]], (p) => {
    // struct request: bio crates stacked two high on a pallet and strapped into one load, a shipping label on the
    // front (the sector and length the disk will see)
    const crate = (x: number, y: number, w: number, h: number) => {
      p.r(x, y, w, h, C.n);
      p.r(x, y, w, 1, C.Y);
      p.r(x, y, 1, h, C.Y);
      p.r(x, y + R(h / 2), w, 1, C.k);
      p.r(x + w - 1, y, 1, h, C.k);
    };
    for (let k = 0; k < 3; k++) crate(2 + k * 16, 18, 15, 15);
    crate(6, 4, 15, 14);
    crate(22, 4, 15, 14);
    crate(38, 8, 11, 10);
    // the straps
    for (const x of [12, 30, 44]) p.r(x, 4, 2, 29, C.r);
    p.r(2, 25, 47, 1, C.r);
    // the shipping label
    p.r(20, 22, 10, 7, C.W);
    p.r(21, 24, 7, 1, C.k);
    p.r(21, 26, 5, 1, C.k);
    // the pallet: deck boards, blocks and the gaps a forklift's tines go into
    p.r(0, 33, 52, 2, C.l);
    p.r(0, 33, 52, 1, C.W);
    p.r(0, 35, 52, 5, C.d);
    for (const x of [6, 30]) p.r(x, 36, 14, 3, C.k);
    p.r(0, 39, 52, 1, C.l);
  }),
];

/** The yard's cycle: wagons couple up behind the locomotive, then the full train leaves (per second of art time). */
const YARD_RATE = 0.12;
const MAX_CARS = 5;
/** Couplings per cycle: wagon k couples at cycle phase k/9; the train leaves at 0.62. */
const COUPLE_STEPS = 9;
const DEPART_AT = 0.62;

export const kernelBlock: LayerArt = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/I/O_scheduling',
  blurb: text('layers.kernel-block.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
  topicTags: ['os', 'hardware'],
  library: {
    own: PROPS,
    anchors: ANCHORS,
    borrow: { from: 'kernel', prefix: 'kb', upTo: 20, pick: ['kr-elevator'] },
    density: 4.2,
    anchorCount: 1,
    far: 0.4,
  },
  fog: [20, 10, 0],
  background: kernelBackground('255,170,85'),
  setpiece: {
    base: (e) => {
      // The coupling yard: single wagons (bios) roll in along the track and couple up behind a waiting locomotive;
      // when the train is long enough (a full request) it pulls out through the tunnel mouth to the driver. One
      // motion (S3): the train. Low-intensity colours only (S2).
      const { ctx, t, W, top, bot } = e;
      room(e, BLK);
      const ty = bot - 36;
      const tunnelX = R(W * 0.72);
      rect(ctx, 0, ty + 10, W, 3, L);
      rect(ctx, 0, ty + 13, W, 3, G);
      for (let x = 2; x < W; x += 8) rect(ctx, x, ty + 16, 5, 2, BLK);
      rect(ctx, tunnelX, ty - 50, 60, 66, G);
      frame(ctx, tunnelX, ty - 50, 60, 66, K);
      rect(ctx, tunnelX + 1, ty - 49, 58, 1, L);
      rect(ctx, tunnelX + 10, ty - 30, 40, 40, K);
      disc(ctx, tunnelX + 30, ty - 30, 20, K);
      for (let k = 0; k < 6; k++) rect(ctx, tunnelX + 6 + k * 9, ty - 48, 6, 4, G);
      // the signal gantry: red while the train builds, green as it leaves
      rect(ctx, 40, top + 20, 4, ty - top - 10, G);
      rect(ctx, 40, top + 20, 40, 4, G);
      const cyc = mod(t * YARD_RATE, 1);
      const cars = Math.min(MAX_CARS, Math.floor(cyc * COUPLE_STEPS));
      const depart = cyc > DEPART_AT ? (cyc - DEPART_AT) / (1 - DEPART_AT) : 0;
      disc(ctx, 72, top + 30, 3, depart > 0 ? '#00aa00' : '#aa0000');
      const locoX = tunnelX - 46 + R(depart * depart * 220);
      const wagon = (x: number) => {
        rect(ctx, x, ty - 8, 20, 16, BLK);
        frame(ctx, x, ty - 8, 20, 16, K);
        rect(ctx, x + 1, ty - 7, 18, 1, L);
        disc(ctx, x + 4, ty + 9, 2, K);
        disc(ctx, x + 15, ty + 9, 2, K);
      };
      for (let k = 0; k < cars; k++) wagon(locoX - 24 * (k + 1));
      // the event: the newest wagon coupling on, at its join with the car in front
      e.eventAt(locoX - 24 * Math.max(0, cars - 1) - 2, ty);
      if (depart === 0 && cars < MAX_CARS) {
        const q = mod(cyc * COUPLE_STEPS, 1);
        wagon(R(-30 + q * (locoX - 24 * (cars + 1) + 30)));
      }
      rect(ctx, locoX, ty - 20, 40, 28, G);
      frame(ctx, locoX, ty - 20, 40, 28, K);
      rect(ctx, locoX + 1, ty - 19, 38, 1, L);
      rect(ctx, locoX + 26, ty - 16, 10, 10, K);
      disc(ctx, locoX + 8, ty + 9, 3, K);
      disc(ctx, locoX + 30, ty + 9, 3, K);
    },
    // A wagon coupling on: MAX_CARS a cycle.
    event: (t) => {
      const n = Math.floor(t * YARD_RATE);
      return n * MAX_CARS + Math.min(MAX_CARS, Math.floor(mod(t * YARD_RATE, 1) * COUPLE_STEPS));
    },
  },
  critters: { ...kernelEntry.critters, exitLabels: variants('layers.kernel-block.exit') },
  sound: {
    timbre: kernelEntry.sound.timbre,
    root: 'G2',
    ambienceLevel: 0.06,
    drones: plainBed('G2', 3),
    critterExit: { freq: 440, crush: false },
    critterCall: kernel.sound.critterCall,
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
  },
};
