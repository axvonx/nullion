/** Layer `bytecode`: Parsed syntax trees and virtual instructions before execution. */
import { SEAM_H, hash, vgrad, vis } from '../render/art-common';
import { MotionType } from '../render/motion';
import { ent, type EntityDef } from '../render/v4/kit';
import { runtime } from './runtime';
import { R, TAU, disc, fill, frame, line, mod, rect, ring } from './shared/draw-kit';
import { byc, sl } from './shared/endless-props';
import { text, variants } from '../text';
import type { LayerArt } from './types';
import { plainBed } from './shared/bed';

const PROPS: EntityDef[] = [
  byc('bc-chopper', [22, 18], (p, k) => {
    sl(p, 1, 12, 20, 4, k.d, k.m, k.i);
    p.r(3, 16, 2, 2, k.d);
    p.r(17, 16, 2, 2, k.d);
    // hinge post and raised brass blade
    p.r(2, 3, 3, 9, k.d);
    p.l(4, 4, 17, 8, k.w);
    p.l(4, 5, 17, 9, k.wl);
    p.r(15, 8, 3, 2, k.w);
    // notched paper ribbon and cut chits
    p.r(5, 10, 9, 2, k.c);
    p.p(7, 10, k.i);
    p.p(10, 10, k.i);
    p.r(15, 10, 2, 2, k.a);
    p.r(18, 10, 2, 2, k.g);
  }),
  byc('bc-constpool', [24, 34], (p, k) => {
    sl(p, 2, 2, 20, 28, k.d, k.m, k.i);
    p.r(4, 0, 16, 2, k.m);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const x = 4 + c * 6;
        const y = 5 + r * 8;
        p.r(x, y, 5, 6, k.w);
        p.r(x + 1, y + 1, 3, 4, k.i);
        p.r(x + 1, y + 2, 3, 2, (r + c) % 2 ? k.g : k.a);
      }
    }
    // one pulled-out drawer with a bright slug
    p.r(9, 19, 7, 2, k.wl);
    p.r(10, 17, 5, 2, k.a);
    sl(p, 0, 30, 24, 4, k.m, k.l, k.d);
  }),
  byc('bc-switchyard', [22, 20], (p, k) => {
    // lever frame bar and two opposed levers
    sl(p, 1, 9, 20, 3, k.d, k.m, k.i);
    p.l(6, 9, 3, 3, k.m);
    p.l(15, 9, 18, 3, k.m);
    p.r(2, 1, 3, 2, k.wl);
    p.r(17, 1, 3, 2, k.wl);
    p.r(2, 1, 3, 1, k.h);
    // Y-shaped track plate below
    p.r(10, 16, 2, 4, k.m);
    p.l(10, 15, 4, 12, k.m);
    p.l(11, 15, 17, 12, k.m);
    p.r(9, 18, 4, 1, k.d);
  }),
  byc('bc-bonsai', [20, 20], (p, k) => {
    // stepped amber trunk forking in two
    p.r(9, 12, 3, 4, k.w);
    p.r(8, 9, 3, 3, k.w);
    p.r(5, 7, 4, 2, k.w);
    p.r(4, 4, 2, 3, k.w);
    p.r(11, 8, 4, 2, k.w);
    p.r(14, 6, 2, 2, k.w);
    p.r(9, 12, 1, 4, k.wl);
    // two canopies
    p.disc(5, 3, 3, k.g);
    p.r(3, 1, 4, 1, k.a);
    p.disc(15, 5, 3, k.g);
    p.r(13, 3, 4, 1, k.a);
    // tray
    sl(p, 3, 16, 14, 4, k.d, k.m, k.i);
  }),
  byc('bc-pez', [10, 14], (p, k) => {
    sl(p, 2, 1, 6, 11, k.w, k.wl, k.o);
    p.r(3, 3, 4, 2, k.g);
    p.r(3, 6, 4, 2, k.g);
    p.r(3, 9, 4, 2, k.a);
    p.r(8, 2, 2, 3, k.a);
    p.r(7, 2, 1, 3, k.i);
    sl(p, 0, 12, 10, 2, k.d, k.m, k.i);
  }),
  byc('bc-punchcard', [12, 12], (p, k) => {
    sl(p, 2, 0, 8, 9, k.c, k.h, k.m);
    p.r(3, 2, 2, 2, k.i);
    p.r(3, 5, 2, 2, k.i);
    p.r(8, 0, 2, 2, k.d);
    sl(p, 0, 8, 12, 4, k.w, k.wl, k.o);
  }),
  byc('bc-metronome', [12, 14], (p, k) => {
    // pyramid body
    for (let y = 0; y < 11; y++) {
      const w = 2 + Math.floor(y / 2) * 2;
      p.r(6 - w / 2, 1 + y, w, 1, k.d);
      p.p(6 - w / 2, 1 + y, k.m);
    }
    // tilted pendulum needle with bob
    p.l(5, 10, 8, 1, k.a);
    p.r(7, 2, 2, 2, k.a);
    p.r(1, 12, 2, 2, k.w);
    p.r(9, 12, 2, 2, k.w);
    p.r(1, 11, 10, 1, k.i);
  }),
  byc('bc-compass', [12, 14], (p, k) => {
    sl(p, 1, 11, 10, 3, k.o, k.ol, k.d);
    // brass pivot and legs
    p.disc(6, 2, 1, k.wl);
    p.l(5, 3, 2, 11, k.w);
    p.l(7, 3, 10, 11, k.w);
    // scale bar between the legs
    p.r(4, 7, 5, 1, k.c);
    p.p(5, 6, k.c);
    p.p(7, 6, k.c);
    p.p(2, 11, k.i);
    p.p(10, 11, k.i);
  }),
];

const ANCHORS: EntityDef[] = [
  ent('bc-parsetree', [[52, 46]], (p) => {
    p.box(20, 0, 12, 6, '#ffcc33', '#666699');
    p.l(26, 6, 12, 16, '#9999cc');
    p.l(26, 6, 40, 16, '#9999cc');
    p.box(6, 16, 12, 6, '#ff9933', '#666699');
    p.box(34, 16, 12, 6, '#66cc99', '#666699');
    p.l(12, 22, 6, 34, '#6666cc');
    p.l(12, 22, 18, 34, '#6666cc');
    p.l(40, 22, 34, 34, '#6666cc');
    p.l(40, 22, 46, 34, '#6666cc');
    for (const x of [2, 14, 30, 42]) p.box(x, 34, 8, 8, '#000033', '#ffff99');
  }),
];

export const bytecode: LayerArt = {
  family: 'runtime',
  wiki: 'https://en.wikipedia.org/wiki/Bytecode',
  blurb: text('layers.bytecode.blurb'),
  palette: 'rgb6',
  form: 'repl',
  cursor: 'ibeam',
  stackTheme: {
    accent: '#a98cff',
    hi: '#ffd56b',
    tint: 'rgba(169, 140, 255, 0.14)',
    border: 'rgba(169, 140, 255, 0.36)',
    anim: 'pulse',
    icon: [
      '   +++   ',
      '    #    ',
      '  #####  ',
      '  #   #  ',
      ' ##   ## ',
      '  #   #  ',
      ' + # # + ',
      '   # #   ',
      '  +   +  ',
    ],
  },
  topicTags: ['languages', 'dsa', 'concurrency'],
  library: { own: PROPS, anchors: ANCHORS, borrow: { from: 'runtime', prefix: 'bc', upTo: 20 }, density: 4.2, anchorCount: 2, far: 0.4 },
  fog: [24, 16, 48],
  background: (ctx, b, { entities }) => {
    const [y0, y1] = vis(b);
    fill(ctx, 0, y0, b.w, y1 - y0, '#000033');
    vgrad(ctx, b, b.top, b.bottom + SEAM_H, [
      [0, 'rgba(255,153,51,0.22)'],
      [0.5, 'rgba(51,51,102,0.18)'],
      [1, 'rgba(0,0,51,0)'],
    ]);
    entities();
  },
  setpiece: {
    base: ({ ctx, t, W, cx, top, bot }) => {
      // A punched-tape reader: bytecode is a tape. Two reels on stands feed the tape through the reader cabinet. One
      // motion (S3): the tape advancing, the reels turning with it. Mid and dark tones only (S2).
      // Runtime's heap cavern around it (S6): truss columns at the edges and the crane rail overhead.
      for (const sx of [8, W - 22]) {
        rect(ctx, sx, top, 14, bot - top, '#1a1a44');
        rect(ctx, sx, top, 2, bot - top, '#333366');
        rect(ctx, sx + 12, top, 2, bot - top, '#333366');
        for (let y = top; y < bot; y += 16) line(ctx, sx + 2, y, sx + 12, y + 14, '#333366');
      }
      const beamY = top + 8;
      rect(ctx, 0, beamY, W, 5, '#333366');
      rect(ctx, 0, beamY, W, 1, '#666699');
      for (let x = 0; x < W; x += 22) {
        line(ctx, x, beamY + 5, x + 11, beamY + 14, '#333366');
        line(ctx, x + 11, beamY + 14, x + 22, beamY + 5, '#333366');
      }
      // The crane, parked at the rail's left end with its hook raised: the reader works without it.
      const craneX = 44;
      rect(ctx, craneX - 10, beamY + 2, 20, 8, '#666699');
      rect(ctx, craneX - 1, beamY + 10, 2, 10, '#666699');
      rect(ctx, craneX - 6, beamY + 20, 12, 4, '#666699');
      const reelR = Math.max(18, Math.min(34, R((bot - top) * 0.2)));
      const ry = R(top + (bot - top) * 0.42);
      const lx = R(W * 0.18);
      const rx = R(W * 0.82);
      const tapeY = ry + reelR - 7;
      for (const x of [lx, rx]) {
        rect(ctx, x - 3, ry, 6, bot - 10 - ry, '#333366');
        rect(ctx, x - 16, bot - 10, 32, 4, '#333366');
        rect(ctx, x - 16, bot - 10, 32, 1, '#666699');
      }
      // The tape: three tracks, a small sprocket hole in the middle, bit holes scrolling right to left.
      const pitch = 5;
      const shift = t * 10;
      const off = mod(shift, pitch);
      const first = Math.floor(shift / pitch);
      rect(ctx, lx, tapeY, rx - lx, 7, '#666699');
      rect(ctx, lx, tapeY, rx - lx, 1, '#9999cc');
      for (let k = 0; lx + k * pitch - off < rx; k++) {
        const x = R(lx + k * pitch - off);
        if (x < lx) continue;
        const bits = hash((first + k) * 7 + 3);
        if (bits > 0.45) rect(ctx, x, tapeY + 1, 2, 2, '#1a1a44');
        rect(ctx, x, tapeY + 3, 1, 1, '#333366');
        if (hash((first + k) * 13 + 1) > 0.5) rect(ctx, x, tapeY + 5, 2, 2, '#1a1a44');
      }
      // Reels: a tape pack, a hub and three spokes turning with the tape.
      for (const x of [lx, rx]) {
        disc(ctx, x, ry, reelR, '#1a1a44');
        ring(ctx, x, ry, reelR, '#666699');
        disc(ctx, x, ry, reelR - 7, '#333366');
        ring(ctx, x, ry, reelR - 7, '#666699');
        const a = -t * (10 / reelR);
        for (let k = 0; k < 3; k++) {
          const ang = a + (k * TAU) / 3;
          line(ctx, x, ry, x + Math.cos(ang) * (reelR - 9), ry + Math.sin(ang) * (reelR - 9), '#1a1a44');
        }
        disc(ctx, x, ry, 4, '#666699');
      }
      // The reader cabinet the tape runs through, on feet, with a read head over the tape and a row of still lamps.
      const cw = 56;
      const cyTop = tapeY - 34;
      rect(ctx, cx - cw / 2, cyTop, cw, 34, '#333366');
      frame(ctx, cx - cw / 2, cyTop, cw, 34, '#666699');
      rect(ctx, cx - cw / 2, tapeY + 7, cw, 24, '#333366');
      frame(ctx, cx - cw / 2, tapeY + 7, cw, 24, '#666699');
      rect(ctx, cx - 4, tapeY - 3, 8, 3, '#9999cc');
      for (let k = 0; k < 5; k++) rect(ctx, cx - 18 + k * 8, cyTop + 8, 4, 3, hash(k * 5 + 2) > 0.5 ? '#996633' : '#1a1a44');
      rect(ctx, cx - 20, cyTop + 18, 40, 8, '#1a1a44');
      rect(ctx, cx - cw / 2 + 3, tapeY + 31, 6, 4, '#333366');
      rect(ctx, cx + cw / 2 - 9, tapeY + 31, 6, 4, '#333366');
    },
  },

  critters: {
    motions: [MotionType.Hop, MotionType.Perch],
    count: 3,
    exitLabels: variants('layers.bytecode.exit'),
    draw: ({ px }) => {
      // Floating curly-brace / syntax token sprite
      px(1, 0, 4, 6, '#333366');
      px(2, 1, 2, 4, '#ffcc33');
      px(0, 2, 1, 2, '#ffff99');
      px(5, 2, 1, 2, '#ffff99');
    },
    alt: {
      motions: [MotionType.Grid], // opcode byte: discrete steps
      draw: ({ px }) => {
        px(0, 0, 6, 6, '#333366');
        px(1, 2, 1, 2, '#ffcc33');
        px(3, 2, 2, 2, '#66cc99');
      },
    },
  },
  sound: {
    timbre: { wave: 'pulse25', filterHz: 3600, q: 1.4, gainScale: 0.92, reverbWet: 0.2 },
    root: 'Bb3',
    ambienceLevel: 0.06,
    drones: plainBed('Bb3', 5),
    critterExit: { freq: 520, crush: false },
    critterCall: runtime.sound.critterCall,
  },
};
