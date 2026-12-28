import './phone.css';
import type { Section, Slot } from '../../game/catalog-file';
import type { Front } from '../../render/catalog/front';
import { RARITY } from '../../render/catalog/paper';
import { button, make, Switch } from './dom';
import { buzz } from './wheel';

/** TRIAL (branch phone-trials): plain controls for the card catalog on a phone, four ways to compare. The one picked is kept, the rest deleted. */
export type PhoneKind = 'bar' | 'rail' | 'one' | 'list';
export const PHONE_KIND: PhoneKind | null = (['bar', 'rail', 'one', 'list'] as const).find((k) => k === new URLSearchParams(location.search).get('phone')) ?? null;
/** What the bar takes up at the bottom, in CSS px. */
export const FOOT: Readonly<Record<PhoneKind, number>> = { bar: 60, rail: 60, one: 0, list: 60 };

export interface PhoneState {
  hows: string[];
  how: number;
  ends: readonly [string, string];
  turned: boolean;
  whiches: string[];
  which: number;
  sections: { section: Section; note: string }[];
}
export interface PhoneHost {
  file(how: number): void;
  flip(): void;
  show(which: number): void;
  jump(section: number): void;
  /** Opens a drawer; words when it has only those to give. */
  open(cell: number): string | null;
}
export interface PhoneCell {
  front: Front;
  section: number;
  slot: Slot | null;
}

export class PhoneControls {
  readonly el = make('div', 'cp');
  private readonly sheet = make('div', 'cp-sheet');
  private readonly rail = make('div', 'cp-rail');
  private readonly list = make('div', 'cp-list');
  private readonly bubble = make('div', 'cp-bubble');
  private readonly bar = make('div', 'cp-bar');
  private state: PhoneState | null = null;
  private at = 0;
  private upFor: 'place' | 'sort' | 'show' | 'all' | null = null;
  private heads: HTMLElement[] = [];
  private readonly seen: IntersectionObserver;
  private readonly draw = new WeakMap<Element, () => void>();

  constructor(private readonly kind: PhoneKind, private readonly host: PhoneHost) {
    this.el.classList.add(`is-${kind}`);
    this.sheet.hidden = this.bubble.hidden = true;
    this.sheet.setAttribute('role', 'dialog');
    this.el.append(...(kind === 'list' ? [this.list] : []), ...(kind === 'rail' ? [this.rail, this.bubble] : []), this.bar, this.sheet);
    this.seen = new IntersectionObserver((all) => {
      for (const e of all) if (e.isIntersecting) {
        this.draw.get(e.target)?.();
        this.seen.unobserve(e.target);
      }
    }, { root: this.list, rootMargin: '400px' });
    if (kind === 'rail') this.holdRail();
    this.list.addEventListener('scroll', () => {
      const y = this.list.scrollTop + 8, i = Math.max(0, this.heads.filter((h) => h.offsetTop <= y).length - 1);
      if (i !== this.at) this.here(i);
    }, { passive: true });
  }

  dispose(): void {
    this.seen.disconnect();
    this.el.remove();
  }

  set(state: PhoneState): void {
    this.state = state;
    this.dress();
  }
  /** The section the wall is at. */
  here(i: number): void {
    this.at = i;
    this.dress();
  }
  /** The plain list's rows. */
  fill(cells: readonly PhoneCell[]): void {
    if (this.kind !== 'list') return;
    this.heads = [];
    this.seen.disconnect();
    this.list.replaceChildren(...cells.flatMap((c, i) => (c.front.kind === 'title' ? [this.mark(), this.row(c, i)] : [this.row(c, i)])));
    this.list.scrollTop = 0;
  }
  scrollTo(section: number): void {
    const h = this.heads[section];
    if (h) this.list.scrollTop = section ? h.offsetTop : 0;
  }
  /** True if a sheet was up. */
  close(): boolean {
    const was = this.upFor !== null;
    this.upFor = null;
    this.sheet.hidden = true;
    return was;
  }

  /** Where a section begins: its head sticks to the top, and so does not tell. */
  private mark(): HTMLElement {
    const m = make('div');
    this.heads.push(m);
    return m;
  }
  private row({ front: f }: PhoneCell, i: number): HTMLElement {
    if (f.kind === 'title') {
      const h = make('div', 'cp-head', make('b', '', [f.no, f.name].filter(Boolean).join('  ')), make('span', '', f.note));
      if (f.sealed) h.addEventListener('click', () => (h.querySelector('span')!.textContent = this.host.open(i)));
      return h;
    }
    const pic = make('canvas', 'cp-pic'), name = make('b', '', f.kind === 'locked' ? 'Not found yet' : f.name), sub = make('span', 'cp-sub'), key = make('i', 'cp-key');
    if (f.kind !== 'guide') sub.textContent = f.tabs.length > 1 ? `In ${f.tabs.map((t) => (t.met ? t.no : '?')).join(', ')}` : '';
    if (f.kind === 'thing') {
      key.textContent = RARITY[f.rarity].letter || '%!';
      key.style.background = RARITY[f.rarity].colour;
      this.draw.set(pic, () => void f.figure.still().then((img) => {
        const k = Math.min(112 / img.width, 112 / img.height), g = pic.getContext('2d')!;
        pic.width = pic.height = 112;
        g.imageSmoothingEnabled = false;
        g.drawImage(img, 56 - (img.width * k) / 2, 56 - (img.height * k) / 2, img.width * k, img.height * k);
      }, () => undefined));
      this.seen.observe(pic);
    }
    const b = button(`cp-row is-${f.kind}`, () => {
      const words = this.host.open(i);
      if (words !== null) sub.textContent = words;
    }, pic, make('span', 'cp-words', name, sub), key);
    if (f.kind !== 'guide' && f.visitor) b.classList.add('is-visitor');
    if (f.kind === 'thing' && f.fresh) b.classList.add('is-fresh');
    return b;
  }

  private dress(): void {
    const s = this.state;
    if (!s) return;
    const now = s.sections[this.at]?.section, place = now ? [now.no, now.name].filter(Boolean).join('  ') : '', up = (k: NonNullable<typeof this.upFor>) => () => this.raise(k);
    const labelled = (cls: string, small: string, big: string, k: NonNullable<typeof this.upFor>) => button(cls, up(k), make('small', '', small), make('b', '', big));
    if (this.kind === 'bar' || this.kind === 'list')
      this.bar.replaceChildren(labelled('cp-b is-wide', 'Go to', place, 'place'), labelled('cp-b', 'Sort', s.hows[s.how]!, 'sort'), labelled('cp-b', 'Show', s.whiches[s.which]!, 'show'));
    else if (this.kind === 'one') this.bar.replaceChildren(button('cp-pill', up('all'), make('b', '', place), make('small', '', `${s.hows[s.how]}, ${s.whiches[s.which]!.toLowerCase()}`)));
    else {
      this.bar.replaceChildren(...s.hows.map((h, i) => {
        const b = button('cp-seg', () => (i === s.how ? this.host.flip() : this.host.file(i)), make('b', '', h), make('small', '', i === s.how ? (s.turned ? s.ends[1] : s.ends[0]) : ''));
        b.setAttribute('aria-pressed', String(i === s.how));
        return b;
      }), button('cp-seg is-show', () => this.host.show((s.which + 1) % 3), make('b', '', s.whiches[s.which]!), make('small', '', 'show')));
      this.rail.replaceChildren(...s.sections.map(({ section: x }, i) => {
        const m = make('span', i === this.at ? 'is-at' : '', x.no || (x.rarity ? RARITY[x.rarity].letter || '%' : x.kind === 'unfound' ? '?' : [...x.name][0]!));
        if (x.slots.some((q) => q.fresh)) m.classList.add('is-fresh');
        return m;
      }));
    }
    if (this.upFor) this.furnish();
  }

  private raise(k: NonNullable<typeof this.upFor>): void {
    if (this.upFor === k) return void this.close();
    this.upFor = k;
    this.sheet.hidden = false;
    this.furnish();
    this.sheet.querySelector('.cp-go.is-at')?.scrollIntoView({ block: 'center' });
  }
  private furnish(): void {
    const s = this.state!, k = this.upFor!, then = (f: () => void) => () => {
      if (k !== 'all') this.close();
      f();
    };
    const pick = (name: string, on: boolean, f: () => void) => {
      const b = button('cp-go', then(f), make('b', '', name));
      b.classList.toggle('is-at', on);
      return b;
    };
    const order = () => {
      const w = new Switch<'0' | '1'>('cp-order', 'Order', [['0', s.ends[0]], ['1', s.ends[1]]], (to) => to !== String(Number(s.turned)) && then(() => this.host.flip())());
      w.set(s.turned ? '1' : '0');
      return w.el;
    };
    const seg = (label: string, names: string[], at: number, f: (i: number) => void) => {
      const w = new Switch('cp-order', label, names.map((n, i) => [String(i), n] as const), (to) => +to !== at && f(+to));
      w.set(String(at));
      return w.el;
    };
    const places = () => make('div', 'cp-places', ...s.sections.map(({ section: x, note }, i) => {
      const b = button('cp-go', () => {
        this.close();
        this.host.jump(i);
      }, make('i', '', x.no), make('b', '', x.name), make('small', '', note));
      b.classList.toggle('is-at', i === this.at);
      b.classList.toggle('is-fresh', x.slots.some((q) => q.fresh));
      b.classList.toggle('is-sealed', x.sealed);
      return b;
    }));
    const was = this.sheet.querySelector('.cp-places')?.scrollTop ?? 0, inside = make('div', 'cp-in');
    if (k === 'place') inside.append(places());
    if (k === 'sort') inside.append(...s.hows.map((h, i) => pick(h, i === s.how, () => i !== s.how && this.host.file(i))), order());
    if (k === 'show') inside.append(...s.whiches.map((h, i) => pick(h, i === s.which, () => this.host.show(i))));
    if (k === 'all') inside.append(seg('Sort', s.hows, s.how, (i) => this.host.file(i)), order(), seg('Show', s.whiches, s.which, (i) => this.host.show(i)), places());
    this.sheet.replaceChildren(button('cp-scrim', () => void this.close()), inside);
    this.sheet.firstElementChild!.setAttribute('aria-label', 'Close');
    const now = this.sheet.querySelector('.cp-places');
    if (now) now.scrollTop = was;
  }

  /** A finger slides along the rail, as beside a phone's contacts. */
  private holdRail(): void {
    const { rail, bubble } = this;
    let last = -1;
    const to = (e: PointerEvent) => {
      const r = rail.getBoundingClientRect(), n = this.state!.sections.length, i = Math.max(0, Math.min(n - 1, Math.floor(((e.clientY - r.top) / r.height) * n)));
      if (i === last) return;
      last = i;
      buzz();
      this.host.jump(i);
      bubble.hidden = false;
      bubble.textContent = this.state!.sections[i]!.section.name;
      bubble.style.top = `${rail.offsetTop + ((i + 0.5) / n) * rail.offsetHeight}px`;
    };
    rail.addEventListener('pointerdown', (e) => {
      last = -1;
      rail.setPointerCapture(e.pointerId);
      to(e);
    });
    rail.addEventListener('pointermove', (e) => rail.hasPointerCapture(e.pointerId) && to(e));
    for (const end of ['pointerup', 'pointercancel'] as const) rail.addEventListener(end, () => (bubble.hidden = true));
  }
}
