import { enforce } from '#src/core/enforce';
import { EPOCH, formatLocalDate } from '#src/core/day';
import { TIERS, TIER_IDS, type TierId } from '#src/core/tiers';
import type { AchievementGroup } from '#src/game/achievements';
import { reducedMotion } from '#src/looks';
import { text } from '#src/text';
import { playTierIcon, stopTierIcon, TIER_INK, tierIcon, tierIconSmall } from './tier-icons';
import './achievements-tab.css';

/**
 * The player menu's Achievements tab, as settled in the achievements design session (2026-12-03):
 * - a rarity stack: every tier top to bottom, rarest last, each a bar of its achievements filled left to right;
 * - shelves per group, plates bottom-aligned: a plate is a stack of memory frames as tall as its tier, its face the
 *   tier's rarity icon (which acts out its bug on hover);
 * - earned but unopened plates are lit behind a gold padlock that rattles; clicking springs it open (one at a time,
 *   or "Open all");
 * - locked plates are dark: the icon's silhouette under a dark padlock;
 * - hidden plates are faceless, at their tier's true height (owner, 2026-12-03);
 * - clicking a plate opens a pop-up: the name as its title, the tier's icon and name, the description, then when it
 *   was earned, what it unlocks, or progress.
 * Achievement text is sentence case in the body font (owner: no all caps).
 */

export interface AchievementView {
  id: string;
  name: string;
  desc: string;
  group: AchievementGroup;
  tier: TierId;
  /** The tier is a designed estimate. */
  estimate: boolean;
  hidden: boolean;
  earned: boolean;
  /** Earned and not yet opened. */
  unread: boolean;
  progress: number;
  goal: number;
  /** Puzzle number of the day it was earned, when known. */
  day?: number;
  /** Wall-clock ms it was earned (Endless), when known. */
  at?: number;
  unlocks?: string;
}

export interface AchievementsTabHost {
  /** The player opened these (persist them); the tab redraws itself. */
  open(ids: string[]): void;
}

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, txt?: string): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
};

/** Tier rung, 1..7: the plate's height in memory-frame slices. */
const rung = (t: TierId) => TIER_IDS.indexOf(t) + 1;

/** Lighten (f > 1) or darken (f < 1) a #rrggbb colour. */
function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const m = (c: number) => Math.max(0, Math.min(255, Math.round(f < 1 ? c * f : c + (255 - c) * (f - 1))));
  return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`;
}

// --- the plate: a canvas of stacked frames under a face; the icon and lock sit over the face as elements

const FACE = 36;
const SLICE = 4;
const PLATE_H = FACE + 7 * SLICE + 1;
const SCALE = 2;

type PlateState = 'earned' | 'unread' | 'locked' | 'hidden';

function plateCanvas(tier: TierId, state: PlateState): { canvas: HTMLCanvasElement; faceTop: number } {
  const c = el('canvas', 'pm-plate-cv');
  c.width = FACE;
  c.height = PLATE_H;
  c.setAttribute('aria-hidden', 'true');
  const x = c.getContext('2d');
  enforce(x, 'achievements: no 2D context');
  const ink = TIER_INK[tier];
  const lit = state === 'earned' || state === 'unread';
  let y = PLATE_H - 1;
  for (let i = 0; i < rung(tier); i++) {
    x.fillStyle = '#000';
    x.fillRect(2, y - SLICE, FACE - 4, SLICE + 1);
    x.fillStyle = lit ? (i % 2 ? '#242030' : '#39334a') : i % 2 ? '#1a1722' : '#221e2c';
    x.fillRect(3, y - SLICE + 1, FACE - 6, SLICE - 1);
    if (lit && i === rung(tier) - 1) {
      x.fillStyle = shade(ink, 0.55);
      x.fillRect(3, y - SLICE + 1, FACE - 6, 1);
    }
    y -= SLICE;
  }
  const top = y - FACE + 1;
  x.fillStyle = '#000';
  x.fillRect(0, top, FACE, FACE);
  x.fillStyle = state === 'hidden' ? '#17141e' : lit ? '#1e1a29' : '#15131b';
  x.fillRect(1, top + 1, FACE - 2, FACE - 2);
  if (lit) {
    x.fillStyle = ink;
    x.fillRect(1, top + 1, FACE - 2, 1);
    x.fillRect(1, top + 1, 1, FACE - 2);
    x.fillStyle = shade(ink, 0.5);
    x.fillRect(FACE - 2, top + 1, 1, FACE - 2);
    x.fillRect(1, top + FACE - 2, FACE - 2, 1);
  }
  if (state === 'hidden') {
    // A faceless plate: only a question mark.
    x.fillStyle = '#2a2636';
    for (const [a, b, w, h] of [[14, 10, 8, 2], [20, 12, 2, 4], [16, 16, 4, 2], [16, 18, 2, 2], [16, 22, 2, 2]] as const) x.fillRect(a, top + b, w, h);
  }
  return { canvas: c, faceTop: top };
}

// The padlock, 14×19: a shackle (raised when open) over a body with a keyhole.
const LOCK_PAL = {
  gold: { k: '#000', s: '#d9d2c0', b: '#ffb000', h: '#ffd866', d: '#a86a00' },
  dark: { k: '#000', s: '#2f2b3b', b: '#262231', h: '#2f2a3d', d: '#1a1722' },
} as const;
const LOCK_BODY = ['kkkkkkkkkkkkkk', 'khbbbbbbbbbbdk', 'khbbbbbbbbbbdk', 'khbbbbkkbbbbdk', 'khbbbkkkkbbbdk', 'khbbbbkkbbbbdk', 'khbbbbkkbbbbdk', 'kbbbbbbbbbbbdk', 'kddddddddddddk', 'kkkkkkkkkkkkkk'];
const SHACKLE_SHUT = ['....kkkkkk....', '...kssssssk...', '..ksk....ksk..', '..ksk....ksk..', '..ksk....ksk..'];
const SHACKLE_OPEN = ['....kkkkkk....', '...kssssssk...', '..ksk....ksk..', '..ksk....ksk..', '..ksk.........', '..ksk.........'];

function lockCanvas(pal: keyof typeof LOCK_PAL, open: boolean): HTMLCanvasElement {
  const c = el('canvas', 'pm-lock');
  c.width = 14;
  c.height = 19;
  c.setAttribute('aria-hidden', 'true');
  const x = c.getContext('2d');
  enforce(x, 'achievements: no 2D context');
  const P = LOCK_PAL[pal];
  const put = (rows: string[], oy: number) =>
    rows.forEach((r, j) =>
      [...r].forEach((q, i) => {
        if (q === '.') return;
        x.fillStyle = P[q as keyof typeof P];
        x.fillRect(i, oy + j, 1, 1);
      }),
    );
  put(open ? SHACKLE_OPEN : SHACKLE_SHUT, open ? 0 : 4);
  put(LOCK_BODY, 9);
  return c;
}

export interface Plate {
  root: HTMLElement;
  icon: HTMLImageElement | null;
  lock: HTMLCanvasElement | null;
}

/** A plate for `a`, drawn at 2× (exported for the earn animation). */
export function plate(a: AchievementView): Plate {
  const state: PlateState = a.earned ? (a.unread ? 'unread' : 'earned') : a.hidden ? 'hidden' : 'locked';
  const root = el('span', `pm-plate is-${state}`);
  const { canvas, faceTop } = plateCanvas(a.tier, state);
  canvas.style.width = `${FACE * SCALE}px`;
  canvas.style.height = `${PLATE_H * SCALE}px`;
  root.append(canvas);
  let icon: HTMLImageElement | null = null;
  if (state !== 'hidden') {
    icon = tierIcon(a.tier, SCALE);
    icon.classList.add('pm-plate-icon');
    icon.style.top = `${(faceTop + 2) * SCALE}px`;
    root.append(icon);
  }
  let lock: HTMLCanvasElement | null = null;
  if (state === 'unread' || state === 'locked') {
    lock = lockCanvas(state === 'unread' ? 'gold' : 'dark', false);
    lock.style.top = `${(faceTop + 8) * SCALE}px`;
    root.append(lock);
  }
  return { root, icon, lock };
}

// --- dates

/** The local date of puzzle `n`. */
function puzzleDate(n: number): string {
  return formatLocalDate(new Date(EPOCH.y, EPOCH.m - 1, EPOCH.d + n - 1));
}

function earnedLine(a: AchievementView): string | undefined {
  if (a.day !== undefined) return text('player.achievements.earned-day', { n: a.day, date: puzzleDate(a.day) });
  if (a.at !== undefined) return text('player.achievements.earned-at', { date: formatLocalDate(new Date(a.at)) });
  return undefined;
}

const GROUP_NAME: Record<AchievementGroup, () => string> = {
  descent: () => text('player.achievements.group.descent'),
  answers: () => text('player.achievements.group.answers'),
  'showing-up': () => text('player.achievements.group.showing-up'),
  endless: () => text('player.achievements.group.endless'),
  'field-manual': () => text('player.achievements.group.field-manual'),
  secret: () => text('player.achievements.group.secret'),
};

/** Shown within a group: unread first, then earned, locked, hidden; then by rung. */
const STATE_ORDER = (a: AchievementView) => (a.unread ? 0 : a.earned ? 1 : a.hidden ? 3 : 2);

export class AchievementsTab {
  readonly root = el('div', 'pm-ach');
  private list: readonly AchievementView[] = [];
  private pop: HTMLElement | null = null;

  constructor(private readonly host: AchievementsTabHost) {}

  /** Draw `list`; `invalid` says why a record it was computed from couldn't be read. */
  render(list: readonly AchievementView[], invalid?: string): HTMLElement {
    this.list = list;
    this.closePop();
    const root = this.root;
    root.replaceChildren();
    if (invalid) root.append(el('p', 'pm-fault', text('player.achievements.invalid', { reason: invalid })));
    const earned = list.filter((a) => a.earned).length;
    const unread = list.filter((a) => a.unread);
    const head = el('div', 'pm-ach-head');
    head.append(el('span', 'pm-ach-count', text('player.achievements.count', { earned, total: list.length })));
    if (unread.length) {
      const all = el('button', 'ui-key ui-key--quiet pm-ach-all', text('player.achievements.open-all', { n: unread.length }));
      all.type = 'button';
      all.addEventListener('click', () => this.openAll());
      head.append(all);
    }
    root.append(head, this.tally(list));
    const groups = [...new Set(list.map((a) => a.group))];
    for (const g of groups) {
      const items = list.filter((a) => a.group === g).sort((a, b) => STATE_ORDER(a) - STATE_ORDER(b) || rung(a.tier) - rung(b.tier));
      const h = el('div', 'pm-ach-group');
      h.append(el('span', '', GROUP_NAME[g]()), el('span', 'pm-dim', `${items.filter((a) => a.earned).length}/${items.length}`));
      const shelf = el('div', 'pm-shelf');
      for (const a of items) shelf.append(this.slot(a));
      root.append(h, shelf);
    }
    return root;
  }

  /** Every tier top to bottom, rarest last: a bar of its achievements, filled left to right with the earned ones. */
  private tally(list: readonly AchievementView[]): HTMLElement {
    const box = el('div', 'pm-tally');
    for (const t of TIER_IDS) {
      const all = list.filter((a) => a.tier === t);
      const n = all.filter((a) => a.earned).length;
      const row = el('div', `pm-tally-row${n ? ' has' : ''}`);
      const ic = tierIconSmall(t);
      const name = el('span', 'pm-tally-name', TIERS[t].name);
      if (n) name.style.color = TIER_INK[t];
      const bar = el('span', 'pm-tally-bar');
      for (let i = 0; i < all.length; i++) {
        const c = el('i');
        if (i < n) c.style.background = TIER_INK[t];
        bar.append(c);
      }
      row.append(ic, name, bar, el('span', 'pm-tally-n', `${n}/${all.length}`));
      box.append(row);
    }
    return box;
  }

  private slot(a: AchievementView): HTMLElement {
    const b = el('button', `pm-slot${a.unread ? ' is-unread' : ''}`);
    b.type = 'button';
    b.dataset.id = a.id;
    const secret = a.hidden && !a.earned;
    b.setAttribute('aria-label', secret ? text('player.achievements.hidden') : a.unread ? text('player.achievements.unread-label', { name: a.name }) : a.name);
    const p = plate(a);
    b.append(p.root);
    const name = el('span', 'pm-slot-name', secret ? text('player.achievements.hidden') : a.name);
    if (a.unread) name.style.color = TIER_INK[a.tier];
    b.append(name);
    if (a.earned && !a.unread && p.icon) {
      const icon = p.icon;
      b.addEventListener('pointerenter', () => playTierIcon(icon, { loop: true }));
      b.addEventListener('pointerleave', () => stopTierIcon(icon));
    }
    b.addEventListener('click', () => (a.unread ? this.unlock(a, b, p) : this.openPop(a, b)));
    return b;
  }

  /** The gold lock springs open and drops off, then the plate is read. */
  private unlock(a: AchievementView, slot: HTMLElement, p: Plate) {
    const done = () => {
      this.host.open([a.id]);
      const again = [...this.root.querySelectorAll<HTMLElement>('.pm-slot')].find((x) => x.dataset.id === a.id);
      const now = this.list.find((x) => x.id === a.id);
      if (again && now) this.openPop(now, again);
    };
    if (reducedMotion() || !p.lock) return done();
    const open = lockCanvas('gold', true);
    open.style.top = `${parseFloat(p.lock.style.top) - 4 * SCALE}px`;
    p.lock.replaceWith(open);
    slot.classList.remove('is-unread');
    open.animate([{ transform: 'translateY(8px)' }, { transform: 'translateY(-4px)', offset: 0.3 }, { transform: 'none' }], { duration: 240, easing: 'steps(3)' }).onfinish = () => {
      open.animate(
        [{ transform: 'none', opacity: 1 }, { transform: 'translate(12px,20px) rotate(25deg)', opacity: 1, offset: 0.5 }, { transform: 'translate(20px,80px) rotate(70deg)', opacity: 0 }],
        { duration: 520, easing: 'steps(8)', fill: 'forwards' },
      ).onfinish = done;
    };
  }

  private openAll() {
    this.host.open(this.list.filter((a) => a.unread).map((a) => a.id));
  }

  private openPop(a: AchievementView, from: HTMLElement) {
    this.closePop();
    const secret = a.hidden && !a.earned;
    const wrap = el('div', 'pm-pop-wrap');
    const card = el('div', 'pm-pop');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', secret ? text('player.achievements.hidden') : a.name);
    const x = el('button', 'pm-pop-x', '×');
    x.type = 'button';
    x.setAttribute('aria-label', text('player.achievements.close'));
    x.addEventListener('click', () => this.closePop(from));
    const title = el('div', `pm-pop-name${a.earned ? '' : ' is-dim'}`, secret ? text('player.achievements.hidden') : a.name);
    const tier = el('div', 'pm-pop-tier');
    tier.style.color = TIER_INK[a.tier];
    const icon = tierIcon(a.tier);
    if (!a.earned) icon.classList.add('is-dark');
    else playTierIcon(icon, { loop: true });
    tier.append(icon, el('span', '', TIERS[a.tier].name));
    if (a.estimate) {
      const est = el('span', 'pm-est', text('player.achievements.estimate'));
      est.title = text('player.achievements.estimate-tip');
      tier.append(est);
    }
    card.append(x, title, tier, el('div', `pm-pop-desc${secret ? ' is-dim' : ''}`, secret ? text('player.achievements.hidden-desc') : a.desc));
    if (!secret) {
      const when = a.earned ? earnedLine(a) : undefined;
      if (when) card.append(el('div', 'pm-pop-meta', when));
      if (a.unlocks) card.append(el('div', 'pm-pop-unlocks', text('player.achievements.unlocks', { what: a.unlocks })));
      if (!a.earned) {
        card.append(el('div', 'pm-pop-meta', a.goal > 1 ? text('player.achievements.progress', { n: a.progress, goal: a.goal }) : text('player.achievements.locked')));
        if (a.goal > 1 && a.goal <= 30) {
          const cells = el('div', 'pm-pop-cells');
          for (let i = 0; i < a.goal; i++) cells.append(el('i', i < a.progress ? 'on' : ''));
          card.append(cells);
        }
      }
    }
    wrap.append(card);
    wrap.addEventListener('click', (e) => e.target === wrap && this.closePop(from));
    // Escape closes the pop-up, not the whole menu.
    wrap.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      this.closePop(from);
    });
    this.root.append(wrap);
    this.pop = wrap;
    if (!reducedMotion()) card.animate([{ transform: 'translateY(10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 140, easing: 'steps(3)' });
    x.focus();
  }

  private closePop(returnTo?: HTMLElement) {
    if (!this.pop) return;
    this.pop.querySelectorAll<HTMLImageElement>('.tier-icon').forEach(stopTierIcon);
    this.pop.remove();
    this.pop = null;
    returnTo?.focus();
  }
}
