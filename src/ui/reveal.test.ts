// @vitest-environment happy-dom
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Scene } from '../render/scene';
import type { LayerStack } from './layer-stack';
import { REVEAL_HTML, Reveal, TIER_QUIPS } from './reveal';
import { looks } from '../looks';

/** The reveal controller on its own: a stand-in scene, no game, the console's two buttons stubbed in. */

beforeAll(() => {
  // happy-dom has no canvas: the rarity icon beside the pips draws on one.
  const ctx = new Proxy({}, { get: () => () => undefined, set: () => true });
  HTMLCanvasElement.prototype.getContext = (() => ctx) as never;
  HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
});

class FakeScene {
  displayDepth = 0;
  uiReserveRightCss = 0;
  vignette: boolean[] = [];
  holds: { on: boolean; unstick?: boolean | undefined }[] = [];
  markCss() {
    return { top: 250, bottom: 320, left: 490, right: 534 };
  }
  setVignette(on: boolean) {
    this.vignette.push(on);
  }
  setHold(on: boolean, unstick?: boolean) {
    this.holds.push({ on, unstick });
  }
  arrivals = 0;
  arrive() {
    this.arrivals++;
  }
}

function setup() {
  document.body.innerHTML = `<div id="app"><span class="bar-mid"></span>${REVEAL_HTML}<section class="console"></section><button data-el="rvShow" hidden>show</button><button data-el="rvNext">next</button></div>`;
  const root = document.getElementById('app')!;
  const scene = new FakeScene();
  let now = 0;
  const reveal = new Reveal(root, {
    scene: () => scene as unknown as Scene,
    game: () => undefined,
    layerStack: { tipNewest() {} } as unknown as LayerStack,
    isDemo: () => false,
    isScrollMode: () => false,
    clock: () => now,
  });
  const q = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  return { root, scene, reveal, q, setNow: (n: number) => (now = n) };
}

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

describe('Reveal', () => {
  it("a played round's answer is a web search link (the end card's answer-sheet query); a demo's stays plain", () => {
    const t = setup();
    t.reveal.showTier('leak', 'spinlock', 3, undefined, false, 'spinlock busy waiting');
    const a = t.q<HTMLAnchorElement>('.rv-answer a.wiki-ref');
    expect(a.textContent).toBe('spinlock');
    expect(decodeURIComponent(a.href).replaceAll('+', ' ')).toContain('spinlock busy waiting');
    expect(a.target).toBe('_blank');
    t.reveal.showTier('leak', 'spinlock', 3);
    expect(t.q('.rv-answer a')).toBeNull();
  });

  it('opens on a tier: name, answer, vignette and hold, and the console becomes Unwind further', () => {
    const t = setup();
    t.reveal.showTier('bitflip', 'Mercator', 13);
    expect(t.reveal.isOpen).toBe(true);
    expect(t.q('.reveal').hidden).toBe(false);
    expect(t.q('.reveal').dataset.tier).toBe('bitflip');
    expect(t.q('.rv-name').textContent).toBe('Bit Flip');
    expect(t.q('.rv-answer').textContent).toBe('Mercator+13 stack frames');
    expect(t.q('.rv-answer .sq-sep')).not.toBeNull();
    // The rarity is the line's to show (reveal-line.ts), so the reveal shows no pips.
    expect(t.q('.rv-pips').hidden).toBe(true);
    expect(t.root.classList.contains('unwinding')).toBe(true);
    expect(t.scene.vignette.at(-1)).toBe(true);
    expect(t.scene.holds.at(-1)?.on).toBe(true);
  });

  it("cuts the cursor's bracket out of the reveal, so the name's effects pass behind the cursor", () => {
    const t = setup();
    t.reveal.showTier('leak', 'Mercator', 3);
    const st = t.q('.reveal').style;
    expect([st.getPropertyValue('--mark-x'), st.getPropertyValue('--mark-y')]).toEqual(['490px', '250px']);
    expect([st.getPropertyValue('--mark-w'), st.getPropertyValue('--mark-h')]).toEqual(['44px', '70px']);
  });

  it('a hidden hide button keeps its room (the vignette core is sized to the reveal with it), beating .ui-key[hidden]', async () => {
    const { readFileSync } = await import('node:fs');
    const css = readFileSync('src/style.css', 'utf8');
    const rule = /\.rv-hide\[hidden\]\s*\{([^}]*)\}/.exec(css);
    expect(rule, '.rv-hide[hidden] rule').not.toBeNull();
    expect(rule![1]).toMatch(/display:\s*inline-flex/);
    expect(rule![1]).toMatch(/visibility:\s*hidden/);
    // Same specificity as .ui-key[hidden] { display: none }, so it must come later in the file.
    expect(css.indexOf('.rv-hide[hidden]')).toBeGreaterThan(css.indexOf('.ui-key[hidden]'));
  });

  it('under the old pips look, lights all 7 for Bit Flip and one, in the odd colour, for Works on my machine', () => {
    looks.set({ rarity: 'pips' });
    try {
      const t = setup();
      t.reveal.showTier('bitflip', 'Mercator', 13);
      expect(t.q('.rv-pips').querySelectorAll('.rv-pip.on')).toHaveLength(7);
      t.reveal.showTier('womm', 'x', 1);
      expect(t.q('.rv-pips').querySelectorAll('.rv-pip.on')).toHaveLength(1);
      expect(t.q('.rv-pips').classList.contains('is-womm')).toBe(true);
    } finally {
      looks.set({ rarity: 'line' });
    }
  });

  it('rotates the quips for Works on my machine, and a note replaces them', () => {
    const t = setup();
    t.reveal.showTier('womm', 'x', 1);
    const first = t.q('.rv-line').textContent;
    expect(TIER_QUIPS.womm).toContain(first);
    t.reveal.showTier('womm', 'x', 1);
    expect(t.q('.rv-line').textContent).toBe(TIER_QUIPS.womm[1]);
    t.reveal.showTier('womm', 'x', 1, 'a note');
    expect(t.q('.rv-line').textContent).toBe('a note');
  });

  it('a timeout is low-key with no pips', () => {
    const t = setup();
    t.reveal.showTimeout();
    expect(t.q('.reveal').classList.contains('low-key')).toBe(true);
    expect(t.q('.rv-pips').hidden).toBe(true);
    expect(t.q('.rv-name').textContent).toBe('Time’s up');
    expect(t.q('.rv-line').textContent).toBe('No answer, so no frames this round.');
  });

  it('offers hide only after the pop-in settles', () => {
    const t = setup();
    t.reveal.showTier('leak', 'x', 3);
    const hide = t.q<HTMLButtonElement>('.rv-hide');
    t.reveal.update(0);
    t.reveal.update(699);
    expect(hide.hidden).toBe(true);
    t.reveal.update(700);
    expect(hide.hidden).toBe(false);
  });

  it('hide folds the reveal away and lifts the vignette; show brings it back', () => {
    const t = setup();
    t.reveal.showTier('leak', 'x', 3);
    t.q<HTMLButtonElement>('.rv-hide').click();
    expect(t.reveal.isStowed).toBe(true);
    expect(t.q('.reveal').classList.contains('stowed')).toBe(true);
    expect(t.root.classList.contains('reveal-stowed')).toBe(true);
    expect(t.scene.vignette.at(-1)).toBe(false);
    expect(t.q('[data-el="rvShow"]').hidden).toBe(false);
    t.q<HTMLButtonElement>('[data-el="rvShow"]').click();
    expect(t.reveal.isStowed).toBe(false);
    expect(t.q('.reveal').classList.contains('back')).toBe(true);
    expect(t.scene.vignette.at(-1)).toBe(true);
    expect(t.reveal.isOpen).toBe(true);
  });

  it('unwind closes the reveal, runs the demo callback once, and fades the node out', () => {
    const t = setup();
    const then = vi.fn();
    t.reveal.demo('npe', 'x', 2, 2400, then);
    expect(t.reveal.isOpen).toBe(true);
    vi.advanceTimersByTime(2400);
    expect(then).toHaveBeenCalledTimes(1);
    expect(t.reveal.isOpen).toBe(false);
    expect(t.root.classList.contains('unwinding')).toBe(false);
    expect(t.scene.holds.at(-1)).toEqual({ on: false, unstick: true });
    expect(t.q('.reveal').classList.contains('out')).toBe(true);
    vi.advanceTimersByTime(200);
    expect(t.q('.reveal').hidden).toBe(true);
    // A second press with nothing open does nothing.
    t.reveal.unwind(0);
    expect(then).toHaveBeenCalledTimes(1);
  });

  it('the Unwind further button unwinds', () => {
    const t = setup();
    const then = vi.fn();
    t.reveal.demo('npe', 'x', 2, 99999, then);
    t.q<HTMLButtonElement>('[data-el="rvNext"]').click();
    expect(then).toHaveBeenCalledTimes(1);
    expect(t.reveal.isOpen).toBe(false);
    expect(t.scene.arrivals).toBe(1); // back to the world: a new layer's arrival may play now
  });
});
