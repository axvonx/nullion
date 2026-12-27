// A room in a worker (the experiment of 2026-12-27, not used by the game): a stand-in for the page's DOM, then the room's packed
// pieces as the game joins them. worker-spike.mjs runs it; it must be served beside the build (copy it into dist-debug/ as wk.js).
const nothing = () => {
  const store = new Map();
  return new Proxy(function () {}, {
    get(_, k) {
      if (k === Symbol.toPrimitive) return () => '';
      if (k === Symbol.iterator) return function* () {};
      if (store.has(k)) return store.get(k);
      if (k === 'then') return undefined;
      if (k === 'length') return 0;
      if (['textContent', 'innerHTML', 'value', 'className', 'id'].includes(k)) return '';
      if (k === 'children' || k === 'childNodes') return [];
      if (k === 'querySelectorAll') return () => some();
      if (k === 'contains') return () => false;
      if (k === 'getBoundingClientRect') return () => ({ left: 0, top: 0, width: 0, height: 0, right: 0, bottom: 0 });
      const made = k === 'dataset' ? {} : nothing();
      store.set(k, made);
      return made;
    },
    set: (_, k, v) => (store.set(k, v), true),
    has: () => true,
    apply: () => nothing(),
    construct: () => nothing(),
    deleteProperty: () => true,
  });
};
/** A list with nothing in it to go through, but something at any number. */
const some = () => {
  const made = new Map();
  return new Proxy([], { get: (t, k) => (typeof k === 'string' && /^\d+$/.test(k) ? (made.get(k) ?? made.set(k, nothing()).get(k)) : Reflect.get(t, k)) });
};
const canvas = () => Object.assign(new OffscreenCanvas(300, 150), { style: {}, dataset: {}, setAttribute() {}, remove() {}, toDataURL: () => '', classList: { add() {}, remove() {}, toggle() {} } });
const doc = nothing();
const heading = nothing();
heading.textContent = 'Set pieces, through'; // the workshop's page looks for its own heading
const ids = new Map();
doc.createElement = (t) => (t === 'canvas' ? canvas() : nothing());
doc.createElementNS = (_, t) => doc.createElement(t);
doc.querySelectorAll = (q) => (q === 'h2' ? [heading] : []);
doc.getElementById = (k) => ids.get(k) ?? ids.set(k, nothing()).get(k);
doc.fonts = self.fonts;
doc.hidden = false;
const kept = new Map();
const Watcher = class { observe() {} unobserve() {} disconnect() {} };
Object.assign(self, {
  window: self, top: self, parent: self, document: doc, SEARCH: '?game',
  localStorage: { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, v), removeItem: (k) => kept.delete(k) },
  HTMLCanvasElement: OffscreenCanvas, HTMLImageElement: class {}, HTMLVideoElement: class {}, HTMLElement: class {}, Image: class {},
  IntersectionObserver: Watcher, ResizeObserver: Watcher, MutationObserver: Watcher,
  matchMedia: () => ({ matches: false, addEventListener() {} }), getComputedStyle: () => nothing(), scrollTo() {}, innerWidth: 640, innerHeight: 400, devicePixelRatio: 1,
});
addEventListener('unhandledrejection', (e) => postMessage({ err: String(e.reason?.stack ?? e.reason).slice(0, 900) }));
onmessage = async ({ data: { lib, says, parts, ways, id, w, h } }) => {
  const t0 = performance.now(), say = (at) => postMessage({ at, ms: Math.round(performance.now() - t0) });
  try {
    (0, eval)(says);
    (0, eval)(lib);
    const code = [...parts.slice(0, -1), 'window.SP_BUILD_ALL();', parts.at(-1)].join('\n').replaceAll('location.search', 'self.SEARCH');
    await import(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
    for (let i = 0; !(self.SP_READY && self.SP_FINE); i++) {
      if (i > 400) throw new Error('never ready: ' + self.SP_ERRORS);
      await new Promise((k) => setTimeout(k, 20));
    }
    (0, eval)(ways);
    self.SP_FULL_ON = true;
    self.SP_BUILD_ALL();
    self.SP_PLAYER.showDay(5, false);
    say('built');
    const o = { ...self.SP_FULL.get(), px: 4, outline: 1 }, L = self.SP_LAYERS[id], took = [];
    self.SP_FRAMED = 1;
    L.paintPhone(3, w, h, o);
    say('first picture');
    await L.warm('phone', 3, w, h, o);
    say('warm');
    for (let i = 0; i < 40; i++) {
      const t = performance.now(), job = L.begin('phone', 3 + i / 30, w, h, o);
      while (!job.ready()) await new Promise((k) => setTimeout(k, 1));
      const pic = await createImageBitmap(job.finish().canvas);
      took.push(performance.now() - t);
      postMessage({ pic }, [pic]);
    }
    postMessage({ done: true, ms: Math.round(performance.now() - t0), pic50: took.sort((a, b) => a - b)[20], errors: self.SP_ERRORS });
  } catch (e) {
    postMessage({ err: String(e.stack ?? e).slice(0, 1200) });
  }
};
