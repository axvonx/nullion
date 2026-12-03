/** Layer `ept`: Two-dimensional nested page tables and IOMMU quarantine gates. */
import { prows, vis } from '../render/art-common';
import { MotionType } from '../render/motion';
import type { EntityDef } from '../render/v4/kit';
import { ringMinus1 } from './ring-1';
import { R, fill, frame, rect, ring } from './shared/draw-kit';
import { grn, sl } from './shared/endless-props';
import { text, variants } from '../text';
import type { LayerArt } from './types';
import { plainBed } from './shared/bed';

const PROPS: EntityDef[] = [
  grn('ept-walker', [16, 14], (p, k) => {
    // solid stone staircase, mint lantern on the bottom step
    for (let n = 0; n < 4; n++) sl(p, n * 4, 11 - n * 3, 4, 3 + n * 3, k.m, k.l, k.d);
    p.r(1, 8, 3, 3, k.l);
    p.p(2, 7, k.d);
  }),
  grn('ept-pigeonhole', [18, 22], (p, k) => {
    sl(p, 1, 0, 16, 19, k.d, k.m, k.i);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) p.r(3 + c * 5, 2 + r * 8, 4, 6, k.i);
    }
    p.r(13, 12, 3, 3, k.l);
    p.r(13, 12, 3, 1, k.h);
    p.r(2, 19, 3, 3, k.d);
    p.r(13, 19, 3, 3, k.d);
  }),
  grn('ept-switchstand', [18, 30], (p, k) => {
    sl(p, 1, 26, 16, 3, k.d, k.m, k.i);
    p.r(8, 10, 3, 16, k.d);
    p.r(8, 10, 1, 16, k.m);
    sl(p, 3, 2, 12, 8, k.m, k.l, k.d);
    for (const y of [4, 6, 8]) p.r(5, y, 8, 1, k.i);
    p.l(9, 24, 14, 15, k.m);
    p.disc(14, 14, 2, k.l);
    p.p(14, 14, k.d);
  }),
  grn('ept-canister', [12, 12], (p, k) => {
    sl(p, 1, 2, 10, 6, k.m, k.l, k.d);
    p.r(1, 2, 1, 6, k.l);
    p.r(10, 2, 1, 6, k.d);
    p.r(5, 2, 2, 6, k.l);
    p.r(2, 8, 2, 3, k.d);
    p.r(8, 8, 2, 3, k.d);
    p.r(1, 10, 10, 1, k.d);
  }),
  grn('ept-fault-reel', [12, 12], (p, k) => {
    sl(p, 0, 0, 12, 6, k.d, k.m, k.i);
    p.disc(3, 3, 2, k.m);
    p.disc(9, 3, 2, k.m);
    p.p(3, 3, k.i);
    p.p(9, 3, k.i);
    p.r(5, 6, 3, 6, k.l);
    p.p(5, 8, k.i);
    p.p(7, 10, k.i);
  }),
  grn('ept-tlb-stamp', [12, 12], (p, k) => {
    sl(p, 0, 8, 12, 4, k.d, k.m, k.i);
    p.r(2, 8, 8, 2, k.l);
    p.r(5, 0, 3, 3, k.m);
    p.r(6, 3, 1, 3, k.m);
    sl(p, 3, 6, 7, 3, k.m, k.l, k.d);
  }),
  grn('ept-root-plaque', [18, 18], (p, k) => {
    sl(p, 0, 0, 18, 18, k.d, k.m, k.i);
    for (const [x, y] of [[2, 2], [15, 2], [2, 15], [15, 15]] as const) p.p(x, y, k.l);
    p.disc(9, 7, 2, k.l);
    p.r(8, 9, 2, 6, k.l);
    p.p(9, 7, k.i);
  }),
];

const ANCHORS: EntityDef[] = [
  grn('ept-matrix', [50, 40], (p, k) => {
    // twin-towered gatehouse bridged by a catwalk, mint signal lamps
    for (const x of [0, 35]) {
      sl(p, x, 3, 15, 37, k.m, k.l, k.d);
      for (const y of [10, 18, 26]) p.r(x + 5, y, 4, 5, k.i);
      p.r(x + 5, 0, 5, 3, k.l);
      p.r(x, 1, 3, 2, k.m);
      p.r(x + 12, 1, 3, 2, k.m);
    }
    p.r(15, 13, 20, 27, k.i);
    sl(p, 15, 11, 20, 3, k.m, k.l, k.d);
    p.r(15, 8, 20, 1, k.d);
    for (const x of [16, 24, 33]) {
      p.r(x, 8, 1, 3, k.d);
      p.p(x, 7, k.l);
    }
  }),
];

export const ept: LayerArt = {
  family: 'ring-1',
  wiki: 'https://en.wikipedia.org/wiki/Second_Level_Address_Translation',
  blurb: text('layers.ept.blurb'),
  palette: 'teal',
  form: 'hyper',
  cursor: 'bit',
  stackTheme: { ...ringMinus1.stackTheme, accent: '#1c9c8e', hi: '#a0fcec', tint: 'rgba(28, 156, 142, 0.13)', border: 'rgba(28, 156, 142, 0.36)' },
  topicTags: ['os', 'hardware', 'dsa'],
  library: { own: PROPS, anchors: ANCHORS, borrow: { from: 'ring-1', prefix: 'ept', upTo: 20 }, density: 4.0, anchorCount: 2, far: 0.35 },
  fog: [0, 0, 0],
  background: (ctx, b, { entities }) => {
    const [y0, y1] = vis(b);
    fill(ctx, 0, y0, b.w, y1 - y0, '#000000');
    for (let x = 16; x < b.w; x += 32) fill(ctx, x, y0, 1, y1 - y0, '#555555');
    prows(b, 0.5, 24, (y) => fill(ctx, 0, y, b.w, 1, '#555555'));
    entities();
  },
  setpiece: {
    base: ({ ctx, W, cx, top, bot, cy, H }) => {
      // EPT as Ring −1's mirror laid flat: the guest-physical page table above a horizontal mirror and the
      // host-physical table below as its dimmer reflection, inside Ring −1's receding frames. Three translation
      // shafts join them, clamped by IOMMU padlocks where they cross the mirror. Still (S3); no brightest tone (S2).
      for (let k = 0; k < 3; k++) {
        const fw = Math.max(24, R((W - 16) * (1 - k * 0.1)));
        const fh = Math.max(20, R((H - 16) * (1 - k * 0.1)));
        frame(ctx, cx - R(fw / 2), cy - R(fh / 2), fw, fh, '#555555');
      }
      const rows = 5;
      const cols = 8;
      const cellW = Math.max(12, Math.floor(Math.min(W - 44, 240) / cols));
      const xStart = cx - R((cols * cellW) / 2);
      const drawSlab = (sy: number, reflected: boolean) => {
        for (let r = 0; r < rows; r++) {
          const skew = ((reflected ? rows - 1 - r : r) - 2) * 5;
          for (let col = 0; col < cols; col++) {
            const x = xStart + col * cellW + skew;
            const light = (r + col) % 2 === 0;
            if (reflected) {
              rect(ctx, x, sy + r * 6, cellW - 1, 5, light ? '#555555' : '#000000');
            } else {
              rect(ctx, x, sy + r * 6, cellW - 1, 5, light ? '#555555' : '#000000');
              frame(ctx, x, sy + r * 6, cellW, 6, '#aaaaaa');
            }
          }
        }
      };
      const topP = top + 16;
      const botP = bot - 46;
      drawSlab(topP, false);
      drawSlab(botP, true);
      const shafts = [0, 1, 2].map((k) => R(W * (0.22 + k * 0.28)));
      for (const lx of shafts) rect(ctx, lx - 1, topP + 30, 3, Math.max(12, botP - (topP + 30)), '#555555');
      // The mirror: a silvered line with its dark backing.
      rect(ctx, 8, cy + 3, W - 16, 1, '#aaaaaa');
      rect(ctx, 8, cy + 4, W - 16, 1, '#555555');
      for (const lx of shafts) {
        ring(ctx, lx, cy, 11, '#aaaaaa');
        ring(ctx, lx, cy, 9, '#555555');
        rect(ctx, lx - 5, cy - 2, 11, 8, '#000000');
        frame(ctx, lx - 5, cy - 2, 11, 8, '#aaaaaa');
        rect(ctx, lx - 3, cy - 6, 7, 4, '#aaaaaa');
        rect(ctx, lx - 1, cy - 4, 3, 2, '#000000');
        rect(ctx, lx, cy + 1, 1, 3, '#aaaaaa');
      }
    },
  },

  critters: {
    motions: [MotionType.Grid, MotionType.Mirror],
    count: 2,
    exitLabels: variants('layers.ept.exit'),
    draw: ({ px, ink, t, phase, perched, mirror }) => {
      // Squat hexagonal translation bug: a notched mint carapace, two eyes, stubby feet.
      mirror();
      const step = perched ? 0 : Math.floor(t * 6 + phase) % 2;
      px(1, 0, 2, 1, '#8cff9c');
      px(4, 0, 2, 1, '#8cff9c');
      px(0, 1, 7, 4, '#8cff9c');
      px(1, 5, 5, 1, '#8cff9c');
      px(2, 2, 1, 1, ink);
      px(4, 2, 1, 1, ink);
      px(3, 3, 1, 2, '#1ea046');
      px(1 + step, 6, 1, 1, '#1ea046');
      px(5 - step, 6, 1, 1, '#1ea046');
    },
  },
  sound: {
    timbre: { wave: 'pulse25', filterHz: 1500, q: 2.4, gainScale: 0.82, reverbWet: 0.32 },
    root: 'F1',
    ambienceLevel: 0.06,
    drones: plainBed('F1', 3),
    critterExit: { freq: 520, crush: false },
    critterCall: ringMinus1.sound.critterCall,
  },
};
