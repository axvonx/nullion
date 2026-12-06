/** Layer `microcode`: the core's own firmware, the ROM sequences behind complex instructions and the patches to them. */
import { prows, vis } from '../render/art-common';
import { ent, type EntityDef } from '../render/v4/kit';
import { text, variants } from '../text';
import { drivers } from './drivers';
import { plainBed } from './shared/bed';
import { R, fill, frame, giantCog, disc, mod, rect } from './shared/draw-kit';
import type { LayerArt } from './types';
import { uarch } from './uarch';

/** The 'rose' ramp, darkest to lightest (src/render/palettes.ts). */
const RK = '#0e040c';
const RD = '#4e1440';
const RM = '#aa408c';
const RL = '#fac4ec';

const PROPS: EntityDef[] = [
  ent('mc-cartridge', [[18, 12]], (p) => {
    // a microcode update: a tape cartridge with two reels behind its window
    p.r(0, 0, 18, 12, RM);
    p.r(0, 0, 18, 1, RL);
    p.r(2, 2, 14, 5, RK);
    for (const x of [6, 12]) {
      p.disc(x, 4, 2, RD);
      p.p(x, 4, RL);
    }
    p.r(4, 8, 10, 3, RD);
  }),
  ent('mc-fdiv', [[24, 18]], (p) => {
    // the Pentium FDIV bug: an abacus with beads missing from one lookup row
    p.r(0, 0, 2, 16, RD);
    p.r(22, 0, 2, 16, RD);
    p.r(0, 0, 24, 2, RM);
    p.r(0, 14, 24, 2, RM);
    for (let r = 0; r < 4; r++) {
      p.r(2, 4 + r * 3, 20, 1, RD);
      const n = r === 2 ? 2 : 6;
      for (let k = 0; k < n; k++) p.r(3 + k * 3, 3 + r * 3, 2, 3, RL);
    }
    p.r(2, 16, 3, 2, RD);
    p.r(19, 16, 3, 2, RD);
  }),
  ent('mc-patchram', [[20, 14]], (p) => {
    // patch RAM: a pegboard of sockets, every one but one holding a peg
    p.r(0, 0, 20, 12, RD);
    p.r(0, 0, 20, 1, RM);
    for (let r = 0; r < 2; r++)
      for (let k = 0; k < 4; k++) {
        p.r(2 + k * 5, 3 + r * 5, 3, 3, RK);
        if (r * 4 + k !== 6) p.r(3 + k * 5, 2 + r * 5, 1, 3, RL);
      }
    p.r(2, 12, 3, 2, RD);
    p.r(15, 12, 3, 2, RD);
  }),
  ent('mc-seal', [[16, 18]], (p) => {
    // a signed update: a wax-seal press on its stand
    p.r(6, 0, 4, 9, RD);
    p.r(6, 0, 1, 9, RM);
    p.r(4, 0, 8, 2, RM);
    p.r(3, 9, 10, 3, RD);
    p.disc(8, 13, 3, RM);
    p.p(8, 13, RL);
    p.r(0, 15, 16, 3, RD);
    p.r(0, 15, 16, 1, RM);
  }),
  ent('mc-fuse', [[20, 14]], (p) => {
    // μop fusion: a clamp pressing two blocks into one
    p.r(2, 4, 7, 8, RM);
    p.r(11, 4, 7, 8, RM);
    p.r(2, 4, 7, 1, RL);
    p.r(11, 4, 7, 1, RL);
    p.r(0, 2, 2, 12, RD);
    p.r(18, 2, 2, 12, RD);
    p.r(0, 0, 20, 2, RD);
    p.r(9, 6, 2, 4, RL);
  }),
];

const ANCHORS: EntityDef[] = [
  ent('mc-camshaft', [[56, 38]], (p) => {
    // the microsequencer: a camshaft on three bearing blocks whose lobes lift a row of followers, stepping a long
    // instruction through its μops one lobe at a time; a flywheel on the end
    for (const x of [2, 24, 44]) {
      p.r(x, 26, 8, 12, RD);
      p.r(x, 26, 8, 1, RM);
      p.r(x + 2, 23, 4, 3, RD);
    }
    p.r(0, 37, 56, 1, RD);
    p.r(0, 22, 52, 3, RM);
    p.r(0, 22, 52, 1, RL);
    // lobes and the followers they lift (raised over a lobe's nose)
    for (let k = 0; k < 6; k++) {
      const x = 4 + k * 8;
      const up = k % 3 === 0;
      p.disc(x + 2, 23, up ? 4 : 3, RM);
      p.p(x + 2, up ? 19 : 20, RL);
      p.r(x + 1, 18 - (up ? 2 : 0), 3, 4, RL);
      p.r(x + 2, 4 - (up ? 2 : 0), 1, 14, RD);
      p.r(x, 2 - (up ? 2 : 0), 5, 2, RM);
    }
    // the rocker rail the followers ride in
    p.r(0, 8, 52, 2, RD);
    p.r(0, 8, 52, 1, RM);
    // flywheel
    p.disc(52, 23, 4, RD);
    p.disc(52, 23, 2, RM);
    p.p(52, 23, RL);
  }),
];

export const microcode: LayerArt = {
  family: 'ring-3',
  wiki: 'https://en.wikipedia.org/wiki/Microcode',
  blurb: text('layers.microcode.blurb'),
  palette: 'rose',
  form: 'raw',
  cursor: 'bit',
  stackTheme: {
    accent: '#d65cb4',
    hi: '#fac4ec',
    tint: 'rgba(214, 92, 180, 0.14)',
    border: 'rgba(214, 92, 180, 0.38)',
    anim: 'scan',
    icon: drivers.stackTheme.icon,
  },
  topicTags: ['hardware', 'security'],
  library: { own: PROPS, anchors: ANCHORS, borrow: { from: 'ring-3', prefix: 'mc', upTo: 20 }, density: 3.4, anchorCount: 1, far: 0.25 },
  fog: [14, 4, 12],
  background: (ctx, b, { entities }) => {
    const [y0, y1] = vis(b);
    fill(ctx, 0, y0, b.w, y1 - y0, RK);
    // the ROM's bit grid
    for (let x = 24; x < b.w; x += 24) fill(ctx, x, y0, 1, y1 - y0, RD);
    prows(b, 0.5, 24, (y) => fill(ctx, 0, y, b.w, 1, RD));
    entities();
  },
  setpiece: {
    base: ({ ctx, t, cx, top, bot, H }) => {
      // The patch loader: the microcode ROM as a huge chip on legs, with a quartz window over its banks, and a
      // reel-to-reel reader beside it feeding a patch tape into its update slot. One motion (S3): the reels and the
      // tape. Mid and dark tones only (S2).
      const chipW = 150;
      const chipH = R(H * 0.42);
      const x0 = cx - 40;
      const y0 = top + R(H * 0.22);
      for (let k = 0; k < 10; k++) {
        rect(ctx, x0 + 8 + k * 14, y0 - 8, 4, 8, RM);
        rect(ctx, x0 + 8 + k * 14, y0 + chipH, 4, bot - 12 - y0 - chipH, RM);
      }
      rect(ctx, x0, y0, chipW, chipH, RD);
      frame(ctx, x0, y0, chipW, chipH, RK);
      rect(ctx, x0 + 1, y0 + 1, chipW - 2, 1, RM);
      disc(ctx, x0 + 10, y0 + 10, 3, RK);
      rect(ctx, x0 + 30, y0 + 14, chipW - 60, chipH - 28, RK);
      for (let k = 0; k < 6; k++) rect(ctx, x0 + 34 + k * 14, y0 + 18, 10, chipH - 36, RD);
      const rx = cx - 150;
      rect(ctx, rx, y0, 80, chipH + 30, RD);
      frame(ctx, rx, y0, 80, chipH + 30, RK);
      rect(ctx, rx + 1, y0 + 1, 78, 1, RM);
      for (const px0 of [rx + 22, rx + 58]) giantCog(ctx, px0, y0 + 26, 12, t * 0.8, RD, RK, RM, 10);
      rect(ctx, rx + 10, y0 + 56, 60, 10, RK);
      const ty = y0 + R(chipH / 2);
      rect(ctx, rx + 80, ty, x0 - rx - 80, 4, RM);
      for (let x = rx + 82 + mod(t * 12, 8); x < x0; x += 8) rect(ctx, R(x), ty + 1, 2, 2, RK);
      for (const lx of [rx + 30, rx + 46]) rect(ctx, lx, y0 + 66, 4, bot - 12 - y0 - 66, RD);
    },
  },
  critters: { ...uarch.critters, exitLabels: variants('layers.microcode.exit') },
  sound: {
    timbre: uarch.sound.timbre,
    root: 'C1',
    ambienceLevel: 0.06,
    drones: plainBed('C1', 8),
    critterExit: { freq: 560, crush: false },
    critterCall: uarch.sound.critterCall,
    // A tape winding up to speed, the click of the slot, and the C pedal under an Ab: the patch is in.
    cross: (k, t) => {
      k.voice({ freq: 200, toFreq: 1400, at: t, dur: 0.45, wave: 'sawtooth', gain: 0.05, filterHz: 3000 });
      k.noiseBurst({ at: t + 0.46, dur: 0.02, type: 'bandpass', filterHz: 5000, q: 2, gain: 0.3 });
      k.voice({ freq: 65.41, at: t + 0.4, dur: 1.2, wave: 'triangle', gain: 0.15, filterHz: 300 });
      k.voice({ freq: 207.65, at: t + 0.5, dur: 0.6, wave: 'square', gain: 0.025, filterHz: 1200 });
    },
  },
};
