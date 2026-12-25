import type { Scene } from '../render/scene';
import type { TierId } from '../core/tiers';
import { clock } from './world3d-clock';
import { CROSSINGS } from '../render/world3d/crossings';

interface Dive {
  name: string;
  from: number;
  to: number;
  tier: TierId;
  frames: number;
  /** Which one-off to play (its id), or '' for the usual fall. */
  id: string;
}
const NAMES: Partial<Record<string, [string, number, number]>> = {
  'application>runtime': ['Application to Runtime', 1, 4],
  'runtime>libraries': ['Runtime to Libraries', 4, 7],
  'libraries>userspace': ['Libraries to Userspace', 8, 11],
  'userspace>kernel': ['Userspace to Kernel', 13, 16],
  'kernel>drivers': ['Kernel to Drivers', 20, 23],
  'drivers>firmware': ['Drivers to Firmware', 28, 33],
  'firmware>ring-1': ['Firmware to Ring −1', 39, 44],
  'ring-1>ring-2': ['Ring −1 to Ring −2', 56, 59],
  'ring-2>ring-3': ['Ring −2 to Ring −3, a perfect day', 78, 91],
};
const ANSWER: Record<number, { tier: TierId; frames: number }> = { 3: { tier: 'leak', frames: 3 }, 5: { tier: 'race', frames: 5 }, 13: { tier: 'bitflip', frames: 13 } };
/** What there is to watch, by group. */
function dives(): Map<string, Dive[]> {
  const out = new Map<string, Dive[]>();
  for (const c of CROSSINGS) {
    const [group, from, to] = NAMES[c.pair.join('>')]!;
    if (!out.has(group)) out.set(group, []);
    out.get(group)!.push({ name: c.name, from, to, ...ANSWER[to - from]!, id: c.id });
  }
  out.set('The usual fall', [
    { name: 'Libraries to Userspace', from: 8, to: 11, tier: 'leak', frames: 3, id: '' },
    { name: 'Application to Runtime', from: 1, to: 4, tier: 'leak', frames: 3, id: '' },
    { name: 'Libraries to Kernel, three rooms', from: 7, to: 20, tier: 'bitflip', frames: 13, id: '' },
  ]);
  out.set('Sinking in one room', [
    { name: 'One frame, Userspace', from: 11, to: 12, tier: 'off-by-one', frames: 1, id: '' },
    { name: 'Three frames, Kernel', from: 16, to: 19, tier: 'leak', frames: 3, id: '' },
  ]);
  return out;
}

/** A small panel over the game: pick a dive, play it again, and watch it slowly. */
export function mountViewer(scene: Scene, world: { style: 'fall' | 'own'; picked: string; park(): void; have(from: number, to: number): Promise<void> }) {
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
  for (const [group, list] of dives()) {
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
    world.style = d.id ? 'own' : 'fall';
    world.picked = d.id;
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
