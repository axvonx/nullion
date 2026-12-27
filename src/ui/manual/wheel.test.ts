// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { across as onCurve } from '../../game/drum';
import type { Drawer } from '../../game/manual-file';
import { DEFAULT_PREFS, prefs } from '../../prefs';
import { Wheel } from './wheel';

const drawer = (i: number, o: Partial<Drawer> = {}): Drawer => ({ id: `d${i}`, no: String(i + 1), name: `Drawer ${i + 1}`, sealed: false, unread: false, entries: [], ...o });
const many = Array.from({ length: 34 }, (_, i) => drawer(i));

let frames: Map<number, FrameRequestCallback>, clock: number, size: { w: number; h: number };
const made: Wheel[] = [];
/** Lets every frame asked for so far happen, 16 ms after the last. */
function frame() {
  clock += 16;
  const now = [...frames.values()];
  frames.clear();
  for (const f of now) f(clock);
}
/** Frames until none is asked for. */
function settle() {
  let n = 0;
  for (; frames.size; n++) {
    if (n > 300) throw new Error('it never stops asking');
    frame();
  }
  return n;
}
function wheel(o: Partial<ConstructorParameters<typeof Wheel>[0]> = {}) {
  const onRest = vi.fn(), w = new Wheel({ drawers: many, at: 10, across: true, onRest, ...o });
  made.push(w);
  document.body.append(w.el);
  return { w, onRest, el: w.el };
}
/** A pointer `off` px from the middle of the wheel, along it. */
const point = (el: HTMLElement, type: string, off: number, o: PointerEventInit = {}) => {
  const lying = el.getAttribute('aria-orientation') === 'horizontal';
  const e = new PointerEvent(type, { clientX: lying ? size.w / 2 + off : 0, clientY: lying ? 0 : size.h / 2 + off, pointerId: 1, pointerType: 'touch', button: 0, bubbles: true, ...o });
  Object.defineProperty(e, 'timeStamp', { value: clock });
  el.dispatchEvent(e);
};
const tap = (el: HTMLElement, off: number) => (point(el, 'pointerdown', off), point(el, 'pointerup', off));
/** A scroll over something, `after` ms since the last event. */
const roll = (on: HTMLElement, deltaY: number, after: number, o: WheelEventInit = {}) => {
  clock += after;
  const e = new WheelEvent('wheel', { deltaY, bubbles: true, cancelable: true, ...o });
  Object.defineProperty(e, 'timeStamp', { value: clock });
  on.dispatchEvent(e);
  return e.defaultPrevented;
};
const press = (el: HTMLElement, key: string, o: KeyboardEventInit = {}) => {
  const e = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...o });
  el.dispatchEvent(e);
  return e.defaultPrevented;
};
const says = (el: HTMLElement) => el.getAttribute('aria-valuetext');
const cell = (el: HTMLElement, name: string) => [...el.querySelectorAll<HTMLElement>('.mn-wheel-cell')].find((c) => c.querySelector('.mn-wheel-name')?.textContent === name);

beforeEach(() => {
  frames = new Map();
  clock = 1000;
  size = { w: 390, h: 300 };
  let n = 0;
  vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => (frames.set(++n, f), n));
  vi.stubGlobal('cancelAnimationFrame', (id: number) => void frames.delete(id));
  vi.spyOn(performance, 'now').mockImplementation(() => clock);
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => size.w);
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockImplementation(() => size.h);
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(() => new DOMRect(0, 0, size.w, size.h));
  prefs.set({ ...DEFAULT_PREFS, motion: 'full' });
});
afterEach(() => {
  for (const w of made.splice(0)) w.dispose();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('how high it is upright', () => {
  it('leaves a finger the second notch from the middle, either way', () => {
    for (const [notches, name] of [[2, 'Drawer 13'], [-2, 'Drawer 9']] as const) {
      const { el } = wheel({ across: false });
      size.h = parseFloat(el.style.height);
      tap(el, onCurve(notches, 58, size.h));
      settle();
      expect(says(el)).toBe(name);
    }
  });
});

describe('what a wheel says', () => {
  it('is a slider with the name of its drawer', () => {
    const { el } = wheel();
    expect(el.getAttribute('role')).toBe('slider');
    expect(el.tabIndex).toBe(0);
    expect(el.getAttribute('aria-label')).toBe('Drawers');
    expect(['min', 'max', 'now'].map((k) => el.getAttribute(`aria-value${k}`))).toEqual(['0', '33', '10']);
    expect(says(el)).toBe('Drawer 11');
    expect(el.getAttribute('aria-orientation')).toBe('horizontal');
    expect(wheel({ across: false }).el.getAttribute('aria-orientation')).toBe('vertical');
  });
  it('says that a drawer is sealed, and lets it be chosen', () => {
    const { el, onRest } = wheel({ drawers: many.map((d, i) => ({ ...d, sealed: i > 10 })) });
    press(el, 'ArrowRight');
    settle();
    expect(says(el)).toBe('Drawer 12, sealed');
    expect(onRest.mock.calls).toEqual([[11]]);
    expect(cell(el, 'Drawer 12')!.classList.contains('is-sealed')).toBe(true);
    expect(cell(el, 'Drawer 11')!.classList.contains('is-sealed')).toBe(false);
  });
  it('shows a red dot where something is unread', () => {
    const { el } = wheel({ drawers: many.map((d, i) => ({ ...d, unread: i === 11 })) });
    expect(cell(el, 'Drawer 12')!.querySelector('.mn-wheel-new')).not.toBeNull();
    expect(el.querySelectorAll('.mn-wheel-new')).toHaveLength(1);
  });
  it('draws only the notches near the middle, the chosen one marked', () => {
    const { el } = wheel();
    const names = () => [...el.querySelectorAll('.mn-wheel-name')].map((n) => n.textContent).sort();
    expect(names()).toEqual(['Drawer 10', 'Drawer 11', 'Drawer 12']);
    expect(el.querySelector('.is-on .mn-wheel-name')!.textContent).toBe('Drawer 11');
    press(el, 'Home');
    settle();
    expect(names()).toEqual(['Drawer 1', 'Drawer 2']);
  });
});

describe('a wheel under the finger', () => {
  it('follows it, and opens the drawer where it stops', () => {
    const { el, onRest } = wheel();
    point(el, 'pointerdown', 0);
    for (let k = 1; k <= 10; k++) (clock += 16), point(el, 'pointermove', -29.6 * k);
    expect(says(el)).toBe('Drawer 13'); // two notches of 148 px
    expect(onRest).not.toHaveBeenCalled();
    expect(frames.size).toBe(0); // held, it moves with the finger alone
    clock += 100;
    point(el, 'pointerup', -296);
    settle();
    expect(onRest.mock.calls).toEqual([[12]]);
  });
  it('turns upright by 58 px a notch', () => {
    const { el, onRest } = wheel({ across: false });
    point(el, 'pointerdown', 0);
    clock += 16;
    point(el, 'pointermove', 174);
    clock += 100;
    point(el, 'pointerup', 174);
    settle();
    expect(onRest.mock.calls).toEqual([[7]]);
  });
  it('coasts on frames when flung, and asks for none once still', () => {
    const { el, onRest } = wheel();
    expect(frames.size).toBe(0);
    point(el, 'pointerdown', 0);
    for (let k = 1; k <= 4; k++) (clock += 16), point(el, 'pointermove', -40 * k);
    point(el, 'pointerup', -160);
    expect(settle()).toBeGreaterThan(20);
    expect(onRest).toHaveBeenCalledTimes(1);
    expect(onRest.mock.calls[0]![0]).toBeGreaterThan(14);
  });
  it('goes to what was tapped', () => {
    for (const [across, pitch, length] of [[true, 148, 390], [false, 58, 300]] as const) {
      const { el, onRest } = wheel({ across });
      tap(el, onCurve(1, pitch, length));
      settle();
      expect(onRest.mock.calls).toEqual([[11]]);
    }
  });
  it('leaves nothing smaller than 44 px to tap, across or upright', () => {
    for (const [across, length] of [[true, 390], [false, 300]] as const) {
      const px = new Map<number, number>();
      for (let off = -length / 2; off < length / 2; off++) {
        const { w, el, onRest } = wheel({ across });
        tap(el, off + 0.5);
        settle();
        const to = onRest.mock.calls[0]?.[0] ?? 10;
        px.set(to, (px.get(to) ?? 0) + 1);
        w.dispose();
      }
      expect(px.size).toBe(across ? 3 : 5);
      expect(Math.min(...px.values())).toBeGreaterThanOrEqual(44);
    }
  });
  it('lets the page be scrolled along with it only across', () => {
    expect(wheel().el.style.touchAction).toBe('pan-y');
    expect(wheel({ across: false }).el.style.touchAction).toBe('none');
  });
  it('comes to rest where it was when the page takes the finger', () => {
    const { el, onRest } = wheel();
    point(el, 'pointerdown', 150);
    clock += 16;
    point(el, 'pointercancel', 0);
    settle();
    expect(says(el)).toBe('Drawer 11');
    expect(onRest).not.toHaveBeenCalled();
    tap(el, 130); // and takes the next one
    settle();
    expect(onRest.mock.calls).toEqual([[11]]);
  });
  it('minds one finger, and the first button of a mouse', () => {
    const { el } = wheel();
    point(el, 'pointerdown', 0, { button: 2 });
    point(el, 'pointermove', -148);
    expect(says(el)).toBe('Drawer 11');
    point(el, 'pointerdown', 0);
    point(el, 'pointerdown', 0, { pointerId: 2 });
    point(el, 'pointermove', -148, { pointerId: 2 });
    expect(says(el)).toBe('Drawer 11');
  });
  // Bug (review, 2026-12-25): a press whose end the wheel never heard held on, and the next one was measured from its start.
  it('lets go of a press that ends elsewhere, and of a stale one for a new one', () => {
    const { el, onRest } = wheel(), mouse = { pointerType: 'mouse', isPrimary: true };
    point(el, 'pointerdown', 148, mouse);
    document.body.dispatchEvent(new PointerEvent('pointerup', { clientX: 900, pointerId: 1, ...mouse, bubbles: true }));
    expect(el.classList.contains('is-held')).toBe(false);
    point(el, 'pointermove', 0, mouse); // only passing over
    settle();
    expect(says(el)).toBe('Drawer 11');
    point(el, 'pointerdown', 148, mouse); // its end is never heard at all
    point(el, 'pointerdown', 0, mouse);
    point(el, 'pointermove', -2, mouse);
    point(el, 'pointerup', -2, mouse);
    settle();
    expect(says(el)).toBe('Drawer 11');
    expect(onRest).not.toHaveBeenCalled();
  });
  it('is there at once under reduced motion', () => {
    prefs.set({ ...DEFAULT_PREFS, motion: 'reduced' });
    const { el, onRest } = wheel();
    press(el, 'PageDown');
    expect(onRest.mock.calls).toEqual([[15]]);
    expect(frames.size).toBe(0);
    expect(says(el)).toBe('Drawer 16');
  });
  it('buzzes at each notch once the player has touched the page', () => {
    const vibrate = vi.fn(), userActivation = { hasBeenActive: false };
    vi.stubGlobal('navigator', { vibrate, userActivation });
    const { el } = wheel();
    press(el, 'ArrowRight');
    settle();
    expect(vibrate).not.toHaveBeenCalled();
    userActivation.hasBeenActive = true;
    press(el, 'PageDown');
    settle();
    expect(vibrate.mock.calls).toEqual([[4], [4], [4], [4], [4]]);
  });
});

describe('a wheel turned otherwise', () => {
  it.each([['ArrowDown', 11], ['ArrowRight', 11], ['ArrowUp', 9], ['ArrowLeft', 9], ['PageDown', 15], ['PageUp', 5], ['Home', 0], ['End', 33]])('%s', (key, to) => {
    const { el, onRest } = wheel();
    expect(press(el, key)).toBe(true);
    settle();
    expect(onRest.mock.calls).toEqual([[to]]);
  });
  it('leaves other keys, and those with a modifier, alone', () => {
    const { el } = wheel();
    expect(press(el, 'a')).toBe(false);
    expect(press(el, 'ArrowLeft', { altKey: true })).toBe(false);
    expect(frames.size).toBe(0);
  });
  it('turns by a scroll that began on it, not one that came running from the page', () => {
    const { el, onRest } = wheel(), page = document.body.appendChild(document.createElement('p'));
    expect(roll(page, 100, 1000)).toBe(false);
    expect(roll(el, 100, 100)).toBe(false);
    expect(roll(el, 100, 200)).toBe(false);
    settle();
    expect(says(el)).toBe('Drawer 11');
    expect(roll(el, 100, 300)).toBe(true);
    settle();
    expect(onRest.mock.calls).toEqual([[11]]);
    page.remove();
  });
  it('leaves the scroll to the page at an end, and takes a sideways one only across', () => {
    expect(roll(wheel({ at: 33 }).el, 100, 1000)).toBe(false);
    const flat = wheel();
    roll(flat.el, 3, 1000, { deltaX: -100 });
    settle();
    expect(flat.onRest.mock.calls).toEqual([[9]]);
  });
});

describe('a wheel with one more place at the end', () => {
  it('draws it past the last drawer, black and without a name, and springs back from it', () => {
    const { el, onRest } = wheel({ at: 33, blankEnd: true });
    const blank = el.querySelector('.mn-wheel-cell.is-blank')!;
    expect(blank.textContent).toBe('');
    expect(el.getAttribute('aria-valuemax')).toBe('33');
    tap(el, onCurve(1, 148, 390));
    settle();
    press(el, 'ArrowRight');
    settle();
    point(el, 'pointerdown', 0);
    clock += 16;
    point(el, 'pointermove', -190);
    expect(says(el)).toBe('Drawer 34');
    expect(blank.classList.contains('is-on')).toBe(false);
    point(el, 'pointerup', -190);
    settle();
    expect(says(el)).toBe('Drawer 34');
    expect(onRest).not.toHaveBeenCalled();
  });
  it('has none unless asked', () => {
    expect(wheel({ at: 33 }).el.querySelector('.is-blank')).toBeNull();
  });
});

describe('a wheel given other drawers', () => {
  it('shows them at once, out of the finger that held it', () => {
    const { w, el, onRest } = wheel();
    point(el, 'pointerdown', 0);
    w.reset([drawer(0, { name: 'A' }), drawer(1, { name: 'B' })], 1);
    expect(says(el)).toBe('B');
    expect(el.getAttribute('aria-valuemax')).toBe('1');
    expect([...el.querySelectorAll('.mn-wheel-name')].map((n) => n.textContent).sort()).toEqual(['A', 'B']);
    point(el, 'pointermove', 148);
    expect(says(el)).toBe('B');
    press(el, 'ArrowLeft');
    settle();
    expect(onRest.mock.calls).toEqual([[0]]);
  });
  // Bug (final review, 2026-12-26): a dot or a seal that changed took the wheel out of the hand, or a spin back to where it began.
  it('goes on under the finger and in a spin when only dots and seals change', () => {
    const { w, el, onRest } = wheel(), fresh = many.map((d, i) => ({ ...d, sealed: i === 11, unread: i === 12 }));
    point(el, 'pointerdown', 0);
    clock += 16;
    point(el, 'pointermove', -148);
    w.update(fresh);
    expect(says(el)).toContain('Drawer 12');
    expect(cell(el, 'Drawer 12')!.classList.contains('is-sealed')).toBe(true);
    expect(cell(el, 'Drawer 13')!.querySelector('.mn-wheel-new')).not.toBeNull();
    clock += 16;
    point(el, 'pointermove', -296);
    expect(says(el)).toBe('Drawer 13');
    point(el, 'pointerup', -296);
    frame();
    w.update(many);
    settle();
    expect(onRest).toHaveBeenCalledOnce();
    expect(onRest.mock.calls[0]![0]).toBeGreaterThan(12); // where the flick was going
    expect(() => w.update(many.slice(1))).toThrow('other drawers');
  });
  it('can be given them as it comes to rest', () => {
    const { w, el } = wheel({ onRest: () => w.reset(many.slice(0, 3), 2) });
    press(el, 'ArrowRight');
    settle();
    expect(says(el)).toBe('Drawer 3');
  });
  it('is gone when disposed of: no frame, no listener', () => {
    const { w, el, onRest } = wheel();
    press(el, 'PageDown');
    expect(frames.size).toBe(1);
    const heard = vi.fn(() => clock), elsewhere = () => window.dispatchEvent(Object.defineProperty(new WheelEvent('wheel'), 'timeStamp', { get: heard }));
    elsewhere();
    expect(heard).toHaveBeenCalled();
    w.dispose();
    heard.mockClear();
    elsewhere();
    expect(heard).not.toHaveBeenCalled(); // the window's listener went too
    expect(frames.size).toBe(0);
    expect(el.isConnected).toBe(false);
    expect(press(el, 'ArrowRight')).toBe(false);
    expect(roll(el, 100, 1000)).toBe(false);
    expect(frames.size).toBe(0);
    expect(onRest).not.toHaveBeenCalled();
    expect(() => w.reset(many, 0)).toThrow('invariant');
  });
});
