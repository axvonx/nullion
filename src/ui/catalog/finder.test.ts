// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STACK_ORDER } from '#src/core/layers';
import { CATALOG_ENTRIES, catalogStore } from '#src/game/catalog';
import { search } from '#src/game/catalog-search';
import { Finder, isFinderKey } from './finder';

const q = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector<T>(sel)!, hits = () => [...document.querySelectorAll<HTMLElement>('.cc-hit')];
const line = () => q<HTMLInputElement>('.cc-finder input');
const press = (key: string, on: EventTarget = document.activeElement ?? document.body, more: KeyboardEventInit = {}) => {
  const e = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...more });
  on.dispatchEvent(e);
  return e;
};
const type = (words: string) => {
  line().value = words;
  line().dispatchEvent(new Event('input', { bubbles: true }));
};
const heard = () => new Promise((r) => setTimeout(r, 0));

const made: Finder[] = [];
type Load = NonNullable<ConstructorParameters<typeof Finder>[2]>;
const finder = (load?: Load) => {
  const opened: string[] = [], f = new Finder(document.body, { open: (id) => void opened.push(id) }, load);
  made.push(f);
  return { f, opened };
};

beforeEach(() => {
  document.body.innerHTML = '<input id="guess">';
  catalogStore.reset();
  STACK_ORDER.forEach((l) => catalogStore.noteReached(l));
  for (const e of CATALOG_ENTRIES.slice(0, 200)) for (const s of e.sightings) catalogStore.log(e.id, s.layer);
});
afterEach(() => {
  for (const f of made.splice(0)) f.dispose();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('its key', () => {
  const key = (k: string, more: KeyboardEventInit = {}, on: EventTarget = document.body) => {
    let is = false;
    window.addEventListener('keydown', (e) => (is = isFinderKey(e)), { once: true });
    press(k, on, more);
    return is;
  };

  it('is Ctrl or ⌘ + K anywhere, and / where nothing is typed into, with Shift or without', () => {
    const box = q('#guess');
    expect([key('k', { ctrlKey: true }, box), key('k', { metaKey: true }, box), key('K', { ctrlKey: true })]).toEqual([true, true, true]);
    expect([key('/'), key('/', { shiftKey: true, code: 'Digit7' })]).toEqual([true, true]);
    expect(key('/', {}, box)).toBe(false);
  });

  // Decided 2026-12-25: where the letters are not Latin the key is known by its place, or nobody there could press it.
  it('is the key in the place of K where the letters are Cyrillic or Greek, but not where another Latin letter is there', () => {
    const at = (k: string, more: KeyboardEventInit = {}) => key(k, { code: 'KeyK', ctrlKey: true, ...more });
    expect([at('л'), at('Л'), at('κ'), at('л', { ctrlKey: false, metaKey: true })]).toEqual([true, true, true, true]);
    expect([at('t'), at('л', { ctrlKey: false }), at('л', { shiftKey: true }), key('л', { code: 'KeyG', ctrlKey: true })]).toEqual([false, false, false, false]); // t: Dvorak's
  });

  it('is no other, nor one that is held down, being composed, or taken already', () => {
    expect([key('k'), key('k', { ctrlKey: true, altKey: true }), key('k', { ctrlKey: true, shiftKey: true }), key('/', { ctrlKey: true }), key('7', { shiftKey: true })]).toEqual([false, false, false, false, false]);
    expect([key('/', { repeat: true }), key('/', { isComposing: true }), key('k', { ctrlKey: true, repeat: true })]).toEqual([false, false, false]);
    document.body.addEventListener('keydown', (e) => e.preventDefault(), { once: true });
    expect(key('/')).toBe(false);
  });
});

describe('the finder', () => {
  it('has the cursor at once, and what was typed before its list came is looked for when it does', async () => {
    const real = await import('./results');
    let come!: (r: typeof real) => void;
    const { f } = finder(() => new Promise((r) => (come = r)));
    f.show();
    expect(f.isOpen).toBe(true);
    expect(document.activeElement).toBe(line());
    type('sprite');
    expect(hits()).toEqual([]);
    come(real);
    await heard();
    expect(hits()).toHaveLength(Math.min(30, search('sprite', catalogStore).length));
  });

  describe('on Enter before its list has come', () => {
    /** Open, its list still on its way. */
    const waiting = async () => {
      const real = await import('./results');
      let come!: () => void;
      const made = finder(() => new Promise((r) => (come = () => r(real))));
      made.f.show();
      return { ...made, arrive: () => (come(), heard()) };
    };

    it('opens the first result once it does', async () => {
      const { f, opened, arrive } = await waiting();
      type('critter');
      expect(press('Enter').defaultPrevented).toBe(true);
      expect([opened, f.isOpen]).toEqual([[], true]);
      await arrive();
      expect([opened, f.isOpen]).toEqual([[search('critter', catalogStore)[0]!.id], false]);
    });

    it('opens nothing where nothing is typed or found', async () => {
      for (const words of ['', '  ', 'zzzzqq']) {
        const { f, opened, arrive } = await waiting();
        type(words);
        press('Enter');
        await arrive();
        expect([opened, f.isOpen], words).toEqual([[], true]);
        f.dispose();
      }
    });

    it('opens nothing once the player has typed on, or has closed it', async () => {
      const typed = await waiting();
      type('critter');
      press('Enter');
      type('critter g');
      await typed.arrive();
      expect([typed.opened, typed.f.isOpen]).toEqual([[], true]);
      typed.f.dispose();
      const closed = await waiting();
      type('critter');
      press('Enter');
      press('Escape');
      closed.f.show();
      await closed.arrive();
      type('critter');
      expect([closed.opened, closed.f.isOpen]).toEqual([[], true]);
    });
  });

  it('makes no list when it was disposed of before that came', async () => {
    const real = await import('./results'), Results = vi.fn(real.Results);
    let come!: (r: typeof real) => void;
    const { f } = finder(() => new Promise((r) => (come = r)));
    f.show();
    type('critter');
    f.dispose();
    come({ ...real, Results: Results as unknown as typeof real.Results });
    await heard();
    expect(Results).not.toHaveBeenCalled();
  });

  it('gives the answer box back as it was, on Escape and on a press beside it', async () => {
    const { f } = finder(), box = q<HTMLInputElement>('#guess');
    for (const close of [() => press('Escape'), () => {
      f.el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      f.el.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));
    }]) {
      box.value = 'spinl';
      box.focus();
      box.setSelectionRange(2, 4);
      f.show();
      await vi.dynamicImportSettled();
      type('golem');
      close();
      expect(f.isOpen).toBe(false);
      expect(document.activeElement).toBe(box);
      expect([box.value, box.selectionStart, box.selectionEnd]).toEqual(['spinl', 2, 4]);
    }
    f.show();
    expect([line().value, hits().length]).toEqual(['', 0]); // a new question
  });

  it('keeps the focus from the game behind it, which gets it after', async () => {
    const { f } = finder();
    f.show();
    q('#guess').focus();
    expect(document.activeElement).toBe(line());
    f.hide();
    expect(document.activeElement).toBe(q('#guess'));
  });

  it('opens the chosen page by arrows and Enter, or by a press, and closes', async () => {
    const { f, opened } = finder();
    f.show();
    await vi.dynamicImportSettled();
    type('critter');
    const ids = search('critter', catalogStore).map((e) => e.id);
    press('ArrowDown');
    expect(press('Enter').defaultPrevented).toBe(true);
    expect([opened, f.isOpen]).toEqual([[ids[1]], false]);
    f.show();
    type('critter');
    hits()[0]!.click();
    expect([opened, f.isOpen]).toEqual([[ids[1], ids[0]], false]);
  });

  it('does nothing on Enter with nothing found or nothing typed, and says so', async () => {
    const { f, opened } = finder();
    f.show();
    await vi.dynamicImportSettled();
    press('Enter');
    type('zzzzqq');
    press('Enter');
    expect([opened, f.isOpen]).toEqual([[], true]);
    expect(q('.cc-count').textContent).toBe('Nothing matches.');
  });

  it('says how many layers are sealed when nothing matches', async () => {
    catalogStore.reset();
    const { f } = finder();
    f.show();
    await vi.dynamicImportSettled();
    type('zzzzqq');
    expect(q('.cc-sealed-count').textContent).toContain(String(STACK_ORDER.length - 2));
  });

  it('says so when its files do not come, and asks again the next time', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined), real = await import('./results');
    const load = vi.fn<Load>().mockRejectedValueOnce(new TypeError('Failed to fetch dynamically imported module: http://localhost/r.js')).mockResolvedValue(real);
    const { f } = finder(load);
    f.show();
    await heard();
    expect(q('.cc-finder').textContent).toContain('did not arrive');
    expect(warn).toHaveBeenCalledOnce();
    f.hide();
    f.show();
    await heard();
    expect(q('.cc-finder').textContent).not.toContain('did not arrive');
    type('critter');
    expect(hits().length).toBeGreaterThan(0);
  });

  it('takes a bug in them for one', async () => {
    const thrown = vi.fn(), bug = new Error('a bug');
    vi.stubGlobal('reportError', thrown);
    finder(() => Promise.reject(bug)).f.show();
    await heard();
    expect(thrown.mock.calls).toEqual([[bug]]);
  });

  it('keeps the words and the chosen one when something is logged meanwhile', async () => {
    const { f } = finder();
    f.show();
    await vi.dynamicImportSettled();
    type('critter');
    press('ArrowDown');
    const was = hits()[1];
    catalogStore.log(CATALOG_ENTRIES[300]!.id, CATALOG_ENTRIES[300]!.sightings[0]!.layer);
    expect(line().value).toBe('critter');
    expect(hits().find((h) => h.getAttribute('aria-selected') === 'true')).toBe(was);
  });
});
