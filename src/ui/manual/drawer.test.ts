// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STACK_ORDER, type LayerId } from '../../core/layers';
import { castKeyOf, MANUAL_ENTRIES, manualEntryById, manualStore, type ManualEntry } from '../../game/manual';
import { manTag } from '../../game/manual-book';
import { drawers, inOrder, letter, order, type Drawer } from '../../game/manual-file';
import { DEFAULT_PREFS, prefs } from '../../prefs';
import { sound } from '../../audio/sound';
import { STUCK_SECS } from '../../game/stuck';
import { text } from '../../text';
import { DrawerView } from './drawer';
import type { LivePlate } from './live';

const entry = (id: string): ManualEntry => {
  const e = manualEntryById(id);
  if (!e) throw new Error(`no entry ${id}`);
  return e;
};
const drawerOf = (id: string) => drawers('layer', manualStore).find((d) => d.id === id)!;
const reachAll = () => STACK_ORDER.forEach((l) => manualStore.noteReached(l));
const logIn = (layer: LayerId, n: number) => {
  const es = drawerOf(layer).entries.slice(0, n);
  for (const e of es) manualStore.log(e.id, layer);
  return es;
};

function view() {
  const el = document.createElement('div');
  el.className = 'mn-live';
  const plate = { el, state: 'live' as LivePlate['state'], room: { w: 100, h: 80, tilted: 120 }, show: vi.fn(), fit: vi.fn(), dispose: vi.fn() };
  const open = vi.fn(), sort = vi.fn(), v = new DrawerView({ live: plate as unknown as LivePlate, open, sort });
  document.body.append(v.el);
  const q = <T extends HTMLElement = HTMLElement>(sel: string) => v.el.querySelector<T>(sel)!, qa = (sel: string) => [...v.el.querySelectorAll<HTMLElement>(sel)];
  return { v, plate, open, sort, q, qa, cards: () => qa('.mn-it') as HTMLButtonElement[], up: () => !q('.mn-card').hidden, title: () => q('.mn-card-name').textContent };
}
let id = 0;
/** A press at x, y on an element, moved and let go, and the click a browser makes of it there. */
function swipe(on: Element, dx: number, dy = 0, pointerType = 'touch') {
  const pointerId = ++id, at = (type: string, x: number, y: number) => on.dispatchEvent(new PointerEvent(type, { clientX: 200 + x, clientY: 200 + y, pointerId, pointerType, button: 0, bubbles: true }));
  at('pointerdown', 0, 0);
  at('pointermove', dx / 2, dy / 2);
  at('pointermove', dx, dy);
  at('pointerup', dx, dy);
  on.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));
}

beforeEach(() => {
  document.body.replaceChildren();
  manualStore.reset();
  prefs.set({ ...DEFAULT_PREFS, motion: 'full' });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('a drawer', () => {
  it('has the found cards first, by name, then a "?" for each of the rest', () => {
    reachAll();
    logIn('kernel', 5);
    const t = view(), d = drawerOf('kernel');
    t.v.show(d, 'name');
    expect(t.cards()).toHaveLength(d.entries.length);
    expect(t.cards().slice(0, 5).map((c) => c.querySelector('.mn-it-name')!.textContent)).toEqual(d.entries.slice(0, 5).map((e) => e.name));
    for (const c of t.cards().slice(5)) expect(c.textContent).toBe('?');
    expect(t.q('.mn-drawer-name').textContent).toBe('Kernel');
  });

  it('gives nothing away by an unfound card, and lays them in the order that says nothing', () => {
    reachAll();
    logIn('firmware', 2);
    const t = view(), d = drawerOf('firmware');
    t.v.show(d, 'rarity');
    const unfound = order(d, 'rarity', manualStore).slice(2);
    expect(unfound).toEqual([...unfound].sort(inOrder(manualStore)));
    const cards = t.cards().slice(2);
    expect(new Set(cards.map((c) => c.outerHTML)).size).toBe(1); // all alike
    for (const e of unfound) for (const secret of [e.id, e.name, manTag(e), ...e.sightings.map((s) => castKeyOf(s) ?? e.id)]) expect(cards[0]!.outerHTML).not.toContain(secret);
  });

  it('keeps an unfound card where it is: tried, it shakes and slams once, and says only that it is stuck', () => {
    reachAll();
    logIn('firmware', 2);
    const play = vi.spyOn(sound, 'playDrawer').mockImplementation(() => undefined), shake = vi.fn(), t = view(), d = drawerOf('firmware');
    HTMLElement.prototype.animate = shake;
    t.v.show(d, 'name');
    const e = order(d, 'name', manualStore)[2]!, it = t.cards()[2]!;
    it.click();
    it.click(); // while it still shakes
    expect(t.up()).toBe(false);
    expect(shake).toHaveBeenCalledTimes(1);
    const [steps, ms] = shake.mock.calls[0]! as [Keyframe[], number];
    expect(steps[0]).toEqual(steps.at(-1));
    expect(ms).toBe(STUCK_SECS * 1000);
    expect(play.mock.calls.filter(([n]) => n === 'shut')).toHaveLength(1);
    expect(t.q('[role="status"]').textContent).toBe(text('cabinet.drawer.stuck'));
    expect(e.rumour).toBeTruthy();
    expect(t.v.el.textContent).not.toContain(e.rumour);
    // Nor is it reached from the last card that was found.
    t.v.lift(1);
    const { title } = t, last = title();
    expect(t.qa('.mn-step').at(-1)!.getAttribute('aria-disabled')).toBe('true');
    t.v.step(1);
    expect(title()).toBe(last);
  });

  it('shows stills and drawings, loads them only as they are needed, and never a model', () => {
    reachAll();
    for (const e of MANUAL_ENTRIES) if (e.sightings.some((s) => s.layer === 'kernel')) manualStore.log(e.id, 'kernel');
    const t = view();
    t.v.show(drawerOf('kernel'), 'name');
    const imgs = t.qa('.mn-it img') as HTMLImageElement[];
    expect(imgs.length).toBeGreaterThan(20);
    for (const i of imgs) expect(i.loading).toBe('lazy');
    expect(t.qa('.mn-it canvas').length).toBeGreaterThan(0); // Lock Ness, from the 2D world
    expect(t.plate.show).not.toHaveBeenCalled();
  });

  it('shows a thing as it looks in this layer, and where it was not seen here, as it was seen', () => {
    reachAll();
    manualStore.log('crit-sentinel', 'firmware');
    const t = view(), pic = () => t.cards()[0]!.querySelector('img')!.src;
    t.v.show(drawerOf('ring-1'), 'name');
    expect(pic()).not.toContain('r1-sentinel');
    manualStore.log('crit-sentinel', 'ring-1');
    t.v.show(drawerOf('ring-1'), 'name');
    expect(pic()).toContain('r1-sentinel');
  });

  it('that is sealed has its name and the depth it takes, and no cards', () => {
    const t = view();
    t.v.show(drawerOf('firmware'), 'name');
    expect(t.cards()).toEqual([]);
    expect(t.q('.mn-drawer-name').textContent).toBe('Firmware');
    expect(t.q('.mn-sealed').textContent).toContain('31');
    expect(t.q('.mn-sealed').textContent).toContain('1225');
    t.v.show(drawerOf('kernel'), 'name');
    expect(t.q('.mn-sealed').textContent).toContain('15');
    t.v.show(drawerOf('jit'), 'name');
    expect(t.q('.mn-sealed').textContent).toContain('265');
    expect(t.q('.mn-strip').hidden && t.q('.mn-sort').hidden).toBe(true);
  });

  it('starts the first with the card on how to read the manual', () => {
    reachAll();
    const t = view();
    t.v.show(drawerOf(STACK_ORDER[0]!), 'rarity');
    expect(t.cards()[0]!.textContent).toBe('intro(7)');
    t.v.lift(0);
    expect(t.title()).toBe('intro — how to read this manual');
    expect(t.q('.mn-card-open').hidden).toBe(true);
    expect(t.plate.show.mock.calls.every(([key]) => key === null)).toBe(true);
    t.v.show(drawerOf('kernel'), 'name');
    expect(t.up()).toBe(false);
    expect(t.cards()[0]!.textContent).toBe('?');
  });

  it('asks for the other order where there is one', () => {
    reachAll();
    const t = view();
    for (const e of [...drawerOf('kernel').entries]) manualStore.log(e.id, 'kernel');
    t.v.show(drawerOf('kernel'), 'name');
    const [az, rarest] = t.qa('.mn-sort button') as [HTMLElement, HTMLElement];
    expect([az, rarest].map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'false']);
    rarest.click();
    expect(t.sort.mock.calls).toEqual([['rarity']]);
    const common = drawers('rarity', manualStore)[0]!;
    t.v.show(common, 'name');
    expect(t.q('.mn-sort').hidden).toBe(true);
  });
});

describe('the letters down its side', () => {
  /** Lays the cards out four to a row, 100 px a row, for happy-dom lays out nothing. */
  const laidOut = (t: ReturnType<typeof view>) => vi.spyOn(HTMLElement.prototype, 'offsetTop', 'get').mockImplementation(function (this: HTMLElement) {
    const i = t.cards().indexOf(this as HTMLButtonElement);
    return i < 0 ? 0 : Math.floor(i / 4) * 100;
  });
  const full = () => {
    reachAll();
    for (const e of MANUAL_ENTRIES) if (e.sightings.some((s) => s.layer === 'kernel')) manualStore.log(e.id, 'kernel');
    const t = view(), d = drawerOf('kernel');
    laidOut(t);
    t.v.show(d, 'name');
    const strip = t.q('.mn-strip');
    vi.spyOn(strip, 'getBoundingClientRect').mockReturnValue(new DOMRect(344, 0, 46, 260));
    return { ...t, d, strip, letters: [...new Set(d.entries.map(letter))] };
  };

  it('are those that have a card, once each', () => {
    const { strip, letters } = full();
    expect(letters.length).toBeGreaterThan(8);
    expect([...strip.querySelectorAll('span')].map((s) => s.textContent)).toEqual(letters);
    expect(strip.getAttribute('role')).toBe('slider');
  });

  it('run to a letter under the finger, shown large, and by the keys', () => {
    const { strip, letters, q, cards, d } = full(), grid = q('.mn-grid'), top = (l: string) => cards()[d.entries.findIndex((e) => letter(e) === l)]!.offsetTop;
    const touch = (type: string, y: number) => strip.dispatchEvent(new PointerEvent(type, { clientX: 350, clientY: y, pointerId: 9, pointerType: 'touch', bubbles: true }));
    const mid = (i: number) => ((i + 0.5) / letters.length) * 260;
    touch('pointerdown', mid(3));
    expect(q('.mn-letter').textContent).toBe(letters[3]);
    expect(q('.mn-letter').hidden).toBe(false);
    touch('pointermove', mid(6));
    expect(q('.mn-letter').textContent).toBe(letters[6]);
    expect(Math.abs(grid.scrollTop - top(letters[6]!))).toBeLessThan(12);
    touch('pointermove', 9999);
    expect(strip.getAttribute('aria-valuetext')).toBe(letters.at(-1));
    touch('pointerup', 9999);
    expect(q('.mn-letter').hidden).toBe(true);
    strip.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    strip.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(strip.getAttribute('aria-valuetext')).toBe(letters[1]);
  });

  // Bug (checked at 844x390, 2026-12-26): 23 letters of 14 px lay over each other in under 10 px each.
  it('show as many as fit when the drawer is low, the one it is at always, and the finger still reaches them all', () => {
    let grown: (() => void)[] = [];
    vi.stubGlobal('ResizeObserver', class { constructor(private readonly f: () => void) {} observe(on: Element) { if (on.classList.contains('mn-strip')) grown.push(this.f); } disconnect() { grown = grown.filter((f) => f !== this.f); } unobserve() {} });
    const t = full(), { strip, letters, q } = t, high = vi.spyOn(strip, 'clientHeight', 'get').mockReturnValue(letters.length * 14 + 8);
    const shown = () => [...strip.children].flatMap((c, i) => (c.classList.contains('is-between') ? [] : [i]));
    const run = () => grown.forEach((f) => f());
    run();
    expect(shown()).toHaveLength(letters.length);
    high.mockReturnValue(100);
    run();
    const few = shown();
    expect(few.length).toBeGreaterThan(3);
    expect(few.length * 13).toBeLessThanOrEqual(100);
    const touch = (type: string, i: number) => strip.dispatchEvent(new PointerEvent(type, { clientX: 350, clientY: ((i + 0.5) / letters.length) * 260, pointerId: 9, pointerType: 'touch', bubbles: true }));
    touch('pointerdown', 0);
    for (let i = 1; i < letters.length; i++) {
      touch('pointermove', i);
      expect(q('.mn-letter').textContent).toBe(letters[i]);
      expect(shown()).toContain(i);
      const gaps = shown().slice(1).map((n, k) => n - shown()[k]!);
      expect(Math.min(...gaps) * (100 / letters.length)).toBeGreaterThanOrEqual(12); // none lies over the next
    }
    t.v.dispose();
    expect(grown).toHaveLength(0);
  });

  it('let go of a finger that is lifted elsewhere, and of a stale one for a new one', () => {
    const { strip, letters, q } = full(), mid = (i: number) => ((i + 0.5) / letters.length) * 260;
    const at = (on: Element, type: string, y: number, pointerId = 1) => on.dispatchEvent(new PointerEvent(type, { clientX: 350, clientY: y, pointerId, pointerType: 'mouse', isPrimary: true, bubbles: true }));
    at(strip, 'pointerdown', mid(3));
    at(document.body, 'pointerup', 900);
    expect(q('.mn-letter').hidden).toBe(true);
    at(strip, 'pointermove', mid(6)); // only passing over
    expect(strip.getAttribute('aria-valuetext')).toBe(letters[3]);
    at(strip, 'pointerdown', mid(3)); // its end is never heard at all
    at(strip, 'pointerdown', mid(5), 2);
    expect(strip.getAttribute('aria-valuetext')).toBe(letters[5]);
    at(strip, 'pointerup', mid(5), 2);
    expect(q('.mn-letter').hidden).toBe(true);
  });

  it('keep the one chosen at the foot of the drawer, where it cannot come to the top, until the player scrolls', () => {
    const { strip, letters, q, v, d } = full(), grid = q('.mn-grid'), says = () => strip.getAttribute('aria-valuetext'), foot = 180;
    let top = 0;
    Object.defineProperty(grid, 'scrollTop', { get: () => top, set: (y: number) => (top = Math.min(foot, y)) });
    vi.spyOn(grid, 'scrollHeight', 'get').mockReturnValue(foot + 200);
    vi.spyOn(grid, 'clientHeight', 'get').mockReturnValue(200);
    const key = (k: string) => {
      strip.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
      grid.dispatchEvent(new Event('scroll'));
    };
    key('Home');
    for (const l of letters.slice(1)) {
      key('ArrowDown');
      expect(says()).toBe(l);
    }
    key('ArrowUp');
    expect(says()).toBe(letters.at(-2));
    v.show(d, 'name'); // and when something was logged
    expect(says()).toBe(letters.at(-2));
    top = 0;
    grid.dispatchEvent(new Event('scroll'));
    expect(says()).toBe(letters[0]);
  });

  it('are not there when rarest comes first, nor for one letter, nor for things not found', () => {
    const t = full();
    t.v.show(t.d, 'rarity');
    expect(t.strip.hidden).toBe(true);
    t.v.show(drawers('rarity', manualStore)[0]!, 'name');
    expect(t.strip.hidden).toBe(false);
    t.v.show(drawers('name', manualStore)[1]!, 'name');
    expect(t.strip.hidden).toBe(true);
    t.v.show(drawers('name', manualStore).at(-1)!, 'name');
    expect(t.q('.mn-drawer-name').textContent).toBe('Not found');
    expect(t.strip.hidden).toBe(true);
  });
});

describe('a lifted card', () => {
  const lifted = (at = 1) => {
    reachAll();
    logIn('firmware', 4);
    const t = view(), d = drawerOf('firmware');
    t.v.show(d, 'name');
    t.cards()[at]!.click();
    return { ...t, d, card: t.q('.mn-card'), creature: t.plate.el };
  };

  it('shows the creature, its rarity and a line, and opens its page', () => {
    const { d, card, title, plate, creature, open, q } = lifted(), e = d.entries[1]!;
    expect(title()).toBe(e.name);
    expect(card.textContent).toContain(e.rarity);
    expect(card.textContent).toContain(e.blurb);
    expect(plate.show).toHaveBeenLastCalledWith(castKeyOf(e.sightings.find((s) => s.layer === 'firmware')!), e.name);
    expect(card.contains(creature)).toBe(true);
    q('.mn-card-open').click();
    expect(open.mock.calls).toEqual([[e]]);
  });

  it('goes on with a swipe of 40 px that starts off the creature, and stops at the ends', () => {
    const { d, card, title } = lifted(), names = d.entries.map((e) => e.name);
    swipe(card, -39);
    expect(title()).toBe(names[1]);
    swipe(card, -40);
    expect(title()).toBe(names[2]);
    swipe(card, 60);
    swipe(card, 60);
    expect(title()).toBe(names[0]);
    swipe(card, 60);
    expect(title()).toBe(names[0]);
    swipe(card, -45, 80); // more down than across
    expect(title()).toBe(names[0]);
  });

  it('stays while the creature on it is dragged', () => {
    const { creature, title, d, plate } = lifted();
    const before = plate.show.mock.calls.length;
    swipe(creature, -120);
    expect(title()).toBe(d.entries[1]!.name);
    expect(plate.show).toHaveBeenCalledTimes(before);
  });

  // Bug (final review, 2026-12-26): where there was no model, dragging its picture did nothing at all.
  it('goes on with a swipe on a picture that is not alive', () => {
    const { creature, title, d, plate } = lifted();
    plate.state = 'still';
    swipe(creature, -120);
    expect(title()).toBe(d.entries[2]!.name);
  });

  // Bug (review, 2026-12-25): the end of a press let go of off the card was never heard, so the next click counted as a swipe from its start.
  it('forgets a press that ends off the card, and a stale one for a new one', () => {
    const { q, open, title, d, card } = lifted(), name = d.entries[1]!.name, button = q('.mn-card-open');
    const at = (on: Element, type: string, x: number) => on.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: 200, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, bubbles: true }));
    const click = () => {
      at(button, 'pointerdown', 150);
      at(button, 'pointerup', 150);
      button.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));
    };
    at(card, 'pointerdown', 2);
    at(document.body, 'pointerup', -30);
    at(card, 'pointermove', 150); // only passing over
    click();
    expect(title()).toBe(name);
    expect(open.mock.calls).toEqual([[d.entries[1]]]);
    at(card, 'pointerdown', 2); // its end is never heard at all
    click();
    expect(title()).toBe(name);
    expect(open).toHaveBeenCalledTimes(2);
    at(card, 'pointerdown', 2); // dragged, and its end not heard
    at(card, 'pointermove', 30);
    click();
    expect(title()).toBe(name);
    expect(open).toHaveBeenCalledTimes(3);
  });

  it('keeps the focus on the key that comes to an end', () => {
    const { qa, title, d } = lifted(1), [prev] = qa('.mn-step') as HTMLButtonElement[];
    prev!.focus();
    prev!.click();
    expect(title()).toBe(d.entries[0]!.name);
    expect(prev!.getAttribute('aria-disabled')).toBe('true');
    expect(prev!.disabled).toBe(false); // or the browser would take the focus from it
    prev!.click();
    expect(title()).toBe(d.entries[0]!.name);
  });

  it('presses nothing with the click that ends a drag', () => {
    const { q, open, title, d, up } = lifted();
    swipe(q('.mn-card-open'), -20);
    expect(open).not.toHaveBeenCalled();
    swipe(q('.mn-card-back'), -50);
    expect(up()).toBe(true);
    expect(title()).toBe(d.entries[2]!.name);
    q('.mn-card-open').click(); // by the keyboard, straight after
    expect(open).toHaveBeenCalledTimes(1);
  });

  // Bug (final review, 2026-12-26): a row out of view always went to the top of the drawer.
  it('scrolls its row just into view, by the way it is out of it, and not at all when it is in it', () => {
    const t = lifted(0), grid = t.q('.mn-grid'), went = vi.fn();
    const at = (n: number) => 100 * t.cards().indexOf(t.cards()[n]!);
    vi.spyOn(HTMLElement.prototype, 'offsetTop', 'get').mockImplementation(function (this: HTMLElement) { return 100 * t.cards().indexOf(this as HTMLButtonElement); });
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function (this: HTMLElement) { return this === t.card ? 150 : 90; });
    vi.spyOn(grid, 'clientHeight', 'get').mockReturnValue(450); // 300 of it above the lifted card
    grid.scrollTo = went as never;
    grid.scrollTop = 0;
    t.v.lift(1);
    expect(went).not.toHaveBeenCalled();
    t.v.lift(3);
    const { top } = went.mock.calls[0]![0] as { top: number };
    expect(top + 300 - (at(3) + 90)).toBeGreaterThanOrEqual(0); // its foot is in view
    expect(top + 300 - (at(3) + 90)).toBeLessThan(20); // and only just
    grid.scrollTop = 250;
    t.v.lift(1);
    const back = went.mock.calls[1]![0] as { top: number };
    expect(at(1) - back.top).toBeGreaterThanOrEqual(0);
    expect(at(1) - back.top).toBeLessThan(20);
  });

  it('goes by its buttons, and is put back, which lets go of the plate', () => {
    const { qa, q, title, d, up, plate, cards } = lifted(0), names = d.entries.map((e) => e.name);
    const [prev, , next] = qa('.mn-step') as HTMLButtonElement[];
    expect(prev!.getAttribute('aria-disabled')).toBe('true');
    next!.click();
    expect(title()).toBe(names[1]);
    expect(prev!.getAttribute('aria-disabled')).toBe('false');
    q('.mn-card-back').click();
    expect(up()).toBe(false);
    expect(plate.show).toHaveBeenLastCalledWith(null, '');
    expect(document.activeElement).toBe(cards()[1]);
  });

  it('uses the drawing of what no room holds, without the plate', () => {
    reachAll();
    manualStore.log('lock-ness', 'ring-3');
    const t = view();
    t.v.show(drawerOf('ring-3'), 'name');
    t.v.lift(0);
    expect(t.title()).toBe('Lock Ness');
    expect(t.q('.mn-card canvas')).not.toBeNull();
    expect(t.q('.mn-card').contains(t.plate.el)).toBe(false);
    expect(t.plate.show.mock.calls.every(([key]) => key === null)).toBe(true);
  });

  it('lifts without moving under reduced motion', () => {
    expect(lifted().card.classList.contains('is-lifting')).toBe(true);
    document.body.replaceChildren();
    prefs.set({ ...DEFAULT_PREFS, motion: 'reduced' });
    expect(lifted().card.classList.contains('is-lifting')).toBe(false);
  });

  it('does not dry a stamp, and its card and the drawer have a dot until something does', () => {
    const { cards, v } = lifted();
    expect(cards().filter((c) => c.querySelector('.mn-new'))).toHaveLength(4);
    expect(manualStore.unreadCount()).toBe(4);
    manualStore.markRead(drawerOf('firmware').entries[1]!.id);
    v.show(drawerOf('firmware'), 'name');
    expect(cards().filter((c) => c.querySelector('.mn-new'))).toHaveLength(3);
  });
});

describe('the same drawer shown again', () => {
  it('keeps its place, its cards, the focus and the lifted card', () => {
    reachAll();
    logIn('firmware', 4);
    const t = view(), show = (d: Drawer = drawerOf('firmware')) => t.v.show(d, 'name');
    show();
    t.v.lift(1);
    const name = t.title(), was = t.cards(), calls = t.plate.show.mock.calls.length;
    t.q('.mn-grid').scrollTop = 40;
    t.q('.mn-card-open').focus();
    manualStore.log(drawerOf('firmware').entries.at(-1)!.id, 'firmware');
    show();
    expect(t.title()).toBe(name);
    expect(t.q('.mn-grid').scrollTop).toBe(40);
    expect(document.activeElement).toBe(t.q('.mn-card-open'));
    expect(t.plate.show).toHaveBeenCalledTimes(calls); // the creature stays as it is turned
    expect(t.cards().filter((c) => was.includes(c)).length).toBeGreaterThanOrEqual(was.length - 1);
    was[2]!.focus();
    show();
    expect(document.activeElement).toBe(was[2]);
  });

  it('turns a "?" into what it is once that is found', () => {
    reachAll();
    const t = view();
    t.v.show(drawerOf('firmware'), 'name');
    const e = drawerOf('firmware').entries[5]!;
    expect(t.cards()[0]!.textContent).toBe('?');
    manualStore.log(e.id, 'firmware');
    t.v.show(drawerOf('firmware'), 'name');
    t.v.lift(0);
    expect(t.title()).toBe(e.name);
    expect(entry(e.id).name).toBe(e.name);
  });
});
