import './bar.css';
import type { Section } from '../../game/catalog-file';
import { text } from '../../text';
import { button, make, Switch } from './dom';

/**
 * The card catalog's controls on a phone: three plain buttons along the bottom, each of which raises a list to choose from. The dial, the
 * latch, the switch and the drum are for a pointer and a wide window (owner, 2026-12-28: "the phone should use something less tactile and more practical").
 */

/** How high it is, in CSS px (bar.css). */
export const BAR = 60;

export interface BarSetting {
  hows: readonly string[];
  how: number;
  ends: readonly [string, string];
  turned: boolean;
  whiches: readonly string[];
  which: number;
  sections: readonly { section: Section; note: string }[];
}
export interface BarHost {
  file(how: number): void;
  flip(): void;
  show(which: number): void;
  goTo(section: number): void;
}
type List = 'place' | 'sort' | 'show';

export class Bar {
  readonly el = make('div', 'cb');
  private readonly sheet = make('div', 'cb-sheet');
  private readonly keys: Record<List, { el: HTMLButtonElement; set: HTMLElement }>;
  private setting: BarSetting | null = null;
  private at = 0;
  private up: List | null = null;

  constructor(private readonly host: BarHost) {
    const key = (list: List, words: string) => {
      const set = make('b'), el = button(`cb-key is-${list}`, () => (this.up === list ? this.shut() : this.raise(list)), make('small', '', words), set);
      el.setAttribute('aria-haspopup', 'dialog');
      return { el, set };
    };
    this.keys = { place: key('place', text('cabinet.bar.go-to')), sort: key('sort', text('cabinet.bar.sort')), show: key('show', text('cabinet.wall.latch')) };
    this.sheet.setAttribute('role', 'dialog');
    this.el.append(this.sheet, make('div', 'cb-bar', ...Object.values(this.keys).map((k) => k.el)));
    this.shut();
  }

  set(to: BarSetting): void {
    this.setting = to;
    this.dress();
    if (this.up) this.fill();
  }
  /** The section the wall is at. */
  here(section: number): void {
    if (section === this.at) return;
    this.at = section;
    this.dress();
  }

  get isUp(): boolean {
    return this.up !== null;
  }
  shut(): void {
    const { up } = this, had = this.sheet.contains(document.activeElement);
    this.up = null;
    this.sheet.hidden = true;
    this.sheet.replaceChildren();
    for (const k of Object.values(this.keys)) k.el.setAttribute('aria-expanded', 'false');
    if (up && had) this.keys[up].el.focus({ preventScroll: true });
  }

  private raise(list: List): void {
    this.shut();
    this.up = list;
    this.sheet.hidden = false;
    this.keys[list].el.setAttribute('aria-expanded', 'true');
    this.sheet.setAttribute('aria-label', this.keys[list].el.querySelector('small')!.textContent!);
    this.fill();
    const now = this.sheet.querySelector<HTMLElement>('[aria-current]') ?? this.sheet.querySelector<HTMLElement>('.cb-go');
    now?.scrollIntoView?.({ block: 'center' });
    now?.focus({ preventScroll: true });
  }

  private dress(): void {
    const s = this.setting;
    if (!s) return;
    const now = s.sections[this.at]?.section;
    this.keys.place.set.textContent = now ? [now.no, now.name].filter(Boolean).join('  ') : '';
    this.keys.sort.set.textContent = s.hows[s.how]!;
    this.keys.show.set.textContent = s.whiches[s.which]!;
  }

  private fill(): void {
    const s = this.setting!, list = make('div', 'cb-list'), then = (f: () => void) => () => {
      this.shut();
      f();
    };
    const go = (on: boolean, f: () => void, ...what: (Node | string)[]) => {
      const b = button('cb-go', then(f), ...what);
      if (on) b.setAttribute('aria-current', 'true');
      list.append(b);
      return b;
    };
    if (this.up === 'place')
      s.sections.forEach(({ section, note }, i) => {
        const b = go(i === this.at, () => this.host.goTo(i), make('i', '', section.no), make('b', '', section.name), make('small', '', note));
        b.classList.toggle('is-fresh', section.slots.some((x) => x.fresh));
        b.classList.toggle('is-sealed', section.sealed);
      });
    if (this.up === 'show') s.whiches.forEach((words, i) => go(i === s.which, () => this.host.show(i), make('b', '', words)));
    if (this.up === 'sort') {
      s.hows.forEach((words, i) => go(i === s.how, () => i !== s.how && this.host.file(i), make('b', '', words)));
      const now = s.turned ? 'turned' : 'straight', order = new Switch<'straight' | 'turned'>('cb-order', text('cabinet.wall.order'), [['straight', s.ends[0]], ['turned', s.ends[1]]], (to) => then(() => to !== now && this.host.flip())());
      order.set(now);
      list.append(order.el);
    }
    const away = button('cb-away', () => this.shut());
    away.setAttribute('aria-label', text('cabinet.bar.close'));
    this.sheet.replaceChildren(away, list);
  }
}
