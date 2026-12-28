import { clamp } from '../core/math';
import { TIERS, TIER_IDS, type TierId } from '../core/tiers';

/**
 * Layout of the tier reveal, as pure maths (CSS pixels, no DOM), so it can be unit-tested
 * for overlaps at any viewport. The HUD applies exactly these numbers.
 *
 * Top to bottom: the tier's name (just above the cursor),
 * the cursor's bracket mark, the details (answer and line, just below it), and the console card at the bottom.
 * Text that wouldn't fit between its neighbours steps its font size down rather than overlap.
 */

export interface Box {
  top: number;
  bottom: number;
}

/** Glyph advance estimates (em), on the generous side, and the line heights set in style.css. */
export const DISPLAY_ADVANCE = 0.72;
export const BODY_ADVANCE = 0.46;
export const NAME_LINE = 1.05;
export const BODY_LINE = 1.15;

/** How small (a share of its full size) the tier name may shrink to stay on one line before it wraps instead. */
export const ONE_LINE_FLOOR = 0.7;
/** Viewport width (CSS px) from which the reveal counts as a desktop (the console's own breakpoint). */
export const DESKTOP_MIN = 760;

/** Gaps, in CSS px. */
export const MARK_GAP = 8;
export const BAND_GAP = 6;
/** The header chips' bottom edge. */
export const CHIPS_BOTTOM = 44;
/** Side margins of the text columns (style.css), and the debug rail's extra right margin on narrow screens. */
export const SIDE = 16;
export const RAIL_RESERVE = 48;

/** Height the console card can take while a reveal is up (prompt line replaced by the button), by viewport width. */
export function consoleBetweenHeight(vw: number): number {
  return vw < DESKTOP_MIN ? 190 : 175;
}


/** Lines a text wraps to at a font size and column width (word wrap rounds up, so add a little slack). */
export function lineCount(text: string, fontPx: number, advanceEm: number, width: number): number {
  if (!text) return 0;
  const perLine = Math.max(1, Math.floor(width / (fontPx * advanceEm)));
  const words = text.split(/\s+/);
  let lines = 1;
  let used = 0;
  for (const w of words) {
    const len = w.length;
    if (used === 0) used = len;
    else if (used + 1 + len <= perLine) used += 1 + len;
    else {
      lines++;
      used = len;
    }
    // A word longer than the line breaks anywhere (overflow-wrap: anywhere).
    while (used > perLine) {
      lines++;
      used -= perLine;
    }
  }
  return lines;
}

export interface RevealText {
  name: string;
  answer: string;
  line: string;
  /** Timeouts are lower-key: a smaller name. */
  lowKey?: boolean;
}

export interface RevealLayout {
  name: Box;
  mark: Box;
  body: Box;
  console: Box;
  namePx: number;
  answerPx: number;
  linePx: number;
}

export function columnWidth(vw: number, railed: boolean): number {
  return Math.min(640, vw - SIDE * 2 - (railed && vw <= 900 ? RAIL_RESERVE : 0));
}

/**
 * The reveal around a cursor mark (from cursor-geom, in CSS px). The name stays below the header chips (layer names
 * live in the world); the details stay above the console card.
 */
export function revealLayout(vw: number, vh: number, mark: Box, t: RevealText, railed = false): RevealLayout {
  const w = columnWidth(vw, railed);
  const consoleBox = { top: vh - 16 - consoleBetweenHeight(vw), bottom: vh - 16 };

  // The name grows upward from just above the mark; step it down until it clears the header chips.
  const nameMax = t.lowKey ? clamp(vw * 0.05, 20, 30) : clamp(vw * 0.07, 26, 52);
  const nameBottom = mark.top - MARK_GAP;
  const nameHeight = (px: number) => lineCount(t.name, px, DISPLAY_ADVANCE, w) * px * NAME_LINE;
  // On a desktop, a name that would wrap first shrinks, down to ONE_LINE_FLOOR of its size, to stay on one line; past
  // that it wraps. Phones keep their (already small) size and wrap.
  let namePx = nameMax;
  if (vw >= DESKTOP_MIN) {
    const floor = Math.max(16, nameMax * ONE_LINE_FLOOR);
    while (namePx - 2 >= floor && lineCount(t.name, namePx, DISPLAY_ADVANCE, w) > 1) namePx -= 2;
    if (lineCount(t.name, namePx, DISPLAY_ADVANCE, w) > 1) namePx = nameMax;
  }
  while (namePx > 16 && nameBottom - nameHeight(namePx) < CHIPS_BOTTOM + BAND_GAP) namePx -= 2;
  const name = { top: nameBottom - nameHeight(namePx), bottom: nameBottom };

  // The details hang down from just below the mark; step them down until they clear the console card.
  const bodyTop = mark.bottom + MARK_GAP;
  let answerPx = clamp(vw * 0.05, 22, 30);
  let linePx = clamp(vw * 0.04, 18, 22);
  const bodyHeight = () =>
    lineCount(t.answer, answerPx, BODY_ADVANCE, w) * answerPx * BODY_LINE + (t.line ? 2 + lineCount(t.line, linePx, BODY_ADVANCE, w) * linePx * BODY_LINE : 0);
  while (answerPx > 16 && bodyTop + bodyHeight() > consoleBox.top - BAND_GAP) {
    answerPx -= 2;
    linePx = Math.max(15, linePx - 2);
  }
  const body = { top: bodyTop, bottom: bodyTop + bodyHeight() };
  return { name, mark, body, console: consoleBox, namePx, answerPx, linePx };
}

/** The line's rows: how far apart they like to be, and the closest at which their names can still be read. */
const LINE_GAP = 26;
const LINE_GAP_MIN = 18;
/** The closest two beads may come where there is no room for names (a phone on its side). */
const BEAD_GAP_MIN = 9;
/** Below the last bead the rope hangs loose: this much of it (less, down to LINE_TAIL_MIN, before names go), and then the tier's name after a gap. */
export const LINE_TAIL = 44;
export const LINE_TAIL_MIN = 20;
const LINE_NAME_GAP = 10;
/** The shortest rope worth hanging. */
const ROPE_MIN = 30;
/** Rarer tiers keep within this of each other, however much room there is below. */
const REST_GAP = 28;

export interface LineRow {
  tier: TierId;
  y: number;
}

export interface LineLayout {
  /** The rope, from the round scores to its loose end above the tier's name. Undefined: no room for one. */
  rope: Box | undefined;
  /** From here down the rope is loose: nothing is tied to it. */
  looseFrom: number;
  /** The rarities the answer beat, commonest first, each a bead on the rope. */
  beaten: LineRow[];
  /** Whether those beads have room for their names. */
  named: boolean;
  /** The rarer ones left, under the details; empty where they don't fit. */
  rarer: LineRow[];
}

/**
 * The line that hangs from the day's scores through the rarities an answer beat, down to its own name (CSS px). A
 * bead sits as deep as its tier's frames are of the answer's, but never closer to the next than its name needs.
 * `top` is where the rope starts, `nameTop` the top of the tier's name, `bodyBottom` the end of the details and
 * `floor` the console's top. `rowsTop` is where the first name may stand, when something lies beside the rope's top.
 */
export function lineLayout(tier: TierId, top: number, nameTop: number, bodyBottom: number, floor: number, rowsTop = top): LineLayout {
  const at = TIER_IDS.indexOf(tier);
  const end = nameTop - LINE_NAME_GAP;
  const first = rowsTop + 14;
  const lastBead = end - clamp(end - first - (at - 1) * LINE_GAP_MIN, LINE_TAIL_MIN, LINE_TAIL);
  const room = lastBead - first;

  const below = TIER_IDS.slice(at + 1);
  const restTop = bodyBottom + 10;
  const restGap = below.length ? Math.min(REST_GAP, (floor - 12 - restTop) / below.length) : 0;
  const rarer = restGap >= LINE_GAP_MIN ? below.map((t, k) => ({ tier: t, y: Math.round(restTop + restGap * (k + 1)) })) : [];

  if (end - top < ROPE_MIN) return { rope: undefined, looseFrom: top, beaten: [], named: false, rarer };
  const rope = { top, bottom: end };
  if (at === 0) return { rope, looseFrom: top, beaten: [], named: false, rarer };

  const gapFor = (g: number) => (at > 1 ? Math.min(g, room / (at - 1)) : g);
  const gap = gapFor(LINE_GAP);
  if (room < 0 || gap < BEAD_GAP_MIN) return { rope, looseFrom: top, beaten: [], named: false, rarer };
  const perFrame = (end - top) / TIERS[tier].frames;
  const ys: number[] = [];
  for (let i = 0; i < at; i++) ys.push(Math.max(top + TIERS[TIER_IDS[i]!].frames * perFrame, i === 0 ? first : ys[i - 1]! + gap));
  for (let i = at - 1, max = lastBead; i >= 0; i--, max -= gap) ys[i] = Math.min(ys[i]!, max);
  const beaten = ys.map((y, i) => ({ tier: TIER_IDS[i]!, y: Math.round(y) }));
  return { rope, looseFrom: beaten.at(-1)!.y, beaten, named: gap >= LINE_GAP_MIN, rarer };
}

export const overlaps = (a: Box, b: Box) => a.top < b.bottom && b.top < a.bottom;
