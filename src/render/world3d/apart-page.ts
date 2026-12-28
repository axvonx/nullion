/**
 * What a room's page has and a worker has not (docs/performance.md, "Rooms in workers"). The rooms' code was made for the workshop's
 * page: around the drawing it sets up panels, sliders and labels nobody sees in the game. Here all of that goes to things that take
 * anything and do nothing; only canvases are real. Import this before anything of the room's runs.
 */

/** Takes anything, does nothing, remembers what was put into it. */
function nothing(): never {
  const store = new Map<PropertyKey, unknown>();
  return new Proxy(function () {}, {
    get(_, k) {
      if (k === Symbol.toPrimitive) return () => '';
      if (k === Symbol.iterator) return function* () {};
      if (store.has(k)) return store.get(k);
      if (k === 'then') return undefined; // it is not a promise
      if (k === 'length') return 0;
      if (k === 'textContent' || k === 'innerHTML' || k === 'value' || k === 'className' || k === 'id') return '';
      if (k === 'children' || k === 'childNodes') return [];
      if (k === 'querySelectorAll') return list;
      if (k === 'contains') return () => false;
      if (k === 'getBoundingClientRect') return () => ({ left: 0, top: 0, width: 0, height: 0, right: 0, bottom: 0 });
      const made: unknown = k === 'dataset' ? {} : nothing();
      store.set(k, made);
      return made;
    },
    set: (_, k, v) => (store.set(k, v), true),
    has: () => true,
    apply: () => nothing(),
    construct: () => nothing(),
    deleteProperty: () => true,
  }) as never;
}
/** A list with nothing in it to go through, but something at any number. */
function list(): unknown[] {
  const made = new Map<string, unknown>();
  return new Proxy([] as unknown[], {
    get(t, k) {
      if (typeof k !== 'string' || !/^\d+$/.test(k)) return Reflect.get(t, k);
      if (!made.has(k)) made.set(k, nothing());
      return made.get(k);
    },
  });
}
/**
 * A canvas of the room's. Drawn on by the processor: the rooms paint their textures and signs a few times and read them back, and reading one that is kept
 * on the graphics chip waits for everything queued there (865 ms for a sign of 47 x 19, 2026-12-28). `getContext` is looked up late, as room.ts wraps it.
 */
const canvas = () => Object.assign(new OffscreenCanvas(300, 150), {
  getContext(this: OffscreenCanvas, kind: OffscreenRenderingContextId, o?: object) {
    return OffscreenCanvas.prototype.getContext.call(this, kind, kind === '2d' ? { ...o, willReadFrequently: true } : o);
  }, style: {}, dataset: {}, setAttribute() {}, remove() {}, classList: { add() {}, remove() {}, toggle() {} } });

type Loose = Record<string, unknown>;
const page = nothing() as Loose;
const heading = nothing() as Loose;
heading.textContent = 'Set pieces, through'; // titles-kit.js looks for its page's own heading, and says so when it is gone
const byId = new Map<string, unknown>();
page.createElement = (tag: string) => (tag === 'canvas' ? canvas() : nothing());
page.createElementNS = (_: string, tag: string) => (tag === 'canvas' ? canvas() : nothing());
page.querySelectorAll = (q: string) => (q === 'h2' ? [heading] : list());
page.getElementById = (id: string) => {
  if (!byId.has(id)) byId.set(id, nothing());
  return byId.get(id);
};
page.hidden = false;
page.fonts = (self as unknown as Loose).fonts;

const kept = new Map<string, string>();
class Watcher {
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.assign(self, {
  window: self,
  document: page,
  parent: { postMessage() {} }, // another one than itself: play.js takes a page without one for the workshop's
  top: self,
  localStorage: { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) },
  HTMLCanvasElement: OffscreenCanvas,
  HTMLImageElement: class {},
  HTMLVideoElement: class {},
  HTMLElement: class {},
  Image: class {},
  IntersectionObserver: Watcher,
  ResizeObserver: Watcher,
  MutationObserver: Watcher,
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  getComputedStyle: () => nothing(),
  scrollTo() {},
  innerWidth: 640,
  innerHeight: 400,
  devicePixelRatio: 1,
});
