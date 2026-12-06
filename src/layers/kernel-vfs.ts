/** Layer `kernel-vfs`: one read() meets the virtual file system, which finds the file and hands it to its filesystem. */
import { ent, type EntityDef } from '../render/v4/kit';
import { variants, text } from '../text';
import { kernel } from './kernel';
import { kernelEntry } from './kernel-entry';
import { plainBed } from './shared/bed';
import { R, disc, frame, mod, rect } from './shared/draw-kit';
import { K, G, L, feet, kernelBackground, pipeH, pipeV, room } from './shared/kernel-room';
import { cga, sl } from './shared/endless-props';
import { C } from './shared/mid-props';
import type { LayerArt } from './types';

/** The layer's accent: the manifold brackets, the junction lamps and the request capsule. */
const VFS = '#00aa00';

const PROPS: EntityDef[] = [
  ent('kv-inode-rack', [[20, 15]], (p) => {
    // struct inode: a row of numbered luggage tags on a rail, one per file
    p.r(0, 1, 20, 2, C.l);
    p.r(0, 1, 20, 1, C.W);
    p.r(1, 3, 1, 11, C.d);
    p.r(18, 3, 1, 11, C.d);
    for (const [x, h] of [[3, 7], [7, 9], [11, 6], [15, 8]] as const) {
      p.p(x + 1, 3, C.l);
      p.r(x, 4, 3, h, C.n);
      p.r(x, 4, 3, 1, C.Y);
      p.p(x + 1, 5, C.k);
    }
    p.r(0, 14, 20, 1, C.d);
  }),
  ent(
    'kv-pathwalk',
    [[26, 12]],
    (p) => {
      // link_path_walk: stepping stones, each with a small lamp, lit one after another
      for (let k = 0; k < 4; k++) {
        const x = k * 7;
        const y = 8 - k;
        p.r(x, y, 6, 12 - y, C.d);
        p.r(x, y, 6, 1, C.l);
        p.r(x + 2, y - 3, 1, 3, C.l);
        p.p(x + 2, y - 4, k < 2 ? C.Y : C.d);
      }
    },
    {
      anim: (p, _w, _h, _v, t) => {
        const k = mod(Math.floor(t * 1.5), 4);
        p.p(k * 7 + 2, 4 - k, C.Y);
      },
    },
  ),
  ent('kv-fileops', [[18, 14]], (p) => {
    // struct file_operations: a wall plate of rotary switches (read, write, mmap...)
    p.r(0, 0, 18, 12, C.l);
    p.r(0, 0, 18, 1, C.W);
    p.r(1, 1, 16, 10, C.d);
    for (let k = 0; k < 4; k++) {
      p.r(2 + k * 4, 3, 3, 3, C.k);
      p.p(3 + k * 4, 3, k === 1 ? C.G : C.l);
      p.r(2 + k * 4, 8, 3, 1, C.g);
    }
    p.r(8, 12, 2, 2, C.d);
  }),
  ent('kv-eloop', [[16, 22]], (p) => {
    // ELOOP: a signpost whose arrow curls round and points back at itself (too many symlinks)
    p.r(7, 6, 2, 15, C.d);
    p.r(7, 6, 1, 15, C.l);
    p.r(1, 2, 12, 5, C.l);
    p.r(1, 2, 12, 1, C.W);
    p.r(12, 3, 2, 3, C.l);
    p.p(14, 4, C.l);
    p.r(3, 0, 1, 2, C.l);
    p.r(3, 0, 9, 1, C.l);
    p.r(11, 0, 1, 2, C.l);
    p.r(2, 4, 8, 1, C.r);
    p.r(4, 21, 8, 1, C.d);
  }),
  ent('kv-dentry-drawer', [[22, 18]], (p) => {
    // the dentry cache: a card catalogue with one drawer pulled out, on a stand
    p.r(0, 0, 22, 14, C.n);
    p.r(0, 0, 22, 1, C.Y);
    for (let r = 0; r < 2; r++)
      for (let k = 0; k < 3; k++) {
        p.r(1 + k * 7, 1 + r * 6, 6, 5, C.d);
        p.r(3 + k * 7, 2 + r * 6, 2, 1, C.g);
      }
    p.r(6, 13, 12, 3, C.l);
    p.r(6, 13, 12, 1, C.W);
    p.r(10, 14, 3, 1, C.k);
    for (let y = 14; y < 18; y++) feet(p, 1, 20, y, C.n);
  }),
  // Moved from System call entry by the split (design/layers/review-2026-12-03.md, A1's table): ids kept.
  cga('ke-fdtable', [10, 14], (p, k) => {
    sl(p, 1, 0, 8, 9, k.d, k.m, k.i);
    p.r(1, 0, 1, 1, k.i);
    p.r(8, 0, 1, 1, k.i);
    p.r(2, 8, 6, 1, k.i);
    // ticket stub sticking out of the bottom slot
    p.r(3, 8, 4, 6, k.c);
    p.r(3, 8, 4, 1, k.m);
    p.r(4, 11, 2, 1, k.r);
  }),
  cga('ke-vfs-mount', [14, 14], (p, k) => {
    p.r(6, 1, 2, 11, k.d);
    p.r(6, 1, 1, 11, k.m);
    sl(p, 3, 12, 8, 2, k.m, k.l, k.d);
    sl(p, 7, 2, 7, 3, k.m, k.l, k.d);
    p.p(8, 3, k.i);
    sl(p, 0, 6, 7, 3, k.m, k.l, k.d);
    p.p(5, 7, k.i);
  }),
];

const ANCHORS: EntityDef[] = [
  ent('kv-superblock', [[50, 42]], (p) => {
    // struct super_block: a stepped stone plinth with a brass plaque, the filesystem's root record, and the root
    // directory's '/' standing on top of it as a monument
    p.r(0, 37, 50, 5, C.d);
    p.r(0, 37, 50, 1, C.l);
    p.r(4, 32, 42, 5, C.d);
    p.r(4, 32, 42, 1, C.l);
    p.r(8, 12, 34, 20, C.d);
    p.r(8, 12, 34, 1, C.l);
    p.r(8, 12, 1, 20, C.l);
    for (let y = 18; y < 32; y += 6) p.r(9, y, 33, 1, C.k);
    p.r(6, 10, 38, 2, C.l);
    p.r(6, 10, 38, 1, C.W);
    // the brass plaque: magic number, block size, inode count
    p.r(13, 15, 24, 14, C.n);
    p.r(13, 15, 24, 1, C.Y);
    for (const [y, w] of [[18, 16], [21, 12], [24, 18]] as const) p.r(16, y, w, 1, C.k);
    for (const x of [14, 35]) {
      p.p(x, 16, C.Y);
      p.p(x, 27, C.Y);
    }
    // the '/' on top
    p.r(18, 8, 14, 2, C.d);
    for (let k = 0; k < 8; k++) p.r(28 - k * 1.5, k, 3, 1, C.W);
    for (let k = 0; k < 8; k++) p.p(30 - k * 1.5, k, C.l);
  }),
];

/** The capsule's trip: one per cycle, down the trunk, along the bus and down one branch. */
const TRIP_RATE = 0.35;

export const kernelVfs: LayerArt = {
  family: 'kernel',
  wiki: 'https://en.wikipedia.org/wiki/Virtual_file_system',
  blurb: text('layers.kernel-vfs.blurb'),
  palette: 'cga16',
  form: 'serial',
  cursor: 'underscore',
  stackTheme: kernel.stackTheme,
  topicTags: ['os', 'dsa'],
  library: {
    own: PROPS,
    anchors: ANCHORS,
    borrow: { from: 'kernel', prefix: 'kv', upTo: 20, pick: ['kr-vfsmanifold', 'kr-dentry'] },
    density: 4.2,
    anchorCount: 1,
    far: 0.4,
  },
  fog: [0, 20, 0],
  background: kernelBackground('85,255,85'),
  setpiece: {
    base: (e) => {
      // The mount junction: one trunk main from the syscall above, a junction box, four branch mains down to four
      // mounted filesystems, each with its own flange. One motion (S3): a request capsule rides the trunk and takes
      // one branch. Low-intensity colours only (S2).
      const { ctx, t, W, cx, top, bot, H } = e;
      room(e, VFS);
      const jy = top + R(H * 0.42);
      pipeV(ctx, cx - 5, top + 11, jy, 10, G);
      const xs = [R(W * 0.14), R(W * 0.38), R(W * 0.62), R(W * 0.86)];
      pipeH(ctx, xs[0]! - 5, xs[3]! + 5, jy + 14, 9, G);
      const fy = bot - 30;
      xs.forEach((x, i) => {
        pipeV(ctx, x - 4, jy + 14, bot - 26, 8, G);
        // a different filesystem's flange at the foot of each branch
        if (i === 0) {
          rect(ctx, x - 9, fy, 18, 6, VFS);
          frame(ctx, x - 9, fy, 18, 6, K);
        } else if (i === 1) {
          disc(ctx, x, fy + 3, 7, '#aa5500');
          disc(ctx, x, fy + 3, 3, K);
        } else if (i === 2) {
          rect(ctx, x - 7, fy - 4, 14, 10, '#00aaaa');
          for (let k = 0; k < 3; k++) rect(ctx, x - 5 + k * 4, fy - 2, 2, 6, K);
        } else {
          rect(ctx, x - 10, fy, 20, 4, '#aa00aa');
          rect(ctx, x - 6, fy - 4, 12, 4, '#aa00aa');
          frame(ctx, x - 10, fy, 20, 4, K);
        }
      });
      rect(ctx, cx - 20, jy - 4, 40, 24, G);
      frame(ctx, cx - 20, jy - 4, 40, 24, K);
      rect(ctx, cx - 19, jy - 3, 38, 1, L);
      for (let k = 0; k < 4; k++) disc(ctx, cx - 12 + k * 8, jy + 8, 2, VFS);
      const ph = mod(t * TRIP_RATE, 1);
      const bx = xs[mod(Math.floor(t * TRIP_RATE), 4)]!;
      // the event: the last trip's capsule reaching its flange
      e.eventAt(xs[mod(Math.floor(t * TRIP_RATE) - 1, 4)]!, fy);
      let x: number;
      let y: number;
      if (ph < 0.35) {
        x = cx;
        y = top + 12 + (ph / 0.35) * (jy - top - 12);
      } else if (ph < 0.6) {
        x = cx + (bx - cx) * ((ph - 0.35) / 0.25);
        y = jy + 18;
      } else {
        x = bx;
        y = jy + 18 + ((ph - 0.6) / 0.4) * (fy - jy - 18);
      }
      rect(ctx, x - 2, y - 3, 5, 6, VFS);
      frame(ctx, x - 2, y - 3, 5, 6, K);
    },
    // The capsule arriving at its filesystem's flange, once a trip.
    event: (t) => Math.floor(t * TRIP_RATE),
  },
  critters: { ...kernelEntry.critters, exitLabels: variants('layers.kernel-vfs.exit') },
  sound: {
    timbre: kernelEntry.sound.timbre,
    root: 'Ab2',
    ambienceLevel: 0.06,
    drones: plainBed('Ab2', 7),
    critterExit: { freq: 480, crush: false },
    critterCall: kernel.sound.critterCall,
    // A pipe valve opening, then the fifth Ab-Eb: the lookup lands.
    cross: (k, t) => {
      k.noiseBurst({ at: t, dur: 0.12, type: 'bandpass', filterHz: 300, q: 1.5, gain: 0.4 });
      k.thud(t, 110, 55, 0.25, 0.4);
      k.voice({ freq: 207.65, at: t + 0.14, dur: 0.09, wave: 'square', gain: 0.1, filterHz: 2600 });
      k.voice({ freq: 311.13, at: t + 0.24, dur: 0.12, wave: 'square', gain: 0.1, filterHz: 2600 });
    },
    // The capsule seating in its flange: a dull clunk and one note of the layer's chord.
    setpiece: (k, t, pan) => {
      k.thud(t, 140, 70, 0.25, 0.25);
      k.noiseBurst({ at: t, dur: 0.05, type: 'bandpass', filterHz: 2000, q: 1.5, gain: 0.12, pan });
      const notes = [207.65, 261.63, 311.13, 392];
      k.voice({ freq: notes[Math.floor(Math.random() * 4)]! * 2, at: t + 0.12, dur: 0.08, wave: 'square', gain: 0.06, filterHz: 2600, pan });
    },
  },
};
