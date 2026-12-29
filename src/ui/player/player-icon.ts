import { enforce } from '#src/core/enforce';
import type { CursorForm } from '#src/render/cursor-geom';
import { FORM_STYLE } from '#src/render/scene';
import { SPRITES, type Sprite } from '#src/render/sprites';
import { reducedMotion } from '#src/looks';
import './player-icon.css';
import { AMBER, CYAN, MAGENTA, YELLOW } from '#src/palette';

/**
 * The player icon: a small copy of the scene's cursor and its corner-bracket mark, sitting in the top-left dock
 * beside the Card Catalog book. It shows whatever form the scene's cursor has (so the arrow on the title and the
 * day's last form on the end card), breathes with the mark, and replays the scene's morph (white flash, outward
 * bump, six sparkle pixels, 240 ms) when the cursor changes form. Low-time red and the glyph blink are not
 * copied: the icon is chrome, not a second cursor.
 */

/** Canvas size in icon pixels; drawn at 2 CSS px per icon pixel. Big enough for the morph's bump and sparkles. */
export const ICON_W = 28;
export const ICON_H = 30;
const RX = 8;
const RY = 9;
const ARM = 3;
const MORPH_MS = 240;
/** Bracket colour. A future cosmetic slot (owner, 2026-11-29); amber like the scene until then. */
export const DEFAULT_BRACKET = AMBER;

/** Cosmetic hats (debug prototype art). 'k' outline, then one letter per colour in HAT_INK; ' ' is empty. */
export const HATS = {
  santa: ['    kWk', '   kRRk', '  kRRRk', ' kRRRRk', 'kWWWWWk', ' kkkkk '],
  party: ['  Y  ', ' kCk ', ' kPk ', 'kCPCk', 'kPCPk', ' kkk '],
} as const;
export type HatId = keyof typeof HATS;
const HAT_INK: Record<string, string> = { k: '#000000', W: '#ffffff', R: '#e0303a', Y: YELLOW, C: CYAN, P: MAGENTA };

export interface IconState {
  form: CursorForm;
  /** Worn cosmetic, drawn sitting on the glyph's top. */
  hat?: HatId;
  bit: 0 | 1;
  /** 0 or 1: the mark's breathing step. */
  breathe: 0 | 1;
  /** Morph progress in [0, 1), or undefined when not morphing. */
  morph: number | undefined;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface IconLayout {
  sprite: Sprite;
  sx: number;
  sy: number;
  /** Bracket arms in accent colour, and the black edge drawn under them. */
  arms: Rect[];
  edges: Rect[];
  backing: Rect;
  sparkles: { x: number; y: number }[];
  hat?: { rows: readonly string[]; x: number; y: number };
}

function spriteFor(form: CursorForm, bit: 0 | 1): Sprite {
  if (form === 'bit') return bit ? SPRITES.bit1 : SPRITES.bit0;
  return SPRITES[form];
}

/** Where every pixel of the icon goes. Pure; throws if anything would fall off the canvas. */
export function iconLayout(s: IconState): IconLayout {
  const cx = ICON_W / 2;
  const cy = ICON_H / 2;
  const bump = s.morph === undefined ? 0 : Math.round(Math.sin(s.morph * Math.PI));
  const rx = RX + s.breathe + bump;
  const ry = RY + s.breathe + bump;
  const sprite = spriteFor(s.form, s.bit);
  const sx = cx - Math.floor(sprite.w / 2);
  // A short glyph (the underscore) sits at the bottom of the box, as in a text cell and in the scene.
  const sy = s.form === 'underscore' ? cy + RY - sprite.h - 1 : cy - Math.floor(sprite.h / 2);

  const arms: Rect[] = [];
  const edges: Rect[] = [];
  for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
    // Corner pixel of the bracket; arms run inward from it.
    const px = dx < 0 ? cx - rx : cx + rx - 1;
    const py = dy < 0 ? cy - ry : cy + ry - 1;
    const hx = dx < 0 ? px : px - ARM + 1;
    const vy = dy < 0 ? py : py - ARM + 1;
    const h = { x: hx, y: py, w: ARM, h: 1 };
    const v = { x: px, y: vy, w: 1, h: ARM };
    arms.push(h, v);
    edges.push({ x: h.x - 1, y: h.y - 1, w: h.w + 2, h: h.h + 2 }, { x: v.x - 1, y: v.y - 1, w: v.w + 2, h: v.h + 2 });
  }

  const sparkles: { x: number; y: number }[] = [];
  if (s.morph !== undefined) {
    const reach = 1 + Math.round(s.morph * 3);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + 0.35;
      sparkles.push({ x: Math.round(cx + Math.cos(a) * (rx + reach)), y: Math.round(cy + Math.sin(a) * (ry + reach)) });
    }
  }

  let hat: IconLayout['hat'];
  if (s.hat) {
    const rows = HATS[s.hat];
    const top = sprite.rows[0]!;
    const first = top.search(/\S/);
    const last = top.length - 1 - [...top].reverse().join('').search(/\S/);
    const mid = sx + Math.floor((first + last) / 2);
    hat = { rows, x: mid - Math.floor(rows[0]!.length / 2), y: sy - rows.length + 1 };
  }

  const layout: IconLayout = { sprite, sx, sy, arms, edges, backing: { x: cx - rx, y: cy - ry, w: rx * 2, h: ry * 2 }, sparkles, ...(hat ? { hat } : {}) };
  const inside = (x: number, y: number, w = 1, h = 1) => x >= 0 && y >= 0 && x + w <= ICON_W && y + h <= ICON_H;
  enforce(inside(sx, sy, sprite.w, sprite.h), `player icon: ${s.form} sprite falls off the canvas`);
  enforce(sy >= cy - ry + 1 && sy + sprite.h <= cy + ry - 1, `player icon: ${s.form} sprite overlaps its brackets`);
  enforce(edges.every((r) => inside(r.x, r.y, r.w, r.h)), 'player icon: brackets fall off the canvas');
  enforce(sparkles.every((p) => inside(p.x, p.y)), 'player icon: morph sparkles fall off the canvas');
  if (hat) enforce(inside(hat.x, hat.y, hat.rows[0]!.length, hat.rows.length), `player icon: ${s.hat} hat falls off the canvas on ${s.form}`);
  return layout;
}

export function drawPlayerIcon(cx: CanvasRenderingContext2D, s: IconState, bracket = DEFAULT_BRACKET) {
  const l = iconLayout(s);
  cx.clearRect(0, 0, ICON_W, ICON_H);
  cx.fillStyle = 'rgba(0,0,0,0.72)';
  cx.fillRect(l.backing.x, l.backing.y, l.backing.w, l.backing.h);
  const style = FORM_STYLE[s.form];
  const { rows } = l.sprite;
  for (let r = 0; r < rows.length; r++)
    for (let c = 0; c < rows[r]!.length; c++) {
      const ch = rows[r]![c]!;
      if (ch === ' ') continue;
      cx.fillStyle = ch === 'X' ? style.outline : style.fill;
      cx.fillRect(l.sx + c, l.sy + r, 1, 1);
    }
  const accent = s.morph === undefined ? bracket : '#ffffff';
  cx.fillStyle = '#000';
  for (const e of l.edges) cx.fillRect(e.x, e.y, e.w, e.h);
  cx.fillStyle = accent;
  for (const a of l.arms) cx.fillRect(a.x, a.y, a.w, a.h);
  for (const p of l.sparkles) cx.fillRect(p.x, p.y, 1, 1);
  if (l.hat)
    l.hat.rows.forEach((row, r) =>
      [...row].forEach((ch, c) => {
        if (ch === ' ') return;
        const ink = HAT_INK[ch];
        enforce(ink, `player icon: hat colour '${ch}' has no ink`);
        cx.fillStyle = ink;
        cx.fillRect(l.hat!.x + c, l.hat!.y + r, 1, 1);
      }),
    );
}

export type CursorLook = () => { form: CursorForm; morphStart: number; bit: 0 | 1 } | undefined;

export interface Cosmetics {
  hat?: HatId;
  bracket: string;
}

export interface PlayerIconHandle {
  button: HTMLButtonElement;
  /** Unread count on the icon (0 hides it), like the book's badge. */
  setBadge(n: number): void;
  setCosmetics(c: Cosmetics): void;
}

/**
 * Mount the icon at the end of the top-left dock and keep it in step with `look` (the scene's cursor). Redraws only
 * when what it shows changes.
 */
export function mountPlayerIcon(dock: HTMLElement, look: CursorLook): PlayerIconHandle {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'hud-player';
  btn.setAttribute('aria-label', 'You');
  const canvas = document.createElement('canvas');
  canvas.width = ICON_W;
  canvas.height = ICON_H;
  canvas.className = 'hud-player-cv';
  canvas.setAttribute('aria-hidden', 'true');
  const badge = document.createElement('span');
  badge.className = 'hud-catalog-badge hud-player-badge';
  badge.hidden = true;
  btn.append(canvas, badge);
  dock.append(btn);
  const cx = canvas.getContext('2d');
  enforce(cx, 'player icon: no 2d context');

  let cosmetics: Cosmetics = { bracket: DEFAULT_BRACKET };
  let last = '';
  const tick = (now: number) => {
    requestAnimationFrame(tick);
    const cur = look();
    if (cur === undefined) return; // the scene hasn't drawn its first frame yet
    const still = reducedMotion();
    const rel = now - cur.morphStart;
    const morph = !still && rel >= 0 && rel < MORPH_MS ? rel / MORPH_MS : undefined;
    const breathe: 0 | 1 = still ? 0 : Math.sin(now / 420) > 0 ? 1 : 0;
    const s: IconState = {
      form: cur.form,
      bit: cur.bit,
      breathe,
      morph: morph === undefined ? undefined : Math.floor(morph * 8) / 8,
      ...(cosmetics.hat ? { hat: cosmetics.hat } : {}),
    };
    const key = `${s.form}|${s.bit}|${s.breathe}|${s.morph}|${s.hat}|${cosmetics.bracket}`;
    if (key === last) return;
    last = key;
    drawPlayerIcon(cx, s, cosmetics.bracket);
  };
  requestAnimationFrame(tick);
  return {
    button: btn,
    setBadge(n) {
      enforce(Number.isInteger(n) && n >= 0, `player icon: bad badge count ${n}`);
      badge.hidden = n === 0;
      badge.textContent = String(n);
      btn.setAttribute('aria-label', n > 0 ? `You (${n} new)` : 'You');
    },
    setCosmetics(c) {
      cosmetics = c;
    },
  };
}
