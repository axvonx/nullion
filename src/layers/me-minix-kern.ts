/** Layer `me-minix-kern`: The message-passing microkernel deep inside the management core. */
import { prows, vis } from '../render/art-common';
import { MotionType } from '../render/motion';
import type { EntityDef } from '../render/v4/kit';
import { kernel } from './kernel';
import { meMinixUser } from './me-minix-user';
import { R, fill, frame, mod, rect, ring } from './shared/draw-kit';
import { amb, sl } from './shared/endless-props';
import { text, variants } from '../text';
import type { LayerArt } from './types';
import { plainBed } from './shared/bed';

const PROPS: EntityDef[] = [
  amb('mk-pneumatic', [20, 34], (p, k) => {
    sl(p, 3, 28, 14, 6, k.d, k.m, k.i);
    p.r(8, 4, 4, 24, k.m);
    p.r(8, 4, 1, 24, k.l);
    sl(p, 4, 2, 12, 3, k.m, k.l, k.d);
    for (const x of [1, 14]) {
      sl(p, x, 5, 5, 23, k.d, k.m, k.i);
      p.r(x + 1, 8, 3, 16, k.i);
    }
    p.r(2, 14, 3, 6, k.l);
    p.r(2, 14, 3, 1, k.h);
  }),
  amb('mk-watchdog', [18, 20], (p, k) => {
    sl(p, 3, 10, 12, 10, k.d, k.m, k.i);
    p.r(7, 0, 4, 1, k.l);
    p.r(5, 1, 8, 2, k.m);
    p.r(4, 3, 10, 3, k.m);
    p.r(3, 6, 12, 3, k.m);
    p.r(5, 2, 1, 5, k.l);
    p.r(16, 3, 2, 5, k.l);
    p.r(15, 2, 3, 2, k.l);
    p.r(16, 12, 2, 1, k.l);
    p.r(17, 11, 1, 3, k.l);
  }),
  amb('mk-annunciator', [12, 10], (p, k) => {
    sl(p, 0, 0, 12, 10, k.d, k.m, k.i);
    p.r(2, 2, 8, 6, k.i);
    p.disc(6, 4, 2, k.l);
    p.r(3, 6, 6, 2, k.m);
    p.r(2, 5, 8, 1, k.l);
  }),
  amb('mk-grantkey', [10, 12], (p, k) => {
    sl(p, 0, 8, 10, 4, k.d, k.m, k.i);
    p.r(3, 0, 4, 1, k.l);
    p.r(2, 1, 6, 1, k.l);
    p.r(1, 2, 8, 4, k.l);
    p.r(2, 6, 6, 1, k.m);
    p.r(3, 7, 4, 1, k.d);
    p.r(4, 3, 2, 2, k.i);
    p.r(4, 5, 2, 1, k.i);
  }),
  amb('mk-sandbox', [18, 20], (p, k) => {
    sl(p, 0, 16, 18, 4, k.d, k.m, k.i);
    p.r(5, 2, 8, 1, k.m);
    p.r(3, 3, 12, 1, k.m);
    p.r(2, 4, 1, 12, k.m);
    p.r(15, 4, 1, 12, k.m);
    p.r(3, 4, 12, 12, k.i);
    p.disc(9, 11, 3, k.l);
    p.disc(9, 11, 1, k.i);
    p.disc(5, 13, 1, k.m);
  }),
  amb('mk-ringbuffer', [20, 16], (p, k) => {
    sl(p, 3, 11, 14, 5, k.d, k.m, k.i);
    p.r(9, 2, 2, 5, k.l);
    sl(p, 1, 6, 18, 5, k.m, k.l, k.d);
    for (const x of [2, 5, 8, 11, 14]) p.r(x, 7, 2, 3, k.i);
    p.r(8, 7, 3, 3, k.l);
  }),
  amb('mk-endpoint', [10, 12], (p, k) => {
    sl(p, 1, 1, 8, 9, k.d, k.m, k.i);
    p.r(2, 10, 2, 2, k.d);
    p.r(6, 10, 2, 2, k.d);
    p.disc(5, 4, 2, k.l);
    p.disc(5, 4, 1, k.i);
    p.r(4, 6, 2, 6, k.m);
    p.p(4, 8, k.d);
    p.p(5, 10, k.d);
  }),
  amb('mk-schedwheel', [14, 14], (p, k) => {
    p.l(7, 8, 2, 13, k.d);
    p.l(7, 8, 12, 13, k.d);
    p.disc(7, 7, 4, k.m);
    p.disc(7, 7, 1, k.i);
    for (let n = 0; n < 8; n++) {
      const a = (n * Math.PI) / 4;
      p.p(7 + Math.round(Math.cos(a) * 5), 7 + Math.round(Math.sin(a) * 5), k.l);
    }
    p.r(6, 0, 3, 2, k.l);
  }),
];

const ANCHORS: EntityDef[] = [
  amb('mk-microkern', [48, 38], (p, k) => {
    // message-switching rotunda: central kernel plinth under a dome, four isolated booths linked by pneumatic tubes
    sl(p, 0, 32, 48, 6, k.d, k.m, k.i);
    p.r(19, 5, 10, 1, k.l);
    p.r(16, 6, 16, 1, k.m);
    p.r(14, 7, 20, 2, k.m);
    p.r(13, 9, 22, 1, k.m);
    sl(p, 13, 10, 22, 22, k.m, k.l, k.d);
    p.r(21, 18, 6, 14, k.i);
    p.r(22, 26, 4, 6, k.l);
    p.r(22, 26, 4, 1, k.h);
    for (const x of [0, 7, 35, 42]) {
      sl(p, x, 24, 6, 8, k.d, k.m, k.i);
      p.r(x, 22, 6, 2, k.l);
      p.r(x + 2, 27, 2, 5, k.i);
      p.r(x + 2, 19, 2, 3, k.w);
    }
    p.r(2, 19, 11, 1, k.w);
    p.r(35, 19, 11, 1, k.w);
    p.r(9, 19, 1, 3, k.w);
    p.r(38, 19, 1, 3, k.w);
  }),
];

export const meMinixKern: LayerArt = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Minix',
  blurb: text('layers.me-minix-kern.blurb'),
  palette: 'amber',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: {
    accent: '#e08820',
    hi: '#ffd878',
    tint: 'rgba(224, 136, 32, 0.14)',
    border: 'rgba(224, 136, 32, 0.38)',
    anim: 'tick',
    icon: kernel.stackTheme.icon,
  },
  topicTags: ['os', 'hardware', 'security'],
  library: { own: PROPS, anchors: ANCHORS, borrow: { from: 'firmware', prefix: 'mk', upTo: 20 }, density: 3.6, anchorCount: 2, far: 0.25 },
  fog: [10, 5, 0],
  background: (ctx, b, { entities }) => {
    const [y0, y1] = vis(b);
    fill(ctx, 0, y0, b.w, y1 - y0, '#000000');
    prows(b, 0.5, 20, (y) => fill(ctx, 0, y, b.w, 1, '#555555'));
    entities();
  },
  setpiece: {
    base: ({ ctx, t, W, cx, cy, top, bot }) => {
      // The microkernel as a pneumatic-tube exchange: every message between servers goes through the hub. A drum hub
      // in the middle, six stations (cabinets with a tube mouth) on the side walls, tubes with collars between them.
      // One motion (S3): a capsule travelling from the hub to one station at a time. Mid and dark tones only (S2).
      const hubW = 40;
      const hubH = 52;
      rect(ctx, cx - hubW / 2, cy - hubH / 2, hubW, hubH, '#555555');
      frame(ctx, cx - hubW / 2, cy - hubH / 2, hubW, hubH, '#aaaaaa');
      for (let y = cy - hubH / 2 + 8; y < cy + hubH / 2 - 4; y += 10) rect(ctx, cx - hubW / 2, y, hubW, 2, '#000000');
      rect(ctx, cx - 6, cy - 6, 12, 12, '#000000');
      ring(ctx, cx, cy, 5, '#aaaaaa');
      rect(ctx, cx - hubW / 2 - 4, cy + hubH / 2, hubW + 8, 4, '#555555');
      // Stations: three on each wall, each a cabinet with a door and a tube mouth facing the hub.
      const span = Math.max(60, bot - top - 40);
      const stations: [number, number, number][] = [];
      for (const side of [-1, 1] as const) {
        const sx = side < 0 ? 16 : W - 40;
        for (let i = 0; i < 3; i++) {
          const sy = R(top + 20 + (i * span) / 3);
          rect(ctx, sx, sy, 24, 22, '#555555');
          frame(ctx, sx, sy, 24, 22, '#aaaaaa');
          rect(ctx, sx + 4, sy + 6, 10, 12, '#000000');
          rect(ctx, sx + 11, sy + 12, 2, 2, '#aaaaaa');
          stations.push([side, side < 0 ? sx + 24 : sx, sy + 4]);
        }
      }
      // Tubes: out of the hub's side, along at the station's height, into its mouth; a collar every 14 px.
      const tube = (x0: number, x1: number, yh: number, side: number) => {
        const hx = cx + side * (hubW / 2);
        const midX = R((hx + x0) / 2);
        rect(ctx, Math.min(hx, midX), cy - 2, Math.abs(midX - hx), 4, '#555555');
        rect(ctx, midX - 2, Math.min(cy, yh) - 2, 4, Math.abs(yh - cy) + 4, '#555555');
        rect(ctx, Math.min(midX, x1), yh - 2, Math.abs(x1 - midX), 4, '#555555');
        for (let x = Math.min(midX, x1) + 6; x < Math.max(midX, x1); x += 14) rect(ctx, x, yh - 3, 2, 6, '#aaaaaa');
        return midX;
      };
      const mids = stations.map(([side, mouthX, yh]) => tube(mouthX, mouthX, yh + 7, side));
      // The capsule: hub to station, one station after another.
      const cycle = 6;
      const step = mod(t * 0.35, cycle);
      const which = Math.floor(step);
      const q = step - which;
      const [side, mouthX, yh0] = stations[which]!;
      const yh = yh0 + 7;
      const hx = cx + side * (hubW / 2);
      const midX = mids[which]!;
      const leg1 = Math.abs(midX - hx);
      const leg2 = Math.abs(yh - cy);
      const leg3 = Math.abs(mouthX - midX);
      let d = q * (leg1 + leg2 + leg3);
      let px0: number;
      let py0: number;
      if (d < leg1) {
        px0 = hx + Math.sign(midX - hx) * d;
        py0 = cy;
      } else if ((d -= leg1) < leg2) {
        px0 = midX;
        py0 = cy + Math.sign(yh - cy) * d;
      } else {
        d -= leg2;
        px0 = midX + Math.sign(mouthX - midX) * d;
        py0 = yh;
      }
      rect(ctx, R(px0) - 2, R(py0) - 1, 5, 3, '#aaaaaa');
    },
  },

  critters: {
    motions: [MotionType.Zip],
    count: 3,
    exitLabels: variants('layers.me-minix-kern.exit'),
    draw: ({ px, ink, t, phase, dir, perched }) => {
      // Mechanical courier bug: a plated body, two dark eyes, a small message pouch strapped on.
      const leg = perched ? 0 : Math.floor(t * 8 + phase) % 2;
      px(1, 0, 4, 1, '#ffffff');
      px(0, 1, 6, 5, '#aaaaaa');
      px(1, 2, 1, 1, ink);
      px(4, 2, 1, 1, ink);
      px(dir > 0 ? -2 : 6, 3, 2, 3, '#ffffff');
      px(dir > 0 ? -1 : 6, 2, 1, 1, '#555555');
      px(leg, 6, 1, 1, '#555555');
      px(5 - leg, 6, 1, 1, '#555555');
    },
  },
  sound: {
    timbre: { wave: 'pulse12', filterHz: 3400, q: 2.6, gainScale: 0.78, reverbWet: 0.08, short: true },
    root: 'C1',
    ambienceLevel: 0.06,
    drones: plainBed('C1', 3),
    critterExit: { freq: 520, crush: false },
    critterCall: meMinixUser.sound.critterCall,
  },
};
