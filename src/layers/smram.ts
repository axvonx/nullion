/** Layer `smram`: Locked hardware-shielded memory invisible to the OS and hypervisor. */
import { tiled, vis } from '../render/art-common';
import { MotionType } from '../render/motion';
import { ent, type EntityDef } from '../render/v4/kit';
import { ringMinus2 } from './ring-2';
import { PLATE, R, TAU, disc, frame, line, rect, ring } from './shared/draw-kit';
import { E, K, sl } from './shared/endless-props';
import { text, variants } from '../text';
import type { LayerArt } from './types';
import { plainBed } from './shared/bed';

const SK: K = { i: '#0c0c0c', d: '#464646', m: '#828282', l: '#bebebe', h: '#f0f0f0', w: '#828282', wl: '#bebebe', o: '#464646', ol: '#828282', a: '#f0f0f0', b: '#bebebe', g: '#828282', c: '#f0f0f0', r: '#f0f0f0' };

const gry = E(SK);

const PROPS: EntityDef[] = [
  ent('sm-dlck', [[16, 14]], (p) => {
    p.box(0, 0, 16, 14, '#404040', '#c0c0c0');
    p.r(5, 3, 6, 3, '#ffffff');
    p.r(4, 6, 8, 6, '#808080');
    p.r(7, 8, 2, 2, '#000000');
  }),
  gry('sm-savestate', [20, 16], (p, k) => {
    sl(p, 1, 6, 18, 8, k.m, k.l, k.d);
    p.r(7, 9, 6, 2, k.h);
    p.r(8, 10, 4, 1, k.i);
    for (let n = 0; n < 4; n++) {
      p.r(3 + n * 4, 2 - (n % 2), 3, 4 + (n % 2), k.l);
      p.r(3 + n * 4, 2 - (n % 2), 3, 1, k.h);
    }
    p.r(0, 14, 20, 2, k.d);
  }),
  gry('sm-rsm', [12, 10], (p, k) => {
    sl(p, 0, 0, 12, 10, k.d, k.m, k.i);
    p.r(1, 4, 9, 3, k.m);
    p.r(1, 4, 9, 1, k.l);
    p.r(10, 4, 1, 3, k.i);
    p.l(3, 2, 10, 1, k.h);
  }),
  gry('sm-tseg', [18, 36], (p, k) => {
    sl(p, 0, 0, 18, 4, k.d, k.m, k.i);
    sl(p, 1, 4, 16, 30, k.m, k.l, k.d);
    p.r(8, 4, 2, 30, k.i);
    for (let y = 6; y < 33; y += 3) {
      p.p(5, y, k.h);
      p.p(12, y, k.h);
    }
    sl(p, 0, 34, 18, 2, k.d, k.m, k.i);
  }),
  gry('sm-smbase', [12, 14], (p, k) => {
    p.l(6, 9, 2, 13, k.d);
    p.l(6, 9, 10, 13, k.d);
    p.r(6, 9, 1, 5, k.d);
    p.disc(6, 5, 4, k.m);
    p.disc(6, 5, 3, k.d);
    p.l(6, 5, 9, 2, k.h);
    p.p(6, 5, k.l);
  }),
  gry('sm-smi-bell', [12, 12], (p, k) => {
    p.r(5, 10, 2, 2, k.d);
    p.r(4, 1, 4, 1, k.l);
    p.r(3, 2, 6, 1, k.m);
    p.r(2, 3, 8, 2, k.m);
    p.r(1, 5, 10, 2, k.m);
    p.r(0, 7, 12, 1, k.d);
    p.r(5, 8, 2, 2, k.l);
    p.p(8, 3, k.h);
  }),
  gry('sm-dopen', [10, 12], (p, k) => {
    sl(p, 1, 0, 8, 12, k.m, k.l, k.d);
    p.r(4, 2, 2, 8, k.i);
    p.r(3, 5, 5, 2, k.h);
    p.r(6, 4, 3, 4, k.h);
    p.p(7, 5, k.i);
  }),
  gry('sm-handler', [20, 20], (p, k) => {
    p.r(2, 12, 2, 8, k.d);
    p.r(16, 12, 2, 8, k.d);
    p.r(2, 15, 16, 1, k.d);
    sl(p, 1, 11, 18, 2, k.m, k.l, k.d);
    p.r(3, 3, 14, 1, k.l);
    sl(p, 2, 4, 16, 7, k.m, k.l, k.d);
    p.r(8, 5, 4, 4, k.h);
    p.p(4, 8, k.i);
    p.p(15, 8, k.i);
  }),
];

const ANCHORS: EntityDef[] = [
  ent('sm-vaultdoor', [[48, 44]], (p) => {
    p.box(0, 0, 48, 44, '#404040', '#c0c0c0');
    p.disc(24, 22, 14, '#808080');
    p.disc(24, 22, 10, '#000000');
    p.r(22, 12, 4, 20, '#ffffff');
    p.r(14, 20, 20, 4, '#ffffff');
  }),
];

export const smram: LayerArt = {
  family: 'ring-2',
  wiki: 'https://en.wikipedia.org/wiki/System_Management_Mode',
  blurb: text('layers.smram.blurb'),
  palette: 'sepia',
  form: 'smm',
  cursor: 'bit',
  stackTheme: { ...ringMinus2.stackTheme, accent: '#b49c78', hi: '#f0e6d2', tint: 'rgba(180, 156, 120, 0.12)', border: 'rgba(180, 156, 120, 0.36)' },
  topicTags: ['security', 'hardware', 'os'],
  library: { own: PROPS, anchors: ANCHORS, borrow: { from: 'ring-2', prefix: 'sm', upTo: 20 }, density: 3.8, anchorCount: 2, far: 0.3 },
  fog: [0, 0, 0],
  background: (ctx, b, { entities }) => {
    const [y0, y1] = vis(b);
    tiled(ctx, PLATE(), 0, y0, b.w, y1 - y0, 0, R(b.top * 0.5));
    entities();
  },
  setpiece: {
    base: ({ ctx, W, cx, top, bot, cy }) => {
      // SMRAM as Ring −2's stopped time, locked away: a strongroom wall of safe-deposit boxes (the state every core
      // saved when it was frozen) around a longcase clock stopped mid-swing, its case chained shut and padlocked.
      // Still, like Ring −2: SMM never animates. Mid and dark tones only (S2): '#c0c0c0' is the brightest ink.
      const clockHalf = 30;
      const bw = 22;
      const bh = 14;
      for (let y = top + 8; y + bh <= bot - 8; y += bh + 2) {
        for (let x = 8; x + bw <= W - 8; x += bw + 2) {
          if (Math.abs(x + bw / 2 - cx) < clockHalf + 18) continue;
          frame(ctx, x, y, bw, bh, '#404040');
          rect(ctx, x + 3, y + 3, 8, 2, '#404040');
        }
      }
      // The longcase clock: hood with the face, trunk with the pendulum window, plinth.
      const caseTop = Math.max(top + 8, cy - 84);
      const caseBot = Math.min(bot - 8, cy + 84);
      const faceY = caseTop + 24;
      rect(ctx, cx - clockHalf, caseTop, clockHalf * 2, caseBot - caseTop, '#404040');
      frame(ctx, cx - clockHalf, caseTop, clockHalf * 2, caseBot - caseTop, '#808080');
      rect(ctx, cx - clockHalf - 4, caseTop, clockHalf * 2 + 8, 4, '#808080');
      rect(ctx, cx - clockHalf - 4, caseBot - 8, clockHalf * 2 + 8, 8, '#808080');
      disc(ctx, cx, faceY, 18, '#808080');
      ring(ctx, cx, faceY, 18, '#c0c0c0');
      for (let k = 0; k < 12; k++) {
        const a = (k * TAU) / 12;
        rect(ctx, cx + R(Math.cos(a) * 14), faceY + R(Math.sin(a) * 14), k % 3 === 0 ? 2 : 1, k % 3 === 0 ? 2 : 1, '#000000');
      }
      // The hands stopped where Ring −2's clock stopped them.
      line(ctx, cx, faceY, cx + 8, faceY - 6, '#000000');
      line(ctx, cx, faceY, cx - 5, faceY - 12, '#000000');
      disc(ctx, cx, faceY, 2, '#000000');
      const winTop = faceY + 26;
      const winBot = Math.max(winTop + 30, caseBot - 16);
      rect(ctx, cx - 14, winTop, 28, winBot - winTop, '#000000');
      frame(ctx, cx - 14, winTop, 28, winBot - winTop, '#808080');
      // Pendulum frozen at the end of its swing.
      const bobX = cx + 8;
      const bobY = winBot - 12;
      line(ctx, cx, winTop + 2, bobX, bobY, '#808080');
      disc(ctx, bobX, bobY, 5, '#c0c0c0');
      // A chain across the case door in an X, padlocked where it crosses.
      const midY = R((winTop + winBot) / 2);
      for (const dir of [-1, 1] as const) {
        for (let s = 0; s <= 10; s++) {
          const q = s / 10;
          const x = R(cx - clockHalf - 2 + q * (clockHalf * 2 + 4));
          const y = R(midY + dir * (q - 0.5) * (winBot - winTop - 8));
          frame(ctx, x - 3, y - 2, 6, 5, '#808080');
        }
      }
      ring(ctx, cx, midY - 6, 4, '#c0c0c0');
      rect(ctx, cx - 6, midY - 4, 12, 10, '#808080');
      frame(ctx, cx - 6, midY - 4, 12, 10, '#c0c0c0');
      rect(ctx, cx - 1, midY, 2, 3, '#000000');
    },
  },

  critters: {
    motions: [MotionType.Float],
    count: 2,
    exitLabels: variants('layers.smram.exit'),
    draw: ({ px }) => {
      // Silent silver vault sentinel
      px(0, 0, 6, 6, '#808080');
      px(1, 1, 4, 4, '#c0c0c0');
      px(2, 2, 2, 2, '#ffffff');
    },
  },
  sound: {
    timbre: { wave: 'pulse25', filterHz: 1300, q: 2.2, gainScale: 0.8, reverbWet: 0 },
    root: 'D1',
    ambienceLevel: 0.06,
    drones: plainBed('D1', 5),
    critterExit: { freq: 520, crush: false },
  },
};
