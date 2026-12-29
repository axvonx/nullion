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
 * The hole is torn down (its WebGL context with it) whenever it leaves the screen and before the finale. The door
 * lands on the Void's menu (`ui/void-menu.ts`); its last line, summoning the Landauer limit, leads back (Void round 7
 * (2)). three.js and the door's code load only when a hole is first needed.
 */
import type { Game } from '#src/game/game';
import { reducedMotion } from '#src/looks';
import type { Hud } from '#src/ui/hud';
import type { VoidDoor } from '#src/ui/void/void-door';
import { voidEntered } from './void-entered';

type Where = 'card' | 'prompt';

/** Debug text (debug-only words stay in code, docs/writing.md); the label moves to writing/ when the door ships. */
const LABEL = 'Here goes Nothing';

const visible = (el: Element | null): el is HTMLElement => {
  if (!(el instanceof HTMLElement)) return false;
  const r = el.getBoundingClientRect();
  return r.width > 4 && r.height > 4 && getComputedStyle(el).visibility !== 'hidden' && getComputedStyle(el).display !== 'none';
};

/**
 * Land in the Void without the door (the inspector's Events, and `?void=1`): the menu over black, fading in and out,
 * for working on the Void's screens without playing Endless to the bottom first.
 */
export async function landInVoid(): Promise<void> {
  const { VoidMenu } = await import('#src/ui/void/void-menu');
  const fade = (el: HTMLElement, from: number, to: number) =>
    el.animate([{ opacity: from }, { opacity: to }], { duration: reducedMotion() ? 0 : 600, fill: 'forwards' }).finished;
  const menu = new VoidMenu({ reduced: reducedMotion, leave: () => void fade(menu.el, 1, 0).then(() => menu.destroy()) });
  document.body.append(menu.el);
  await fade(menu.el, 0, 1);
  await menu.start();
}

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
    (loading ??= import('#src/ui/void/void-door').then(({ VoidDoor }) => {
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
    const { VoidMenu } = await import('#src/ui/void/void-menu');
    const menu = new VoidMenu({
      reduced: reducedMotion,
      leave: () => {
        d.restore();
        menu.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reducedMotion() ? 0 : 600, fill: 'forwards' }).finished.then(() => {
          menu.destroy();
          inVoid = false;
        });
      },
    });
    await d.open(menu.el);
    if (from === 'card') voidEntered.set(true);
    await menu.start();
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
  if (new URLSearchParams(location.search).has('void')) setTimeout(() => void landInVoid(), 1200);
}
