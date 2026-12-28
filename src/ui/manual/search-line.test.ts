// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STACK_ORDER, type LayerId } from '../../core/layers';
import { MANUAL_ENTRIES, manualEntryById, manualStore, type ManualEntry } from '../../game/manual';
import { layerName } from '../../game/manual-book';
import { unread } from '../../game/manual-file';
import { search } from '../../game/manual-search';
import { DEFAULT_PREFS, prefs } from '../../prefs';
import { store } from '../../storage';
import { FieldManual } from './manual';
import { PLACE } from './place';

// The search line at the head of the manual, in the real manual and with its real pages. No model arrives.
vi.mock('../../render/models/files', async (real) => ({ ...(await real<typeof import('../../render/models/files')>()), loadModel: () => new Promise(() => undefined) }));
vi.mock('../../render/models/look', () => ({ ModelLook: class { lost = false; dispose() {} draw() {} } }));

const q = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector<T>(sel)!, qa = (sel: string) => [...document.querySelectorAll<HTMLElement>(sel)];
const isUp = (sel: string) => q(sel) !== null && !q(sel).closest('[hidden]');
const press = (key: string, on: EventTarget = document.activeElement ?? document.body, more: KeyboardEventInit = {}) => {
  const e = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...more });
  on.dispatchEvent(e);
  return e;
};
const line = () => q<HTMLInputElement>('.mn-line input'), hits = () => qa('.mn-hit');
const type = (words: string, into = line()) => {
  into.focus();
  into.value = words;
  into.dispatchEvent(new Event('input', { bubbles: true }));
};
const drawer = () => q('.mn-drawer-name').textContent, searching = () => isUp('.mn-results');
const page = () => (isUp('.mn-page') ? q('.mn-page').getAttribute('aria-label') : null);
const chosen = () => hits().findIndex((h) => h.getAttribute('aria-selected') === 'true');
const reachAll = () => STACK_ORDER.forEach((l) => manualStore.noteReached(l));
const logAll = (which: (e: ManualEntry) => boolean = () => true) => MANUAL_ENTRIES.filter(which).forEach((e) => e.sightings.forEach((s) => STACK_ORDER.includes(s.layer) && manualStore.log(e.id, s.layer)));
const heard = () => new Promise((r) => setTimeout(r, 0));

const made: FieldManual[] = [];
async function opened(entryId?: string, layer?: LayerId) {
  const m = new FieldManual(document.body);
  made.push(m);
  m.open(entryId, layer);
  await vi.dynamicImportSettled();
  return m;
}

beforeEach(() => {
  document.body.replaceChildren();
  manualStore.reset();
  store.record('manual.spread', PLACE).remove();
  prefs.set({ ...DEFAULT_PREFS, motion: 'full' });
  reachAll();
});
afterEach(() => {
  for (const m of made.splice(0)) m.dispose();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('what it shows', () => {
  it('is in the place of the drawer while there is something in it, and the drawer comes back as it was', async () => {
    logAll();
    await opened(undefined, 'firmware');
    q('.mn-grid').scrollTop = 60;
    type('golem');
    expect(searching()).toBe(true);
    expect(q('.mn-desk').classList.contains('is-searching')).toBe(true);
    expect(hits()[0]!.textContent).toContain(manualEntryById('golem-firmware')!.name);
    expect(hits()[0]!.textContent).toContain('Kernel'); // its home, where it is found too
    type('');
    expect(searching()).toBe(false);
    expect(q('.mn-desk').classList.contains('is-searching')).toBe(false);
    expect([drawer(), q('.mn-grid').scrollTop]).toEqual(['Firmware', 60]);
  });

  it('has the best thirty of many at most, says how many there are, and fetches their pictures late', async () => {
    logAll();
    await opened();
    type('critter');
    expect(hits()).toHaveLength(30);
    expect(q('.mn-count').getAttribute('role')).toBe('status');
    expect(q('.mn-count').textContent).toContain(String(search('critter', manualStore).length));
    expect(q('.mn-count').textContent).toContain('30');
    for (const i of qa('.mn-hit img')) expect(i.getAttribute('loading')).toBe('lazy');
    expect(qa('.mn-hit .mn-live')).toEqual([]);
  });

  it('gives away nothing of a thing not found: a layer that is reached, and no more', async () => {
    const golem = manualEntryById('golem-firmware')!;
    await opened();
    type('forehead'); // in its rumour
    expect(hits()).toHaveLength(0);
    type('missing kernel');
    expect(hits().length).toBeGreaterThan(0);
    const all = q('.mn-hits').textContent;
    for (const e of MANUAL_ENTRIES) if (e.rumour) expect(all).not.toContain(e.rumour);
    const html = hits()[0]!.outerHTML;
    expect(hits()[0]!.textContent).toContain('Not found yet');
    expect(hits()[0]!.textContent).toContain('Kernel');
    for (const word of [golem.id, golem.name, golem.manTag, golem.blurb]) expect(html.toLowerCase()).not.toContain(word.toLowerCase());
    expect(hits()[0]!.querySelector('img, canvas')).toBeNull();
  });

  it('names no layer that is sealed', async () => {
    manualStore.reset();
    manualStore.noteReached('firmware');
    const many = MANUAL_ENTRIES.filter((e) => e.rumour && e.sightings.length > 3 && e.sightings.some((s) => s.layer === 'firmware'));
    expect(many.length).toBeGreaterThan(0);
    await opened();
    type('missing firmware');
    const open = ['firmware', 'application', 'internet'].map((l) => layerName(l as LayerId));
    for (const h of hits()) expect(open).toContain(h.querySelector('.mn-hit-layer')!.textContent);
    expect(hits().length).toBeGreaterThan(5);
  });

  it('names the layer that was asked for, for a thing that lives in several', async () => {
    for (const l of ['firmware', 'ring-1'] as const) manualStore.log('crit-sentinel', l);
    await opened();
    const at = () => hits().find((h) => h.textContent!.includes('Sentinel Drone'))!.querySelector('.mn-hit-layer')!.textContent;
    type('sentinel');
    expect(at()).toBe('Firmware');
    type('sentinel hypervisor');
    expect(at()).toBe(layerName('ring-1'));
  });

  it('says so when nothing matches, and how many layers are sealed', async () => {
    manualStore.reset();
    manualStore.noteReached('kernel');
    const sealed = STACK_ORDER.length - 3; // the first layer of each stack is always open
    await opened();
    type('zzzzqq');
    expect(hits()).toEqual([]);
    expect(isUp('.mn-hits')).toBe(false);
    expect(q('.mn-count').textContent).toBe('Nothing matches.');
    expect(q('.mn-sealed-count').textContent).toContain(String(sealed));
    expect(line().getAttribute('aria-expanded')).toBe('false');
    press('Enter');
    press('ArrowDown');
    expect(page()).toBeNull();
    reachAll();
    expect(isUp('.mn-sealed-count')).toBe(false);
  });
});

describe('choosing', () => {
  it('goes along with the arrows, says what is chosen, and Enter opens it', async () => {
    logAll();
    await opened();
    type('mythic');
    const names = search('mythic', manualStore).map((e) => e.name);
    expect(names.length).toBeGreaterThan(1);
    expect(chosen()).toBe(0);
    expect(press('ArrowUp').defaultPrevented).toBe(true);
    expect(chosen()).toBe(0);
    press('ArrowDown');
    expect(chosen()).toBe(1);
    expect(line().getAttribute('role')).toBe('combobox');
    expect(line().getAttribute('aria-expanded')).toBe('true');
    expect(q(`[id="${line().getAttribute('aria-controls')}"]`)).toBe(q('.mn-hits'));
    expect(line().getAttribute('aria-activedescendant')).toBe(hits()[1]!.id);
    expect(press('ArrowLeft').defaultPrevented).toBe(false); // the cursor in the line has these
    expect(press('Enter', line(), { isComposing: true }).defaultPrevented).toBe(false);
    expect(page()).toBeNull();
    expect(press('Enter').defaultPrevented).toBe(true); // or the button that gets the focus would be pressed by it
    expect(page()).toBe(names[1]);
  });

  it('opens the page of the one that is pressed, and goes back to the results with the words still there', async () => {
    logAll();
    await opened();
    type('mythic');
    const name = search('mythic', manualStore)[1]!.name;
    hits()[1]!.click();
    expect(page()).toBe(name);
    q('.mn-back').click();
    expect(page()).toBeNull();
    expect([line().value, searching(), chosen()]).toEqual(['mythic', true, 1]);
    expect(document.activeElement).toBe(line());
  });

  it('does not raise the keyboard of a phone by itself: the results have the focus after a page', async () => {
    const real = window.matchMedia.bind(window);
    vi.spyOn(window, 'matchMedia').mockImplementation((m) => (m.includes('coarse') ? ({ matches: true } as MediaQueryList) : real(m)));
    logAll();
    await opened();
    expect(document.activeElement).not.toBe(line());
    type('mythic');
    hits()[1]!.click();
    q('.mn-back').click();
    expect(document.activeElement).toBe(q('.mn-hits'));
    press('ArrowUp');
    expect(chosen()).toBe(0);
    press('Enter');
    expect(page()).toBe(search('mythic', manualStore)[0]!.name);
    q('.mn-back').click();
    q('.mn-wipe').click(); // a finger's press does not move the focus
    expect(document.activeElement).toBe(q('.mn-wheel'));
  });
});

describe('going back', () => {
  it('goes page, card, search, manual, one at a time', async () => {
    logAll();
    const m = await opened(undefined, 'firmware');
    qa('.mn-it')[0]!.click();
    expect(isUp('.mn-card')).toBe(true);
    type('golem');
    expect(isUp('.mn-card')).toBe(false); // put back: it would be under the results
    press('Enter');
    press('Escape');
    expect([page(), searching(), m.isOpen]).toEqual([null, true, true]);
    press('Escape');
    expect([searching(), line().value, m.isOpen]).toEqual([false, '', true]);
    press('Escape');
    expect(m.isOpen).toBe(false);
  });

  it('clears with its button too, which is there only when there is something to clear', async () => {
    await opened();
    expect(isUp('.mn-wipe')).toBe(false);
    type('golem');
    q('.mn-wipe').click();
    expect([line().value, searching(), isUp('.mn-wipe')]).toEqual(['', false, false]);
  });

  it('does not take the Escape that ends composing a word', async () => {
    await opened();
    type('golem');
    press('Escape', line(), { isComposing: true });
    expect(line().value).toBe('golem');
  });

  it('is cleared by another filing, by the wheel, and by going somewhere else', async () => {
    prefs.set({ ...DEFAULT_PREFS, motion: 'reduced' });
    logAll();
    const m = await opened(undefined, 'firmware');
    type('golem');
    qa('.mn-filing button')[1]!.click();
    expect([line().value, searching(), drawer()]).toEqual(['', false, '#']); // 0tter begins with a nought
    qa('.mn-filing button')[0]!.click();
    type('golem');
    press('ArrowDown', q('.mn-wheel'));
    expect([line().value, searching()]).toEqual(['', false]);
    type('golem');
    m.open('crit-sentinel');
    expect([line().value, searching(), page()]).toEqual(['', false, 'Sentinel Drone']);
  });

  it('leaves right and left to the cursor in the line while a card is lifted', async () => {
    logAll();
    await opened(undefined, 'firmware');
    qa('.mn-it')[1]!.click();
    const name = q('.mn-card-name').textContent;
    line().focus();
    expect(press('ArrowRight').defaultPrevented).toBe(false);
    expect(q('.mn-card-name').textContent).toBe(name);
  });
});

describe('while the game goes on', () => {
  it('keeps the words, the focus and the chosen one when something is logged', async () => {
    logAll((e) => e.id !== 'golem-firmware');
    await opened();
    type('mythic');
    press('ArrowDown');
    const was = hits()[1]!;
    line().setSelectionRange(2, 3);
    manualStore.log('golem-firmware', 'firmware');
    expect([line().value, line().selectionStart, line().selectionEnd]).toEqual(['mythic', 2, 3]);
    expect(document.activeElement).toBe(line());
    expect(hits()[chosen()]).toBe(was);
  });

  it('gives the line its focus back when the game takes it for the answer box', async () => {
    const m = await opened(), box = document.createElement('input');
    document.body.append(box);
    line().focus(); // with nothing in it yet, when the manual itself would begin on the wheel
    box.focus();
    expect(document.activeElement).toBe(line());
    m.close();
    expect(document.activeElement).toBe(box);
  });
});

describe('New', () => {
  const fresh = () => q<HTMLButtonElement>('.mn-fresh');
  const some = () => {
    manualStore.log('crit-sentinel', 'firmware');
    manualStore.log('kr-oops', 'kernel');
    manualStore.log('golem-firmware', 'firmware');
  };

  it('is not there when nothing is unread, and comes with the first', async () => {
    await opened();
    expect(isUp('.mn-fresh')).toBe(false);
    some();
    expect(isUp('.mn-fresh')).toBe(true);
    expect(fresh().textContent).toContain('3');
  });

  it('lists exactly what is unread, all of it', async () => {
    logAll();
    await opened();
    fresh().click();
    expect(fresh().getAttribute('aria-pressed')).toBe('true');
    expect(hits().map((h) => h.querySelector('.mn-hit-name')!.textContent)).toEqual(unread(manualStore).map((e) => e.name));
    expect(hits().length).toBeGreaterThan(30);
    expect(document.activeElement).toBe(q('.mn-hits')); // not the line, which would raise a phone's keyboard
  });

  it('has one less after its page, and none left puts the drawer back', async () => {
    some();
    await opened();
    fresh().click();
    for (const left of [2, 1]) {
      press('Enter');
      await heard();
      press('Escape');
      expect([hits().length, searching()]).toEqual([left, true]);
      expect(fresh().textContent).toContain(String(left));
    }
    press('Enter');
    await heard();
    press('Escape');
    expect([searching(), isUp('.mn-fresh'), isUp('.mn-page')]).toEqual([false, false, false]);
    expect(q('.mn').contains(document.activeElement)).toBe(true);
  });

  it('gives way to words, and they to it; Escape or another press puts the drawer back', async () => {
    some();
    await opened();
    fresh().click();
    type('oops');
    expect([fresh().getAttribute('aria-pressed'), hits().length]).toEqual(['false', search('oops', manualStore).length]);
    fresh().click();
    expect([line().value, hits().length]).toEqual(['', 3]);
    press('Escape');
    expect([searching(), q('.mn').contains(document.activeElement)]).toEqual([false, true]);
    fresh().click();
    fresh().click();
    expect(searching()).toBe(false);
  });
});

describe('from its key', () => {
  it('puts the cursor in the line, and what is there is selected', async () => {
    logAll();
    const m = await opened();
    type('golem');
    press('Enter');
    expect(m.find()).toBe(true); // from a page it goes back to the results
    expect(page()).toBeNull();
    expect(document.activeElement).toBe(line());
    expect([line().value, line().selectionStart, line().selectionEnd]).toEqual(['golem', 0, 5]);
  });

  it('does nothing before the drawers are here', () => {
    const m = new FieldManual(document.body, () => new Promise(() => undefined));
    made.push(m);
    m.open();
    expect(m.find()).toBe(false);
  });
});
