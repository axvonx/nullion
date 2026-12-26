// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sound } from '../../audio/sound';
import { STACK_ORDER, type LayerId } from '../../core/layers';
import { castKeyOf, MANUAL_ENTRIES, manualEntryById, manualStore, type ManualEntry } from '../../game/manual';
import { isListed, layerName, manTag } from '../../game/manual-book';
import { inOrder } from '../../game/manual-file';
import { shownRate } from '../../game/rarity';
import { DEFAULT_PREFS, prefs } from '../../prefs';
import { LivePlate } from './live';
import { ManualPage } from './page';
import { Wheel } from './wheel';

vi.mock('../../game/rarity', async (real) => ({ ...(await real<typeof import('../../game/rarity')>()), shownRate: vi.fn() }));

const entry = (id: string): ManualEntry => {
  const e = manualEntryById(id);
  if (!e) throw new Error(`no entry ${id}`);
  return e;
};
/** Everything of an entry the cabinet shows logged, or only some layers. */
const log = (id: string, ...layers: LayerId[]) => {
  for (const l of layers.length ? layers : entry(id).sightings.map((s) => s.layer)) manualStore.log(id, l);
};
/** The microtasks asked for so far are done. */
const heard = () => new Promise((r) => setTimeout(r, 0));

const made: ManualPage[] = [];
function page() {
  const el = document.createElement('div');
  const plate = { el, room: { w: 100, h: 80, tilted: 120 }, show: vi.fn(), fit: vi.fn(), dispose: vi.fn() };
  const go = vi.fn(), back = vi.fn(), p = new ManualPage({ live: plate as unknown as LivePlate, go, back });
  made.push(p);
  document.body.append(p.el);
  const q = (sel: string) => p.el.querySelector<HTMLElement>(sel), qa = (sel: string) => [...p.el.querySelectorAll<HTMLElement>(sel)];
  return { p, plate, go, back, q, qa, keys: () => plate.show.mock.calls.map((c) => c[0] as string | null), figures: () => qa('.mn-fig') as HTMLButtonElement[] };
}

beforeEach(() => {
  document.body.replaceChildren();
  manualStore.reset();
  prefs.set({ ...DEFAULT_PREFS, motion: 'full' });
  vi.mocked(shownRate).mockReset();
});
afterEach(() => {
  for (const p of made.splice(0)) p.leave();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('any page', () => {
  // Bug (owner, 2026-12-03): every page seen only in Endless threw as it was drawn.
  it('shows every entry without throwing, not found and found', () => {
    const { p, plate } = page();
    for (const e of MANUAL_ENTRIES) expect(() => p.show(e), `${e.id} not found`).not.toThrow();
    expect(plate.show.mock.calls.every(([key]) => key === null)).toBe(true);
    for (const e of MANUAL_ENTRIES) log(e.id);
    for (const e of MANUAL_ENTRIES) {
      expect(() => p.show(e), `${e.id} found`).not.toThrow();
      expect(p.el.querySelectorAll('.mn-fig').length, e.id).toBe(e.sightings.filter((s) => STACK_ORDER.includes(s.layer)).length);
    }
  }, 120_000);

  it('goes back to the drawer', () => {
    const { p, q, back } = page();
    p.show(entry('crit-sentinel'));
    q('.mn-back')!.click();
    expect(back).toHaveBeenCalledTimes(1);
  });
});

describe('a found page', () => {
  it('has its sections in order, rarity under the figures and the stamp last', () => {
    const { p, q, qa } = page();
    log('space-goose-smram', 'kernel');
    p.show(entry('space-goose-smram'));
    expect(qa('.mn-sec').map((h) => h.textContent)).toEqual(['Name', 'Habitat', 'Description', 'Bugs', 'See also']);
    expect(q('.mn-words')!.lastElementChild!.querySelector('.mn-stamp')).not.toBeNull();
    expect(q('.mn-plate')!.lastElementChild).toBe(q('.mn-rarity'));
    expect(q('.mn-rarity')!.textContent).toBe('error');
    expect(q('.mn-words')!.textContent).toContain(entry('space-goose-smram').blurb);
  });

  it('has behavior for a species, and leaves out what it has not', () => {
    const { p, qa } = page();
    log('crit-sentinel', 'firmware');
    p.show(entry('crit-sentinel'));
    expect(qa('.mn-sec').map((h) => h.textContent)).toEqual(['Name', 'Habitat', 'Behavior', 'Description']);
    expect(qa('.mn-behav span').length).toBeGreaterThan(0);
  });

  describe('under See also', () => {
    const NOT_FOUND = '<button class="mn-link" type="button">Not found yet</button>';
    /** The sentinel's page, as if it referred to these. */
    const referring = (...seeAlso: string[]) => ({ ...entry('crit-sentinel'), seeAlso });
    const shown = (e: ManualEntry) => {
      const t = page();
      log('crit-sentinel', 'firmware');
      t.p.show(e);
      return { ...t, links: t.qa('.mn-link'), goes: () => (t.go.mockClear(), t.qa('.mn-link').forEach((a) => a.click()), t.go.mock.calls.map((c) => c[0] as string)) };
    };

    it('names what is found, first and in the order written', () => {
      log('space-goose-smram', 'kernel');
      log('lock-ness', 'kernel');
      const { links, goes } = shown(referring('kr-oops', 'space-goose-smram', 'lock-ness'));
      expect(links.map((a) => a.textContent)).toEqual([manTag(entry('space-goose-smram')), manTag(entry('lock-ness')), 'Not found yet']);
      expect(goes()).toEqual(['space-goose-smram', 'lock-ness', 'kr-oops']);
    });

    it('says of one not found in a reached layer only that, and still goes there', () => {
      manualStore.noteReached('kernel');
      const unfound = ['space-goose-smram', 'kr-oops'], one = shown(referring(...unfound)), other = shown(referring(...[...unfound].reverse()));
      expect(one.links.map((a) => a.outerHTML)).toEqual([NOT_FOUND, NOT_FOUND]);
      expect(one.p.el.innerHTML).toBe(other.p.el.innerHTML);
      const order = unfound.map(entry).sort(inOrder(manualStore)).map((e) => e.id);
      expect(one.goes()).toEqual(order);
      expect(other.goes()).toEqual(order); // not as written: that would tell them apart
    });

    it('leaves out what lives only in sealed layers, and the heading when nothing is left', () => {
      const e = referring('space-goose-smram', 'kr-oops'), sealed = shown(e);
      expect(sealed.links).toEqual([]);
      expect(sealed.qa('.mn-sec').map((h) => h.textContent)).not.toContain('See also');
      manualStore.noteReached('smram'); // the goose's, not the stone's
      expect(shown(e).goes()).toEqual(['space-goose-smram']);
    });

    it('leaves out an old page that no room has and nobody has logged', () => {
      for (const l of STACK_ORDER) manualStore.noteReached(l);
      const old = MANUAL_ENTRIES.find((x) => !isListed(x, () => false))!;
      expect(shown(referring(old.id, 'kr-oops')).goes()).toEqual(['kr-oops']);
    });
  });

  it('gives a rate only where one is measured, per days or runs', () => {
    const { p, q } = page();
    for (const id of ['crit-sentinel', 'crit-internet']) log(id);
    p.show(entry('crit-sentinel'));
    expect(q('.mn-rarity')!.textContent).toBe('common');
    vi.mocked(shownRate).mockReturnValue(0.2);
    p.show(entry('crit-sentinel'));
    expect(q('.mn-rarity')!.textContent).toBe('common20% of days');
    p.show(entry('crit-internet'));
    expect(q('.mn-rarity')!.textContent).toBe('common20% of runs');
  });
});

describe('its figures', () => {
  it('has one for each layer, and shows the model of the one chosen', () => {
    const { p, plate, keys, figures, q } = page();
    log('crit-sentinel');
    p.show(entry('crit-sentinel'));
    expect(figures().map((f) => f.textContent)).toEqual([layerName('firmware'), layerName('ring-1')]);
    expect(keys()).toEqual([castKeyOf(entry('crit-sentinel').sightings[0]!)]);
    figures()[1]!.focus();
    figures()[1]!.click();
    expect(plate.show).toHaveBeenLastCalledWith('r1-sentinel', 'Sentinel Drone');
    expect(q('.mn-caption')!.textContent).toBe(`Sentinel Drone as observed in ${layerName('ring-1')}.`);
    expect(figures().map((f) => f.getAttribute('aria-pressed'))).toEqual(['false', 'true']);
    expect(document.activeElement).toBe(figures()[1]);
    // It is remembered.
    p.leave();
    p.show(entry('crit-sentinel'));
    expect(keys().at(-1)).toBe('r1-sentinel');
  });

  it('shows the shallowest layer found, and one it was not found in by its silhouette', () => {
    const { p, figures, q } = page();
    manualStore.noteReached('firmware');
    log('crit-sentinel', 'ring-1');
    p.show(entry('crit-sentinel'));
    expect(q('.mn-caption')!.textContent).toContain(layerName('ring-1'));
    const [firmware] = figures();
    expect(firmware!.disabled).toBe(true);
    expect(firmware!.textContent).toBe(`${layerName('firmware')} ?`);
    expect(firmware!.querySelector('canvas')).not.toBeNull();
  });

  it('leaves the creature as it is turned when the same thing stands in the layer chosen, or the page is shown again', () => {
    const { p, plate, figures } = page();
    log('space-goose-smram');
    p.show(entry('space-goose-smram'));
    figures()[3]!.click();
    p.show(entry('space-goose-smram'));
    expect(plate.show).toHaveBeenCalledTimes(1);
    expect(figures()[3]!.getAttribute('aria-pressed')).toBe('true');
  });

  it('draws what only the 2D world holds', () => {
    const { p, keys, q } = page();
    log('lock-ness', 'ring-3');
    const s = entry('lock-ness').sightings.find((x) => x.layer === 'ring-3')!;
    expect(castKeyOf(s)).toBeUndefined();
    p.show(entry('lock-ness'));
    expect(keys()).toEqual([null]);
    expect(q('.mn-mount canvas')).not.toBeNull();
    // Then the next page's creature has the place to itself.
    log('crit-sentinel');
    p.show(entry('crit-sentinel'));
    expect(q('.mn-mount canvas')).toBeNull();
  });

  it('gives the creature the place it has, and with a mouse room to tilt', () => {
    let resized = () => {};
    vi.stubGlobal('ResizeObserver', class { constructor(f: () => void) { resized = f; } observe() {} disconnect() {} });
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(320);
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(240);
    const mouse = vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: false } as MediaQueryList);
    const { p, plate } = page();
    log('crit-sentinel');
    p.show(entry('crit-sentinel'));
    expect(plate.fit).toHaveBeenLastCalledWith(320, 240);
    mouse.mockReturnValue({ matches: true } as MediaQueryList);
    resized();
    expect(plate.fit).toHaveBeenLastCalledWith(320, 160); // its 80 px of height take 120 when tilted
  });
});

describe('layers not reached', () => {
  const sealedPage = () => {
    log('space-goose-smram', 'kernel');
    manualStore.noteReached('kernel-mm');
    const t = page();
    t.p.show(entry('space-goose-smram'));
    return t;
  };

  it('are sealed among the figures: no silhouette, no name', () => {
    const { figures } = sealedPage();
    expect(figures().map((f) => f.textContent)).toEqual([layerName('kernel'), `${layerName('kernel-mm')} ?`, 'Sealed', 'Sealed', 'Sealed', 'Sealed']);
    for (const f of figures().slice(2)) {
      expect(f.querySelector('canvas')).toBeNull();
      expect(f.disabled).toBe(true);
      expect(f.outerHTML).not.toMatch(/ring-|smram|uarch/i);
    }
  });

  it('are sealed in the strip of 34, where nothing says that it lives there', () => {
    const { qa, q } = sealedPage();
    const cells = qa('.mn-hab-cell'), at = (l: LayerId) => cells[STACK_ORDER.indexOf(l)]!;
    expect(cells).toHaveLength(34);
    cells.forEach((c, i) => expect(c.classList.contains('is-sealed'), STACK_ORDER[i]).toBe(!manualStore.hasReached(STACK_ORDER[i]!)));
    expect(at('smram').outerHTML).toBe(at('rtl').outerHTML); // it lives in the first and not in the second
    expect(at('kernel').className).toContain('is-shown');
    expect(at('kernel-mm').className).toContain('is-home');
    expect(q('.mn-hab')!.getAttribute('role')).toBe('img');
    expect(q('.mn-hab')!.getAttribute('aria-label')).toBe(`Lives in ${layerName('kernel')}, ${layerName('kernel-mm')}, and 4 sealed layers`);
  });

  it('are told by a mouse to be sealed, and the others by name', () => {
    const { qa, q } = sealedPage();
    const over = (l: LayerId, pointerType = 'mouse') => {
      const cell = qa('.mn-hab-cell')[STACK_ORDER.indexOf(l)]!;
      cell.dispatchEvent(new PointerEvent('pointerenter', { pointerType }));
      const said = q('.mn-pop')!.hidden ? null : q('.mn-pop')!.textContent;
      cell.dispatchEvent(new PointerEvent('pointerleave', { pointerType }));
      return said;
    };
    expect(over('kernel')).toContain(layerName('kernel'));
    expect(over('smram')).toBe('Sealed');
    expect(over('kernel', 'touch')).toBeNull();
    expect(q('.mn-pop')!.hidden).toBe(true);
  });

  it('is not sealed where an old save has it found', () => {
    log('crit-sentinel');
    vi.spyOn(manualStore, 'hasReached').mockReturnValue(false);
    const { p, figures } = page();
    p.show(entry('crit-sentinel'));
    expect(figures().every((f) => !f.disabled)).toBe(true);
  });
});

describe('a page not found', () => {
  it('has the silhouette and the rumour, and asks for no model', () => {
    const { p, q, qa, plate } = page(), e = entry('space-goose-smram');
    manualStore.noteReached('smram');
    p.show(e);
    expect(q('.mn-mount canvas')).not.toBeNull();
    expect(q('.mn-pencil')!.textContent).toBe(e.rumour);
    expect(qa('.mn-fig, .mn-sec, .mn-rarity, .mn-stamp')).toEqual([]);
    expect(p.el.outerHTML).not.toContain(e.name);
    expect(plate.show.mock.calls).toEqual([[null, '']]);
  });

  it('gives away nothing of what lives only in sealed layers', () => {
    const { p, q } = page(), e = entry('space-goose-smram');
    p.show(e);
    expect(q('canvas')).toBeNull();
    expect(p.el.textContent).not.toContain(e.rumour);
    expect(q('.mn-mount')!.textContent).toBe('Sealed');
  });
});

describe('stamps', () => {
  const wet = (t: ReturnType<typeof page>) => t.q('.mn-stamp')!.classList.contains('is-wet');

  it('are marked read once, and stay wet until the page is left', async () => {
    const t = page(), read = vi.spyOn(manualStore, 'markRead'), e = entry('crit-sentinel');
    log(e.id);
    const again = manualStore.subscribe(() => t.p.show(e)); // as the manual does
    t.p.show(e);
    await heard();
    again();
    expect(read.mock.calls).toEqual([[e.id]]);
    expect(manualStore.isUnread(e.id)).toBe(false);
    expect(wet(t)).toBe(true);
    t.figures()[1]!.click();
    expect(wet(t)).toBe(true);
    t.p.leave();
    t.p.show(e);
    await heard();
    expect(wet(t)).toBe(false);
    expect(read).toHaveBeenCalledTimes(1);
  });

  it('dry when another page is shown', async () => {
    const t = page();
    log('crit-sentinel');
    log('crit-internet');
    t.p.show(entry('crit-sentinel'));
    await heard();
    t.p.show(entry('crit-internet'));
    expect(wet(t)).toBe(true);
    t.p.show(entry('crit-sentinel'));
    expect(wet(t)).toBe(false);
  });

  it('thunk down once a visit, each with its sound', async () => {
    const t = page(), thud = vi.spyOn(sound, 'stackCrunch').mockImplementation(() => undefined), e = entry('crit-sentinel');
    let now = 1000;
    vi.spyOn(performance, 'now').mockImplementation(() => now);
    const thunks = () => t.q('.mn-stamp')!.classList.contains('is-thunk');
    log(e.id);
    t.p.show(e);
    await heard();
    t.p.show(e);
    expect(thunks()).toBe(true); // drawn again as it falls, it falls on
    now += 1000;
    t.p.show(e);
    expect(thunks()).toBe(false);
    expect(thud.mock.calls).toEqual([['firmware']]);
    t.figures()[1]!.click();
    expect(thunks()).toBe(true);
    t.figures()[0]!.click();
    expect(thunks()).toBe(false);
    expect(thud.mock.calls).toEqual([['firmware'], ['ring-1']]);
  });

  it('do not fall under reduced motion', () => {
    vi.spyOn(sound, 'stackCrunch').mockImplementation(() => undefined);
    prefs.set({ ...DEFAULT_PREFS, motion: 'reduced' });
    const t = page();
    log('crit-sentinel');
    t.p.show(entry('crit-sentinel'));
    expect(wet(t)).toBe(true);
    expect(t.q('.mn-stamp')!.classList.contains('is-thunk')).toBe(false);
  });

  it('say the date and the prompt', () => {
    const t = page();
    manualStore.setContext(() => ({ puzzle: 3, prompt: 'Name a type of LOCK' }));
    log('crit-sentinel', 'firmware');
    manualStore.setContext(() => ({ puzzle: null }));
    t.p.show(entry('crit-sentinel'));
    const d = new Date(manualStore.firstSeen('crit-sentinel', 'firmware')!.at!);
    expect(t.q('.mn-stamp')!.textContent).toBe(`${d.getDate()} ${d.toLocaleString('en-US', { month: 'short' }).toUpperCase()} ${d.getFullYear()}`);
    expect(t.q('.mn-found')!.textContent).toContain('name a type of lock');
  });
});

describe('leaving', () => {
  it('lets the creature go, keeps the plate, and stops drawing', () => {
    const frames = new Map<number, FrameRequestCallback>();
    let n = 0;
    vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => (frames.set(++n, f), n));
    vi.stubGlobal('cancelAnimationFrame', (id: number) => void frames.delete(id));
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(new Proxy({}, { get: () => () => ({ data: new Uint8ClampedArray(1 << 16) }), set: () => true }) as never); // happy-dom has no canvas
    const { p, plate } = page();
    log('lock-ness', 'ring-3');
    p.show(entry('lock-ness'));
    expect(frames.size).toBe(1); // a 2D drawing moves
    p.leave();
    expect(frames.size).toBe(0);
    expect(plate.show).toHaveBeenLastCalledWith(null, '');
    expect(plate.dispose).not.toHaveBeenCalled();
  });
});

// Bug (review, 2026-12-25): a rule for the page's drawings showed the plate's hidden canvas, so the last creature lay over the next one's still.
describe('manual.css', () => {
  it('never shows what is hidden, in a page, a plate or a wheel', () => {
    const style = document.createElement('style');
    style.textContent = readFileSync('src/ui/manual/manual.css', 'utf8');
    document.head.append(style);
    const never = () => new Promise<never>(() => {}), live = new LivePlate({ load: never, look: never }), p = new ManualPage({ live, go: () => {}, back: () => {} });
    const wheel = new Wheel({ drawers: [{ id: 'd', no: '1', name: 'Drawer', sealed: false, unread: false, entries: [] }], at: 0, across: true, onRest: () => {} });
    log('space-goose-smram');
    p.show(entry('space-goose-smram'));
    document.body.append(p.el, wheel.el);
    const canvas = live.el.querySelector('canvas')!;
    expect(canvas.hidden).toBe(true); // its model is not here yet
    expect(getComputedStyle(canvas).display).toBe('none');
    expect(getComputedStyle(p.el.querySelector('.mn-fig canvas')!).display).toBe('block');
    const all = [p.el, wheel.el, ...p.el.querySelectorAll<HTMLElement>('*'), ...wheel.el.querySelectorAll<HTMLElement>('*')];
    for (const e of all) {
      e.setAttribute('hidden', '');
      expect(getComputedStyle(e).display, e.outerHTML.slice(0, 80)).toBe('none');
      e.removeAttribute('hidden');
    }
    live.dispose();
    wheel.dispose();
    style.remove();
  });
});
