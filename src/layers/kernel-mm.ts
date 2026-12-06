/**
 * Layer `kernel-mm`: memory management, where the read finds (or misses) the page cache. Endless's successor to
 * Daily's Kernel: it keeps Kernel's machine room (setpiece, wall, critters) and its memory props, and adds its own.
 */
import { ent, type EntityDef } from '../render/v4/kit';
import { text, variants } from '../text';
import { kernel } from './kernel';
import { plainBed } from './shared/bed';
import { mod } from './shared/draw-kit';
import { C } from './shared/mid-props';
import type { LayerArt } from './types';

const PROPS: EntityDef[] = [
  ent(
    'km-pagecache',
    [[24, 22]],
    (p) => {
      // the page cache: shelves of identical 4 KB folios, with a gap where one is being read in
      for (const x of [0, 22]) p.r(x, 0, 2, 22, C.d);
      for (let s = 0; s < 3; s++) {
        const y = 6 + s * 7;
        p.r(0, y, 24, 1, C.l);
        for (let k = 0; k < 5; k++)
          if (!(s === 1 && k === 2)) {
            p.r(3 + k * 4, y - 5, 3, 5, C.c);
            p.r(3 + k * 4, y - 5, 3, 1, C.C);
          }
      }
    },
    {
      anim: (p, _w, _h, _v, t) => {
        const h = mod(Math.floor(t * 2), 6);
        if (h) p.r(11, 13 - h, 3, h, C.C);
      },
    },
  ),
  ent('km-readahead', [[18, 20]], (p) => {
    // page_cache_sync_ra: a hopper that scoops the next few pages before anyone asks
    p.r(0, 0, 18, 3, C.l);
    p.r(0, 0, 18, 1, C.W);
    p.r(2, 3, 14, 3, C.d);
    p.r(4, 6, 10, 3, C.d);
    p.r(6, 9, 6, 3, C.d);
    for (let k = 0; k < 4; k++) p.r(2 + k * 4, 1, 3, 2, C.c);
    p.r(7, 12, 4, 4, C.l);
    p.r(2, 16, 14, 4, C.d);
    p.r(2, 16, 14, 1, C.l);
  }),
  ent('km-reclaim', [[22, 15]], (p) => {
    // kswapd: a sweeper cart with two bins, active and inactive
    p.r(1, 3, 9, 8, C.g);
    p.r(1, 3, 9, 1, C.G);
    p.r(11, 3, 9, 8, C.d);
    p.r(11, 3, 9, 1, C.l);
    p.r(0, 11, 21, 1, C.l);
    p.r(20, 0, 1, 11, C.l);
    p.r(18, 0, 4, 1, C.l);
    p.disc(4, 13, 2, C.k);
    p.disc(16, 13, 2, C.k);
  }),
  ent('km-writeback', [[18, 14]], (p) => {
    // dirty pages waiting for writeback: a laundry basket of folios with a flag up
    p.r(1, 5, 16, 9, C.n);
    for (let k = 0; k < 4; k++) p.r(2 + k * 4, 6, 2, 7, C.Y);
    p.r(1, 5, 16, 1, C.Y);
    p.r(3, 2, 4, 4, C.l);
    p.r(8, 1, 4, 5, C.l);
    p.r(12, 3, 3, 3, C.l);
    p.r(14, 0, 1, 5, C.d);
    p.r(15, 0, 3, 2, C.r);
  }),
];

const ANCHORS: EntityDef[] = [
  ent('km-swaptank', [[44, 46]], (p) => {
    // swap: a big riveted tank on legs, a sight glass showing how full it is, a pressure gauge, and the pipe that
    // pages leave the page cache by
    p.r(6, 4, 30, 34, C.d);
    p.r(6, 4, 2, 34, C.l);
    p.r(10, 1, 22, 3, C.d);
    p.r(10, 1, 22, 1, C.l);
    p.r(6, 37, 30, 1, C.k);
    for (const y of [6, 20, 34]) {
      p.r(8, y, 28, 1, C.k);
      for (let x = 10; x < 36; x += 5) p.p(x, y + 1, C.l);
    }
    // sight glass, two-thirds full
    p.r(12, 9, 6, 24, C.k);
    p.r(13, 17, 4, 16, C.c);
    p.r(13, 17, 4, 1, C.C);
    for (let y = 11; y < 32; y += 5) p.p(18, y, C.l);
    // pressure gauge
    p.disc(28, 13, 5, C.l);
    p.disc(28, 13, 4, C.W);
    p.l(28, 13, 31, 11, C.r);
    p.p(28, 13, C.k);
    // the inlet pipe and its valve
    p.r(36, 24, 8, 4, C.d);
    p.r(36, 24, 8, 1, C.l);
    p.r(38, 20, 4, 3, C.r);
    p.r(39, 23, 2, 1, C.d);
    // legs
    for (const x of [8, 32]) p.r(x, 38, 3, 8, C.d);
    p.r(4, 45, 36, 1, C.d);
  }),
];

export const kernelMm: LayerArt = {
  ...kernel,
  wiki: 'https://en.wikipedia.org/wiki/Memory_management_(operating_systems)',
  blurb: text('layers.kernel-mm.blurb'),
  topicTags: ['os', 'hardware'],
  library: {
    own: PROPS,
    anchors: ANCHORS,
    // Kernel's memory props (A1's table), and the TLB rolodex the sheet filed under VFS by mistake.
    borrow: { from: 'kernel', prefix: 'km', upTo: 20, pick: ['kr-pagetable', 'kr-buddyblocks', 'kr-slabtray', 'kr-rationbox', 'kr-numabridge', 'kr-rolodex'] },
    density: 4.4,
    anchorCount: 1,
    far: 0.4,
  },
  critters: { ...kernel.critters, exitLabels: variants('layers.kernel-mm.exit') },
  sound: {
    ...kernel.sound,
    drones: plainBed('G2', 7),
    // A low thud, then a riffle of pages.
    cross: (k, t) => {
      k.thud(t, 98, 49, 0.25, 0.4);
      for (let i = 0; i < 14; i++) k.noiseBurst({ at: t + 0.02 + i * 0.022, dur: 0.018, type: 'bandpass', filterHz: 3500, q: 3, gain: 0.12 });
    },
  },
};
