import { blocks, sheet } from './canvas';
import { hashPair } from '#src/math/hash';
import { AMBER, NIGHT_1 } from '#src/palette';

/** One room as the house shows it: its colour, and its picture once that has loaded. */
export interface RoomView {
  readonly tint: string;
  readonly picture: HTMLCanvasElement | undefined;
}

/** The little house on its own lump of rock, a window for each room. In art pixels, drawn round `cx`, hanging from its top. */
export interface LittleHouse {
  readonly c: HTMLCanvasElement;
  readonly cx: number;
  readonly h: number;
  /** What is seen of each room's window, `x` from the middle; no height if it is up in the roof. */
  readonly windows: readonly { x: number; y: number; w: number; h: number }[];
}

const OUTLINE = NIGHT_1;
/** The row its walls start at, and from one pair of windows to the next. */
const TOP = 15;
const STEP = 7;
/** How far its storeys can go up into its roof: all of them, so that only the roof and the rock are left. */
export const littleFold = (rooms: number) => Math.ceil(rooms / 2) * STEP;
/** How tall it is with this many rooms, whole. */
export const littleHeight = (rooms: number) => TOP + 2 + littleFold(rooms) + 9;

/**
 * `ground`: the first room under the grass (as many as there are rooms if none is). `up`: how many of its rows have gone
 * up into the roof, from none to `littleFold`.
 */
export function littleHouse(rooms: readonly RoomView[], ground: number, up = 0): LittleHouse {
  const N = rooms.length;
  const paneH = 5;
  const step = STEP;
  const paneW = 10;
  const rows = Math.ceil(N / 2);
  const top = TOP;
  const cx = 24;
  const h = littleHeight(N) - up;
  const grass = Math.max(top, top + Math.ceil(ground / 2) * step - up) + 1;
  const [c, g] = sheet(48, h + 6);
  const r = blocks(g);
  // the rock first: it narrows to a point, chipped at the edge
  for (let y = grass; y < h; y++) {
    const f = (y - grass) / (h - grass);
    const least = y < top + rows * step + 1 - up ? 14 : 0;
    const row = y + up; // its stones go with it
    const w = Math.max(least, Math.round(20 * Math.pow(1 - f, 0.42) + (hashPair(row >> 1, 3) - 0.5) * 3));
    r(cx - w - 1, y, w * 2 + 2, 1, OUTLINE);
    for (let x = -w; x < w; x++) {
      const u = hashPair((x + 40) >> 1, (row + ((x + 40) % 5)) >> 2);
      r(cx + x, y, 1, 1, x < -w + 2 ? '#6b5560' : x > w - 3 ? '#221a24' : u > 0.75 ? '#574550' : u < 0.25 ? '#2e2430' : '#40323d');
    }
  }
  for (let x = -20; x < 20; x++) {
    const tall = hashPair(x + 50, 5) > 0.6 ? 2 : 1;
    r(cx + x, grass - tall + 1, 1, tall + 1, hashPair(x + 50, 6) > 0.5 ? '#6f8a42' : '#4f6634');
  }
  r(cx - 21, grass, 1, 2, OUTLINE);
  r(cx + 20, grass, 1, 2, OUTLINE);
  // the walls
  const wallH = grass - top + 2;
  r(cx - 15, top - 2, 30, wallH, OUTLINE);
  r(cx - 14, top - 2, 28, wallH, '#8d6340');
  r(cx - 14, top - 2, 1, wallH, '#c79a62');
  r(cx + 13, top - 2, 1, wallH, '#5a3a28');
  // the stair, then a window for each room: its own colour over a very small picture of it
  g.save();
  g.beginPath();
  g.rect(0, top, c.width, h);
  g.clip();
  r(cx - 2, top + 2 - up, 4, rows * step - 1, OUTLINE);
  for (let y = top + 3; y < top + rows * step; y += 2) r(cx - 1 + ((y >> 1) % 2), y - up, 2, 1, '#8d704e');
  const windows = rooms.map(({ tint, picture }, i) => {
    const x = i % 2 ? cx + 2 : cx - paneW - 2;
    const y = top + 2 + (i >> 1) * step - up;
    r(x - 1, y - 1, paneW + 2, paneH + 2, OUTLINE);
    r(x, y, paneW, paneH, tint);
    if (picture) {
      g.imageSmoothingEnabled = true;
      g.globalAlpha = 0.45;
      g.drawImage(picture, x, y, paneW, paneH);
      g.globalAlpha = 1;
      g.imageSmoothingEnabled = false;
    }
    r(x, y, paneW, 1, '#ffffff66');
    const seen = Math.max(y, top + 1); // the eaves cover the rest
    return { x: x - cx, y: seen, w: paneW, h: Math.max(0, y + paneH - seen) };
  });
  g.restore();
  // the chimney and the roof
  r(cx + 8, 0, 6, 10, OUTLINE);
  r(cx + 9, 1, 4, 9, '#a5604a');
  r(cx + 9, 1, 4, 1, '#d8a088');
  r(cx + 12, 2, 1, 8, '#6f3a32');
  for (let y = 0; y < 13; y++) {
    const w = 2 + Math.round(y * 1.35);
    const row = (y / 3) | 0;
    r(cx - w - 1, 1 + y, w * 2 + 2, 1, OUTLINE);
    for (let x = -w; x < w; x++) {
      const along = x + 60 + (row % 2) * 2;
      const u = hashPair(Math.floor(along / 4), row);
      r(cx + x, 1 + y, 1, 1, y % 3 === 2 ? '#4a2a2a' : along % 4 === 3 ? '#5e3834' : x < 0 ? (u > 0.6 ? '#b4704e' : '#9a5c44') : u > 0.6 ? '#86503e' : '#744236');
    }
    r(cx - w, 1 + y, 1, 1, '#e0b070');
  }
  r(cx - 20, 13, 40, 3, OUTLINE);
  r(cx - 19, 13, 38, 1, '#e0b070');
  r(cx - 19, 14, 38, 1, '#9f6f42');
  r(cx - 2, 7, 4, 4, '#4a2a2a');
  r(cx - 1, 7, 2, 3, '#ffd070');
  r(cx - 1, 7, 2, 1, '#fff0b0');
  return { c, cx, h, windows };
}

/** The same picture with an amber edge. */
export function amberEdge(c: HTMLCanvasElement): HTMLCanvasElement {
  const [shape, q] = sheet(c.width, c.height);
  q.drawImage(c, 0, 0);
  q.globalCompositeOperation = 'source-in';
  q.fillStyle = AMBER;
  q.fillRect(0, 0, c.width, c.height);
  const [out, g] = sheet(c.width, c.height);
  for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) g.drawImage(shape, x, y);
  g.drawImage(c, 0, 0);
  return out;
}
