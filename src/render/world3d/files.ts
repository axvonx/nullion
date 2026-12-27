import { enforce } from '../../core/enforce';
import type { LayerId } from '../../core/layers';
import manifest from './rooms.json';
import { progress } from '../../loading/progress';

/**
 * The rooms' packed files (scripts/world3d/pack.mjs writes them and rooms.json; public/world/). A room is one module in
 * several pieces: those every room shares are fetched once and kept, a room's own are let go once it stands.
 */
interface Packed {
  versions: string[];
  order: string[];
  parts: string[];
  way: string | null;
}
const ROOMS = manifest.rooms as Partial<Record<LayerId, Packed>>;
const BASE = `${import.meta.env.BASE_URL}world/`;

/** Where rooms come from: the packed files, or (debug builds) the workshop's own pages as they are on disk. */
export interface RoomSource {
  /** What a room's frame opens. */
  page(id: LayerId): string;
  /** Have its files at hand. */
  fetch(id: LayerId): Promise<void>;
  /** Put its code into the open frame. */
  build(id: LayerId, win: Window): Promise<void>;
  /** Then, once the room says it is ready (a module's load event does not wait for it): how it is come down into. */
  ways(id: LayerId, win: Window): Promise<void>;
}

/** Rooms with a still picture of their whole height, in two framings (scripts/world3d/stills.mjs). */
export type Framing = 'wide' | 'phone';
const STILLS = manifest.stills as Partial<Record<LayerId, Record<Framing, string>>>;
export function still(id: LayerId, framing: Framing): string {
  const s = STILLS[id];
  enforce(s, `world: no still of ${id}`);
  return BASE + s[framing];
}

const uses = new Map<string, number>();
for (const r of Object.values(ROOMS)) for (const p of r.parts) uses.set(p, (uses.get(p) ?? 0) + 1);
const kept = new Map<string, Promise<string>>();

/** How files are asked for. In a worker (apart-worker.ts) what the page has just fetched is taken as it is, not asked about again: a name says what is in it. */
export const asking: RequestInit = {};

async function get(name: string): Promise<string> {
  const r = await fetch(new URL(BASE + name, document.baseURI), asking); // (in a worker: the address of the game's page, not of the worker's file)
  if (!r.ok) throw new Error(`world: ${name}: ${r.status}`);
  return progress.read(name, r);
}
/** A file's text; the shared ones stay in memory. One that failed to arrive is asked for again next time. */
function text(name: string): Promise<string> {
  const had = kept.get(name);
  if (had) return had;
  const p = get(name);
  if ((uses.get(name) ?? 2) > 1) {
    kept.set(name, p);
    p.catch(() => kept.delete(name));
  }
  return p;
}

/** Have a room's files in the browser's cache before it is built. */
async function fetchRoom(id: LayerId): Promise<void> {
  const r = ROOMS[id];
  enforce(r, `world: no packed room ${id}`);
  const names = [manifest.lib, manifest.ways, ...r.parts, ...(r.way ? [r.way] : [])];
  progress.expect(id, names);
  await Promise.all(names.map(async (n) => {
    const t = await text(n);
    progress.got(n);
    return t;
  }));
}

/** Where a frame starts out: the page's markup, no scripts running yet. */
const SHELL = `${BASE}${manifest.shell}?game`; // ?game: it draws only when asked

/** Runs pieces of code as one script where a room's page is. */
export type Run = (id: LayerId, win: Window, code: string[], module: boolean) => Promise<void>;

/** As a script of the frame's. */
const inFrame: Run = (id, win, code, module) => {
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(new Blob(code, { type: 'text/javascript' }));
    const s = win.document.createElement('script');
    if (module) s.type = 'module';
    s.src = url;
    s.onload = () => {
      URL.revokeObjectURL(url);
      ok();
    };
    s.onerror = () => no(new Error(`world: ${id}: its code did not run`));
    win.document.head.append(s);
  });
};

/** The page has its turn, and what follows waits until nobody would feel it (room.ts, `SP_REST`). */
const PAUSE = '\n;await new Promise((k) => setTimeout(k, 0)).then(window.SP_REST);\n';

/** Build the room, turn after turn until nothing is left of it (page.js, `more` and `nextTask`). What goes wrong in a turn is the room's error, as in the first one (page.js), and room.ts hears of it at once (`SP_BROKEN`). */
const BUILD = `\n;window.SP_STEPS = true; window.SP_BUILD_ALL(); while (window.SP_MORE) { await nextTask(); await window.SP_REST?.(); for (const [id, l] of Object.entries(window.SP_LAYERS)) try { l.more(); } catch (e) { console.error(e); window.SP_BROKEN = id + ': ' + e.message; window.SP_ERRORS.push(window.SP_BROKEN); throw e; } }`;

/**
 * A room's module: its pieces in the order they were built, run in three steps. What every room begins with; its own code,
 * and the room built from it; the last piece (play.js), which finds it built and would else build it in the same step.
 * No pause between the code and the building: the page builds by itself, whoever is watching, as soon as it has a turn.
 * The building itself goes a few milliseconds at a time (`SP_STEPS`), each time when nobody would feel it.
 */
export function moduleOf(parts: readonly string[]): string[] {
  enforce(parts.length > 2, `world: a room of ${parts.length} pieces`);
  return [parts[0]!, PAUSE, ...parts.slice(1, -1), BUILD, PAUSE, parts.at(-1)!];
}

/** Put the room's code into its frame, piece after piece as it was built. */
async function build(run: Run, id: LayerId, win: Window): Promise<void> {
  const r = ROOMS[id];
  enforce(r, `world: no packed room ${id}`);
  const [lib, ...parts] = await Promise.all([text(manifest.lib), ...r.parts.map(text)]);
  const says = { layers: { [id]: { versions: Object.fromEntries(r.versions.map((v) => [v, { refs: [] }])) } } };
  await run(id, win, [`window.SP_ASSETS = ${JSON.stringify(says)}; window.SP_ORDER = ${JSON.stringify({ [id]: r.order })};\n`, lib!], false);
  await run(id, win, moduleOf(parts), true);
}

async function ways(run: Run, id: LayerId, win: Window): Promise<void> {
  const own = ROOMS[id]?.way;
  await run(id, win, [await text(manifest.ways), '\n', own ? await text(own) : ''], false);
}

/** The packed rooms, their code run by `run`. */
export const packedBy = (run: Run): RoomSource => ({ page: () => SHELL, fetch: fetchRoom, build: (id, win) => build(run, id, win), ways: (id, win) => ways(run, id, win) });
export const PACKED: RoomSource = packedBy(inFrame);
