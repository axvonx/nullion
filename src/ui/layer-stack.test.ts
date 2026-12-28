// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { ALL_LAYER_IDS, ENDLESS_LAYERS, LAYERS, TRUE_ENDLESS_LAYERS } from '../core/layers';
import { LAYER_ART } from '../layers';
import { LayerStack, createLayerBadge, hasThumb } from './layer-stack';

describe('LayerStack', () => {
  it('defines a valid 9x9 theme and icon for every daily and endless layer', () => {
    for (const id of ALL_LAYER_IDS) {
      const t = LAYER_ART[id].stackTheme;
      expect(t).toBeDefined();
      expect(t.icon.length).toBe(9);
      for (const row of t.icon) expect(row.length).toBe(9);
    }
    expect(LAYER_ART['ring-2'].stackTheme.anim).toBe('none');
  });

  it('starts with Application and builds top-down with the bottommost block highlighted', () => {
    const stack = new LayerStack();
    stack.sync(0, 'daily', { animate: false, reduced: false });
    let blocks = [...stack.el.querySelectorAll('.ls-block')];
    expect(blocks.length).toBe(1);
    expect(blocks[0]!.getAttribute('data-layer')).toBe('application');
    expect(blocks[0]!.querySelector('.ls-icon')).toBeTruthy();
    expect(blocks[0]!.querySelector('.ls-bitmap path')).toBeTruthy();
    expect(blocks[0]!.classList.contains('is-current')).toBe(true);
    expect(blocks[0]!.getAttribute('aria-current')).toBe('step');

    // Descend into Libraries (depth 6 -> Application, Runtime, Libraries)
    stack.sync(6, 'daily', { animate: false, reduced: false });
    blocks = [...stack.el.querySelectorAll('.ls-block')];
    expect(blocks.map((b) => b.getAttribute('data-layer'))).toEqual(['application', 'runtime', 'libraries']);
    expect(blocks[0]!.classList.contains('is-passed')).toBe(true);
    expect(blocks[1]!.classList.contains('is-passed')).toBe(true);
    expect(blocks[2]!.classList.contains('is-current')).toBe(true);
    expect(blocks[2]!.getAttribute('aria-current')).toBe('step');
    expect(blocks[0]!.hasAttribute('aria-current')).toBe(false);
  });

  it('plays fly-in and fires crunch callback when descending with animation enabled, and skips under reduced motion', () => {
    vi.useFakeTimers();
    try {
      const crunches: string[] = [];
      const stack = new LayerStack((id) => crunches.push(id));
      stack.sync(0, 'daily', { animate: true, reduced: false });
      expect(crunches).toEqual([]);

      // Descend across Runtime (3) into Libraries (6): 2 staggered blocks
      stack.sync(6, 'daily', { animate: true, reduced: false });
      const blocks = [...stack.el.querySelectorAll('.ls-block')];
      expect(blocks[1]!.classList.contains('ls-enter')).toBe(true);
      expect(blocks[2]!.classList.contains('ls-enter')).toBe(true);

      vi.advanceTimersByTime(600);
      expect(crunches).toEqual(['runtime', 'libraries']);

      // Reduced motion appends without fly-in or crunch
      stack.sync(10, 'daily', { animate: true, reduced: true });
      const userspace = stack.el.querySelector('[data-layer="userspace"]')!;
      expect(userspace.classList.contains('ls-enter')).toBe(false);
      vi.advanceTimersByTime(600);
      expect(crunches).toEqual(['runtime', 'libraries']);
    } finally {
      vi.useRealTimers();
    }
  });

  it('trims cleanly when scrolling upward and compresses old layers in deep Endless runs', () => {
    const stack = new LayerStack();
    stack.sync(15, 'daily', { animate: false, reduced: false });
    expect(stack.el.querySelectorAll('.ls-block').length).toBe(5);
    expect(stack.el.querySelector('[data-layer="kernel"]')?.getAttribute('data-boundary')).toBe('syscall');

    stack.sync(3, 'daily', { animate: false, reduced: false });
    expect(stack.el.querySelectorAll('.ls-block').length).toBe(2);
    expect(stack.el.querySelectorAll('.ls-block')[1]!.getAttribute('data-layer')).toBe('runtime');

    // Endless mode deep run compresses oldest layers into thin strata bars
    stack.sync(1500, 'endless', { animate: false, reduced: false });
    const endlessBlocks = [...stack.el.querySelectorAll('.ls-block')];
    expect(endlessBlocks.length).toBeGreaterThan(10);
    expect(endlessBlocks[0]!.classList.contains('is-strata')).toBe(true);
    expect(endlessBlocks[endlessBlocks.length - 1]!.classList.contains('is-strata')).toBe(false);
    expect(endlessBlocks[endlessBlocks.length - 1]!.classList.contains('is-current')).toBe(true);
    expect(LAYERS[0]!.id).toBe('application');
  });

  it('auto-shows the plain-English tooltip after entrance and pins/unpins on click', () => {
    vi.useFakeTimers();
    try {
      const stack = new LayerStack(undefined, {
        application: 'The apps you click, tap and type into',
        runtime: 'The engine that runs your code and tidies up its memory',
      });
      document.body.append(stack.el);
      stack.sync(0, 'daily', { animate: true, reduced: false });
      stack.sync(3, 'daily', { animate: true, reduced: false });

      const runtime = stack.el.querySelector<HTMLElement>('[data-layer="runtime"]')!;
      expect(runtime.querySelector('.ls-tip-desc')?.textContent).toContain('tidies up its memory');
      expect(runtime.classList.contains('is-tip-auto')).toBe(false);

      // Appears after impact + post-impact delay, then auto-hides after hold duration.
      vi.advanceTimersByTime(600);
      expect(runtime.classList.contains('is-tip-auto')).toBe(true);
      vi.advanceTimersByTime(3500);
      expect(runtime.classList.contains('is-tip-auto')).toBe(false);

      // Clicking pins the tooltip open; clicking again closes it.
      runtime.click();
      expect(runtime.classList.contains('is-tip-pinned')).toBe(true);
      runtime.click();
      expect(runtime.classList.contains('is-tip-pinned')).toBe(false);
      stack.el.remove();
    } finally {
      vi.useRealTimers();
    }
  });

  it('creates standalone badges for the end card', () => {
    const b = createLayerBadge(LAYERS[1]!);
    expect(b.classList.contains('ls-badge')).toBe(true);
    expect(b.dataset.layer).toBe('runtime');
    expect(b.querySelector('.ls-icon')).toBeTruthy();
    expect(b.querySelector('.ls-bitmap path')).toBeTruthy();
  });

  it('flushTo snaps to a depth, dropping whatever is still landing', () => {
    const stack = new LayerStack();
    stack.sync(0, 'daily', { animate: false, reduced: false });
    stack.sync(3, 'daily', { animate: true, reduced: false });
    stack.flushTo(10, 'daily');
    const blocks = [...stack.el.querySelectorAll<HTMLElement>('.ls-block')];
    expect(blocks.map((b) => b.dataset.layer)).toEqual(['application', 'runtime', 'libraries', 'userspace']);
    expect(stack.el.querySelector('.ls-enter')).toBeNull();
  });
});

describe('LayerStack during a dive', () => {
  const ids = (stack: LayerStack) => [...stack.el.querySelectorAll<HTMLElement>('.ls-block')].map((b) => b.dataset.layer);

  it('adds each layer as the cursor comes into it, and the bounce of the landing takes none away', () => {
    const stack = new LayerStack(undefined, { runtime: 'x', libraries: 'y' });
    stack.flushTo(0, 'daily');
    stack.follow(2.9, 'daily', true);
    expect(ids(stack)).toEqual(['application']);
    stack.follow(3, 'daily', true);
    expect(ids(stack)).toEqual(['application', 'runtime']);
    stack.follow(6.1, 'daily', true);
    stack.follow(5.9, 'daily', true);
    expect(ids(stack)).toEqual(['application', 'runtime', 'libraries']);
  });

  it('keeps the new layer from explaining itself until it is asked to, after the reveal', () => {
    vi.useFakeTimers();
    try {
      const stack = new LayerStack(undefined, { runtime: 'x' });
      stack.flushTo(0, 'daily');
      stack.follow(3, 'daily', false);
      vi.advanceTimersByTime(2000);
      expect(stack.el.querySelector('.is-tip-auto')).toBeNull();
      stack.tipNewest();
      vi.advanceTimersByTime(400);
      expect(stack.el.querySelector<HTMLElement>('.is-tip-auto')!.dataset.layer).toBe('runtime');
    } finally {
      vi.useRealTimers();
    }
  });

  it('shows a bare number for the frames, with the words for a screen reader', () => {
    const stack = new LayerStack();
    stack.setFrames('18 stack frames');
    expect(stack.depthEl.textContent).toBe('18 stack frames');
    expect(stack.depthEl.firstChild!.textContent).toBe('18');
    expect(() => stack.setFrames('deep')).toThrow();
  });

  it('has a picture of every room of the daily and of Endless, and none for a layer without a room', () => {
    for (const l of [...LAYERS, ...ENDLESS_LAYERS]) expect(hasThumb(l.id), l.id).toBe(true);
    for (const l of TRUE_ENDLESS_LAYERS) expect(hasThumb(l.id), l.id).toBe(false);
  });
});
