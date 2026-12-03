/** Layer `bandgap`: Valence and conduction bands where electrons tunnel through barriers. */
import { SEAM_H, vgrad, vis } from '../render/art-common';
import { MotionType } from '../render/motion';
import { ent, type EntityDef } from '../render/v4/kit';
import { litho } from './litho';
import { ringMinus3 } from './ring-3';
import { R, disc, fill, frame, rect, ring } from './shared/draw-kit';
import { aby, sl } from './shared/endless-props';
import { text, variants } from '../text';
import type { LayerArt } from './types';
import { plainBed } from './shared/bed';

const PROPS: EntityDef[] = [
  aby('bg-tunnel-wall', [20, 18], (p, k) => {
    sl(p, 3, 1, 14, 15, k.d, k.m, k.i);
    p.r(5, 3, 10, 11, k.i);
    p.r(5, 3, 10, 1, k.m);
    p.disc(10, 9, 2, k.l);
    p.disc(10, 9, 1, k.h);
    sl(p, 1, 16, 18, 2, k.d, k.m, k.i);
  }),
  aby('bg-wave-tank', [32, 22], (p, k) => {
    sl(p, 2, 2, 28, 16, k.d, k.m, k.i);
    p.r(4, 4, 24, 12, k.i);
    // frozen stepped standing wave
    for (let x = 5; x < 27; x += 4) {
      p.r(x, 7, 2, 1, k.l);
      p.r(x + 2, 7, 1, 5, k.l);
      p.r(x + 2, 12, 2, 1, k.l);
      p.r(x + 4 > 26 ? 26 : x + 4, 7, 1, 5, k.l);
    }
    p.r(0, 8, 3, 2, k.m);
    p.r(0, 6, 1, 6, k.l);
    for (const x of [4, 10, 22, 27]) p.r(x, 18, 2, 4, k.d);
  }),
  aby('bg-photon-lamp', [16, 20], (p, k) => {
    sl(p, 5, 16, 6, 4, k.d, k.m, k.i);
    p.r(6, 13, 4, 3, k.m);
    // crystal prism and the lifted bead on the upper shelf
    p.r(7, 5, 2, 1, k.l);
    p.r(6, 6, 4, 1, k.l);
    p.r(5, 7, 6, 2, k.m);
    p.r(4, 9, 8, 2, k.m);
    p.r(3, 11, 10, 2, k.d);
    p.r(3, 11, 10, 1, k.m);
    p.r(9, 3, 6, 1, k.m);
    p.disc(12, 1, 1, k.l);
  }),
  aby('bg-led-bulb', [10, 14], (p, k) => {
    p.r(3, 0, 4, 1, k.m);
    p.r(2, 1, 6, 1, k.m);
    p.r(1, 2, 8, 5, k.m);
    p.r(2, 7, 6, 1, k.m);
    p.r(2, 2, 1, 5, k.l);
    p.r(4, 3, 2, 3, k.l);
    p.p(5, 2, k.h);
    sl(p, 2, 8, 6, 2, k.d, k.m, k.i);
    p.r(3, 10, 1, 4, k.d);
    p.r(6, 10, 1, 4, k.d);
  }),
  aby('bg-fermi-gauge', [8, 14], (p, k) => {
    p.r(0, 0, 8, 2, k.m);
    p.r(0, 12, 8, 2, k.m);
    p.r(2, 2, 4, 10, k.i);
    p.r(2, 7, 4, 5, k.m);
    p.r(2, 6, 4, 1, k.l);
  }),
  aby('bg-dopant-cruet', [10, 12], (p, k) => {
    sl(p, 2, 0, 6, 3, k.l, k.h, k.m);
    p.p(3, 1, k.i);
    p.p(6, 1, k.i);
    sl(p, 1, 3, 8, 8, k.m, k.l, k.d);
    p.r(3, 7, 4, 3, k.l);
    p.r(2, 11, 6, 1, k.d);
  }),
  aby('bg-zener-gate', [8, 14], (p, k) => {
    p.r(1, 1, 6, 2, k.m);
    p.r(1, 11, 6, 2, k.m);
    p.r(2, 3, 4, 8, k.d);
    p.r(2, 3, 1, 8, k.m);
    p.p(3, 4, k.l);
    p.p(4, 5, k.l);
    p.p(3, 6, k.l);
    p.p(4, 7, k.l);
    p.p(3, 8, k.l);
    p.p(4, 9, k.l);
  }),
    ent('bg-hole', [[10, 10]], (p) => {
      p.disc(5, 5, 4, '#aaaaaa');
      p.disc(5, 5, 2, '#000000');
    }),
];

const ANCHORS: EntityDef[] = [
  aby('bg-diagram', [52, 40], (p, k) => {
    // two-tier semiconductor viaduct bench: conduction deck above a gap, valence deck below, five glass elevator tubes
    p.r(0, 8, 3, 22, k.d);
    p.r(49, 8, 3, 22, k.d);
    sl(p, 0, 2, 52, 6, k.d, k.m, k.i);
    sl(p, 0, 30, 52, 6, k.d, k.m, k.i);
    for (const x of [2, 24, 46]) p.r(x, 36, 4, 4, k.d);
    for (let n = 0; n < 5; n++) {
      const x = 8 + n * 9;
      p.r(x, 8, 4, 22, k.m);
      p.r(x + 1, 8, 2, 22, k.i);
      p.r(x + 1, 11 + ((n * 7) % 15), 2, 2, k.l);
    }
  }),
];

export const bandgap: LayerArt = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Band_gap',
  blurb: text('layers.bandgap.blurb'),
  palette: 'abyss',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#64bce6',
    hi: '#e6f8ff',
    tint: 'rgba(100, 188, 230, 0.14)',
    border: 'rgba(100, 188, 230, 0.38)',
    anim: 'pulse',
    icon: ringMinus3.stackTheme.icon,
  },
  topicTags: ['hardware', 'math'],
  library: { own: PROPS, anchors: ANCHORS, borrow: { from: 'ring-3', prefix: 'bg', upTo: 21 }, density: 2.4, anchorCount: 1, far: 0.15 },
  fog: [3, 4, 10],
  background: (ctx, b, { entities }) => {
    const [y0, y1] = vis(b);
    fill(ctx, 0, y0, b.w, y1 - y0, '#000000');
    vgrad(ctx, b, b.top, b.bottom + SEAM_H, [
      [0, 'rgba(76,168,214,0.18)'],
      [0.5, 'rgba(3,4,10,0)'],
      [1, 'rgba(76,168,214,0.22)'],
    ]);
    entities();
  },
  setpiece: {
    base: ({ ctx, t, W, cx, top, bot }) => {
      // Tunnelling you can stand next to: a scanning tunnelling microscope. A frame on a damped table holds a piezo
      // tube whose tip scans a row of atoms. One motion (S3): the tip scanning. Mid and dark tones only (S2).
      const tableY = bot - 22;
      rect(ctx, 20, tableY, W - 40, 6, '#555555');
      rect(ctx, 20, tableY, W - 40, 1, '#aaaaaa');
      // Damping springs under the table.
      for (const x of [40, W - 48]) {
        for (let y = tableY + 6; y < bot - 6; y += 3) rect(ctx, x + ((y >> 1) % 2 ? 0 : 3), y, 6, 1, '#555555');
        rect(ctx, x - 4, bot - 6, 14, 3, '#555555');
      }
      // The sample: a slab with a row of atoms on it.
      const sw = Math.min(W - 120, 220);
      const sx = cx - R(sw / 2);
      const sy = tableY - 10;
      rect(ctx, sx, sy, sw, 10, '#555555');
      frame(ctx, sx, sy, sw, 10, '#aaaaaa');
      for (let x = sx + 6; x < sx + sw - 4; x += 10) {
        disc(ctx, x, sy - 3, 4, '#555555');
        ring(ctx, x, sy - 3, 4, '#aaaaaa');
      }
      // The frame: two posts and a crossbeam; the piezo tube hangs from a carriage on the beam.
      const beamY = R(top + (tableY - top) * 0.25);
      for (const x of [sx - 14, sx + sw + 8]) {
        rect(ctx, x, beamY, 6, tableY - beamY, '#555555');
        rect(ctx, x, beamY, 1, tableY - beamY, '#aaaaaa');
      }
      rect(ctx, sx - 14, beamY - 6, sw + 28, 6, '#555555');
      rect(ctx, sx - 14, beamY - 6, sw + 28, 1, '#aaaaaa');
      const tipX = R(cx + Math.sin(t * 0.3) * (sw / 2 - 12));
      rect(ctx, tipX - 8, beamY, 16, 8, '#555555');
      frame(ctx, tipX - 8, beamY, 16, 8, '#aaaaaa');
      const tubeBot = sy - 14;
      rect(ctx, tipX - 4, beamY + 8, 8, tubeBot - beamY - 8, '#555555');
      for (let y = beamY + 12; y < tubeBot - 4; y += 8) rect(ctx, tipX - 4, y, 8, 1, '#aaaaaa');
      for (let r = 0; r < 6; r++) rect(ctx, tipX - 3 + R(r / 2), tubeBot + r, 6 - r, 1, '#aaaaaa');
    },
  },

  critters: {
    motions: [MotionType.Float, MotionType.Grid],
    count: 3,
    exitLabels: variants('layers.bandgap.exit'),
    draw: ({ px }) => {
      // Tunneling electron cloud
      px(0, 0, 6, 6, '#555555');
      px(2, 2, 2, 2, '#ffffff');
      px(0, 2, 1, 2, '#aaaaaa');
      px(5, 2, 1, 2, '#aaaaaa');
    },
  },
  sound: {
    timbre: { wave: 'sine', filterHz: 2600, q: 1.2, gainScale: 0.76, reverbWet: 0.38 },
    root: 'C1',
    ambienceLevel: 0.06,
    drones: plainBed('C1', 7),
    critterExit: { freq: 520, crush: false },
    critterCall: litho.sound.critterCall,
  },
};
