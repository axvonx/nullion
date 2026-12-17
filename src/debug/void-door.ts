/**
 * Debug build: the door to the Nulland Void in the running game (docs/void.md, "Getting in"). Decides, every frame,
 * where the floating hole belongs and drives `ui/void-door.ts`:
 *
 *   - beside the end card of an Endless run that reached the bottom ("Here goes Nothing"); going through unlocks
 *     fast travel;
 *   - once unlocked, beside the prompt window in Endless (fast travel). It shows between rounds only, when the run has
 *     no clock running: the run's deadlines are wall-clock and never pause (docs/persistence.md, anti-cheese), so a
 *     jump mid-prompt would come back to a timed-out round. Jumping marks the run (`Game.jump`; it stays saved).
 *
 * The hole is torn down (its WebGL context with it) whenever it leaves the screen and before the finale. The Void
 * isn't in the game yet: the door lands on a placeholder that says so and leads back. three.js and the door's code
 * load only when a hole is first needed.
 */
import type { Game } from '../game/game';
import { reducedMotion } from '../looks';
import type { Hud } from '../ui/hud';
import type { VoidDoor } from '../ui/void-door';
import { voidEntered } from './void-entered';

type Where = 'card' | 'prompt';

/** Debug text (debug-only words stay in code, docs/writing.md); the label moves to writing/ when the door ships. */
const LABEL = 'Here goes Nothing';
const LANDING = { line: 'Nothing lies beyond.', note: 'The Void isn’t built yet: this is where the door lands.', back: 'Back' };

const visible = (el: Element | null): el is HTMLElement => {
  if (!(el instanceof HTMLElement)) return false;
  const r = el.getBoundingClientRect();
  return r.width > 4 && r.height > 4 && getComputedStyle(el).visibility !== 'hidden' && getComputedStyle(el).display !== 'none';
};

export function mountVoidDoor(o: { hud: Hud; game: () => Game }) {
  let door: VoidDoor | null = null;
  let loading: Promise<VoidDoor> | null = null;
  let at: Where | null = null;
  let inVoid = false;

  const sceneCanvas = (): HTMLCanvasElement => {
    const c = document.querySelector('canvas.scene');
    if (!(c instanceof HTMLCanvasElement)) throw new Error('void door: no canvas.scene');
    return c;
  };
  const consoleEl = (): HTMLElement => {
    const c = document.querySelector('[data-el="console"]');
    if (!(c instanceof HTMLElement)) throw new Error('void door: no console');
    return c;
  };

  const load = (): Promise<VoidDoor> =>
    (loading ??= import('../ui/void-door').then(({ VoidDoor }) => {
      door = new VoidDoor({
        px: () => sceneCanvas().getBoundingClientRect().width / sceneCanvas().width,
        anchor: consoleEl,
        panels: () => [...document.querySelectorAll('#app .bar > *, #app [data-el="reveal"], #app [data-el="console"], #app .layer-stack')].filter(visible),
        backdrops: () => [...document.querySelectorAll('canvas')].filter((c) => !c.closest('.void-door')),
        reduced: reducedMotion,
      });
      return door;
    }));

  const want = (): Where | null => {
    const g = o.game();
    if (g.mode !== 'endless') return null;
    if (visible(document.querySelector('.is-bottom'))) return 'card';
    if (voidEntered.isOn() && g.phase.kind === 'between' && !o.hud.finalePlayed) return 'prompt';
    return null;
  };

  const enter = async (from: Where) => {
    const d = door;
    if (!d || inVoid) throw new Error(`void door: entered from ${from} with no door shown`);
    inVoid = true;
    at = null; // the door owns the hole until it lands (and takes it away); a fresh one shows on the way back
    if (from === 'prompt') o.game().jump();
    const landing = document.createElement('div');
    landing.style.cssText =
      'position:fixed;inset:0;z-index:61;background:#000;display:grid;place-content:center;gap:18px;text-align:center;color:#ebe6d6;font:400 14px/1.4 Silkscreen,monospace;';
    const line = Object.assign(document.createElement('div'), { textContent: LANDING.line });
    line.style.fontSize = '22px';
    const note = Object.assign(document.createElement('div'), { textContent: LANDING.note });
    note.style.cssText = 'color:#8b8598;font:13px/1.4 system-ui,sans-serif;';
    const back = Object.assign(document.createElement('button'), { type: 'button', textContent: LANDING.back });
    back.style.cssText = 'justify-self:center;font:inherit;padding:6px 16px;background:#131118;color:#ebe6d6;border:1px solid #4f4861;cursor:pointer;';
    landing.append(line, note, back);
    await d.open(landing);
    if (from === 'card') voidEntered.set(true);
    back.addEventListener('click', () => {
      d.restore();
      landing.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reducedMotion() ? 0 : 600, fill: 'forwards' }).finished.then(() => {
        landing.remove();
        inVoid = false;
      });
    });
  };

  const tick = () => {
    requestAnimationFrame(tick);
    if (inVoid) return; // the door is playing, or the player is in the Void
    const w = want();
    if (w === at) return;
    door?.hide();
    at = w;
    if (!w) return;
    void load().then((d) => {
      if (at !== w || d.shown) return; // moved on while three.js loaded, or a later frame already showed it
      d.show(w === 'card' ? LABEL : null, () => void enter(w));
    });
  };
  requestAnimationFrame(tick);
}
