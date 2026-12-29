// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sound } from '#src/audio/sound';
import { type LayerId } from '#src/core/layers';
import { CATALOG_ENTRIES, catalogEntryById, catalogStore, type CatalogEntry } from '#src/game/catalog';
import { layerName } from '#src/game/catalog-layers';
import { inOrder } from '#src/game/cabinet-file';
import { DEFAULT_PREFS, prefs } from '#src/prefs';
import type { LivePlate } from './live';
import { CatalogPage } from './page';


const entry = (id: string): CatalogEntry => {
  const e = catalogEntryById(id);
  if (!e) throw new Error(`no entry ${id}`);
  return e;
};
/** Everything of an entry the cabinet shows logged, or only some layers. */
const log = (id: string, ...layers: LayerId[]) => {
  for (const l of layers.length ? layers : entry(id).sightings.map((s) => s.layer)) catalogStore.log(id, l);
};
/** The microtasks asked for so far are done. */
const heard = () => new Promise((r) => setTimeout(r, 0));

const made: CatalogPage[] = [];
function page() {
  const el = document.createElement('div');
  const plate = { el, room: { w: 100, h: 80, tilted: 120 }, show: vi.fn(), fit: vi.fn(), dispose: vi.fn() };
  const go = vi.fn(), back = vi.fn(), p = new CatalogPage({ live: plate as unknown as LivePlate, go, back });
  made.push(p);
  document.body.append(p.el);
  const q = (sel: string) => p.el.querySelector<HTMLElement>(sel), qa = (sel: string) => [...p.el.querySelectorAll<HTMLElement>(sel)];
  return { p, plate, go, back, q, qa, keys: () => plate.show.mock.calls.map((c) => c[0] as string | null), figures: () => qa('.cc-fig') as HTMLButtonElement[] };
}

beforeEach(() => {
  document.body.replaceChildren();
  catalogStore.reset();
  prefs.set({ ...DEFAULT_PREFS, motion: 'full' });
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
    for (const e of CATALOG_ENTRIES) expect(() => p.show(e), `${e.id} not found`).not.toThrow();
    expect(plate.show.mock.calls.every(([key]) => key === null)).toBe(true);
    for (const e of CATALOG_ENTRIES) log(e.id);
    for (const e of CATALOG_ENTRIES) {
      expect(() => p.show(e), `${e.id} found`).not.toThrow();
      expect(p.el.querySelectorAll('.cc-fig').length, e.id).toBe(e.sightings.length);
    }
  }, 120_000);

  it('goes back to the drawer', () => {
    const { p, q, back } = page();
    p.show(entry('crit-sentinel'));
    q('.cc-back')!.click();
    expect(back).toHaveBeenCalledTimes(1);
  });
});

describe('a found page', () => {
  it('has its sections in order, rarity under the figures and the stamp last', () => {
    const { p, q, qa } = page();
    log('space-goose-smram', 'kernel');
    p.show(entry('space-goose-smram'));
    expect(qa('.cc-sec').map((h) => h.textContent)).toEqual(['Description', 'In real life', 'Bugs', 'See also']);
    expect(q('.cc-words .cc-name')!.textContent).toBe(entry('space-goose-smram').name);
    expect(q('.cc-words')!.lastElementChild!.querySelector('.cc-stamp')).not.toBeNull();
    expect(q('.cc-plate')!.lastElementChild).toBe(q('.cc-rarity'));
    expect(q('.cc-rarity')!.textContent).toBe('error0.4%');
    expect(q('.cc-words')!.textContent).toContain(entry('space-goose-smram').blurb);
  });

  it('has no old name and no way out where the entry has none', () => {
    const { p, qa } = page(), { also: _a, term: _t, link: _l, takes: _k, ...e } = CATALOG_ENTRIES[0]!; // every shipped page has some of them
    log(e.id);
    p.show(e);
    expect(qa('.cc-also, .cc-out')).toEqual([]);
  });

  it('says neither how it behaves nor where it lives, which its figures show', () => {
    const { p, qa } = page();
    log('crit-sentinel', 'firmware');
    p.show(entry('crit-sentinel'));
    expect(qa('.cc-sec').map((h) => h.textContent)).toEqual(['Description', 'In real life', 'Bugs']);
  });

  it('has its old name under the new one, its term in the corner, and links out to the real thing and to what it takes after', () => {
    const { p, q, qa } = page(), e = entry('billboard-internet');
    log(e.id);
    p.show(e);
    expect(qa('.cc-sec').map((h) => h.textContent)).toEqual(['Description', 'In real life', 'Takes after']);
    expect(q('.cc-also')!.textContent).toBe('also called the billboard with eyes');
    expect(q('.cc-head')!.textContent).toContain(e.term);
    const links = qa('.cc-out') as HTMLAnchorElement[];
    expect(links.map((a) => a.href)).toEqual([e.link!.url, e.takes!.url]);
    expect(links.every((a) => a.target === '_blank' && a.rel.includes('noopener'))).toBe(true);
  });

  describe('under See also', () => {
    const NOT_FOUND = '<button class="cc-link" type="button">Not found yet</button>';
    /** The sentinel's page, as if it referred to these. */
    const referring = (...seeAlso: string[]) => ({ ...entry('crit-sentinel'), seeAlso });
    const shown = (e: CatalogEntry) => {
      const t = page();
      log('crit-sentinel', 'firmware');
      t.p.show(e);
      return { ...t, links: t.qa('.cc-link:not(.cc-out)'), goes: () => (t.go.mockClear(), t.qa('.cc-link:not(.cc-out)').forEach((a) => a.click()), t.go.mock.calls.map((c) => c[0] as string)) };
    };

    it('names what is found, first and in the order written', () => {
      log('space-goose-smram', 'kernel');
      log('golem-firmware', 'kernel');
      const { links, goes } = shown(referring('kr-oops', 'space-goose-smram', 'golem-firmware'));
      expect(links.map((a) => a.textContent)).toEqual([entry('space-goose-smram').name, entry('golem-firmware').name, 'Not found yet']);
      expect(goes()).toEqual(['space-goose-smram', 'golem-firmware', 'kr-oops']);
    });

    it('says of one not found in a reached layer only that, and still goes there', () => {
      catalogStore.noteReached('kernel');
      const unfound = ['space-goose-smram', 'kr-oops'], one = shown(referring(...unfound)), other = shown(referring(...[...unfound].reverse()));
      expect(one.links.map((a) => a.outerHTML)).toEqual([NOT_FOUND, NOT_FOUND]);
      expect(one.p.el.innerHTML).toBe(other.p.el.innerHTML);
      const order = unfound.map(entry).sort(inOrder(catalogStore)).map((e) => e.id);
      expect(one.goes()).toEqual(order);
      expect(other.goes()).toEqual(order); // not as written: that would tell them apart
    });

    it('leaves out what lives only in sealed layers, and the heading when nothing is left', () => {
      const e = referring('space-goose-smram', 'kr-oops'), sealed = shown(e);
      expect(sealed.links).toEqual([]);
      expect(sealed.qa('.cc-sec').map((h) => h.textContent)).not.toContain('See also');
      catalogStore.noteReached('smram'); // the goose's, not the stone's
      expect(shown(e).goes()).toEqual(['space-goose-smram']);
    });
  });

  it('gives the share of the rarity after its word, and nothing else', () => {
    const { p, q } = page();
    for (const id of ['crit-sentinel', 'crit-internet']) log(id);
    for (const id of ['crit-sentinel', 'crit-internet']) {
      p.show(entry(id));
      expect(q('.cc-rarity')!.textContent).toBe('common58%');
    }
  });
});

describe('its figures', () => {
  it('has one for each layer, and shows the model of the one chosen', () => {
    const { p, plate, keys, figures, q } = page();
    log('crit-sentinel');
    p.show(entry('crit-sentinel'));
    expect(figures().map((f) => f.textContent)).toEqual([layerName('firmware'), layerName('ring-1')]);
    expect(keys()).toEqual([entry('crit-sentinel').sightings[0]!.castKey]);
    figures()[1]!.focus();
    figures()[1]!.click();
    expect(plate.show).toHaveBeenLastCalledWith('r1-sentinel', 'Metrodrone');
    expect(q('.cc-caption')!.textContent).toBe(`Metrodrone as observed in ${layerName('ring-1')}.`);
    expect(figures().map((f) => f.getAttribute('aria-pressed'))).toEqual(['false', 'true']);
    expect(document.activeElement).toBe(figures()[1]);
    // It is remembered.
    p.leave();
    p.show(entry('crit-sentinel'));
    expect(keys().at(-1)).toBe('r1-sentinel');
  });

  it('shows the shallowest layer found, and one it was not found in by its silhouette', () => {
    const { p, figures, q } = page();
    catalogStore.noteReached('firmware');
    log('crit-sentinel', 'ring-1');
    p.show(entry('crit-sentinel'));
    expect(q('.cc-caption')!.textContent).toContain(layerName('ring-1'));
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
    catalogStore.noteReached('kernel-mm');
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

  it('is not sealed where an old save has it found', () => {
    log('crit-sentinel');
    vi.spyOn(catalogStore, 'hasReached').mockReturnValue(false);
    const { p, figures } = page();
    p.show(entry('crit-sentinel'));
    expect(figures().every((f) => !f.disabled)).toBe(true);
  });
});

describe('a page not found', () => {
  it('has the silhouette and the rumour, and asks for no model', () => {
    const { p, q, qa, plate } = page(), e = entry('space-goose-smram');
    catalogStore.noteReached('smram');
    p.show(e);
    expect(q('.cc-mount canvas')).not.toBeNull();
    expect(q('.cc-pencil')!.textContent).toBe(e.rumour);
    expect(qa('.cc-fig, .cc-sec, .cc-rarity, .cc-stamp')).toEqual([]);
    expect(p.el.outerHTML).not.toContain(e.name);
    expect(plate.show.mock.calls).toEqual([[null, '']]);
  });

  it('gives away nothing of what lives only in sealed layers', () => {
    const { p, q } = page(), e = entry('space-goose-smram');
    p.show(e);
    expect(q('canvas')).toBeNull();
    expect(p.el.textContent).not.toContain(e.rumour);
    expect(q('.cc-mount')!.textContent).toBe('Sealed');
  });
});

describe('stamps', () => {
  const wet = (t: ReturnType<typeof page>) => t.q('.cc-stamp')!.classList.contains('is-wet');

  it('are marked read once, and stay wet until the page is left', async () => {
    const t = page(), read = vi.spyOn(catalogStore, 'markRead'), e = entry('crit-sentinel');
    log(e.id);
    const again = catalogStore.subscribe(() => t.p.show(e)); // as the catalog does
    t.p.show(e);
    await heard();
    again();
    expect(read.mock.calls).toEqual([[e.id]]);
    expect(catalogStore.isUnread(e.id)).toBe(false);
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
    const t = page(), thud = vi.spyOn(sound.game, 'stackCrunch').mockImplementation(() => undefined), e = entry('crit-sentinel');
    let now = 1000;
    vi.spyOn(performance, 'now').mockImplementation(() => now);
    const thunks = () => t.q('.cc-stamp')!.classList.contains('is-thunk');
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
    vi.spyOn(sound.game, 'stackCrunch').mockImplementation(() => undefined);
    prefs.set({ ...DEFAULT_PREFS, motion: 'reduced' });
    const t = page();
    log('crit-sentinel');
    t.p.show(entry('crit-sentinel'));
    expect(wet(t)).toBe(true);
    expect(t.q('.cc-stamp')!.classList.contains('is-thunk')).toBe(false);
  });

  it('say the date and the prompt', () => {
    const t = page();
    catalogStore.setContext(() => ({ puzzle: 3, prompt: 'Name a type of LOCK' }));
    log('crit-sentinel', 'firmware');
    catalogStore.setContext(() => ({ puzzle: null }));
    t.p.show(entry('crit-sentinel'));
    const d = new Date(catalogStore.firstSeen('crit-sentinel', 'firmware')!.at!);
    expect(t.q('.cc-stamp')!.textContent).toBe(`${d.getDate()} ${d.toLocaleString('en-US', { month: 'short' }).toUpperCase()} ${d.getFullYear()}`);
    expect(t.q('.cc-found')!.textContent).toContain('name a type of lock');
  });
});

describe('leaving', () => {
  it('lets the creature go and keeps the plate', () => {
    const { p, plate } = page();
    log('crit-sentinel');
    p.show(entry('crit-sentinel'));
    p.leave();
    expect(plate.show).toHaveBeenLastCalledWith(null, '');
    expect(plate.dispose).not.toHaveBeenCalled();
  });
});
