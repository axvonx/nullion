/** Layer `uarch`: Out-of-order μops, branch predictors and L1/L2/L3 cache banks. */
import { prows, vis } from '../render/art-common';
import { MotionType } from '../render/motion';
import type { EntityDef } from '../render/v4/kit';
import { drivers } from './drivers';
import { R, disc, fill, frame, mod, rect } from './shared/draw-kit';
import { bpr, sl } from './shared/endless-props';
import { text, variants } from '../text';
import type { LayerArt } from './types';
import { plainBed } from './shared/bed';

const PROPS: EntityDef[] = [
  bpr('ua-rob', [22, 14], (p, k) => {
    // ticket-rail stand: weighted base, rail, four hanging punched cards, the front one highlighted
    sl(p, 0, 10, 22, 4, k.d, k.m, k.i);
    sl(p, 0, 2, 22, 3, k.m, k.l, k.d);
    p.r(1, 5, 2, 5, k.d);
    p.r(19, 5, 2, 5, k.d);
    for (const x of [4, 8, 12]) {
      p.r(x, 5, 1, 1, k.l);
      p.r(x - 1, 6, 3, 4, k.m);
    }
    p.r(16, 5, 1, 1, k.l);
    p.r(15, 6, 3, 4, k.l);
    p.r(16, 7, 1, 2, k.i);
  }),
  bpr('ua-bpred', [16, 24], (p, k) => {
    sl(p, 2, 20, 12, 4, k.d, k.m, k.i);
    p.r(7, 8, 2, 12, k.m);
    p.r(7, 8, 1, 12, k.l);
    // two-aspect semaphore paddle, tilted toward the predicted track
    p.l(3, 6, 13, 2, k.l);
    p.l(3, 7, 13, 3, k.m);
    p.disc(8, 8, 1, k.d);
    p.l(8, 19, 13, 12, k.l);
    p.disc(13, 11, 1, k.l);
  }),
  bpr('ua-l1', [18, 20], (p, k) => {
    sl(p, 1, 0, 16, 18, k.d, k.m, k.i);
    // three pull-out drawers, top one opened with a glowing card
    p.r(2, 4, 14, 3, k.l);
    p.r(5, 2, 8, 2, k.l);
    p.r(2, 8, 14, 4, k.m);
    p.r(7, 9, 4, 1, k.l);
    p.r(2, 13, 14, 4, k.m);
    p.r(7, 14, 4, 1, k.l);
    p.r(2, 18, 2, 2, k.d);
    p.r(14, 18, 2, 2, k.d);
  }),
  bpr('ua-alu', [30, 28], (p, k) => {
    sl(p, 0, 22, 30, 6, k.d, k.m, k.i);
    sl(p, 3, 8, 20, 14, k.m, k.l, k.d);
    sl(p, 6, 4, 14, 5, k.m, k.l, k.d);
    for (let n = 0; n < 6; n++) {
      p.r(7 + n * 2, 5, 1, 3, k.i);
      p.p(7 + n * 2, 6, k.l);
    }
    for (let y = 11; y < 20; y += 3) p.r(5, y, 16, 1, k.d);
    // side crank
    p.r(24, 13, 5, 2, k.l);
    p.r(28, 8, 2, 8, k.l);
  }),
  bpr('ua-tlb', [14, 12], (p, k) => {
    p.l(2, 11, 6, 8, k.d);
    p.l(12, 11, 8, 8, k.d);
    for (let n = 0; n < 5; n++) p.r(3 + n * 2, 1, 2, 3, k.m);
    p.r(7, 0, 2, 3, k.l);
    p.disc(7, 6, 4, k.d);
    p.disc(7, 6, 1, k.l);
    p.r(11, 5, 2, 2, k.m);
  }),
  bpr('ua-regfile', [12, 10], (p, k) => {
    sl(p, 0, 0, 12, 4, k.d, k.m, k.i);
    for (const x of [1, 4, 7, 10]) p.r(x, 3, 1, 2, k.l);
    for (const x of [1, 7, 10]) p.r(x - 1, 5, 3, 3, k.m);
    p.r(3, 5, 3, 5, k.l);
    p.p(4, 7, k.i);
  }),
  bpr('ua-clock', [10, 12], (p, k) => {
    sl(p, 1, 9, 8, 3, k.d, k.m, k.i);
    sl(p, 2, 1, 6, 3, k.l, k.h, k.m);
    sl(p, 2, 3, 6, 6, k.m, k.l, k.d);
    p.p(3, 2, k.h);
    p.r(3, 9, 1, 3, k.l);
    p.r(6, 9, 1, 3, k.l);
  }),
  bpr('ua-storebuf', [14, 10], (p, k) => {
    p.r(3, 0, 8, 5, k.l);
    p.r(4, 1, 2, 1, k.i);
    p.r(4, 3, 2, 1, k.i);
    sl(p, 1, 5, 12, 4, k.m, k.l, k.d);
    for (let x = 2; x < 12; x += 2) p.r(x, 6, 1, 2, k.d);
    p.r(1, 9, 2, 1, k.d);
    p.r(11, 9, 2, 1, k.d);
  }),
];

const ANCHORS: EntityDef[] = [
  bpr('ua-pipeline', [56, 36], (p, k) => {
    // assembly line: conveyor on steel legs under four distinct stations (stamp, drill, press, inspection lamp)
    sl(p, 0, 26, 56, 4, k.m, k.l, k.d);
    for (const x of [4, 18, 34, 48]) p.r(x, 30, 3, 6, k.d);
    for (let s = 0; s < 4; s++) {
      const x = 3 + s * 14;
      p.r(x, 6, 2, 20, k.d);
      p.r(x + 8, 6, 2, 20, k.d);
      sl(p, x, 5, 10, 4, k.m, k.l, k.d);
      if (s === 0) {
        p.r(x + 4, 9, 2, 7, k.l);
        p.r(x + 3, 16, 4, 3, k.m);
      } else if (s === 1) {
        p.r(x + 4, 9, 2, 12, k.l);
        p.p(x + 4, 21, k.m);
      } else if (s === 2) {
        p.r(x + 3, 9, 4, 6, k.l);
        p.r(x + 2, 15, 6, 4, k.m);
      } else {
        p.disc(x + 5, 12, 2, k.l);
        p.p(x + 5, 12, k.h);
      }
      p.r(x + 11, 22, 3, 4, k.m);
    }
  }),
];

export const uarch: LayerArt = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Microarchitecture',
  blurb: text('layers.uarch.blurb'),
  palette: 'blueprint',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#58c4f0',
    hi: '#dff6ff',
    tint: 'rgba(88, 196, 240, 0.14)',
    border: 'rgba(88, 196, 240, 0.38)',
    anim: 'scan',
    icon: drivers.stackTheme.icon,
  },
  topicTags: ['hardware', 'math', 'concurrency'],
  library: { own: PROPS, anchors: ANCHORS, borrow: { from: 'ring-3', prefix: 'ua', upTo: 20 }, density: 3.4, anchorCount: 2, far: 0.25 },
  fog: [4, 12, 24],
  background: (ctx, b, { entities }) => {
    const [y0, y1] = vis(b);
    fill(ctx, 0, y0, b.w, y1 - y0, '#000000');
    // Blueprint schematic grid
    for (let x = 20; x < b.w; x += 20) fill(ctx, x, y0, 1, y1 - y0, '#555555');
    prows(b, 0.5, 20, (y) => fill(ctx, 0, y, b.w, 1, '#555555'));
    entities();
  },
  setpiece: {
    base: ({ ctx, t, W, cy, bot }) => {
      // The pipeline as an assembly line: five machine stations (fetch, decode, execute, memory, write-back) over a
      // conveyor on legs, each a different machine: a hopper, a sorter, a press, a rack of bins, a stamper. One motion
      // (S3): instruction blocks riding the belt. Mid and dark tones only (S2).
      const beltY = cy + 18;
      const x0 = 18;
      const x1 = W - 18;
      rect(ctx, x0, beltY, x1 - x0, 6, '#555555');
      rect(ctx, x0, beltY, x1 - x0, 1, '#aaaaaa');
      for (let x = x0 + 4; x < x1; x += 24) {
        rect(ctx, x, beltY + 6, 3, bot - 8 - (beltY + 6), '#555555');
        rect(ctx, x - 3, bot - 8, 9, 3, '#555555');
      }
      for (const ex of [x0, x1]) disc(ctx, ex, beltY + 3, 4, '#555555');
      // Blocks on the belt, evenly spaced, moving right.
      const gap = 30;
      const off = mod(t * 9, gap);
      for (let x = x0 + off; x < x1 - 8; x += gap) {
        rect(ctx, R(x), beltY - 6, 8, 6, '#555555');
        frame(ctx, R(x), beltY - 6, 8, 6, '#aaaaaa');
      }
      // The five stations.
      const n = 5;
      for (let i = 0; i < n; i++) {
        const sx = R(x0 + ((i + 0.5) * (x1 - x0)) / n);
        const sy = beltY - 52;
        // A gantry over the belt.
        rect(ctx, sx - 16, sy, 2, 44, '#555555');
        rect(ctx, sx + 14, sy, 2, 44, '#555555');
        rect(ctx, sx - 18, sy, 36, 4, '#555555');
        rect(ctx, sx - 18, sy, 36, 1, '#aaaaaa');
        if (i === 0) {
          // Fetch: a hopper funnel.
          for (let r = 0; r < 12; r++) rect(ctx, sx - 12 + r / 2, sy + 4 + r, 24 - r, 1, r === 0 ? '#aaaaaa' : '#555555');
          rect(ctx, sx - 3, sy + 16, 6, 10, '#555555');
        } else if (i === 1) {
          // Decode: a sorter with three chutes.
          rect(ctx, sx - 12, sy + 4, 24, 10, '#555555');
          frame(ctx, sx - 12, sy + 4, 24, 10, '#aaaaaa');
          for (let k = -1; k <= 1; k++) rect(ctx, sx + k * 8 - 1, sy + 14, 3, 10 + Math.abs(k) * 4, '#555555');
        } else if (i === 2) {
          // Execute: a press with a ram.
          rect(ctx, sx - 10, sy + 4, 20, 12, '#555555');
          frame(ctx, sx - 10, sy + 4, 20, 12, '#aaaaaa');
          rect(ctx, sx - 2, sy + 16, 4, 14, '#aaaaaa');
          rect(ctx, sx - 7, sy + 30, 14, 4, '#555555');
        } else if (i === 3) {
          // Memory: a rack of bins.
          for (let k = 0; k < 3; k++) {
            rect(ctx, sx - 12, sy + 6 + k * 9, 24, 7, '#555555');
            rect(ctx, sx - 10, sy + 8 + k * 9, 4, 3, '#000000');
            rect(ctx, sx + 6, sy + 8 + k * 9, 4, 3, '#000000');
          }
        } else {
          // Write-back: a stamper over the belt.
          rect(ctx, sx - 8, sy + 4, 16, 8, '#555555');
          rect(ctx, sx - 1, sy + 12, 2, 18, '#555555');
          rect(ctx, sx - 6, sy + 30, 12, 6, '#555555');
          frame(ctx, sx - 6, sy + 30, 12, 6, '#aaaaaa');
        }
      }
    },
  },

  critters: {
    motions: [MotionType.Zip, MotionType.Mirror],
    count: 3,
    exitLabels: variants('layers.uarch.exit'),
    draw: ({ px, ink, t, phase, dir }) => {
      // Speculative phantom: flickering μop glider
      const ghost = Math.floor(t * 6 + phase) % 2 === 0;
      px(0, 0, 6, 6, ghost ? '#ffffff' : '#aaaaaa');
      px(1, 2, 4, 2, ink);
      px(dir > 0 ? 5 : 0, 2, 1, 2, '#ffffff');
    },
  },
  sound: {
    timbre: { wave: 'square', filterHz: 5400, q: 1.2, gainScale: 0.82, reverbWet: 0.06, short: true },
    root: 'C1',
    ambienceLevel: 0.06,
    drones: plainBed('C1', 10),
    critterExit: { freq: 520, crush: false },
    critterCall: (snd, t, p) => {
      snd.voice({ freq: 1320, at: t, dur: 0.022, wave: 'square', gain: 0.17, pan: p, reverb: 0.05 });
    },
  },
};
