/** Layer `vmm`: Virtual device models pretending to be disks, NICs and consoles. */
import { prows, vis } from '../render/art-common';
import { MotionType } from '../render/motion';
import { ent, type EntityDef } from '../render/v4/kit';
import { ringMinus1 } from './ring-1';
import { R, disc, fill, frame, line, rect, ring } from './shared/draw-kit';
import { grn, sl } from './shared/endless-props';
import { text, variants } from '../text';
import type { LayerArt } from './types';
import { plainBed } from './shared/bed';

const PROPS: EntityDef[] = [
  ent('vmm-ghostcard', [[22, 12]], (p) => {
    p.frame(0, 0, 22, 9, '#aaaaaa');
    p.frame(3, 2, 8, 5, '#555555');
    for (let x = 2; x < 20; x += 3) p.r(x, 9, 1, 3, '#aaaaaa');
  }),
  grn('vmm-balloon', [16, 24], (p, k) => {
    p.r(4, 0, 8, 2, k.m);
    p.r(7, 2, 2, 3, k.m);
    for (let y = 5; y < 15; y += 2) {
      p.r(3 + (y % 4 ? 0 : 1), y, 10 - (y % 4 ? 0 : 2), 1, k.m);
      p.r(2, y + 1, 12, 1, k.d);
    }
    sl(p, 2, 15, 12, 5, k.d, k.m, k.i);
    p.disc(8, 17, 2, k.l);
    p.p(8, 17, k.i);
    sl(p, 0, 21, 16, 3, k.d, k.m, k.i);
  }),
  grn('vmm-virtio', [34, 20], (p, k) => {
    // twin-roller conveyor bench, notched belt, two crates riding on top
    sl(p, 1, 12, 32, 3, k.m, k.l, k.d);
    p.r(2, 15, 3, 5, k.d);
    p.r(29, 15, 3, 5, k.d);
    p.r(16, 15, 3, 5, k.d);
    p.disc(5, 8, 4, k.d);
    p.disc(28, 8, 4, k.d);
    p.disc(5, 8, 1, k.l);
    p.disc(28, 8, 1, k.l);
    p.r(5, 4, 24, 2, k.m);
    for (let x = 6; x < 28; x += 3) p.p(x, 4, k.l);
    p.r(5, 12, 24, 1, k.m);
    sl(p, 8, 0, 8, 4, k.l, k.l, k.d);
    sl(p, 19, 0, 8, 4, k.l, k.l, k.d);
    p.r(9, 1, 6, 2, k.m);
    p.r(20, 1, 6, 2, k.m);
  }),
  grn('vmm-ovmf', [10, 12], (p, k) => {
    sl(p, 1, 3, 8, 9, k.d, k.m, k.i);
    for (const x of [2, 4, 6]) p.r(x, 0, 1, 3, k.m);
    p.r(2, 0, 6, 1, k.m);
    p.r(3, 5, 4, 3, k.l);
    p.r(0, 11, 10, 1, k.d);
  }),
  grn('vmm-vfio', [18, 16], (p, k) => {
    sl(p, 2, 12, 14, 4, k.d, k.m, k.i);
    sl(p, 6, 2, 6, 11, k.d, k.m, k.i);
    sl(p, 4, 3, 2, 9, k.m, k.l, k.d);
    sl(p, 12, 3, 2, 9, k.m, k.l, k.d);
    p.p(8, 4, k.l);
    p.p(9, 10, k.l);
    p.r(0, 6, 18, 3, k.m);
    p.r(0, 6, 18, 1, k.l);
  }),
  grn('vmm-snapshot', [14, 14], (p, k) => {
    p.l(5, 9, 3, 13, k.d);
    p.l(9, 9, 11, 13, k.d);
    p.r(7, 9, 1, 5, k.d);
    sl(p, 1, 2, 12, 7, k.m, k.l, k.d);
    p.disc(5, 5, 2, k.i);
    p.p(4, 4, k.l);
    p.r(9, 3, 2, 1, k.l);
    p.r(9, 9, 4, 4, k.l);
    p.r(10, 10, 2, 2, k.d);
  }),
  grn('vmm-serial', [12, 12], (p, k) => {
    p.r(2, 9, 8, 3, k.d);
    p.r(1, 3, 10, 3, k.m);
    p.r(2, 6, 8, 1, k.m);
    p.r(3, 7, 6, 1, k.m);
    p.r(1, 3, 10, 1, k.l);
    for (const x of [3, 5, 7, 9]) p.p(x, 4, k.i);
    for (const x of [4, 6, 8]) p.p(x, 6, k.i);
    p.r(0, 2, 2, 3, k.l);
    p.r(10, 2, 2, 3, k.l);
  }),
  grn('vmm-watchdog', [12, 12], (p, k) => {
    sl(p, 0, 8, 12, 3, k.d, k.m, k.i);
    p.r(4, 1, 4, 1, k.l);
    p.r(3, 2, 6, 1, k.m);
    p.r(2, 3, 8, 2, k.m);
    p.r(1, 5, 10, 3, k.m);
    p.r(2, 2, 1, 5, k.l);
    p.r(10, 8, 2, 1, k.l);
    p.p(11, 7, k.l);
  }),
];

const ANCHORS: EntityDef[] = [
  grn('vmm-qemu', [50, 38], (p, k) => {
    // rack hypervisor cabinet: two recessed machine bays, a teleprinter keyboard shelf, four levelling feet
    sl(p, 1, 0, 48, 24, k.m, k.l, k.d);
    for (const x of [4, 26]) {
      p.r(x, 3, 20, 17, k.i);
      sl(p, x + 1, 4, 18, 15, k.d, k.m, k.i);
      for (let y = 6; y < 12; y += 2) p.r(x + 3, y, 12, 1, k.i);
      p.r(x + 16, 11, 1, 4, k.l);
    }
    sl(p, 0, 24, 50, 4, k.m, k.l, k.d);
    p.r(5, 25, 40, 2, k.d);
    for (let x = 6; x < 44; x += 4) p.p(x, 25, k.l);
    p.r(19, 22, 12, 2, k.l);
    sl(p, 2, 28, 46, 6, k.d, k.m, k.i);
    for (const x of [3, 16, 30, 43]) p.r(x, 34, 4, 4, k.d);
  }),
];

export const vmm: LayerArt = {
  family: 'ring-1',
  wiki: 'https://en.wikipedia.org/wiki/Virtual_machine',
  blurb: text('layers.vmm.blurb'),
  palette: 'sodium',
  form: 'hyper',
  cursor: 'bit',
  stackTheme: { ...ringMinus1.stackTheme, accent: '#c4a020', hi: '#fff096', tint: 'rgba(196, 160, 32, 0.13)', border: 'rgba(196, 160, 32, 0.36)' },
  topicTags: ['os', 'security', 'hardware'],
  library: { own: PROPS, anchors: ANCHORS, borrow: { from: 'ring-1', prefix: 'vmm', upTo: 20 }, density: 4.0, anchorCount: 2, far: 0.35 },
  fog: [0, 0, 0],
  background: (ctx, b, { entities }) => {
    const [y0, y1] = vis(b);
    fill(ctx, 0, y0, b.w, y1 - y0, '#000000');
    prows(b, 0.4, 20, (y) => fill(ctx, 0, y, b.w, 1, '#555555'));
    entities();
  },
  setpiece: {
    base: ({ ctx, t, W, cx, top, bot, cy, H }) => {
      // The hypervisor as puppeteer, inside Ring −1's hall of mirrors: three receding mirror frames, the hypervisor's
      // eye set in the control bar at the top, and three guest machines (rack cabinets, Ring −1's guests) hanging
      // from its strings. One motion (S3): the guests swinging slowly. Mid and dark tones only (S2).
      for (let k = 0; k < 3; k++) {
        const fw = Math.max(24, R((W - 16) * (1 - k * 0.12)));
        const fh = Math.max(20, R((H - 16) * (1 - k * 0.12)));
        frame(ctx, cx - R(fw / 2), cy - R(fh / 2), fw, fh, k === 1 ? '#aaaaaa' : '#555555');
      }
      const barY = top + 16;
      const barHalf = Math.min(R(W * 0.36), 130);
      rect(ctx, cx - barHalf, barY, barHalf * 2, 4, '#555555');
      rect(ctx, cx - barHalf, barY, barHalf * 2, 1, '#aaaaaa');
      rect(ctx, cx - 2, top + 6, 4, 10, '#555555');
      // The eye, fixed in the bar and looking down at its guests.
      disc(ctx, cx, barY + 2, 8, '#000000');
      ring(ctx, cx, barY + 2, 8, '#aaaaaa');
      disc(ctx, cx, barY + 4, 3, '#555555');
      const drawRack = (gx: number, gy: number, gw: number, gh: number) => {
        rect(ctx, gx, gy, gw, gh, '#000000');
        frame(ctx, gx, gy, gw, gh, '#aaaaaa');
        rect(ctx, gx + 1, gy + 1, gw - 2, 3, '#555555');
        for (let uy = gy + 6; uy + 5 <= gy + gh - 3; uy += 7) {
          rect(ctx, gx + 3, uy, gw - 6, 5, '#555555');
          rect(ctx, gx + 3, uy, gw - 6, 1, '#aaaaaa');
          rect(ctx, gx + 5, uy + 2, Math.max(4, gw - 16), 1, '#000000');
          rect(ctx, gx + gw - 7, uy + 2, 2, 2, '#aaaaaa');
        }
      };
      const guests = [
        { at: -0.62, w: 30, h: Math.min(58, R(H * 0.34)), y: cy - 4 },
        { at: 0, w: 40, h: Math.min(76, R(H * 0.42)), y: cy - 14 },
        { at: 0.62, w: 30, h: Math.min(58, R(H * 0.34)), y: cy - 4 },
      ];
      guests.forEach((g, k) => {
        const sw = R(Math.sin(t * 0.4 + k * 2.1) * 3);
        const gx = cx + R(barHalf * g.at) - R(g.w / 2) + sw;
        const ax = cx + R(barHalf * g.at);
        // Two strings from the bar to the rack's top corners (the middle guest's skirt the eye).
        line(ctx, ax - (k === 1 ? 12 : 6), barY + 4, gx + 2, g.y, '#555555');
        line(ctx, ax + (k === 1 ? 12 : 6), barY + 4, gx + g.w - 3, g.y, '#555555');
        drawRack(gx, g.y, g.w, g.h);
      });
      // The hall's floor line the guests never quite touch.
      rect(ctx, 8, bot - 10, W - 16, 1, '#555555');
    },
  },

  critters: {
    motions: [MotionType.Mirror, MotionType.Perch],
    count: 2,
    exitLabels: variants('layers.vmm.exit'),
    draw: ({ px, ink, t, phase, mirror }) => {
      // Winged visor-beetle: a rounded carapace with a bright visor band, wings flicking at its sides.
      mirror();
      const wing = Math.floor(t * 10 + phase) % 2 === 0;
      px(2, 0, 2, 1, '#8cff9c');
      px(1, 1, 4, 5, '#1ea046');
      px(0, 2, 6, 3, '#1ea046');
      px(1, 2, 4, 1, '#8cff9c');
      px(1, 2, 1, 1, ink);
      px(4, 2, 1, 1, ink);
      px(-2, wing ? 0 : 2, 2, 3, '#8cff9c');
      px(6, wing ? 0 : 2, 2, 3, '#8cff9c');
    },
  },
  sound: {
    timbre: { wave: 'pulse25', filterHz: 1500, q: 2.4, gainScale: 0.82, reverbWet: 0.32 },
    root: 'Bb1',
    ambienceLevel: 0.06,
    drones: plainBed('Bb1', 5),
    critterExit: { freq: 520, crush: false },
    critterCall: ringMinus1.sound.critterCall,
  },
};
