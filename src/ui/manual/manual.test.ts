// @vitest-environment happy-dom
import { readdirSync, readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STACK_ORDER, type LayerId } from '../../core/layers';
import { castKeyOf, MANUAL_ENTRIES, manualEntryById, manualStore } from '../../game/manual';
import { homeLayer, layerName } from '../../game/manual-book';
import { drawers, unread } from '../../game/manual-file';
import { ROOM_CAST } from '../../game/manual-registry';
import { DEFAULT_PREFS, prefs } from '../../prefs';
import castPlates from '../../render/models/cast-plates.json';
import { store } from '../../storage';
import { listeningOnWindow } from '../../test-support/window-listeners';
import { LivePlate } from './live';
import { FieldManual } from './manual';
import { PLACE } from './place';

// No model arrives unless a test has one: what a page and a card do is the same, and nothing is fetched.
const models = vi.hoisted(() => ({ one: null as unknown }));
vi.mock('../../render/models/files', async (real) => ({ ...(await real<typeof import('../../render/models/files')>()), loadModel: () => (models.one ? Promise.resolve(models.one) : new Promise(() => undefined)) }));
vi.mock('../../render/models/look', () => ({ ModelLook: class { lost = false; dispose() {} draw() {} } }));

const q = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector<T>(sel)!, qa = (sel: string) => [...document.querySelectorAll<HTMLElement>(sel)];
const place = () => store.record('manual.spread', PLACE);
const left = () => {
  const r = place().read();
  return r.kind === 'ok' ? r.value : r.kind;
};
const drawer = () => q('.mn-drawer-name').textContent;
const cards = () => qa('.mn-it');
const isUp = (sel: string) => q(sel) !== null && !q(sel).closest('[hidden]');
const press = (key: string, on: EventTarget = document.activeElement ?? document.body) => on.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
const file = (how: number) => (qa('.mn-filing button')[how] as HTMLElement).click();
/** The entries of the drawer on show, as its cards lie. */
const lying = (id: LayerId) => drawers('layer', manualStore).find((d) => d.id === id)!.entries;
const reachAll = () => STACK_ORDER.forEach((l) => manualStore.noteReached(l));
const heard = () => new Promise((r) => setTimeout(r, 0));

const made: FieldManual[] = [];
const manual = () => {
  const m = new FieldManual(document.body);
  made.push(m);
  return m;
};
async function opened(entryId?: string, layer?: LayerId) {
  const m = manual();
  m.open(entryId, layer);
  await vi.dynamicImportSettled();
  return m;
}

beforeEach(() => {
  document.body.replaceChildren();
  manualStore.reset();
  place().remove();
  prefs.set({ ...DEFAULT_PREFS, motion: 'full' });
});
afterEach(() => {
  for (const m of made.splice(0)) {
    m.close();
    m.dispose();
  }
  models.one = null;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('opening', () => {
  it('takes the focus at once, and the drawers come when they are loaded', async () => {
    const m = manual(), box = document.createElement('input');
    document.body.append(box);
    box.focus();
    m.open();
    expect(m.isOpen).toBe(true);
    expect(m.el.contains(document.activeElement)).toBe(true);
    await vi.dynamicImportSettled();
    expect(m.el.contains(document.activeElement)).toBe(true);
    expect(cards().length).toBeGreaterThan(0);
    m.close();
    expect(m.isOpen).toBe(false);
    expect(document.activeElement).toBe(box);
  });

  it('is at the drawer of the layer the player is in', async () => {
    reachAll();
    place().write({ layer: 'kernel', entry: null });
    await opened(undefined, 'firmware');
    expect(drawer()).toBe('Firmware');
    expect(q('.mn-wheel').getAttribute('aria-valuetext')).toBe('Firmware');
  });

  it('is where it was left otherwise: a drawer, or a page; the first time, the first drawer reached', async () => {
    reachAll();
    const m = await opened();
    expect(drawer()).toBe(layerName('internet'));
    m.open(undefined, 'jit');
    m.close();
    m.open();
    expect(drawer()).toBe(layerName('jit'));
    m.open('crit-sentinel');
    m.close();
    expect(left()).toEqual({ layer: 'firmware', entry: 'crit-sentinel' });
    m.open();
    expect(isUp('.mn-page')).toBe(true);
    press('Escape');
    expect(drawer()).toBe('Firmware');
    expect(left()).toEqual({ layer: 'firmware', entry: null });
    // The Void has no drawer: it opens where it was left.
    m.open(undefined, 'kthread-kabin');
    expect(drawer()).toBe('Firmware');
  });

  it('is at the page asked for, in the drawer the player is in if it lives there', async () => {
    reachAll();
    manualStore.log('crit-sentinel', 'ring-1');
    const m = await opened('crit-sentinel', 'ring-1');
    expect(q('.mn-page').getAttribute('aria-label')).toBe('Sentinel Drone');
    q('.mn-back').click();
    expect(drawer()).toBe(layerName('ring-1'));
    m.open('crit-sentinel', 'kernel');
    q('.mn-back').click();
    expect(drawer()).toBe(layerName(homeLayer(manualEntryById('crit-sentinel')!)));
  });

  it('that is given up before the drawers are here leaves nothing behind', async () => {
    const m = manual();
    m.open();
    m.close();
    await vi.dynamicImportSettled();
    expect(q('.mn-grid')).toBeNull();
    expect(m.isOpen).toBe(false);
  });

  it('refuses a page that is not there', () => {
    expect(() => manual().open('no-such-thing')).toThrow(/no-such-thing/);
  });

  it('forgets a page left open that has gone from the manual since', async () => {
    place().write({ layer: 'firmware', entry: 'renamed-since' });
    await opened();
    expect(drawer()).toBe('Firmware');
    expect(isUp('.mn-page')).toBe(false);
  });

  it('makes one plate, and lets it go when it closes', async () => {
    reachAll();
    manualStore.log('crit-sentinel', 'firmware');
    const gone = vi.spyOn(LivePlate.prototype, 'dispose'), m = await opened(undefined, 'firmware');
    cards()[0]!.click();
    q('.mn-card-open').click();
    press('Escape');
    expect(qa('.mn-live')).toHaveLength(1);
    expect(gone).not.toHaveBeenCalled();
    m.close();
    expect(gone).toHaveBeenCalledTimes(1);
    expect(qa('.mn-live')).toHaveLength(0);
  });
});

describe('loading', () => {
  const FAILED = new TypeError('Failed to fetch dynamically imported module: http://localhost/assets/cabinet.js');
  type Parts = Awaited<ReturnType<NonNullable<ConstructorParameters<typeof FieldManual>[1]>>>;
  const real = async (): Promise<Parts> => {
    const { Cabinet } = await import('./cabinet');
    return { deep: false, shelf: () => new Cabinet(new LivePlate()) };
  };
  /** A manual whose files come, or do not, when the test says so. */
  const waiting = () => {
    const asked: { ok(p: Parts): void; no(e: unknown): void }[] = [];
    const m = new FieldManual(document.body, () => new Promise<Parts>((ok, no) => void asked.push({ ok, no })));
    made.push(m);
    return { m, asked };
  };
  const said = () => q('.mn-wait').textContent;

  it('says so when a file does not come, closes with Escape, and asks again the next time', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined), thrown = vi.fn(), { m, asked } = waiting();
    vi.stubGlobal('reportError', thrown);
    m.open();
    asked[0]!.no(FAILED);
    await heard();
    expect(said()).toContain('did not arrive');
    expect(warn).toHaveBeenCalledOnce();
    expect(thrown).not.toHaveBeenCalled();
    press('Escape');
    expect(m.isOpen).toBe(false);
    m.open();
    expect(asked).toHaveLength(2);
    expect(said()).not.toContain('did not arrive');
    asked[1]!.ok(await real());
    await heard();
    expect(said()).toBe('');
    expect(cards().length).toBeGreaterThan(0);
  });

  it('does not take a bug in them for a file that did not come', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined), thrown = vi.fn(), bug = new Error('invariant: no drawers'), { m, asked } = waiting();
    vi.stubGlobal('reportError', thrown); // what makes an error an uncaught one, which src/fatal.ts shows
    m.open();
    asked[0]!.no(bug);
    await heard();
    expect(thrown.mock.calls).toEqual([[bug]]);
    expect(warn).not.toHaveBeenCalled();
    expect(said()).not.toContain('did not arrive');
  });

  it('asks once when it is closed and opened again meanwhile, and opens where it was asked for last', async () => {
    reachAll();
    const { m, asked } = waiting();
    m.open(undefined, 'kernel');
    m.close();
    m.open(undefined, 'firmware');
    expect(asked).toHaveLength(1);
    asked[0]!.ok(await real());
    await heard();
    expect(drawer()).toBe('Firmware');
    expect(qa('.mn-cabinet')).toHaveLength(1);
  });

  it('makes nothing when the manual was disposed of meanwhile', async () => {
    const { m, asked } = waiting(), plate = vi.fn(), shown = vi.fn();
    m.open();
    m.dispose();
    asked[0]!.ok({ Cabinet: shown, LivePlate: plate } as unknown as Parts);
    await heard();
    expect(plate).not.toHaveBeenCalled();
    expect(shown).not.toHaveBeenCalled();
    expect(m.el.querySelector('.mn-cabinet')).toBeNull();
  });
});

describe('closing', () => {
  it('goes page, card, manual, one at a time', async () => {
    reachAll();
    manualStore.log('crit-sentinel', 'firmware');
    const box = document.createElement('input');
    document.body.append(box);
    box.focus();
    const m = await opened(undefined, 'firmware');
    cards()[0]!.click();
    q('.mn-card-open').click();
    expect([isUp('.mn-page'), isUp('.mn-card')]).toEqual([true, false]); // one plate: the card has put it down
    press('Escape');
    expect([isUp('.mn-page'), isUp('.mn-card'), m.isOpen]).toEqual([false, true, true]);
    expect(q('.mn-card-name').textContent).toBe('Sentinel Drone');
    press('Escape');
    expect([isUp('.mn-card'), m.isOpen]).toEqual([false, true]);
    press('Escape');
    expect(m.isOpen).toBe(false);
    expect(document.activeElement).toBe(box);
  });

  // Bug (final review, 2026-12-26): held down, Escape closed the page, the card and the manual at once, and then opened the game's menu.
  it('one step for a press of Escape, however long it is held', async () => {
    reachAll();
    manualStore.log('crit-sentinel', 'firmware');
    const m = await opened(undefined, 'firmware'), behind = vi.fn(), hold = () => q('body').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', repeat: true, bubbles: true, cancelable: true }));
    window.addEventListener('keydown', behind, true); // as the game's menu listens
    cards()[0]!.click();
    press('Escape');
    hold();
    expect([isUp('.mn-card'), m.isOpen]).toEqual([false, true]);
    press('Escape');
    expect(m.isOpen).toBe(false);
    behind.mockClear();
    hold();
    expect(behind).not.toHaveBeenCalled();
    press('Escape');
    hold(); // a press that is none of the manual's
    expect(behind).toHaveBeenCalledTimes(2);
    window.removeEventListener('keydown', behind, true);
  });

  // The browser clicks the button that has the focus at every repeat of a held Enter, unless that is prevented.
  it('takes no held Enter for another press, inside it or just after it closed', async () => {
    reachAll();
    manualStore.log('crit-sentinel', 'firmware');
    const m = await opened('crit-sentinel', 'firmware'), box = document.createElement('input'), hold = (on: Element) => {
      const e = new KeyboardEvent('keydown', { key: 'Enter', repeat: true, bubbles: true, cancelable: true });
      on.dispatchEvent(e);
      return e.defaultPrevented;
    };
    document.body.append(box);
    expect(hold(q('.mn-back'))).toBe(true);
    m.close();
    expect(hold(box)).toBe(true); // still the one that pressed ×
    window.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    expect(hold(box)).toBe(false);
  });

  it('by its key, and by a press beside it that also began there', async () => {
    const m = await opened(), press = (on: Element) => on.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })), click = (on: Element) => on.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));
    press(q('.mn-grid'));
    click(m.el); // a drag that ran off the edge
    expect(m.isOpen).toBe(true);
    press(m.el);
    click(m.el);
    expect(m.isOpen).toBe(false);
    m.open();
    q('.mn-close').click();
    expect(m.isOpen).toBe(false);
  });

  // Bug (review, 2026-12-25): a press whose end is never heard left its listeners behind for good.
  it('leaves nothing listening for the end of a press on the card, the letters or the wheel', async () => {
    reachAll();
    for (const e of lying('firmware')) manualStore.log(e.id, 'firmware');
    const still = listeningOnWindow('pointerup', 'pointercancel'), m = await opened(undefined, 'firmware');
    cards()[0]!.click();
    vi.spyOn(q('.mn-strip'), 'getBoundingClientRect').mockReturnValue(new DOMRect(344, 0, 46, 260));
    for (const sel of ['.mn-card', '.mn-strip', '.mn-wheel']) q(sel).dispatchEvent(new PointerEvent('pointerdown', { pointerId: 1, button: 0, isPrimary: true, bubbles: true }));
    expect(still.size).toBe(6);
    m.close();
    expect([...still]).toEqual([]);
  });

  it('gives the focus to what asked for it meanwhile, and never lets it go behind', async () => {
    const m = await opened(), box = document.createElement('input');
    document.body.append(box);
    box.focus(); // the answer box, as the clock starts
    expect(m.el.contains(document.activeElement)).toBe(true);
    m.close();
    expect(document.activeElement).toBe(box);
  });
});

describe('filing', () => {
  it('puts letters or rarities on the wheel, and the black drawer only under the layers', async () => {
    reachAll();
    manualStore.log('crit-sentinel', 'firmware');
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(300);
    await opened(undefined, 'landauer');
    const wheel = () => q('.mn-wheel'), drawn = () => qa('.mn-wheel-cell').map((c) => c.textContent);
    expect(wheel().getAttribute('aria-valuemax')).toBe('33');
    const blank = q('.mn-wheel-cell.is-blank');
    expect(blank.textContent).toBe('');
    expect(blank.tabIndex).toBe(-1);
    press('End', wheel());
    press('ArrowDown', wheel());
    expect(wheel().getAttribute('aria-valuenow')).toBe('33');
    file(1);
    expect(q('.mn-wheel-cell.is-blank')).toBeNull();
    expect(drawn()).toEqual(['S', 'Not found']);
    file(2);
    expect(drawer()).toBe('Common');
    expect(q('.mn-wheel-cell.is-blank')).toBeNull();
    file(0);
    expect(drawer()).toBe('Landauer limit'); // back where it was
  });

  it('keeps the thing of a lifted card in view', async () => {
    reachAll();
    manualStore.log('crit-sentinel', 'ring-1');
    await opened(undefined, 'ring-1');
    cards()[0]!.click();
    const name = () => (isUp('.mn-card') ? q('.mn-card-name').textContent : null);
    for (const [how, where] of [[1, 'S'], [2, 'Common'], [0, layerName('ring-1')]] as const) {
      file(how);
      expect(drawer()).toBe(where);
      expect(name()).toBe('Sentinel Drone');
      expect(q('.mn-it.is-lifted').textContent).toContain('Sentinel Drone');
    }
  });

  it('turns to another drawer by the wheel, which puts a lifted card back', async () => {
    reachAll();
    prefs.set({ ...DEFAULT_PREFS, motion: 'reduced' });
    await opened(undefined, 'firmware');
    cards()[0]!.click();
    press('ArrowDown', q('.mn-wheel'));
    expect(drawer()).toBe(layerName(STACK_ORDER[STACK_ORDER.indexOf('firmware') + 1]!));
    expect(isUp('.mn-card')).toBe(false);
    expect(left()).toEqual({ layer: STACK_ORDER[STACK_ORDER.indexOf('firmware') + 1], entry: null });
  });

  it('goes to the next card with right and left, but for keys the creature takes', async () => {
    reachAll();
    for (const e of lying('firmware').slice(0, 3)) manualStore.log(e.id, 'firmware');
    await opened(undefined, 'firmware');
    const names = lying('firmware').map((e) => e.name), name = () => q('.mn-card-name').textContent;
    cards()[0]!.click();
    press('ArrowRight');
    expect(name()).toBe(names[1]);
    press('ArrowRight', q('.mn-card-open'));
    press('ArrowLeft');
    expect(name()).toBe(names[1]);
    // The creature turns by them once it is alive; its still leaves them to the card.
    const live = q('.mn-live');
    press('ArrowRight', live);
    expect(name()).toBe(names[2]);
    models.one = { object: {}, secs: 0, at: 0, view: { yaw: 0, pitch: 0, half: 1, cx: 0, cy: 0, light: 1 } };
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({} as never); // happy-dom has none
    press('ArrowLeft', live);
    expect(name()).toBe(names[1]);
    await vi.waitFor(() => expect(isUp('.mn-live canvas')).toBe(true));
    press('ArrowRight', live);
    press('ArrowLeft', live);
    press('ArrowLeft', live);
    expect(name()).toBe(names[1]);
    press('ArrowLeft', q('.mn-card-open'));
    expect(name()).toBe(names[0]);
  });

  it('puts the biggest wheel upright beside the drawer, and across under it on a phone', async () => {
    let change = () => {};
    const wide = { matches: true, addEventListener: (_: string, f: () => void) => (change = f), removeEventListener: () => {} };
    const real = window.matchMedia.bind(window);
    vi.spyOn(window, 'matchMedia').mockImplementation((m) => (m.includes('min-width') ? (wide as unknown as MediaQueryList) : real(m)));
    await opened();
    expect(q('.mn-wheel').getAttribute('aria-orientation')).toBe('vertical');
    wide.matches = false;
    change();
    expect(qa('.mn-wheel')).toHaveLength(1);
    expect(q('.mn-wheel').getAttribute('aria-orientation')).toBe('horizontal');
  });
});

describe('something logged while it is open', () => {
  it('keeps the drawer, the filing, the scroll, the focus and the card', async () => {
    reachAll();
    manualStore.log('crit-sentinel', 'firmware');
    await opened(undefined, 'firmware');
    q('.mn-grid').scrollTop = 60;
    const card = cards()[3]!;
    card.focus();
    const found = lying('firmware').at(-1)!;
    manualStore.log(found.id, 'firmware');
    expect(drawer()).toBe('Firmware');
    expect(q('.mn-grid').scrollTop).toBe(60);
    expect(document.activeElement).toBe(card);
    expect(cards().map((c) => c.querySelector('.mn-it-name')?.textContent)).toContain(found.name);
    file(2);
    cards()[0]!.click();
    const drawn = drawer(), name = q('.mn-card-name').textContent;
    manualStore.log(lying('kernel').at(-1)!.id, 'kernel');
    expect([drawer(), q('.mn-card-name').textContent, isUp('.mn-card')]).toEqual([drawn, name, true]);
  });

  it('leaves the wheel in the hand when nothing on it changed', async () => {
    reachAll();
    for (const id of ['crit-sentinel']) manualStore.log(id, 'firmware');
    await opened(undefined, 'firmware');
    const cells = qa('.mn-wheel-cell');
    manualStore.log(lying('firmware').at(-1)!.id, 'firmware');
    expect(qa('.mn-wheel-cell')).toEqual(cells);
  });

  it('leaves a wheel that is being turned where it is when a drawer is unsealed or gets a dot', async () => {
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(390);
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(300);
    await opened(undefined, 'application');
    const wheel = q('.mn-wheel'), lying = wheel.getAttribute('aria-orientation') === 'horizontal', says = () => wheel.getAttribute('aria-valuenow');
    const point = (type: string, off: number) => wheel.dispatchEvent(new PointerEvent(type, { clientX: lying ? off : 0, clientY: lying ? 0 : off, pointerId: 1, pointerType: 'touch', isPrimary: true, bubbles: true }));
    point('pointerdown', 0);
    point('pointermove', lying ? -148 * 2 : -58 * 2);
    const at = says();
    expect(Number(at)).toBeGreaterThan(0);
    manualStore.noteReached('libraries');
    expect(says()).toBe(at);
    point('pointermove', lying ? -148 * 3 : -58 * 3);
    expect(Number(says())).toBeGreaterThan(Number(at));
  });

  it('opens a drawer that was sealed', async () => {
    await opened(undefined, 'firmware');
    expect(cards()).toEqual([]);
    manualStore.noteReached('firmware');
    expect(cards().length).toBeGreaterThan(10);
  });
});

describe('new things', () => {
  it('have a dot on their card and drawer, the same ones that are unread', async () => {
    manualStore.log('crit-sentinel', 'firmware');
    manualStore.log('kr-oops', 'kernel');
    reachAll();
    const m = await opened(), dotted = new Set<string>();
    for (const l of STACK_ORDER) {
      m.open(undefined, l);
      cards().forEach((c) => c.querySelector('.mn-new') && dotted.add(c.querySelector('.mn-it-name')!.textContent!));
      const d = drawers('layer', manualStore).find((x) => x.id === l)!;
      expect(cards().some((c) => c.querySelector('.mn-new')), l).toBe(d.unread);
    }
    expect([...dotted].sort()).toEqual(unread(manualStore).map((e) => e.name).sort());
    expect(dotted.size).toBe(manualStore.unreadCount());
  });

  it('stay new when their card is lifted, and not when their page is opened', async () => {
    manualStore.log('crit-sentinel', 'firmware');
    await opened(undefined, 'firmware');
    cards()[0]!.click();
    await heard();
    expect(manualStore.isUnread('crit-sentinel')).toBe(true);
    q('.mn-card-open').click();
    expect(q('.mn-stamp').classList.contains('is-wet')).toBe(true);
    await heard();
    expect(manualStore.isUnread('crit-sentinel')).toBe(false);
    expect(q('.mn-stamp').classList.contains('is-wet')).toBe(true); // until the page is left
    q('.mn-back').click();
    expect(q('.mn-new')).toBeNull();
  });
});

describe('a page', () => {
  it('goes on to another under See also, and back to the drawer it came from', async () => {
    reachAll();
    for (const e of MANUAL_ENTRIES) for (const s of e.sightings) if (e.seeAlso?.length || s.layer === 'firmware') manualStore.log(e.id, s.layer);
    const from = MANUAL_ENTRIES.find((e) => e.seeAlso?.length && castKeyOf(e.sightings[0]!))!, at = from.sightings[0]!.layer;
    await opened(from.id, at);
    q('.mn-link').click();
    expect(q('.mn-page').getAttribute('aria-label')).not.toBe(from.name);
    q('.mn-back').click();
    expect(drawer()).toBe(layerName(at));
  });

  it('shows the thing as it looks in the drawer it was taken from', async () => {
    reachAll();
    for (const l of ['firmware', 'ring-1'] as const) manualStore.log('crit-sentinel', l);
    await opened(undefined, 'ring-1');
    cards()[0]!.click();
    q('.mn-card-open').click();
    expect(q('.mn-caption').textContent).toContain(layerName('ring-1'));
  });
});

describe('the stills', () => {
  it('has a picture on disk for every one it lists, and none left over', () => {
    const files = readdirSync('public/cast').map((f) => f.replace(/\.webp$/, ''));
    expect(files.sort()).toEqual(Object.keys(castPlates).sort());
  });

  // Owner's release, 2026-12-25: a 3D prop whose page showed its old 2D drawing looked like a mistake.
  it('is what a room prop and a species are shown by, and a drawing what only the 2D world holds', async () => {
    reachAll();
    const m = await opened(), card = (id: string, layer: LayerId) => {
      manualStore.log(id, layer);
      m.open(undefined, layer);
      return cards().find((c) => c.querySelector('.mn-it-name')?.textContent === manualEntryById(id)!.name)!;
    };
    // The room calls the chrono glass lib-hourglass.
    for (const [id, layer] of [['kr-oops', 'kernel'], ['chrono-glass', 'libraries'], ['crit-songbird', 'application'], ['no-date-userspace', 'userspace']] as const) expect(card(id, layer).querySelector('img'), id).not.toBeNull();
    expect(card('lock-ness', 'ring-3').querySelector('canvas')).not.toBeNull();
  });

  it('has one for everything a 3D room holds', () => {
    const plates = castPlates as unknown as Record<string, number[]>;
    for (const [room, keys] of ROOM_CAST) for (const k of keys) expect(Math.min(...(plates[k]?.slice(0, 2) ?? [0])), `${room}: the size of ${k}`).toBeGreaterThan(20);
  });
});

// Bug (review, 2026-12-25): a rule for the page's drawings showed the plate's hidden canvas, so the last creature lay over the next one's still.
describe('its styles', () => {
  it('never show what is hidden, wherever it is in the manual', async () => {
    const style = document.createElement('style');
    style.textContent = ['shell.css', 'manual.css'].map((f) => readFileSync(`src/ui/manual/${f}`, 'utf8')).join('\n');
    document.head.append(style);
    try {
      reachAll();
      manualStore.log('space-goose-smram', 'kernel');
      const m = await opened(undefined, 'kernel');
      cards()[0]!.click();
      const shown = (e: Element) => getComputedStyle(e).display;
      expect(shown(q('.mn-live canvas'))).toBe('none'); // its model is not here yet
      const everyOne = () => {
        for (const e of [m.el, ...m.el.querySelectorAll<HTMLElement>('*')]) {
          const was = e.hasAttribute('hidden');
          e.setAttribute('hidden', '');
          expect(shown(e), e.outerHTML.slice(0, 80)).toBe('none');
          if (!was) e.removeAttribute('hidden');
        }
      };
      everyOne();
      q('.mn-card-open').click();
      expect(shown(q('.mn-fig canvas'))).toBe('block');
      everyOne();
      expect(shown(m.el)).not.toBe('none');
    } finally {
      style.remove();
    }
  });
});
