import { enforce } from '../core/enforce';

/** Color depth drops (or shifts into physical/hardware false-color masks) as you descend. */
export type PaletteMode =
  | 'full'
  | 'rgb6'
  | 'rgb4'
  | 'cga16'
  | 'cga4'
  | 'green'
  | 'gray'
  | 'onebit'
  | 'amber'
  | 'ice'
  | 'sodium'
  | 'teal'
  | 'sepia'
  | 'blueprint'
  | 'wafer'
  | 'euv'
  | 'abyss'
  | 'rose';

type RGB = readonly [number, number, number];

const CGA16: RGB[] = [
  [0, 0, 0], [0, 0, 170], [0, 170, 0], [0, 170, 170], [170, 0, 0], [170, 0, 170], [170, 85, 0], [170, 170, 170],
  [85, 85, 85], [85, 85, 255], [85, 255, 85], [85, 255, 255], [255, 85, 85], [255, 85, 255], [255, 255, 85], [255, 255, 255],
];
const CGA4: RGB[] = [[0, 0, 0], [85, 255, 255], [255, 85, 255], [255, 255, 255]];
const GREEN: RGB[] = [[2, 14, 6], [10, 70, 30], [30, 160, 70], [140, 255, 160]];
const GRAY: RGB[] = [[12, 12, 12], [70, 70, 70], [130, 130, 130], [190, 190, 190], [240, 240, 240]];
const ONEBIT: RGB[] = [[4, 4, 6], [232, 238, 255]];
/** Uncanny miniature amber-phosphor CRT for ME / MINIX 3. */
const AMBER: RGB[] = [[10, 5, 0], [88, 44, 4], [196, 114, 16], [255, 208, 96]];
/** Blue-white phosphor (P7-like) for Ring −1, so it reads apart from Firmware's green (docs/art-style.md S5). */
const ICE: RGB[] = [[2, 6, 16], [16, 44, 86], [60, 130, 200], [186, 230, 255]];
/** Warm yellow phosphor for VMM, and teal phosphor for EPT: Endless reads green, sodium, ice, teal (S5). */
const SODIUM: RGB[] = [[12, 9, 0], [84, 66, 6], [196, 160, 32], [255, 240, 150]];
const TEAL: RGB[] = [[0, 12, 12], [6, 62, 60], [28, 156, 142], [160, 252, 236]];
/** Sepia for SMRAM: a still photograph, Ring −2's grey warmed so the two don't match (S5). */
const SEPIA: RGB[] = [[12, 10, 6], [72, 60, 46], [134, 114, 90], [194, 176, 150], [240, 230, 210]];
/** Crisp cyan/white blueprint schematic for Microarchitecture & RTL. */
const BLUEPRINT: RGB[] = [[4, 12, 24], [18, 56, 102], [58, 178, 230], [228, 248, 255]];
/** 4-color semiconductor lithography wafer masks (substrate, teal diffusion, violet poly, copper metal, white via). */
const WAFER: RGB[] = [[8, 6, 14], [36, 152, 156], [148, 72, 212], [232, 132, 56], [248, 246, 240]];
/** 13.5nm EUV photolithography deep-violet + stark white. */
const EUV: RGB[] = [[8, 4, 18], [58, 24, 118], [142, 78, 232], [244, 236, 255]];
/** Abyssal indigo & pale cyan quantum/Landauer dark-field. */
const ABYSS: RGB[] = [[3, 4, 10], [16, 28, 64], [76, 168, 214], [230, 248, 255]];
/** Mask-ROM rose for Microcode, between ME/MINIX amber and Microarchitecture blueprint (docs/art-style.md S5). */
const ROSE: RGB[] = [[14, 4, 12], [78, 20, 64], [170, 64, 140], [250, 196, 236]];

const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);

function nearestIndex(pal: RGB[], r: number, g: number, b: number): number {
  let best = 0;
  let bd = Infinity;
  for (let i = 0; i < pal.length; i++) {
    const c = pal[i]!;
    const dr = c[0] - r;
    const dg = c[1] - g;
    const db = c[2] - b;
    const d = dr * dr * 3 + dg * dg * 4 + db * db * 2;
    if (d < bd) {
      bd = d;
      best = i;
    }
  }
  return best;
}

/** Exact 17×256 LUTs for rgb6 (steps=5) and rgb4 (steps=3): slots 0..15 are BAYER4, slot 16 is undithered (bias=0). */
function buildRgbLut(steps: number): Uint8Array {
  const lut = new Uint8Array(17 * 256);
  const scale = 255 / steps;
  for (let bi = 0; bi < 17; bi++) {
    const bias = bi < 16 ? BAYER4[bi]! : 0;
    const off = bi << 8;
    for (let v = 0; v < 256; v++) {
      const t = v / 255 + bias / steps;
      const clamped = t < 0 ? 0 : t > 1 ? 1 : t;
      lut[off | v] = Math.round(clamped * steps) * scale;
    }
  }
  return lut;
}

const RGB6_LUT = buildRgbLut(5);
const RGB4_LUT = buildRgbLut(3);

/**
 * Lazy 5-bit-per-channel RGB LUT (32×32×32 = 32 KB) mapping quantized (r, g, b) to palette indices for nearest-color
 * palettes (cga16, cga4, wafer). Replaces a 4–16 color Euclidean distance loop per pixel with one typed-array lookup.
 */
interface IndexedPalette {
  pal: RGB[];
  flat: Uint8Array;
  spread: number;
  lut: Uint8Array | null;
}

function makeIndexed(pal: RGB[], spread: number): IndexedPalette {
  const flat = new Uint8Array(pal.length * 3);
  for (let i = 0; i < pal.length; i++) {
    flat[i * 3] = pal[i]![0];
    flat[i * 3 + 1] = pal[i]![1];
    flat[i * 3 + 2] = pal[i]![2];
  }
  return { pal, flat, spread, lut: null };
}

const INDEXED_PALS: Record<'cga16' | 'cga4' | 'wafer', IndexedPalette> = {
  cga16: makeIndexed(CGA16, 80),
  cga4: makeIndexed(CGA4, 120),
  wafer: makeIndexed(WAFER, 90),
};

function ensureIndexedLut(spec: IndexedPalette): Uint8Array {
  if (spec.lut) return spec.lut;
  const lut = new Uint8Array(32768);
  for (let r = 0; r < 32; r++) {
    const rr = (r << 3) | 4;
    for (let g = 0; g < 32; g++) {
      const gg = (g << 3) | 4;
      const base = (r << 10) | (g << 5);
      for (let b = 0; b < 32; b++) {
        lut[base | b] = nearestIndex(spec.pal, rr, gg, (b << 3) | 4);
      }
    }
  }
  spec.lut = lut;
  return lut;
}

/** Precomputed flat data for luminance-ramp palettes (zero Map lookups and zero per-pixel allocations). */
interface RampPalette {
  flat: Uint8Array;
  lums: Float64Array;
  len: number;
  maxIdx: number;
  invSpan: number;
}

function makeRamp(pal: RGB[]): RampPalette {
  const len = pal.length;
  const flat = new Uint8Array(len * 3);
  const lums = new Float64Array(len);
  for (let i = 0; i < len; i++) {
    const c = pal[i]!;
    flat[i * 3] = c[0];
    flat[i * 3 + 1] = c[1];
    flat[i * 3 + 2] = c[2];
    lums[i] = (0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]) / 255;
  }
  return { flat, lums, len, maxIdx: len - 1, invSpan: 1 / (len - 1) };
}

const RAMP_MAP = {
  green: makeRamp(GREEN),
  gray: makeRamp(GRAY),
  onebit: makeRamp(ONEBIT),
  amber: makeRamp(AMBER),
  ice: makeRamp(ICE),
  sodium: makeRamp(SODIUM),
  teal: makeRamp(TEAL),
  sepia: makeRamp(SEPIA),
  blueprint: makeRamp(BLUEPRINT),
  euv: makeRamp(EUV),
  abyss: makeRamp(ABYSS),
  rose: makeRamp(ROSE),
} as const;

const EXACT_LUM_EPS = 1.5 / 255;

// The kernel reads and writes whole pixels through a Uint32Array view, which assumes little-endian RGBA bytes
// (every browser platform we target). A big-endian host would scramble every quantized frame: refuse it loudly.
enforce(new Uint8Array(new Uint32Array([1]).buffer)[0] === 1, 'palettes: quantize assumes a little-endian host');

/** Pack an RGB triple as a little-endian RGBA word with zero alpha (the pixel's own alpha is OR-ed back in). */
const pack = (r: number, g: number, b: number) => ((b << 16) | (g << 8) | r) >>> 0;

/** The last buffer quantized, viewed as words: one view per frame's ImageData instead of one per row. */
let viewBuf: ArrayBufferLike | undefined;
let viewOff = -1;
let viewU32: Uint32Array<ArrayBufferLike> = new Uint32Array(0);
function wordsOf(px: Uint8ClampedArray): Uint32Array {
  if (px.buffer !== viewBuf || px.byteOffset !== viewOff || viewU32.length !== px.length >> 2) {
    enforce(px.byteOffset % 4 === 0 && px.length % 4 === 0, 'palettes: quantize needs whole, word-aligned RGBA pixels');
    viewBuf = px.buffer;
    viewOff = px.byteOffset;
    viewU32 = new Uint32Array(px.buffer, px.byteOffset, px.length >> 2);
  }
  return viewU32;
}

/** Slot 0..15 is the Bayer cell (row & 3) * 4 + (x & 3); slot 16 is undithered. */
const NO_DITHER = 16;

/**
 * Per indexed palette: for each slot, a channel table v -> clamp(v + bias * spread) >> 3 (the 5-bit LUT coordinate),
 * so the per-pixel bias, clamps and shifts of the nearest-colour lookup become three table reads.
 */
interface IndexedFast {
  chan: Uint8Array;
  lut: Uint8Array;
  words: Uint32Array;
}
const indexedFast = new Map<IndexedPalette, IndexedFast>();
function fastIndexed(spec: IndexedPalette): IndexedFast {
  let f = indexedFast.get(spec);
  if (f) return f;
  const chan = new Uint8Array(17 * 256);
  for (let slot = 0; slot < 17; slot++) {
    const bOff = slot < 16 ? BAYER4[slot]! * spec.spread : 0;
    for (let v = 0; v < 256; v++) {
      let c = v + bOff;
      if (c < 0) c = 0;
      else if (c > 255) c = 255;
      chan[(slot << 8) | v] = c >> 3;
    }
  }
  const words = new Uint32Array(spec.pal.length);
  spec.pal.forEach((c, i) => (words[i] = pack(c[0], c[1], c[2])));
  f = { chan, lut: ensureIndexedLut(spec), words };
  indexedFast.set(spec, f);
  return f;
}

/**
 * Per ramp palette: the level for every (slot, luminance), where luminance is the exact integer 30r + 59g + 11b
 * (0..25500, i.e. 100 × 255 × the float luma the ramp is defined on). 17 × 25501 bytes, built on first use.
 */
const LUM_KEYS = 25501;
interface RampFast {
  level: Uint8Array;
  words: Uint32Array;
}
const rampFast = new Map<RampPalette, RampFast>();
function fastRamp(spec: RampPalette): RampFast {
  let f = rampFast.get(spec);
  if (f) return f;
  const { lums, len, maxIdx, invSpan } = spec;
  const level = new Uint8Array(17 * LUM_KEYS);
  for (let q = 0; q < LUM_KEYS; q++) {
    const lum = q / 25500;
    // A pixel already on one of the ramp's levels stays put: the levels aren't evenly spaced, so without this
    // the dither bias would speckle solid fills (e.g. near-black backgrounds) into a dot grid.
    let match = -1;
    for (let k = 0; k < len; k++) {
      const diff = lums[k]! - lum;
      if (diff > -EXACT_LUM_EPS && diff < EXACT_LUM_EPS) {
        match = k;
        break;
      }
    }
    for (let slot = 0; slot < 17; slot++) {
      let idx = match;
      if (idx < 0) {
        const bias = slot < 16 ? BAYER4[slot]! : 0;
        idx = Math.round((lum + bias * invSpan) * maxIdx);
        if (idx < 0) idx = 0;
        else if (idx > maxIdx) idx = maxIdx;
      }
      level[slot * LUM_KEYS + q] = idx;
    }
  }
  const words = new Uint32Array(len);
  for (let i = 0; i < len; i++) words[i] = pack(spec.flat[i * 3]!, spec.flat[i * 3 + 1]!, spec.flat[i * 3 + 2]!);
  f = { level, words };
  rampFast.set(spec, f);
  return f;
}

/**
 * Build a palette's lookup tables now (1–2 ms; otherwise the first frame that shows the palette pays for them).
 * Returns whether there was anything to build, so a caller can spread the work one palette per frame.
 */
export function prewarmPalette(mode: PaletteMode): boolean {
  if (mode === 'full' || mode === 'rgb6' || mode === 'rgb4') return false;
  if (mode === 'cga16' || mode === 'cga4' || mode === 'wafer') {
    if (indexedFast.has(INDEXED_PALS[mode])) return false;
    fastIndexed(INDEXED_PALS[mode]);
    return true;
  }
  if (rampFast.has(RAMP_MAP[mode])) return false;
  fastRamp(RAMP_MAP[mode]);
  return true;
}

/**
 * Quantize one row of RGBA pixels in place (alpha is kept).
 * `dither` adds an ordered-dither offset before snapping, which keeps gradients readable at 2–5 colors.
 * This runs on every pixel of every frame below the first layers, so it is all table lookups on whole-pixel words;
 * src/render/palettes.test.ts pins it to the straightforward per-channel version in src/test-support.
 */
export function quantizeRow(px: Uint8ClampedArray, rowStart: number, width: number, y: number, mode: PaletteMode, dither: boolean) {
  if (mode === 'full') return;
  enforce(rowStart % 4 === 0, 'palettes: rowStart must be a pixel boundary');
  const u = wordsOf(px);
  const j0 = rowStart >> 2;
  const j1 = j0 + width;
  const bRow = (y & 3) << 2;

  if (mode === 'rgb6' || mode === 'rgb4') {
    const lut = mode === 'rgb6' ? RGB6_LUT : RGB4_LUT;
    for (let j = j0, x = 0; j < j1; j++, x++) {
      const p = u[j]!;
      const off = (dither ? bRow + (x & 3) : NO_DITHER) << 8;
      u[j] = (p & 0xff000000) | (lut[off | ((p >>> 16) & 255)]! << 16) | (lut[off | ((p >>> 8) & 255)]! << 8) | lut[off | (p & 255)]!;
    }
    return;
  }

  if (mode === 'cga16' || mode === 'cga4' || mode === 'wafer') {
    const { chan, lut, words } = fastIndexed(INDEXED_PALS[mode]);
    for (let j = j0, x = 0; j < j1; j++, x++) {
      const p = u[j]!;
      const off = (dither ? bRow + (x & 3) : NO_DITHER) << 8;
      const key = (chan[off | (p & 255)]! << 10) | (chan[off | ((p >>> 8) & 255)]! << 5) | chan[off | ((p >>> 16) & 255)]!;
      u[j] = (p & 0xff000000) | words[lut[key]!]!;
    }
    return;
  }

  const { level, words } = fastRamp(RAMP_MAP[mode]);
  for (let j = j0, x = 0; j < j1; j++, x++) {
    const p = u[j]!;
    const q = 30 * (p & 255) + 59 * ((p >>> 8) & 255) + 11 * ((p >>> 16) & 255);
    const slot = dither ? bRow + (x & 3) : NO_DITHER;
    u[j] = (p & 0xff000000) | words[level[slot * LUM_KEYS + q]!]!;
  }
}

const snapCache = new Map<string, string>();

/**
 * Snap a solid colour onto a palette's levels (no dither), so art drawn with it stays clean after quantize.
 * Lets one layer borrow another layer's props near a boundary without the borrowed colours turning to dither noise.
 */
export function snapColor(hex: string, mode: PaletteMode): string {
  if (mode === 'full') return hex;
  const key = `${mode}${hex}`;
  const hit = snapCache.get(key);
  if (hit) return hit;
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`snapColor: expected #rrggbb, got ${hex}`);
  const n = parseInt(hex.slice(1), 16);
  const r = n >> 16;
  const g = (n >> 8) & 255;
  const b = n & 255;
  let outR: number, outG: number, outB: number;
  if (mode === 'cga16' || mode === 'cga4' || mode === 'wafer') {
    // Use exact nearest-color match for solid palette snapping (cached per hex).
    const c = INDEXED_PALS[mode].pal[nearestIndex(INDEXED_PALS[mode].pal, r, g, b)]!;
    outR = c[0];
    outG = c[1];
    outB = c[2];
  } else {
    const px = new Uint8ClampedArray([r, g, b, 255]);
    quantizeRow(px, 0, 1, 0, mode, false);
    outR = px[0]!;
    outG = px[1]!;
    outB = px[2]!;
  }
  const out = `#${((outR << 16) | (outG << 8) | outB).toString(16).padStart(6, '0')}`;
  snapCache.set(key, out);
  return out;
}

/** Darkest ink colour for a layer palette (docs/art-style.md rule 3: 1 px silhouette outline). */
export function darkestInk(mode: PaletteMode): string {
  return mode === 'full' ? '#2a3358' : snapColor('#000000', mode);
}
