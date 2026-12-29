import { sameShape, store } from '#src/storage';

/**
 * Debug build only: "player mode" for set pieces like the Singularity finale. While it runs, every piece of debug UI
 * (the 🐞 toggle, the inspector, floating pins, the ?perf box) is hidden so the finale plays as a player sees it.
 * The UI comes back when the set piece says it has finished (the end card done rendering), or at once on `.
 */
const saved = store.live('playerMode', sameShape({ on: true }), { on: true });
const CLASS = 'dbg-player';

export const playerMode = {
  isOn: () => saved.get().on,
  set: (on: boolean) => saved.set({ on }),
  /** Hide the debug UI (when the toggle is on). Returns the function that brings it back. */
  enter(): () => void {
    if (!saved.get().on) return () => {};
    document.documentElement.classList.add(CLASS);
    return exit;
  },
  get active() {
    return document.documentElement.classList.contains(CLASS);
  },
};

function exit() {
  document.documentElement.classList.remove(CLASS);
}

// The escape hatch: ` always brings the debug UI back (the inspector's own ` handler then opens it as usual).
window.addEventListener(
  'keydown',
  (ev) => {
    if (ev.key === '`' && playerMode.active) exit();
  },
  { capture: true },
);
