import type { LayerId, StackMode } from '#src/core/layers';
import { layersFor } from '#src/core/modes';
import { enforce } from '#src/core/enforce';
import type { Game } from '#src/game/game';
import type { Scene } from '#src/render/scene';
import { Dive } from '#src/render/world/dive';
import type { RoomSource } from '#src/render/world/files';
import { crossingInto } from '#src/render/world/crossings';
import { mountWorld } from '#src/render/world/mount';
import { clock } from './world-clock';
import { mountViewer } from './world-viewer';

/**
 * A stack's 3D world under the debug build's own clock (`?world=3d`), with the viewer that plays each way down slowly.
 * `&from=workshop` shows the rooms as they are on disk in .lavish/fidelity (dev server only), before they are packed.
 */

const DIR = '/.lavish/fidelity';
const load = (doc: Document, src: string) =>
  new Promise<void>((ok, no) => {
    const s = doc.createElement('script');
    s.src = src;
    s.onload = () => ok();
    s.onerror = () => no(new Error(`world3d: ${src} did not load`));
    doc.head.append(s);
  });

const WORKSHOP: RoomSource = {
  page: (id: LayerId) => `${DIR}/layer-${id}.html?game`,
  fetch: async () => {},
  build: async () => {}, // the page brings its own
  async ways(id, win) {
    await load(win.document, `${DIR}/dive/descents.js`);
    if (crossingInto(id)) await load(win.document, `${DIR}/dive/ways/${id}.js`);
  },
};

export function mountWorld3d(live: { scene: Scene; game: () => Game; day: number; mode: StackMode }): Dive {
  const q = new URLSearchParams(location.search);
  const day = Number(q.get('day3d') ?? live.day);
  enforce(Number.isInteger(day) && day > 0, `world3d: ?day3d=${day}`);
  const from = q.get('from') ?? 'packed';
  enforce(from === 'packed' || from === 'workshop', `world3d: ?from=${from}`);
  const style = q.get('dive') ?? 'own';
  enforce(style === 'fall' || style === 'own', `world3d: ?dive=${style}`);
  clock.rule(window);
  const w = mountWorld(live.scene, live.mode, day, { onWindow: (win) => { clock.rule(win); if (q.has('dj')) (win as unknown as { SP_GUEST_DAY: number }).SP_GUEST_DAY = day; }, ...(from === 'workshop' ? { source: WORKSHOP } : {}) });
  w.style = style as Dive['style'];
  // the recorder plays the real game through these
  const tools = Object.assign(w, live, { clock, loaded: false });
  // the workshop's tools (.lavish/, scripts/perf/) know it by this name
  (window as unknown as { world3d: unknown }).world3d = tools;
  if (!q.has('noviewer')) mountViewer(live.scene, w, live.mode);
  const first = layersFor(live.mode)[1]!.from;
  void w.have(0, Number(q.get('load') ?? first)).then(() => (tools.loaded = true));
  return w;
}
