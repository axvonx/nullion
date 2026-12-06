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
const ICE: RGB[] = [[2, 6, 16], [16, 44, 86], [60, 130, 200], [186, 230, 255]];
const SODIUM: RGB[] = [[12, 9, 0], [84, 66, 6], [196, 160, 32], [255, 240, 150]];
const TEAL: RGB[] = [[0, 12, 12], [6, 62, 60], [28, 156, 142], [160, 252, 236]];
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
const INV_255 = 1 / 255;

/**
 * Quantize one row of RGBA pixels in place.
 * `dither` adds an ordered-dither offset before snapping, which keeps gradients readable at 2–5 colors.
 */
export function quantizeRow(px: Uint8ClampedArray, rowStart: number, width: number, y: number, mode: PaletteMode, dither: boolean) {
  if (mode === 'full') return;
  const bRow = (y & 3) * 4;

  if (mode === 'rgb6' || mode === 'rgb4') {
    const lut = mode === 'rgb6' ? RGB6_LUT : RGB4_LUT;
    if (dither) {
      for (let x = 0; x < width; x++) {
        const i = rowStart + (x << 2);
        const off = (bRow + (x & 3)) << 8;
        px[i] = lut[off | px[i]!]!;
        px[i + 1] = lut[off | px[i + 1]!]!;
        px[i + 2] = lut[off | px[i + 2]!]!;
      }
    } else {
      const off = 16 << 8;
      for (let x = 0; x < width; x++) {
        const i = rowStart + (x << 2);
        px[i] = lut[off | px[i]!]!;
        px[i + 1] = lut[off | px[i + 1]!]!;
        px[i + 2] = lut[off | px[i + 2]!]!;
      }
    }
    return;
  }

  if (mode === 'cga16' || mode === 'cga4' || mode === 'wafer') {
    const spec = INDEXED_PALS[mode];
    const lut = ensureIndexedLut(spec);
    const flat = spec.flat;
    const spread = spec.spread;
    for (let x = 0; x < width; x++) {
      const i = rowStart + (x << 2);
      const bOff = dither ? BAYER4[bRow + (x & 3)]! * spread : 0;
      let r = px[i]! + bOff;
      let g = px[i + 1]! + bOff;
      let b = px[i + 2]! + bOff;
      if (r < 0) r = 0;
      else if (r > 255) r = 255;
      if (g < 0) g = 0;
      else if (g > 255) g = 255;
      if (b < 0) b = 0;
      else if (b > 255) b = 255;
      const idx = lut[((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3)]! * 3;
      px[i] = flat[idx]!;
      px[i + 1] = flat[idx + 1]!;
      px[i + 2] = flat[idx + 2]!;
    }
    return;
  }

  const rampSpec = RAMP_MAP[mode];
  const { flat, lums, len, maxIdx, invSpan } = rampSpec;
  for (let x = 0; x < width; x++) {
    const i = rowStart + (x << 2);
    const lum = (0.3 * px[i]! + 0.59 * px[i + 1]! + 0.11 * px[i + 2]!) * INV_255;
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
    let idx: number;
    if (match >= 0) {
      idx = match;
    } else {
      const bias = dither ? BAYER4[bRow + (x & 3)]! : 0;
      idx = Math.round((lum + bias * invSpan) * maxIdx);
      if (idx < 0) idx = 0;
      else if (idx > maxIdx) idx = maxIdx;
    }
    const off = idx * 3;
    px[i] = flat[off]!;
    px[i + 1] = flat[off + 1]!;
    px[i + 2] = flat[off + 2]!;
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
