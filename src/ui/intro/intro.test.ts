// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { PROMPTS_PER_DAY } from '#src/core/layers';
import { TIERS, TIER_IDS } from '#src/core/tiers';
import { Game, READ_MS } from '#src/game/game';
import { looks } from '#src/looks';
import type { Scene } from '#src/render/scene';
import { bankTestSet } from '#src/test-support/bank-set';
import { Hud } from '#src/ui/hud';
import { TUTORIAL_QUESTION, loadTutorialAnswerSet } from '#src/ui/tutorial';
import { NAME, ORDER, SHOTS, layoutFor, rowsOf } from './film';
import { INTRO_ANSWER, SLICES, introWords } from './intro';

const SET = await bankTestSet();

beforeAll(() => {
  // A stand-in 2D context that inks a few pixels, so each letter has cells but draws cheaply (CI is slow).
  const nothing = () => undefined;
  const ctx = new Proxy({}, {
    get: (_t, prop) => {
      if (prop === 'getImageData') return (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4).fill(255, 0, 32) });
      if (prop === 'createRadialGradient' || prop === 'createLinearGradient') return () => ({ addColorStop: () => undefined });
      if (prop === 'measureText') return (s: string) => ({ width: s.length * 6 });
      return nothing;
    },
    set: () => true,
  });
  HTMLCanvasElement.prototype.getContext = ((kind: string) => (kind === '2d' ? ctx : null)) as never;
  HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
});
beforeEach(() => looks.set({ motion: 'full' }));

/** Only what the HUD and the intro ask of the world. */
class FakeWorld {
  displayDepth = 0;
  sunk = 0;
  diving = false;
  fx = { jiggle: 0, freeze: false, hang: false, flip: 'none' as const };
  dives: unknown[][] = [];
  diveLeft = 0;
  returns = 0;
  markCss = () => ({ top: 250, bottom: 320, left: 490, right: 534 });
  bracketsCss = () => ({ top: 260, bottom: 310, left: 500, right: 524 });
  diveTo(...a: unknown[]) {
    this.dives.push(a);
    this.displayDepth = a[0] as number;
  }
  returnToTop() {
    this.returns++;
    this.displayDepth = 0;
  }
  setVignette() {}
  setHold() {}
  setLowTime() {}
  clearTitleGlitches() {}
  triggerTitleGlitch() {}
  introDive() {}
  cursorLook() {
    return undefined;
  }
}

/** `begun`: the player has pressed one key, so the intro is under way. */
function setup(begun = true) {
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.getElementById('app')!;
  const hud = new Hud(root);
  const world = new FakeWorld();
  let now = 1000;
  hud.bind(world as unknown as Scene, () => now);
  const game = new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'daily' });
  hud.setGame(game, '2026-12-23');
  hud.playIntro();
  const step = (s: number) => {
    for (const end = now + s * 1000; now < end; ) {
      now += 1000 / 30;
      game.tick(now);
      hud.update(now, world.displayDepth, now);
    }
  };
  const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel)!;
  const key = (k: string) => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
  const until = (done: () => boolean, what: string) => {
    for (let i = 0; i < 2000 && !done(); i++) step(1 / 30);
    expect(done(), what).toBe(true);
  };
  const titleUp = () => !$('[data-el="titleScreen"]').hidden && root.classList.contains('on-title');
  if (begun) {
    step(0.3);
    key('n');
  }
  return { root, hud, world, game, step, $, key, until, titleUp, input: $<HTMLInputElement>('#guess'), ready: () => !$('.intro-ready').hidden };
}

describe('the first-run intro', () => {
  it('keeps the keys of the finder to itself', () => {
    const h = setup();
    h.key('/');
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true, cancelable: true }));
    expect(h.$('.mn-finder').hidden).toBe(true);
    h.key('Escape');
  });

  it('its facts are the game’s: seven letters, prompts and tiers, and a real answer of its tier', async () => {
    const words = introWords(false);
    expect([NAME.length, PROMPTS_PER_DAY, TIER_IDS.length]).toEqual([7, 7, 7]);
    expect([words.prompts[0], words.kinds[0]]).toEqual(['7', '7']);
    const entry = (await loadTutorialAnswerSet()).entries(TUTORIAL_QUESTION.id).find((e) => e.name === INTRO_ANSWER.name);
    expect(entry?.tier).toBe(INTRO_ANSWER.tier);
  });

  it('waits for the first key, however long that takes, then types the rest by itself', () => {
    const h = setup(false);
    h.step(60);
    expect([h.world.dives.length, h.hud.worldShows, h.ready()]).toEqual([0, false, false]);
    h.key('x');
    h.until(h.ready, 'the Ready button shows');
    h.key('Escape'); // done with it: it listens on the window
    h.step(1);
  });

  it('plays from one key, dives for real, waits on Ready, then starts the day’s first prompt without the title', () => {
    const h = setup();
    expect(h.root.inert).toBe(true);
    let sawTitle = false;
    let typed = '';
    h.until(() => {
      sawTitle ||= h.titleUp();
      if (h.input.value.length > typed.length) typed = h.input.value;
      return h.ready();
    }, 'the Ready button shows');
    expect(typed).toBe(INTRO_ANSWER.name);
    const { frames } = TIERS[INTRO_ANSWER.tier];
    expect(h.world.dives).toEqual([[frames, INTRO_ANSWER.tier, frames]]);
    expect([h.world.returns, h.world.displayDepth]).toEqual([1, 0]);
    h.step(5); // it waits as long as the player likes
    expect(h.game.phase.kind).toBe('ready');
    h.$<HTMLButtonElement>('.intro-ready').click();
    h.until(() => h.game.phase.kind === 'reading', 'round 1 starts');
    h.until(() => !h.$('.intro'), 'the intro leaves');
    expect(sawTitle || h.titleUp()).toBe(false);
    expect(h.root.inert).toBe(false);
    expect(h.root.className).not.toMatch(/in-intro|demo/);
    expect(h.root.style.cssText).not.toContain('--intro');
    h.step(READ_MS / 1000);
    expect([h.game.phase.kind, h.input.disabled, h.input.value]).toEqual(['answering', false, '']);
  });

  it('stays with the fall until its dive is about to land, and dims over the last of it', () => {
    const shot = (ms: number) => {
      const h = setup();
      let left = 0;
      Object.defineProperty(h.world, 'diveLeft', { get: () => left });
      h.until(() => h.world.dives.length > 0, 'the dive');
      let s = 0;
      for (left = ms; h.world.returns === 0; left = Math.max(0, left - 1000 / 30)) {
        h.step(1 / 30);
        s += 1 / 30;
        expect(h.hud.worldShows || left < 200, `${left} ms left`).toBe(true); // the black never comes before the landing
      }
      h.key('Escape');
      h.step(1);
      return s;
    };
    expect(shot(5800) - shot(0)).toBeCloseTo(5.8 - 2.3, 0);
  });

  it('each key types the next letter, sooner than the rest would by itself', () => {
    const time = (keys: string) => {
      const h = setup(false);
      h.step(0.3);
      for (const k of keys) {
        h.key(k);
        h.step(0.05);
      }
      let s = 0;
      h.until(() => ((s += 1 / 30), h.world.dives.length > 0), 'the dive');
      h.key('Escape'); // done with this one: it listens on the window
      h.step(1);
      return s;
    };
    expect(time('qwertyu')).toBeLessThan(time('q') - 1);
  });

  it('leaves the browser its own keys, and keeps the menu shut from the moment it is expected', () => {
    const h = setup();
    h.step(0.3);
    const f5 = new KeyboardEvent('keydown', { key: 'F5', bubbles: true, cancelable: true });
    document.body.dispatchEvent(f5);
    expect(f5.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(h.$('.intro')); // so a screen reader reads its label

    document.body.innerHTML = '<div id="app"></div>';
    const root = document.getElementById('app')!;
    const hud = new Hud(root);
    hud.expectIntro();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    expect([root.inert, root.querySelector<HTMLElement>('.game-menu')!.hidden]).toEqual([true, true]);
    hud.dropIntro();
    expect([root.inert, root.classList.contains('in-intro')]).toEqual([false, false]);
    h.key('Escape');
    h.step(1);
  });

  // One moment inside every shot before Ready, and Ready itself.
  it.each([0.5, 3, 4.5, 6, 7.5, 9, 10.5, 12.5, 14.5, 17, 21])('Esc at %f s goes to the title screen, with nothing left behind', (at) => {
    const h = setup();
    h.step(at);
    h.key('Escape');
    h.step(1.5);
    expect(h.$('.intro')).toBeNull();
    expect(h.titleUp()).toBe(true);
    expect(h.$('.game-menu').hidden).toBe(true); // Esc was the intro's
    expect([h.game.phase.kind, h.world.displayDepth, h.input.value, h.root.inert]).toEqual(['ready', 0, '', false]);
    expect(h.root.className).not.toMatch(/in-intro|demo/);
    h.$<HTMLButtonElement>('[data-el="titleStart"]').click();
    expect(h.game.phase.kind).toBe('reading');
  });

  it('under reduced motion is one still page: no dive, nothing typed, and Ready starts round 1 at once', () => {
    looks.set({ motion: 'reduced' });
    const h = setup();
    h.step(8);
    expect(h.ready()).toBe(true);
    expect([h.world.dives.length, h.input.value]).toEqual([0, '']);
    h.key('Enter');
    expect([h.game.phase.kind, h.$('.intro')]).toEqual(['reading', null]);
    h.step(0.1);
    expect(h.root.classList.contains('demo')).toBe(false);
  });

  it('the world draws only while some of it can show', () => {
    const h = setup();
    h.step(1);
    expect(h.hud.worldShows).toBe(false);
    h.until(() => h.world.dives.length > 0, 'the dive');
    expect(h.hud.worldShows).toBe(true);
    h.until(h.ready, 'Ready');
    expect(h.hud.worldShows).toBe(false);
    h.key('Escape'); // done with it: it listens on the window
    h.step(1);
  });

  it('lets the world build its rooms only while it waits for the player, never under the film', () => {
    // they were built as the world first showed: a third of the prompt shot's time was lost on a phone (2026-12-25)
    const h = setup(false);
    h.step(60);
    expect(h.hud.worldMayBuild).toBe(true);
    h.key('x');
    h.until(() => h.hud.worldShows, 'the world shows');
    expect(h.hud.worldMayBuild).toBe(false);
    h.until(() => h.world.dives.length > 0, 'the dive');
    expect(h.hud.worldMayBuild).toBe(false);
    h.until(h.ready, 'Ready');
    expect(h.hud.worldMayBuild).toBe(true);
    h.key('Escape'); // done with it: it listens on the window
    h.step(1);
  });
});

describe('the intro’s film', () => {
  it('allows for all of the Ready button’s slices, so the brackets never touch them', () => {
    const css = readFileSync('src/style.css', 'utf8');
    const reach = ['.ui-key--primary {', '.ui-key--primary:hover:not(:disabled) {'].map((sel) => {
      const at = css.indexOf(`\n${sel}`);
      expect(at, sel).toBeGreaterThan(0);
      const rule = css.slice(at, css.indexOf('}', at));
      const drops = [...rule.matchAll(/\b0 (\d+)px 0 0 /g)].map((m) => Number(m[1]));
      expect(drops.length, sel).toBeGreaterThan(0);
      return Math.max(...drops) + Number(/translateY\((-?\d+)px\)/.exec(rule)?.[1] ?? 0);
    });
    expect(SLICES).toBe(Math.max(...reach));
  });

  it('runs about 20 seconds once begun', () => {
    const timed = ORDER.map((id) => SHOTS[id].sec).filter(Number.isFinite).reduce((a, b) => a + b, 0);
    expect(timed).toBeGreaterThan(15);
    expect(timed).toBeLessThan(18); // plus the typing and the wait on Ready
  });

  it('pairs the last line with the question letter for letter, in one row or two', () => {
    for (const narrow of [false, true]) {
      const rows = rowsOf('Rarer answers unwind further', 'Ready to play?', narrow);
      expect(rows).toHaveLength(narrow ? 2 : 1);
      for (const [a, b] of rows) expect(a).toHaveLength(b.length);
      expect(rows.at(-1)![1].trim()).toBe('Ready to play?');
      expect(rows.map(([a]) => a.trim()).join(' ')).toBe('Rarer answers unwind further');
    }
  });

  it.each([[320, 568, 2], [390, 844, 2], [844, 390, 2], [820, 1180, 2], [1280, 720, 1], [1440, 900, 2], [2560, 1440, 1], [3440, 1440, 1]])('fits a %i × %i screen', (w, h, ratio) => {
    const A = layoutFor(w, h, ratio, 2);
    const words = introWords(false);
    const name = (NAME.length * 9 - 2) * A.name;
    const widths = {
      name: name * A.zoom + 6 * A.name * A.zoom,
      code: ('strlen("")'.length + 1) * 8 * A.code + name + 5 * A.code,
      line: 7 * A.seven + (Math.max(words.prompts.length, words.kinds.length) + 1) * 8 * A.line,
      last: (Math.max(...rowsOf(words.rarer, words.ready, A.narrow).map(([a]) => a.length)) + 1) * 8 * A.last,
    };
    for (const [what, px] of Object.entries(widths)) expect(px, what).toBeLessThanOrEqual(A.W);
    for (const cell of [A.code, A.name, A.seven, A.line, A.last, A.hint]) expect(Number.isInteger(cell)).toBe(true);
  });
});
