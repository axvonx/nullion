// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { ALL_LAYER_IDS, DAILY_LAYERS } from '../core/layers';
import { LAYER_ART } from '../layers';
import { LayerStack, createLayerBadge } from './layer-stack';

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
    expect(DAILY_LAYERS[0]!.id).toBe('application');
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

  it('creates standalone badges, flies newly reached layers into the stack in order, and flushes cleanly', () => {
    vi.useFakeTimers();
    try {
      const stack = new LayerStack(undefined, {
        runtime: 'The engine that runs your code and tidies up its memory',
        libraries: 'Shared code every program leans on',
      });
      document.body.append(stack.el);
      stack.sync(0, 'daily', { animate: false, reduced: false });

      const runtimeLayer = DAILY_LAYERS[1]!;
      const librariesLayer = DAILY_LAYERS[2]!;
      const b1 = createLayerBadge(runtimeLayer);
      const b2 = createLayerBadge(librariesLayer);
      expect(b1.classList.contains('ls-badge')).toBe(true);
      expect(b1.dataset.layer).toBe('runtime');
      expect(b1.querySelector('.ls-icon')).toBeTruthy();
      expect(b1.querySelector('.ls-bitmap path')).toBeTruthy();

      stack.flyIntoStack(b1, runtimeLayer, 'daily', { reduced: true, showTip: false });
      expect(b1.classList.contains('ls-badge-gone')).toBe(true);
      expect([...stack.el.querySelectorAll('.ls-block')].map((el) => el.getAttribute('data-layer'))).toEqual([
        'application',
        'runtime',
      ]);

      stack.flyIntoStack(b2, librariesLayer, 'daily', { reduced: true, showTip: true });
      expect(b2.classList.contains('ls-badge-gone')).toBe(true);
      const blocks = [...stack.el.querySelectorAll('.ls-block')];
      expect(blocks.map((el) => el.getAttribute('data-layer'))).toEqual(['application', 'runtime', 'libraries']);
      expect(blocks[2]!.classList.contains('is-current')).toBe(true);

      // flushTo snaps cleanly to any target depth and clears pending timers.
      stack.flushTo(10, 'daily');
      expect([...stack.el.querySelectorAll('.ls-block')].map((el) => el.getAttribute('data-layer'))).toEqual([
        'application',
        'runtime',
        'libraries',
        'userspace',
      ]);
      stack.el.remove();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('LayerStack tier gauge (the reveal rarity)', () => {
  // happy-dom has no canvas: the tier icons draw on one.
  const ctx = new Proxy({}, { get: () => () => undefined, set: () => true });
  HTMLCanvasElement.prototype.getContext = (() => ctx) as never;
  HTMLCanvasElement.prototype.toDataURL = () => 'data:,';

  it('stays shut until an answer, follows the dive down the tiers, lights on landing and shuts on unwind', () => {
    const stack = new LayerStack();
    stack.sync(0, 'daily', { animate: false, reduced: false });
    const el = stack.el.querySelector<HTMLElement>('.ls-rarity')!;
    expect(el.classList.contains('open')).toBe(false);
    expect(el.querySelectorAll('.lr-row')).toHaveLength(0);

    // Race condition, from depth 0 to 5: row 4 of 7.
    stack.showRarity('race', 0, 5);
    expect(el.classList.contains('open')).toBe(true);
    const rows = [...el.querySelectorAll<HTMLElement>('.lr-row')];
    expect(rows.map((r) => r.dataset.tier)).toEqual(['off-by-one', 'womm', 'npe', 'leak', 'race', 'heisenbug', 'bitflip']);
    expect(rows.every((r) => r.querySelector('img.lr-icon'))).toBe(true);
    const box = el.querySelector<HTMLElement>('.lr-box')!;
    expect(box.dataset.tier).toBe('off-by-one');
    // Half way down the dive the box is half way to its row.
    stack.tickRarity(2.5);
    expect(box.dataset.tier).toBe('npe');
    stack.tickRarity(5);
    expect(box.dataset.tier).toBe('race');
    expect(rows[4]!.classList.contains('lit')).toBe(false);

    stack.landRarity();
    expect(rows[4]!.classList.contains('lit')).toBe(true);
    expect(rows.filter((r) => r.classList.contains('lit'))).toHaveLength(1);

    stack.closeRarity(1020);
    expect(el.classList.contains('open')).toBe(false);
    expect(el.style.getPropertyValue('--lr-shut-ms')).toBe('1020ms');
    // Shut, it no longer follows anything.
    stack.tickRarity(0);
    expect(box.dataset.tier).toBe('race');
  });
});
