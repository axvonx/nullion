// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STACK_ORDER, type LayerId } from '#src/core/layers';
import { sound } from '#src/audio/sound';
import { homes } from '#src/game/catalog-file';
import { CATALOG_ENTRIES, catalogStore } from '#src/game/catalog';
import { SLAM, STILL } from '#src/game/stuck';
import { DEFAULT_PREFS, prefs } from '#src/prefs';
import type { Front } from '#src/render/catalog/front';
import type { Page } from '#src/render/catalog/opened';
import { Missing } from '#src/render/models/missing';
import { store } from '#src/storage';
import { text } from '#src/text';
import { PLACE } from './place';

/** The wall without its pictures: what it was told, and hooks that answer at once. */
const walls = vi.hoisted(() => [] as FakeWall[]);
interface FakeWall {
  list: Front[];
  strained: number[];
  page: Page | null;
  out: number;
  disposed: boolean;
}
vi.mock('#src/render/catalog/wall', () => ({
  Wall: class {
    list: Front[] = []; strained: number[] = []; out = -1; picked = -1; over = -1; cols = 5; at = 0; goal = 0; rowPx = 100; rolling = false; calm = false; disposed = false; view = {}; hub = [0, 0];
    panel = { invite() {}, twist() {}, drop: () => 0 };
    opened: { t: number; page: Page | null; changing: boolean; unfold(): void; shut(): void; pull(): void; turn(): void; rattle: (l: string) => void; turnTo(p: Page): void };
    constructor(_c: unknown, _g: unknown, hooks: { shut(): void; landed(): void }) {
      this.opened = { t: 0, page: null, changing: false, unfold: () => { this.opened.t = 1; hooks.landed(); }, shut: () => { this.opened.t = 0; hooks.shut(); }, pull() {}, turn() {}, rattle: vi.fn(), turnTo: (p) => { this.opened.page = p; } };
      walls.push(this as unknown as FakeWall);
    }
    get page() { return this.opened.page; }
    file(list: Front[], { row }: { row: number }) { this.list = list; this.at = this.goal = row; }
    refresh(list: Front[]) { this.list = list; }
    take(i: number, _f: Front, p: Page) { this.out = i; this.opened.page = p; }
    change(i: number, _f: Front, p: Page) { this.out = i; this.opened.page = p; }
    strain(i: number) { this.strained.push(i); return this.strained.length === 1; }
    scrollTo(r: number) { this.at = this.goal = r; }
    rect() { return { x: 0, y: 0, w: 10, h: 100 }; }
    openedAt() { return [0, 0]; } tabAt() { return [0, 0]; } linkAt() { return [0, 0]; }
    phone = narrow.on; size() {} set() {} reveal() {} wake() {} point() {} hold() {} hit() { return aim.at; }
    dispose() { this.disposed = true; }
  },
}));
/** Whether the window is a phone's. */
const narrow = vi.hoisted(() => ({ on: false }));
/** What the pointer is over. */
const aim = vi.hoisted(() => ({ at: { at: 'nothing' } as object }));
const files = vi.hoisted(() => ({ get: () => Promise.resolve({}) as Promise<unknown> }));
vi.mock('#src/render/catalog/stuff', () => ({ stuffFiles: () => files.get() }));

const { CardCatalog } = await import('./card-catalog');

const many = CATALOG_ENTRIES.find((e) => homes(e).length >= 4)!, [first, second] = homes(many) as [LayerId, LayerId];
const wall = () => walls.at(-1)!, thing = (f: Front) => f.kind === 'thing', q = (sel: string) => document.querySelector<HTMLElement>(sel);
const press = (key: string) => (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
const made: InstanceType<typeof CardCatalog>[] = [];
async function opened(entry?: string, layer?: LayerId) {
  const m = new CardCatalog(document.body);
  made.push(m);
  m.open(entry, layer);
  await vi.dynamicImportSettled();
  await new Promise((r) => setTimeout(r, 0));
  return m;
}

beforeEach(() => {
  vi.stubGlobal('WebGL2RenderingContext', class {});
  document.body.replaceChildren();
  walls.length = 0;
  aim.at = { at: 'nothing' };
  narrow.on = false;
  files.get = () => Promise.resolve({});
  catalogStore.reset();
  store.record('manual.spread', PLACE).remove();
});
afterEach(() => {
  for (const m of made.splice(0)) {
    m.close();
    m.dispose();
  }
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('the card catalog', () => {
  it('opens at a creature in the layer it was met in, and its page is read', async () => {
    catalogStore.log(many.id, first);
    catalogStore.log(many.id, second);
    await opened(many.id, second);
    expect(wall().page).toMatchObject({ key: many.id, layer: second, stamp: { wet: true } });
    expect(wall().list[wall().out]).toMatchObject({ kind: 'thing', key: many.id, lit: second, visitor: true });
    expect(catalogStore.isUnread(many.id)).toBe(false);
    expect(q('.ct-page h3')!.textContent).toBe(many.name);
  });

  it('turns to another layer by its tab, and only where it was met', async () => {
    catalogStore.log(many.id, first);
    catalogStore.log(many.id, second);
    await opened(many.id, first);
    press('ArrowDown');
    expect(wall().page!.layer).toBe(second);
    press('ArrowDown');
    expect(wall().page!.layer).toBe(second);
    q(`.ct-page [data-id="${homes(many)[2]}"]`)!.click();
    expect(wall().page!.layer).toBe(second);
  });

  it('gives nothing away of what was not found: a locked drawer has no name', async () => {
    STACK_ORDER.forEach((l) => catalogStore.noteReached(l));
    await opened(many.id);
    expect(wall().out).toBe(-1);
    expect(wall().strained).toHaveLength(1);
    expect(wall().list.some(thing)).toBe(false);
    for (const f of wall().list) if (f.kind === 'locked') expect(Object.keys(f)).not.toContain('name');
  });

  // Owner, 2026-12-28: it gave a slip of paper with a hint on it ("look under the tower").
  it('says of what was not found only that its drawer is stuck, which rattles and slams shut, once at a time', async () => {
    STACK_ORDER.forEach((l) => catalogStore.noteReached(l));
    const play = vi.spyOn(sound.drawers, 'play').mockImplementation(() => undefined), hinted = CATALOG_ENTRIES.find((e) => e.rumour && homes(e).length)!, m = await opened(hinted.id);
    expect(q('.ct-said')!.textContent).toBe(text('cabinet.drawer.stuck'));
    expect(m.el.textContent).not.toContain(hinted.rumour);
    const heard = (name: string) => play.mock.calls.filter(([n]) => n === name).map(([, o]) => o!.wait ?? 0), calls = play.mock.calls.length;
    expect(heard('paper')).toEqual([]);
    expect(heard('open2')).toHaveLength(3); // scrapes out, and catches
    expect(heard('locked')).toHaveLength(3);
    heard('locked').forEach((at, i) => expect(at).toBeGreaterThan(heard('open2')[i]!));
    expect(heard('shut')[0]).toBeCloseTo(SLAM, 1);
    expect(Math.max(...heard('locked'))).toBeLessThan(SLAM);
    press('Enter'); // while it still shakes
    expect([wall().strained.length, play.mock.calls.length]).toEqual([2, calls]);
  });

  it('is as mute about a layer that was not reached', async () => {
    const play = vi.spyOn(sound.drawers, 'play').mockImplementation(() => undefined);
    await opened(many.id, first);
    const i = wall().list.findIndex((f) => f.kind === 'title' && f.sealed);
    expect(i).toBeGreaterThanOrEqual(0);
    wall().strained.length = 0;
    play.mockClear();
    aim.at = { at: 'drawer', i };
    point('pointerdown', 10, 10);
    point('pointerup', 10, 10);
    expect(wall().strained).toEqual([i]);
    expect(q('.ct-said')!.textContent).toBe(text('cabinet.drawer.stuck'));
    expect(play.mock.calls.map(([n]) => n)).toContain('shut');
  });

  it('does not shake under reduced motion: a rattle, and it is shut', async () => {
    prefs.set({ ...DEFAULT_PREFS, motion: 'reduced' });
    STACK_ORDER.forEach((l) => catalogStore.noteReached(l));
    const play = vi.spyOn(sound.drawers, 'play').mockImplementation(() => undefined);
    await opened(many.id);
    expect(play.mock.calls.map(([n, o]) => [n, o!.wait ?? 0])).toEqual([['locked', 0], ['wood', STILL.secs]]);
    prefs.set({ ...DEFAULT_PREFS });
  });

  it('steps back with Escape: the drawer, then the catalog', async () => {
    catalogStore.log(many.id, first);
    const m = await opened(many.id);
    press('Escape');
    expect([wall().out, m.isOpen]).toEqual([-1, true]);
    press('Escape');
    expect(m.isOpen).toBe(false);
  });

  it('files again what was found while a drawer was open, once that is shut', async () => {
    const other = CATALOG_ENTRIES.find((e) => e !== many && homes(e)[0] === first)!;
    catalogStore.log(many.id, first);
    await opened(many.id);
    catalogStore.log(other.id, first);
    expect(wall().list.filter(thing)).toHaveLength(1);
    press('Escape');
    expect(wall().list.filter(thing)).toHaveLength(2);
  });
});

describe('the buttons on a phone', () => {
  const key = (k: string) => q(`.cb-key.is-${k}`)!, said = (k: string) => key(k).querySelector('b')!.textContent, rows = () => [...document.querySelectorAll<HTMLElement>('.cb-go')];
  beforeEach(() => {
    narrow.on = true;
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(390);
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(844);
    STACK_ORDER.forEach((l) => catalogStore.noteReached(l));
    catalogStore.log(many.id, first);
  });

  it('stand in place of the dial and the drum, which a phone does not have', async () => {
    await opened();
    expect(q('.cb')!.hidden).toBe(false);
    expect([...document.querySelectorAll<HTMLElement>('.ct-key, .ct-drum')].every((c) => c.hidden)).toBe(true);
  });
  it('go to a layer, whose name then stands on the button', async () => {
    await opened();
    key('place').click();
    expect(rows()).toHaveLength(STACK_ORDER.length);
    const name = rows()[5]!.querySelector('b')!.textContent!;
    rows()[5]!.click();
    expect(rows()).toHaveLength(0);
    expect(said('place')).toContain(name);
  });
  it('sort, turn the order round and show only what was found', async () => {
    await opened();
    const all = wall().list.length;
    key('sort').click();
    rows()[2]!.click();
    expect(said('sort')).toBe(text('cabinet.filing.rarity'));
    key('sort').click();
    q('.cb-order [aria-pressed="false"]')!.click();
    key('sort').click();
    expect(q('.cb-order [aria-pressed="true"]')!.textContent).toBe(text('cabinet.order.rare'));
    key('show').click();
    rows()[1]!.click();
    expect(said('show')).toBe(text('cabinet.which.found'));
    expect(wall().list.length).toBeLessThan(all);
  });
  it('close their list with Escape, which gives the button the focus back, and not the catalog', async () => {
    const m = await opened();
    key('show').click();
    press('Escape');
    expect([rows().length, m.isOpen, document.activeElement]).toEqual([0, true, key('show')]);
  });
});

describe('the page', () => {
  const entry = (id: string) => CATALOG_ENTRIES.find((e) => e.id === id)!, titles = () => wall().page!.sections.map((s) => s.title);
  const show = async (id: string) => {
    const e = entry(id);
    catalogStore.log(id, homes(e)[0]!);
    await opened(id);
    return e;
  };

  it('has the old name, the term in the corner, and the sections in order', async () => {
    const e = await show('possum-internet');
    expect(wall().page).toMatchObject({ name: 'NATasha', also: 'also called the masquerade opossum', corner: 'NAT', lead: [e.blurb] });
    made[0]!.close();
    await show('ant-libraries');
    expect(titles().slice(0, 3)).toEqual([text('cabinet.page.note'), text('cabinet.page.takes'), text('cabinet.page.bugs')]);
  });

  // Owner, 2026-12-28: "Behavior" and "Lives in" are redundant.
  it('has neither Behavior nor Lives in nor the note of a sighting, for a species of several layers', async () => {
    const e = CATALOG_ENTRIES.find((x) => homes(x).length > 1 && x.sightings[0]!.detailNote)!;
    await show(e.id);
    expect(wall().page!.lead).toEqual([e.blurb]);
    const usual = [text('cabinet.page.note'), text('cabinet.page.takes'), text('cabinet.page.bugs'), text('cabinet.page.see-also')];
    expect(titles().filter((t) => !usual.includes(t))).toEqual([]);
    expect(q('.ct-page')!.textContent).not.toContain(e.sightings[0]!.detailNote);
  });

  it('shows one that has none of the new fields', async () => {
    const e = CATALOG_ENTRIES.find((x) => homes(x).length)!, whole = { ...e }; // every shipped page has some: take them off
    for (const k of ['also', 'term', 'link', 'takes'] as const) delete e[k];
    try {
      await show(e.id);
      expect(wall().page).toMatchObject({ also: '', corner: '' });
      expect(wall().page!.sections.some((s) => s.out)).toBe(false);
      expect(document.querySelectorAll('.ct-page a')).toHaveLength(0);
    } finally {
      Object.assign(e, whole);
    }
  });

  it('leads out by a link one can press where it is drawn, and by a real one for the keyboard', async () => {
    const e = await show('billboard-internet'), links = [...document.querySelectorAll<HTMLAnchorElement>('.ct-page a')], went: string[] = [];
    expect(links.map((a) => a.href)).toEqual([e.link!.url, e.takes!.url]);
    expect(links.every((a) => a.target === '_blank' && a.rel.includes('noopener'))).toBe(true);
    for (const a of links) a.addEventListener('click', (c) => (c.preventDefault(), went.push(a.href)));
    HTMLElement.prototype.setPointerCapture ??= () => undefined;
    for (const id of wall().page!.sections.flatMap((s) => s.out?.id ?? [])) {
      aim.at = { at: 'link', id };
      point('pointerdown', 10, 10);
      point('pointerup', 10, 10);
    }
    expect(went).toEqual([e.link!.url, e.takes!.url]);
    expect(wall().page!.key).toBe(e.id); // and stays open
  });

  it('names what it refers to as its drawer does', async () => {
    const e = CATALOG_ENTRIES.find((x) => x.seeAlso?.length && homes(x).length)!, other = entry(e.seeAlso![0]!);
    catalogStore.log(other.id, other.sightings[0]!.layer);
    await show(e.id);
    expect(wall().page!.sections.at(-1)!.links![0]!.label).toBe(other.name);
  });
});

const point = (type: string, x: number, y: number, pointerType = 'mouse') => {
  const e = new Event(type, { bubbles: true, cancelable: true });
  Object.assign(e, { pointerId: 1, button: 0, clientX: x, clientY: y, pointerType, isPrimary: true });
  q('.ct-canvas')!.dispatchEvent(e);
};
const cell = (id: string) => wall().list.findIndex((f) => f.kind === 'thing' && f.key === id);

describe('the hand and the keys', () => {
  beforeEach(() => {
    HTMLElement.prototype.setPointerCapture ??= () => undefined;
    catalogStore.log(many.id, first);
  });

  it('lets go of a drawer that Escape puts back while the mouse still pulls it', async () => {
    await opened(undefined, first);
    aim.at = { at: 'drawer', i: cell(many.id) };
    point('pointerdown', 10, 10);
    point('pointermove', 10, 60);
    expect(wall().out).toBe(cell(many.id));
    press('Escape');
    expect(wall().out).toBe(-1);
    point('pointermove', 10, 160);
    point('pointerup', 10, 160);
    expect(wall().out).toBe(-1);
  });

  it('turns to the next drawer by a swipe across, not by one up or down', async () => {
    const other = CATALOG_ENTRIES.find((e) => e !== many && homes(e)[0] === first)!;
    catalogStore.log(other.id, first);
    await opened(many.id, first);
    const at = wall().out;
    aim.at = { at: 'page' };
    point('pointerdown', 200, 200, 'touch');
    point('pointerup', 195, 90, 'touch');
    expect(wall().out).toBe(at);
    point('pointerdown', 200, 200, 'touch');
    point('pointerup', 90, 195, 'touch');
    expect(wall().out).not.toBe(at);
  });

  it('searches for what was just typed before Enter opens the first of it', async () => {
    await opened(undefined, first);
    const line = q('.ct-line') as HTMLInputElement;
    line.focus();
    line.value = many.name;
    line.dispatchEvent(new Event('input', { bubbles: true }));
    press('Enter');
    expect(wall().page!.key).toBe(many.id);
    expect(wall().list[0]!.kind).toBe('title');
  });

  it('goes on from the drawer that was open', async () => {
    await opened(many.id, first);
    const at = wall().out;
    press('Escape');
    press('Enter');
    expect(wall().out).toBe(at);
  });

  it('has the cursor in its search line when that is asked for with a drawer open', async () => {
    const m = await opened(many.id, first);
    m.find();
    expect(document.activeElement).toBe(q('.ct-line'));
  });
});

describe('where it cannot be drawn', () => {
  it('shows the flat cabinet when its pictures did not arrive', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    files.get = () => Promise.reject(new Missing('file', 'catalog: wood did not arrive'));
    await opened();
    expect(q('.ct')).toBeNull();
    expect(q('.cc-drawer-name')).not.toBeNull();
    expect(warn).toHaveBeenCalledOnce();
    // and asks for them again the next time
    files.get = () => Promise.resolve({});
    made[0]!.close();
    made[0]!.open();
    await vi.dynamicImportSettled();
    await new Promise((r) => setTimeout(r, 0));
    expect(q('.ct')).not.toBeNull();
  });

  it('shows the flat cabinet, at the same page, when WebGL is taken away', async () => {
    catalogStore.log(many.id, first);
    await opened(many.id);
    q('.ct-canvas')!.dispatchEvent(new Event('webglcontextlost'));
    await vi.dynamicImportSettled();
    await new Promise((r) => setTimeout(r, 0));
    expect(wall().disposed).toBe(true);
    expect(q('.ct')).toBeNull();
    expect(q('.cc-box')!.classList.contains('is-catalog')).toBe(false);
    expect(q('.cc-box')!.textContent).toContain(many.name);
  });
});
