import type { Scene } from '#src/render/scene';
import type { TierId } from '#src/core/tiers';
import { clock } from './world3d-clock';
import type { StackMode } from '#src/core/layers';
import { layersFor } from '#src/core/modes';
import { crossingInto } from '#src/render/world3d/crossings';

interface Dive {
  name: string;
  from: number;
  to: number;
  tier: TierId;
  frames: number;
  /** With the ways made for one room, or the usual fall everywhere. */
  own: boolean;
}
/** A dive from a little above a room to a little into it. */
function dives(mode: StackMode): Map<string, Dive[]> {
  const stack = layersFor(mode);
  const out = new Map<string, Dive[]>();
  const own: Dive[] = [];
  const usual: Dive[] = [];
  for (const [i, l] of stack.entries()) {
    const way = crossingInto(l.id);
    if (i === 0 || !way) continue;
    const from = Math.max(stack[i - 1]!.from, l.from - 2);
    const to = Math.min(l.from + 1, stack.at(-1)!.from);
    const d = { from, to, tier: 'leak' as const, frames: 3 };
    own.push({ ...d, name: `${l.name}: ${way.name}`, own: true });
    usual.push({ ...d, name: l.name, own: false });
  }
  out.set('Ways down', own);
  out.set('The usual fall', usual);
  const far = stack[Math.min(6, stack.length - 1)]!.from;
  out.set('Far', [{ name: 'Six rooms at once', from: 0, to: far, tier: 'bitflip', frames: 13, own: true }]);
  const last = stack.at(-1)!;
  out.set('Sinking in one room', [{ name: stack[4]!.name, from: stack[4]!.from, to: Math.min(stack[4]!.from + 40, stack[5]!.from - 1), tier: 'race', frames: 5, own: true }]);
  if (stack.length > 6) out.get('Far')!.push({ name: `To ${last.name} from two above`, from: stack.at(-3)!.from + 5, to: last.from, tier: 'bitflip', frames: 13, own: true });
  return out;
}

/** A small panel over the game: pick a dive, play it again, and watch it slowly. */
export function mountViewer(scene: Scene, world: { style: 'fall' | 'own'; park(): void; have(from: number, to: number): Promise<void> }, mode: StackMode) {
  const box = document.createElement('div');
  box.id = 'dive-viewer';
  box.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:9999;display:flex;flex-wrap:wrap;gap:6px;align-items:center;max-width:min(420px,calc(100vw - 24px));padding:8px;background:#10131fee;border:1px solid #3a4160;border-radius:6px;font:13px system-ui,sans-serif;color:#dfe5f5';
  const button = (label: string, title: string, act: () => void) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.title = title;
    b.style.cssText = 'font:inherit;color:inherit;background:#252b42;border:1px solid #3a4160;border-radius:4px;padding:4px 8px;cursor:pointer';
    b.onclick = () => {
      act();
      b.blur();
      mark();
    };
    return b;
  };
  const pick = document.createElement('select');
  pick.style.cssText = 'font:inherit;color:inherit;background:#252b42;border:1px solid #3a4160;border-radius:4px;padding:4px;max-width:230px';
  const all: Dive[] = [];
  for (const [group, list] of dives(mode)) {
    const g = document.createElement('optgroup');
    g.label = group;
    for (const d of list) g.append(new Option(d.name, String(all.push(d) - 1)));
    pick.append(g);
  }
  let turn = 0;
  const play = async () => {
    const d = all[Number(pick.value)]!;
    const mine = ++turn;
    again.textContent = 'Loading…'; // a deep room is fetched the first time it is asked for
    await world.have(d.from, d.to);
    if (mine !== turn) return; // another was picked meanwhile
    again.textContent = 'Play';
    if (clock.speed === 0) clock.speed = last;
    world.style = d.own ? 'own' : 'fall';
    scene.setTarget(d.from, true);
    world.park();
    scene.diveTo(d.to, d.tier, d.frames, false);
  };
  pick.onchange = () => {
    void play();
    pick.blur();
    mark();
  };
  let last = 1;
  const speeds = ([[1, '1×'], [0.5, '½×'], [0.25, '¼×'], [0.1, '⅒×']] as const).map(([v, label]) => [v, button(label, `Play at ${label}`, () => { clock.speed = last = v; })] as const);
  const pause = button('Pause', 'Pause or go on (P)', () => { clock.speed = clock.speed === 0 ? last : 0; });
  const step = button('Step', 'One picture on, a 60th of a second (.)', () => {
    clock.speed = 0;
    clock.step(1000 / 60);
  });
  const mark = () => {
    for (const [v, b] of speeds) b.style.background = clock.speed === v ? '#b87900' : '#252b42';
    pause.textContent = clock.speed === 0 ? 'Go on' : 'Pause';
  };
  const hide = button('Hide', 'Hide this panel (H brings it back)', () => { box.hidden = true; box.style.display = 'none'; });
  const again = button('Play', 'Play this dive again (R)', () => void play());
  box.append(pick, again, ...speeds.map(([, b]) => b), pause, step, hide);
  document.body.append(box);
  mark();
  addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.metaKey || e.ctrlKey) return;
    if (e.key === 'p') pause.click();
    else if (e.key === '.') step.click();
    else if (e.key === 'r') void play();
    else if (e.key === 'h') box.style.display = box.style.display === 'none' ? 'flex' : 'none';
  });
}
