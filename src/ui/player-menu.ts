import { enforce } from '../core/enforce';
import { MAX_DEPTH } from '../core/layers';
import { layerAt, layersFor } from '../core/modes';
import { TIERS, TIER_IDS, type TierId } from '../core/tiers';
import type { EndlessBest } from '../game/endless-save';
import type { DayResult, Stats } from '../game/stats';
import { LAYER_ART } from '../layers';
import { createModal, type ModalHandle } from './modal';
import { drawPlayerIcon, ICON_H, ICON_W, type Cosmetics, type HatId } from './player-icon';
import { text } from '../text';
import { tierIconSmall } from './tier-icons';
import './player-menu.css';

/**
 * The player menu (debug prototype): six tabs styled after /proc/self. The style is flavour only (a dim `$ cat`
 * path per tab and a hex achievement counter); every label is plain English and every control a real button.
 * Decisions behind it: docs/decisions.md and the owner's 2026-11-29 review. Its words are in writing/player.md;
 * the Real/Sample switch and tooltips are debug UI and stay here.
 */

export interface Achievement {
  id: string;
  name: string;
  /** Empty for a hidden achievement that isn't earned (shown as ???). */
  desc: string;
  progress: number;
  goal: number;
  hidden?: boolean;
  /** Earned and not yet seen in the menu. */
  fresh?: boolean;
  /** What earning it unlocks, if anything beyond the badge. */
  unlocks?: string;
  /** Colour of its stack-frame icon (a layer's or tier's ink). */
  ink: string;
}

export type CosmeticStatus = 'owned' | 'limited' | 'kept' | 'locked';
export interface CosmeticItem<T> {
  id: string;
  name: string;
  value: T;
  status: CosmeticStatus;
  /** For limited items: until when (plain words). */
  note?: string;
}

export interface Consumable {
  id: string;
  name: string;
  count: number | 'unlocked' | 'locked';
  desc: string;
}

export interface Tape {
  n: number;
  depth: number;
  outcome: 'landauer' | 'panic';
  /** Puzzle-style local date, already formatted. */
  date: string;
  rounds: { tier: TierId | null; pushed: number }[];
}

export interface DailyRecord {
  kind: 'ok';
  days: Record<string, DayResult>;
  stats: Stats;
}

export interface PlayerProfile {
  /** Puzzle number of today. */
  today: number;
  daily: DailyRecord | { kind: 'none' } | { kind: 'invalid'; reason: string };
  endlessBest: EndlessBest | null;
  /** Why the stored Endless best was unreadable (it was removed); shown on the You tab. */
  endlessInvalid?: string;
  achievements: Achievement[];
  hats: CosmeticItem<HatId | null>[];
  brackets: CosmeticItem<string>[];
  consumables: Consumable[];
  tapes: Tape[];
}

export type DataSource = 'real' | 'sample';

export interface PlayerMenuOptions {
  /** The profile to show. `source` only affects the daily record (You, History); the rest has no real system yet. */
  load(source: DataSource): PlayerProfile;
  cosmetics(): Cosmetics;
  equip(c: Cosmetics): void;
  /** Achievements earned and not yet seen changed (for the icon's badge). */
  onUnread(n: number): void;
}

type TabId = 'you' | 'history' | 'achievements' | 'cursor' | 'consumables' | 'tapes';
const TABS: { id: TabId; label: () => string; path: () => string }[] = [
  { id: 'you', label: () => text('player.tab.you'), path: () => text('player.path.you') },
  { id: 'history', label: () => text('player.tab.history'), path: () => text('player.path.history') },
  { id: 'achievements', label: () => text('player.tab.achievements'), path: () => text('player.path.achievements') },
  { id: 'cursor', label: () => text('player.tab.cursor'), path: () => text('player.path.cursor') },
  { id: 'consumables', label: () => text('player.tab.consumables'), path: () => text('player.path.consumables') },
  { id: 'tapes', label: () => text('player.tab.tapes'), path: () => text('player.path.tapes') },
];
/** Achievement slots in the capability mask (its hex width). */
const CAP_BITS = 24;
const HISTORY_DAYS = 30;
/** Rounds a tape shows before folding the rest behind "+N more". */
const BACKTRACE_SHOWN = 12;

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};

function iconCanvas(scale: number, state: Parameters<typeof drawPlayerIcon>[1], bracket: string): HTMLCanvasElement {
  const c = el('canvas', 'pm-cursor');
  c.width = ICON_W;
  c.height = ICON_H;
  c.style.width = `${ICON_W * scale}px`;
  c.style.height = `${ICON_H * scale}px`;
  c.setAttribute('aria-hidden', 'true');
  const cx = c.getContext('2d');
  enforce(cx, 'player menu: no 2d context');
  drawPlayerIcon(cx, state, bracket);
  return c;
}

/** A pushed stack frame, lit in `ink` when earned: the achievement badge. */
function frameIcon(ink: string, lit: boolean): HTMLCanvasElement {
  const c = el('canvas', 'pm-frame');
  c.width = 12;
  c.height = 12;
  c.setAttribute('aria-hidden', 'true');
  const x = c.getContext('2d');
  enforce(x, 'player menu: no 2d context');
  x.fillStyle = '#000';
  x.fillRect(1, 2, 10, 9);
  x.fillStyle = lit ? ink : '#2a2636';
  x.fillRect(2, 3, 8, 3);
  x.fillStyle = lit ? '#39334a' : '#221e2c';
  x.fillRect(2, 7, 8, 1);
  x.fillStyle = lit ? '#242030' : '#1a1722';
  x.fillRect(2, 9, 8, 1);
  return c;
}

function tapeIcon(ink: string): HTMLCanvasElement {
  const c = el('canvas', 'pm-tape-cv');
  c.width = 14;
  c.height = 14;
  c.setAttribute('aria-hidden', 'true');
  const x = c.getContext('2d');
  enforce(x, 'player menu: no 2d context');
  x.fillStyle = '#000';
  x.fillRect(0, 2, 14, 10);
  x.fillStyle = '#262133';
  x.fillRect(1, 3, 12, 8);
  x.fillStyle = ink;
  x.fillRect(2, 4, 10, 2);
  x.fillStyle = '#14111a';
  x.fillRect(3, 7, 8, 3);
  x.fillStyle = '#ebe6d6';
  x.fillRect(4, 8, 2, 1);
  x.fillRect(8, 8, 2, 1);
  return c;
}

function leader(label: string, value: string, sub?: string): HTMLElement {
  const row = el('div', 'pm-leader');
  const v = el('span', 'pm-leader-v', value);
  if (sub) v.append(el('small', '', sub));
  row.append(el('span', 'pm-leader-l', label), el('span', 'pm-leader-dots'), v);
  return row;
}

const fmt = (n: number) => n.toLocaleString('en-US');
const dailyLayer = (depth: number) => layerAt(depth, 'daily');
const ink = (depth: number, mode: 'daily' | 'endless' = 'daily') => LAYER_ART[layerAt(depth, mode).id].stackTheme.accent;

/** The rarest tier with at least one answer, or undefined before any. */
export function rarestTier(tiers: Record<TierId, number>): TierId | undefined {
  let best: TierId | undefined;
  for (const t of TIER_IDS) if (tiers[t] > 0 && (!best || TIERS[t].frames >= TIERS[best].frames)) best = t;
  return best;
}

/** Bits set for earned achievements, in list order, as a 6-digit hex string. */
export function capabilityHex(list: readonly Achievement[]): string {
  enforce(list.length <= CAP_BITS, `player menu: ${list.length} achievements overflow the ${CAP_BITS}-bit mask`);
  let mask = 0;
  list.forEach((a, i) => {
    if (a.progress >= a.goal) mask |= 1 << i;
  });
  return mask.toString(16).padStart(CAP_BITS / 4, '0');
}

export class PlayerMenu {
  private readonly modal: ModalHandle;
  private tab: TabId = 'you';
  private source: DataSource = 'sample';
  private profile: PlayerProfile;
  private readonly tabBtns = new Map<TabId, HTMLButtonElement>();
  private readonly path: HTMLElement;
  private readonly panel: HTMLElement;
  private readonly sourceRow: HTMLElement;
  private readonly seen = new Set<string>();

  constructor(
    parent: HTMLElement,
    private readonly opts: PlayerMenuOptions,
  ) {
    this.modal = createModal(parent, { id: 'player-menu', title: text('player.title'), dialogClass: 'pm-dialog', onOpen: () => this.refresh() });
    const body = this.modal.body;
    const tabs = el('div', 'pm-tabs');
    tabs.setAttribute('role', 'tablist');
    for (const t of TABS) {
      const b = el('button', 'ui-key ui-key--secondary pm-tab', t.label());
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.addEventListener('click', () => this.show(t.id));
      this.tabBtns.set(t.id, b);
      tabs.append(b);
    }
    const head = el('div', 'pm-head');
    this.path = el('div', 'pm-path');
    this.sourceRow = el('div', 'pm-source');
    head.append(this.path, this.sourceRow);
    this.panel = el('div', 'pm-panel');
    this.panel.setAttribute('role', 'tabpanel');
    body.append(tabs, head, this.panel);
    this.profile = opts.load(this.source);
    this.opts.onUnread(this.unread());
  }

  toggle(trigger?: HTMLElement | null) {
    this.modal.toggle(trigger);
  }

  private unread(): number {
    return this.profile.achievements.filter((a) => a.fresh && !this.seen.has(a.id)).length;
  }

  private refresh() {
    this.profile = this.opts.load(this.source);
    this.show(this.tab);
  }

  private show(tab: TabId) {
    this.tab = tab;
    for (const [id, b] of this.tabBtns) {
      b.setAttribute('aria-selected', String(id === tab));
      b.classList.toggle('is-on', id === tab);
      const n = id === 'achievements' ? this.unread() : 0;
      b.dataset.count = n ? String(n) : '';
    }
    const def = TABS.find((t) => t.id === tab);
    enforce(def, `player menu: unknown tab ${tab}`);
    this.path.textContent = def.path();
    this.renderSource(tab === 'you' || tab === 'history');
    this.panel.replaceChildren(this.render(tab));
    if (tab === 'achievements') {
      // Opening the tab reads them: the NEW tags stay for this visit, the badges clear.
      for (const a of this.profile.achievements) if (a.fresh) this.seen.add(a.id);
      this.opts.onUnread(this.unread());
      this.tabBtns.get('achievements')!.dataset.count = '';
    }
  }

  private renderSource(applies: boolean) {
    this.sourceRow.replaceChildren();
    if (!applies) {
      this.sourceRow.append(el('span', 'pm-sample', 'sample data'));
      return;
    }
    for (const s of ['real', 'sample'] as const) {
      const b = el('button', 'ui-key ui-key--quiet pm-src', s);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(this.source === s));
      b.addEventListener('click', () => {
        this.source = s;
        this.refresh();
      });
      this.sourceRow.append(b);
    }
  }

  private render(tab: TabId): HTMLElement {
    switch (tab) {
      case 'you':
        return this.renderYou();
      case 'history':
        return this.renderHistory();
      case 'achievements':
        return this.renderAchievements();
      case 'cursor':
        return this.renderCursor();
      case 'consumables':
        return this.renderConsumables();
      case 'tapes':
        return this.renderTapes();
    }
  }

  private noDaily(): HTMLElement | undefined {
    const d = this.profile.daily;
    if (d.kind === 'ok' && d.stats.played > 0) return undefined;
    const box = el('div', 'pm-empty');
    if (d.kind === 'invalid') box.append(el('p', 'pm-fault', text('player.empty.invalid', { reason: d.reason })));
    else box.append(el('p', '', text('player.empty.none')));
    box.append(el('p', 'pm-dim', 'debug: finish a daily stack, or switch to sample data above'));
    return box;
  }

  private renderYou(): HTMLElement {
    const root = el('div', 'pm-you');
    const empty = this.noDaily();
    if (empty) {
      root.append(empty);
      return root;
    }
    const { stats } = this.profile.daily as DailyRecord;
    const deepest = dailyLayer(stats.bestDepth);
    const rare = rarestTier(stats.tiers);
    const c = this.opts.cosmetics();
    const hero = el('div', 'pm-hero');
    hero.append(iconCanvas(3, { form: LAYER_ART[deepest.id].cursor, bit: 1, breathe: 0, morph: undefined, ...(c.hat ? { hat: c.hat } : {}) }, c.bracket));
    const words = el('div');
    words.append(el('div', 'pm-kicker', text('player.you.kicker')));
    words.append(el('div', 'pm-big', deepest.name));
    if (rare) words.append(el('div', 'pm-dim', text('player.you.rarest', { tier: TIERS[rare].name })));
    hero.append(words);
    root.append(hero);
    root.append(
      leader(text('player.you.played'), fmt(stats.played)),
      leader(text('player.you.streak'), text('player.you.in-a-row', { n: fmt(stats.streak) })),
      leader(text('player.you.best-streak'), text('player.you.in-a-row', { n: fmt(stats.bestStreak) })),
      leader(text('player.you.deepest'), text('player.you.frames', { n: fmt(stats.bestDepth) }), deepest.name),
      leader(text('player.you.average'), text('player.you.frames', { n: fmt(stats.avgDepth) })),
      leader(text('player.you.bitflips'), fmt(stats.tiers.bitflip)),
      leader(text('player.you.womm'), fmt(stats.tiers.womm)),
    );
    const best = this.profile.endlessBest;
    root.append(
      best
        ? leader(text('player.you.endless'), text('player.you.frames', { n: fmt(best.depth) }), layerAt(best.depth, 'endless').name)
        : leader(text('player.you.endless'), text('player.you.endless-none')),
    );
    const bad = this.profile.endlessInvalid;
    if (bad !== undefined) root.append(el('p', 'pm-fault', text('player.you.endless-invalid', { reason: bad })));
    return root;
  }

  private renderHistory(): HTMLElement {
    const root = el('div', 'pm-history');
    const empty = this.noDaily();
    if (empty) {
      root.append(empty);
      return root;
    }
    const { days } = this.profile.daily as DailyRecord;
    const today = this.profile.today;
    const from = today - HISTORY_DAYS + 1;
    root.append(el('h3', 'pm-h', text('player.history.depth')));
    const bars = el('div', 'pm-bars');
    const cal = el('div', 'pm-cal');
    const reached = new Set<string>();
    for (let n = from; n <= today; n++) {
      const r = days[String(n)];
      const bar = el('i');
      const cell = el('i');
      if (r) {
        const layer = dailyLayer(r.d);
        reached.add(layer.id);
        bar.style.height = `${Math.max(4, (r.d / MAX_DEPTH) * 100)}%`;
        bar.style.background = ink(r.d);
        cell.style.background = ink(r.d);
        bar.title = cell.title = `#${n} · ${r.d} frames · ${layer.name}`;
      } else {
        bar.className = 'is-miss';
        cell.className = n === today ? 'is-today' : 'is-miss';
        bar.title = cell.title = n === today ? `#${n} · today, not finished` : `#${n} · not played`;
      }
      bars.append(bar);
      cal.append(cell);
    }
    root.append(bars);
    const legend = el('div', 'pm-legend');
    for (const l of layersFor('daily'))
      if (reached.has(l.id)) {
        const s = el('span', '', l.name);
        s.style.setProperty('--c', LAYER_ART[l.id].stackTheme.accent);
        legend.append(s);
      }
    root.append(legend, el('h3', 'pm-h', text('player.history.calendar', { n: HISTORY_DAYS })), cal);
    return root;
  }

  private renderAchievements(): HTMLElement {
    const root = el('div', 'pm-ach');
    const list = this.profile.achievements;
    const earned = list.filter((a) => a.progress >= a.goal).length;
    const head = el('div', 'pm-ach-head');
    const hex = el('span', 'pm-hex');
    hex.append('0x');
    for (const ch of capabilityHex(list)) hex.append(el('span', ch === '0' ? 'is-off' : 'is-on', ch));
    head.append(hex, el('span', 'pm-dim', text('player.achievements.count', { earned, total: list.length })));
    root.append(head);
    for (const a of list) {
      const done = a.progress >= a.goal;
      const secret = !done && a.hidden;
      const row = el('div', `pm-ach-row${done ? '' : ' is-locked'}`);
      row.append(frameIcon(a.ink, done));
      const mid = el('div');
      const name = el('div', 'pm-ach-name', secret ? text('player.achievements.hidden') : a.name);
      if (done && a.fresh) name.append(el('span', 'pm-new', text('player.achievements.new')));
      mid.append(name);
      if (!secret) mid.append(el('div', 'pm-dim', a.desc));
      if (!done && !secret && a.goal > 1) {
        const bar = el('div', 'pm-bar');
        const fill = el('i');
        fill.style.width = `${(a.progress / a.goal) * 100}%`;
        bar.append(fill);
        mid.append(bar);
      }
      const right = el('div', 'pm-ach-right');
      if (done && a.unlocks) right.append(el('b', '', a.unlocks));
      else if (!done && !secret && a.goal > 1) right.append(`${fmt(a.progress)} / ${fmt(a.goal)}`);
      row.append(mid, right);
      root.append(row);
    }
    return root;
  }

  private renderCursor(): HTMLElement {
    const root = el('div', 'pm-ward');
    const c = this.opts.cosmetics();
    const preview = el('div', 'pm-preview');
    preview.append(iconCanvas(4, { form: 'arrow', bit: 1, breathe: 0, morph: undefined, ...(c.hat ? { hat: c.hat } : {}) }, c.bracket));
    const slots = el('div', 'pm-slots');
    const slot = <T>(title: string, items: CosmeticItem<T>[], current: T, draw: (v: T) => Cosmetics, pick: (v: T) => void) => {
      slots.append(el('h3', 'pm-h', title));
      const row = el('div', 'pm-items');
      for (const it of items) {
        const locked = it.status === 'locked';
        const b = el('button', 'pm-item');
        b.type = 'button';
        b.disabled = locked;
        b.setAttribute('aria-pressed', String(it.value === current));
        const sq = el('span', 'pm-item-sq');
        const look = draw(it.value);
        sq.append(iconCanvas(2, { form: 'arrow', bit: 1, breathe: 0, morph: undefined, ...(look.hat ? { hat: look.hat } : {}) }, look.bracket));
        if (it.status === 'limited') sq.append(el('span', 'pm-tag is-limited', text('player.cursor.limited')));
        if (it.status === 'kept') sq.append(el('span', 'pm-tag is-kept', text('player.cursor.kept')));
        b.append(sq, el('span', 'pm-item-name', locked ? text('player.achievements.hidden') : it.name));
        if (it.note) b.title = it.note;
        b.addEventListener('click', () => {
          pick(it.value);
          this.show('cursor');
        });
        row.append(b);
      }
      slots.append(row);
    };
    slot(text('player.cursor.hat'), this.profile.hats, c.hat ?? null, (v) => ({ bracket: c.bracket, ...(v ? { hat: v } : {}) }), (v) =>
      this.opts.equip({ bracket: c.bracket, ...(v ? { hat: v } : {}) }),
    );
    slot(text('player.cursor.brackets'), this.profile.brackets, c.bracket, (v) => ({ bracket: v, ...(c.hat ? { hat: c.hat } : {}) }), (v) =>
      this.opts.equip({ bracket: v, ...(c.hat ? { hat: c.hat } : {}) }),
    );
    slots.append(el('p', 'pm-dim pm-note', text('player.cursor.note')));
    root.append(preview, slots);
    return root;
  }

  private renderConsumables(): HTMLElement {
    const root = el('div', 'pm-cons');
    root.append(el('p', 'pm-dim', text('player.consumables.scope')));
    const grid = el('div', 'pm-cons-grid');
    for (const k of this.profile.consumables) {
      const card = el('div', `pm-con${k.count === 'locked' || k.count === 0 ? ' is-locked' : ''}`);
      const n = k.count === 'unlocked' ? text('player.consumables.ready') : k.count === 'locked' ? '—' : `×${k.count}`;
      card.append(el('div', 'pm-con-n', n), el('div', 'pm-con-name', k.name), el('div', 'pm-dim', k.desc));
      grid.append(card);
    }
    root.append(grid);
    return root;
  }

  private renderTapes(): HTMLElement {
    const root = el('div', 'pm-tapes');
    if (!this.profile.tapes.length) {
      root.append(el('p', 'pm-dim', text('player.tapes.empty')));
      return root;
    }
    for (const t of this.profile.tapes) {
      const row = el('div', 'pm-tape');
      const layer = layerAt(t.depth, 'endless');
      const label = el('div');
      label.append(el('div', 'pm-tape-name', text('player.tapes.name', { n: String(t.n).padStart(2, '0') })));
      label.append(
        el('div', 'pm-dim', t.outcome === 'landauer' ? text('player.tapes.landauer', { date: t.date }) : text('player.tapes.panic', { layer: layer.name, date: t.date })),
      );
      const open = el('button', 'ui-key ui-key--quiet pm-open', text('player.tapes.play'));
      open.type = 'button';
      const right = el('div', 'pm-tape-right');
      right.append(el('span', 'pm-sig', `${fmt(t.depth)} fr`), open);
      row.append(tapeIcon(ink(t.depth, 'endless')), label, right);
      const bt = el('ol', 'pm-bt');
      bt.hidden = true;
      bt.reversed = true;
      // Most recent first, like the end card's backtrace; a long run shows its last rounds and folds the rest.
      const rows = [...t.rounds].reverse().map((r) => {
        const li = el('li');
        if (r.tier) li.append(tierIconSmall(r.tier), el('span', '', TIERS[r.tier].name), el('span', 'pm-sig', `+${fmt(r.pushed)}`));
        else li.append(tierIconSmall('timeout'), el('span', 'pm-dim', text('player.tapes.timeout')), el('span', 'pm-fault', text('player.tapes.heart')));
        return li;
      });
      bt.append(...rows.slice(0, BACKTRACE_SHOWN));
      if (rows.length > BACKTRACE_SHOWN) {
        const more = el('button', 'ui-key ui-key--quiet pm-more', text('player.tapes.more', { n: rows.length - BACKTRACE_SHOWN }));
        more.type = 'button';
        more.addEventListener('click', () => more.replaceWith(...rows.slice(BACKTRACE_SHOWN)));
        bt.append(more);
      }
      open.addEventListener('click', () => {
        bt.hidden = !bt.hidden;
        open.textContent = bt.hidden ? text('player.tapes.play') : text('player.tapes.eject');
        open.setAttribute('aria-expanded', String(!bt.hidden));
      });
      open.setAttribute('aria-expanded', 'false');
      root.append(row, bt);
    }
    return root;
  }
}

