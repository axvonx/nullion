/**
 * One clock for the game and the 3D rooms' frames, so a dive can be watched in slow motion, paused, or stepped picture by
 * picture (owner, 2026-12-24: "give the viewer slow motion modes so i can watch it closely"). Debug only. It stands in for
 * `performance.now()` and the time each animation frame is told; CSS animations and timeouts keep real time.
 */
const real = performance.now.bind(performance);
let speed = 1;
let anchorReal = real();
let anchorGame = anchorReal;

const now = () => anchorGame + (real() - anchorReal) * speed;

export const clock = {
  now,
  real,
  get speed() {
    return speed;
  },
  set speed(v: number) {
    anchorGame = now();
    anchorReal = real();
    speed = v;
  },
  /** Paused: move on by so many ms. */
  step(ms: number) {
    anchorGame = now() + ms;
    anchorReal = real();
  },
  /** Make a window (the game's, or a room's frame) live by this clock. */
  rule(win: Window) {
    win.performance.now = now;
    const raf = win.requestAnimationFrame.bind(win);
    win.requestAnimationFrame = (f) => raf(() => f(now()));
  },
};
