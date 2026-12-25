import { enforce } from '../core/enforce';
import { WIP_SCRIPT } from '../render/world3d/files';
import { reducedMotion } from '../looks';
import { text } from '../text';
import './endless-wip.css';

/**
 * What stands in Endless's place until its layers are 3D rooms too (owner, 2026-12-24): some of the cast in hard hats round
 * a sign, NOT FINISHED (the owner's pick, 2026-12-25), on black, with one button. The scene is a script of its own, fetched when first opened.
 */
interface Wip {
  mount(canvas: HTMLCanvasElement, o: { which: 'letters'; reduced: boolean }): { resize(w: number, h: number): void; frame(seconds: number): void; dispose(): void };
}
const WHICH = 'letters';
/** The scene was made for this many pictures a second. */
const FRAME_MS = 32;

let script: Promise<Wip> | undefined;
function scene(): Promise<Wip> {
  script ??= new Promise<Wip>((ok, no) => {
    const s = document.createElement('script');
    s.src = WIP_SCRIPT;
    s.onload = () => {
      const w = (window as unknown as { NULLION_WIP?: Wip }).NULLION_WIP;
      if (w) ok(w);
      else no(new Error('endless-wip: its script brought no scene'));
    };
    s.onerror = () => no(new Error('endless-wip: its script did not load'));
    document.head.append(s);
  });
  script.catch(() => (script = undefined)); // offline: the next press asks again
  return script;
}

let open: HTMLElement | undefined;
/** The world behind it need not be drawn. */
export const wipOpen = () => open !== undefined;

/** Show it; `back` runs when the player returns. */
export function showEndlessWip(back: () => void): void {
  if (open) return;
  const says = text('end-card.endless.wip');
  const wrap = (open = document.createElement('div'));
  wrap.className = 'endless-wip';
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.setAttribute('aria-label', says);
  const canvas = document.createElement('canvas');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', says);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ui-key ui-key--primary';
  button.textContent = text('end-card.endless.return');
  wrap.append(canvas, button);
  document.body.append(wrap);
  // the end card's white-out ends here, on black
  for (const w of document.querySelectorAll('.endless-whiteout')) w.remove();

  let live: ReturnType<Wip['mount']> | undefined;
  let raf = 0;
  const size = () => {
    live?.resize(innerWidth, innerHeight);
    live?.frame(performance.now() / 1000);
  };
  const close = () => {
    cancelAnimationFrame(raf);
    removeEventListener('resize', size);
    removeEventListener('keydown', keys, true);
    live?.dispose();
    wrap.remove();
    open = undefined;
    back();
  };
  // nothing behind it hears a key while it is up
  const keys = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    e.stopPropagation();
    if (e.key === 'Tab') {
      e.preventDefault(); // one thing to focus
      button.focus();
    } else if (e.key === 'Escape' || (e.key === 'Enter' && !e.repeat)) {
      e.preventDefault();
      close();
    }
  };
  button.onclick = close;
  addEventListener('keydown', keys, true);
  addEventListener('resize', size);
  button.focus({ focusVisible: false } as FocusOptions);

  scene().then((w) => {
    if (open !== wrap) return;
    const still = reducedMotion();
    live = w.mount(canvas, { which: WHICH, reduced: still });
    enforce(live, 'endless-wip: nothing mounted');
    size();
    let last = 0;
    const go = (t: number) => {
      raf = requestAnimationFrame(go);
      if (t - last < FRAME_MS) return;
      last = t;
      live!.frame(t / 1000);
    };
    if (!still) raf = requestAnimationFrame(go);
  }).catch((e: unknown) => {
    // no 3D graphics here, or offline: the words alone
    console.warn(e);
    if (open !== wrap) return;
    const p = document.createElement('p');
    p.textContent = says;
    canvas.replaceWith(p);
  });
}
