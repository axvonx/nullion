/** Layer `jit`: Just-in-time compilers forging hot loops into native machine code. */
import { SEAM_H, hash, prows, vgrad, vis } from '../render/art-common';
import { MotionType } from '../render/motion';
import { ent, type EntityDef } from '../render/v4/kit';
import { runtime } from './runtime';
import { R, fill, frame, line, mod, rect } from './shared/draw-kit';
import { byc, sl } from './shared/endless-props';
import { text, variants } from '../text';
import type { LayerArt } from './types';
import { plainBed } from './shared/bed';

const PROPS: EntityDef[] = [
  byc('jit-deopt', [16, 20], (p, k) => {
    // floor-standing abort-lever pedestal with a caution-striped hood
    sl(p, 2, 8, 12, 12, k.d, k.m, k.i);
    p.r(1, 4, 14, 4, k.b);
    for (let x = 2; x < 14; x += 4) p.r(x, 4, 2, 4, k.i);
    p.r(1, 4, 14, 1, k.a);
    p.r(7, 10, 2, 6, k.i);
    // pulled-down yellow bailout lever
    p.r(7, 12, 2, 6, k.a);
    p.r(5, 17, 6, 2, k.a);
    p.r(5, 17, 6, 1, k.h);
  }),
  byc('jit-inline-cache', [12, 12], (p, k) => {
    sl(p, 0, 0, 12, 12, k.d, k.m, k.i);
    p.r(5, 2, 2, 2, k.w);
    p.ring(6, 6, 2, k.a);
    p.r(6, 8, 1, 3, k.a);
    p.r(7, 9, 2, 1, k.a);
  }),
  byc('jit-megamorphic', [20, 22], (p, k) => {
    sl(p, 6, 14, 8, 8, k.d, k.m, k.i);
    p.r(4, 20, 12, 2, k.d);
    p.disc(10, 8, 7, k.w);
    p.disc(10, 8, 5, k.d);
    for (let n = 0; n < 8; n++) {
      const a = (n * Math.PI) / 4;
      p.p(10 + Math.round(Math.cos(a) * 5), 8 + Math.round(Math.sin(a) * 5), k.wl);
    }
    p.l(10, 8, 13, 4, k.b);
    p.p(10, 8, k.h);
  }),
  byc('jit-osr-switch', [22, 17], (p, k) => {
    // short converging rails
    p.l(1, 16, 9, 11, k.m);
    p.l(21, 16, 13, 11, k.m);
    sl(p, 4, 9, 14, 3, k.d, k.m, k.i);
    // switch stand with the weighted lever mid-throw
    p.r(10, 3, 2, 6, k.d);
    p.l(11, 5, 17, 2, k.m);
    p.disc(17, 2, 2, k.b);
    p.p(17, 2, k.a);
  }),
  byc('jit-trace-recorder', [14, 14], (p, k) => {
    sl(p, 3, 11, 8, 3, k.d, k.m, k.i);
    p.r(5, 4, 2, 7, k.m);
    p.disc(6, 3, 3, k.w);
    p.p(6, 3, k.i);
    // brass guide roller and the glowing tape loop
    p.disc(11, 9, 1, k.wl);
    p.ring(10, 5, 3, k.a);
    p.r(9, 8, 1, 2, k.a);
  }),
  byc('jit-register-anvil', [30, 26], (p, k) => {
    // stepped iron block
    sl(p, 4, 21, 22, 5, k.d, k.m, k.i);
    sl(p, 8, 17, 14, 4, k.d, k.m, k.i);
    p.p(6, 23, k.l);
    p.p(23, 23, k.l);
    // waist, top face and horn
    p.r(11, 10, 8, 7, k.d);
    p.r(11, 10, 1, 7, k.m);
    sl(p, 6, 5, 22, 5, k.d, k.m, k.i);
    p.r(2, 6, 4, 3, k.d);
    p.r(0, 7, 2, 2, k.d);
    p.r(2, 6, 4, 1, k.m);
    // four glowing register notches
    for (const x of [10, 14, 18, 22]) p.r(x, 5, 2, 2, k.b);
    p.r(10, 5, 2, 1, k.a);
    p.r(14, 5, 2, 1, k.a);
    p.r(18, 5, 2, 1, k.a);
    p.r(22, 5, 2, 1, k.a);
  }),
  byc('jit-warmup-bellows', [14, 12], (p, k) => {
    sl(p, 1, 0, 9, 2, k.d, k.m, k.i);
    sl(p, 1, 9, 9, 3, k.d, k.m, k.i);
    p.r(2, 2, 7, 7, k.o);
    p.r(2, 4, 7, 1, k.ol);
    p.r(2, 6, 7, 1, k.ol);
    p.p(2, 2, k.w);
    p.p(8, 2, k.w);
    p.r(10, 5, 3, 2, k.w);
    p.r(12, 5, 2, 2, k.b);
    p.p(13, 5, k.a);
    p.r(0, 8, 1, 4, k.o);
  }),
];

const ANCHORS: EntityDef[] = [
  ent(
    'jit-forge',
    [[48, 44]],
    (p) => {
      p.r(4, 16, 40, 28, '#333366');
      p.r(6, 18, 36, 2, '#9999cc');
      p.r(12, 24, 24, 16, '#000033');
      p.r(16, 8, 16, 8, '#ff6633');
      p.r(18, 8, 12, 2, '#ffcc33');
    },
    {
      anim: (p, _w, _h, _v, t) => {
        for (let k = 0; k < 5; k++) {
          const fh = 4 + R((Math.sin(t * 7 + k * 1.5) * 0.5 + 0.5) * 8);
          p.r(14 + k * 4, 40 - fh, 3, fh, k % 2 ? '#ff6633' : '#ffff66');
        }
      },
      noFlip: true,
    },
  ),
];

export const jit: LayerArt = {
  family: 'runtime',
  wiki: 'https://en.wikipedia.org/wiki/Just-in-time_compilation',
  blurb: text('layers.jit.blurb'),
  palette: 'rgb6',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#ff8a4c',
    hi: '#fff078',
    tint: 'rgba(255, 138, 76, 0.15)',
    border: 'rgba(255, 138, 76, 0.4)',
    anim: 'beat',
    icon: [
      '    ###  ',
      '   ###   ',
      '  ###    ',
      ' +++++++ ',
      '    ###  ',
      '   ###   ',
      '  ##     ',
      ' #       ',
      '         ',
    ],
  },
  topicTags: ['languages', 'hardware', 'math'],
  library: { own: PROPS, anchors: ANCHORS, borrow: { from: 'runtime', prefix: 'jit', upTo: 20 }, density: 4.3, anchorCount: 2, far: 0.4 },
  fog: [34, 12, 34],
  background: (ctx, b, { T, entities }) => {
    const [y0, y1] = vis(b);
    fill(ctx, 0, y0, b.w, y1 - y0, '#330033');
    vgrad(ctx, b, b.bottom - 60, b.bottom + SEAM_H, [
      [0, 'rgba(255,102,51,0)'],
      [1, 'rgba(255,102,51,0.38)'],
    ]);
    entities();
    prows(b, 1.1, 14, (y, i) => {
      if (hash(i * 11) < 0.72) return;
      const k = mod(T * 12 + hash(i * 11 + 1) * 14, 14);
      fill(ctx, hash(i * 11 + 2) * b.w, y + 14 - k, 1, 1, k < 6 ? '#ffff66' : '#ff6633');
    });
  },
  setpiece: {
    base: ({ ctx, t, W, cx, cy, top, bot, H }) => {
      // The hot-loop forge: induction coils either side feed a crucible hung on a frame; it pours native code into
      // ingot moulds; an anvil stands at the left. One motion (S3): the pour. Mid and dark tones only (S2).
      // Runtime's heap cavern around it (S6): truss columns at the edges and the crane rail overhead.
      for (const sx of [8, W - 22]) {
        rect(ctx, sx, top, 14, bot - top, '#1a0a1a');
        rect(ctx, sx, top, 2, bot - top, '#330033');
        rect(ctx, sx + 12, top, 2, bot - top, '#330033');
        for (let y = top; y < bot; y += 16) line(ctx, sx + 2, y, sx + 12, y + 14, '#330033');
      }
      const beamY = top + 8;
      rect(ctx, 0, beamY, W, 5, '#330033');
      rect(ctx, 0, beamY, W, 1, '#663366');
      for (let x = 0; x < W; x += 22) {
        line(ctx, x, beamY + 5, x + 11, beamY + 14, '#330033');
        line(ctx, x + 11, beamY + 14, x + 22, beamY + 5, '#330033');
      }
      for (const sx of [14, W - 30]) {
        rect(ctx, sx, top + 10, 16, H - 20, '#330033');
        frame(ctx, sx, top + 10, 16, H - 20, '#663366');
        for (let k = 0; k < 5; k++) rect(ctx, sx + 2, top + 18 + k * Math.floor((H - 36) / 5), 12, 4, '#993333');
      }
      // Feed pipe from the left coil to the crucible.
      rect(ctx, 30, cy - 30, cx - 60, 6, '#663333');
      rect(ctx, 30, cy - 30, cx - 60, 1, '#993333');
      // The crucible: a tapered vessel on a frame with two posts and a pivot, its lip on the right.
      const vw = 64;
      const vh = 40;
      const vy = cy - 34;
      for (let r = 0; r < vh; r++) {
        const half = R(vw / 2 - (r * 10) / vh);
        rect(ctx, cx - half, vy + r, half * 2, 1, r < 2 ? '#993366' : '#663333');
        rect(ctx, cx - half, vy + r, 1, 1, '#993366');
        rect(ctx, cx + half - 1, vy + r, 1, 1, '#330033');
      }
      rect(ctx, cx - vw / 2 + 3, vy + 2, vw - 6, 4, '#cc6633');
      rect(ctx, cx + vw / 2 - 2, vy, 8, 3, '#663366');
      for (const px0 of [cx - vw / 2 - 8, cx + vw / 2 + 2]) {
        rect(ctx, px0, vy + 8, 6, bot - 12 - (vy + 8), '#663366');
        rect(ctx, px0 - 4, bot - 12, 14, 4, '#663366');
      }
      rect(ctx, cx - vw / 2 - 8, vy + 14, vw + 16, 3, '#663366');
      // Runtime's crane holds the crucible's bail: a trolley on the rail, a chain down to the pivot bar.
      rect(ctx, cx - 10, beamY + 2, 20, 8, '#663366');
      for (let y = beamY + 10; y < vy - 6; y += 4) rect(ctx, cx - 1, y, 2, 3, '#663366');
      line(ctx, cx, vy - 6, cx - vw / 2 + 2, vy + 2, '#663366');
      line(ctx, cx, vy - 6, cx + vw / 2 - 3, vy + 2, '#663366');
      // The pour: molten metal falling from the lip into the first mould.
      const pourX = cx + vw / 2 + 4;
      const mouldY = bot - 30;
      for (let y = vy + 3; y < mouldY; y += 4) {
        const d = mod(y - vy + t * 18, 8);
        if (d < 5) rect(ctx, pourX, y, 2, 3, '#cc6633');
      }
      // Ingot moulds: the first filling (a still glow), the second cooled.
      for (let k = 0; k < 2; k++) {
        const ix = pourX - 7 + k * 22;
        rect(ctx, ix, mouldY, 18, 12, '#663333');
        rect(ctx, ix + 2, mouldY + 2, 14, 6, k === 0 ? '#993333' : '#330033');
      }
      // Anvil on the lower left.
      const ax = Math.max(38, cx - 102);
      const ay = bot - 34;
      rect(ctx, ax - 14, ay, 34, 8, '#663366');
      rect(ctx, ax - 22, ay + 1, 10, 5, '#663366');
      rect(ctx, ax - 14, ay, 34, 2, '#993366');
      rect(ctx, ax - 6, ay + 8, 18, 10, '#330033');
      frame(ctx, ax - 6, ay + 8, 18, 10, '#663366');
      rect(ctx, ax - 12, ay + 18, 30, 6, '#663366');
    },
  },

  critters: {
    motions: [MotionType.Zip, MotionType.Perch],
    count: 3,
    exitLabels: variants('layers.jit.exit'),
    draw: ({ px, dir }) => {
      // Fiery orange-gold spark mite with trailing ember pixel
      px(0, 1, 6, 5, '#ff6633');
      px(1, 0, 4, 2, '#ff6633');
      px(2, 1, 2, 2, '#ffff66');
      px(dir > 0 ? -2 : 7, 3, 1, 1, '#ffcc33');
    },
  },
  sound: {
    timbre: { wave: 'pulse25', filterHz: 3600, q: 1.4, gainScale: 0.92, reverbWet: 0.2 },
    root: 'Ab3',
    ambienceLevel: 0.06,
    drones: plainBed('Ab3', 4),
    critterExit: { freq: 520, crush: false },
    critterCall: runtime.sound.critterCall,
  },
};
