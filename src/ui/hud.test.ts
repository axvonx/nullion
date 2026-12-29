// @vitest-environment happy-dom
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildAnswerSet } from '#src/core/answers';
import { PROMPTS_PER_DAY } from '#src/core/layers';
import { ANSWER_MS, layerIndexAt, layersFor } from '#src/core/modes';
import { TIERS, TIER_IDS, type TierId } from '#src/core/tiers';
import { bankTestSet, bankTestTerms, TEST_QUESTIONS } from '#src/test-support/bank-set';
import { bankChipsFor, bankHintFor, bankSourcesFor, bankSubtitleFor } from '#src/data/bank';
import { Game, READ_MS } from '#src/game/game';
import { mountDynamicQuips } from './dynamic-quips';
import { storageKey } from '#src/keys';
import { looks } from '#src/looks';
import { DEFAULT_PREFS, prefs } from '#src/prefs';
import { registerSearchQueries } from '#src/data/bank';
import type { HoleWake } from '#src/render/black-hole';
import type { Scene } from '#src/render/scene';
import { Hud } from './hud';
import { sound } from '#src/audio/sound';
import { CATALOG_ENTRIES, catalogStore, type Rarity } from '#src/game/catalog';
import { CardCatalog } from '#src/ui/catalog/card-catalog';

// The big house takes a quarter of a second to paint (src/ui/house/layout.test.ts paints it); here only that it is there counts.
vi.mock('#src/ui/house/painter', () => ({
  paintAhead: (_plan: unknown, _tints: unknown, _ground: unknown, then: (h: unknown) => void) => {
    then({ c: document.createElement('canvas'), w: 640, h: 1400, x0: 80, y0: 528, ridge: 288, smoke: { x: 480, y: 270 }, scale: 1 });
    return () => undefined;
  },
}));

vi.mock('#src/ui/house/pictures', () => ({ Pictures: class { count = 0; all = true; at() {} gather() { return false; } } })); // (nothing serves the rooms' stills here)

/**
 * The HUD's flow against the real Game and answer set, with a recording stand-in for the canvas scene:
 * reveals and "Unwind further", timeouts, the last round into the end card, Enter and double presses,
 * duplicates, typo confirmation, reduced motion, and the backtrace card.
 */

const SET = await bankTestSet();
const BANK_TERMS = await bankTestTerms();

beforeAll(() => {
  // Tier icons and singularity canvases draw on 2D contexts; happy-dom has none, so give it a lightweight mock.
  const ctx = new Proxy(
    {},
    {
      get: (_t, prop) => {
        if (prop === 'getImageData') return (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) });
        if (prop === 'createImageData') return (w: number, h: number) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) });
        if (prop === 'createRadialGradient' || prop === 'createLinearGradient') return () => ({ addColorStop: () => undefined });
        if (prop === 'createPattern') return () => ({ setTransform: () => undefined });
        if (prop === 'measureText') return (s: string) => ({ width: s.length * 6 });
        return () => undefined;
      },
      set: () => true,
    },
  );
  // happy-dom has no WebGL either: say so, so the finale takes its no-WebGL path like a real browser without it.
  HTMLCanvasElement.prototype.getContext = ((kind: string) => (kind === '2d' ? ctx : null)) as never;
  HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
});

class FakeScene {
  diving = false;
  displayDepth = 0;
  fx = { jiggle: 0, freeze: false, hang: false, flip: 'none' as const };
  vignette: boolean[] = [];
  holds: boolean[] = [];
  dives: { to: number; tier: TierId; frames: number }[] = [];
  introDives = 0;
  rejectNudges = 0;
  lowTimes: boolean[] = [];
  snapTarget?: () => { x: number; y: number } | null;
  onSnapLanded?: (entryId: string) => void;
  introDive() {
    this.introDives++;
  }
  rejectNudge() {
    this.rejectNudges++;
  }
  setLowTime(on: boolean) {
    this.lowTimes.push(on);
  }
  triggerTitleGlitch() {}
  clearTitleGlitches() {}
  setVignette(on: boolean) {
    this.vignette.push(on);
  }
  arrivals = 0;
  arrive() {
    this.arrivals++;
  }
  setHold(on: boolean) {
    this.holds.push(on);
  }
  markCss() {
    return { top: 250, bottom: 320, left: 490, right: 534 };
  }
  /** The finale: where the hole sits, and the warps it hands the world. */
  landauerHoleCss() {
    return { x: 512, y: 384, r: 80, by: this.holeBy };
  }
  holeBy: 'room' | 'still' = 'room';
  wakes: (HoleWake | undefined)[] = [];
  wakeHole(w: HoleWake | undefined) {
    this.wakes.push(w);
  }
  viewShifts: number[] = [];
  setViewShift(px: number) {
    this.viewShifts.push(px);
  }
  cursorWarped: boolean[] = [];
  setCursorWarp(warp: unknown) {
    this.cursorWarped.push(warp !== null);
  }
  diveTo(to: number, tier: TierId, frames: number, _react?: boolean, onLand?: () => void) {
    this.dives.push({ to, tier, frames });
    this.displayDepth = to;
    onLand?.();
  }
  react() {}
  setTarget(d: number) {
    this.displayDepth = d;
  }
  visits: number[] = [];
  visit(d: number) {
    this.visits.push(d);
    this.displayDepth = d;
  }
}

function setup(opts: Partial<{ unlimited: boolean; autocorrect: 'confirm' | 'auto' }> = {}) {
  document.body.innerHTML = '<div id="app"></div>';
  const mount = document.getElementById('app')!;
  const hud = new Hud(mount);
  const scene = new FakeScene();
  let now = 0;
  hud.bind(scene as unknown as Scene, () => now);
  const game = new Game(SET, 1, { timer: true, unlimited: opts.unlimited ?? false, autocorrect: opts.autocorrect ?? 'confirm' });
  hud.setGame(game, '2026-11-26');
  game.start(now);
  const $ = <T extends HTMLElement>(sel: string) => mount.querySelector<T>(sel)!;
  const step = (ms = 16) => {
    now += ms;
    game.tick(now);
    hud.update(now, scene.displayDepth);
  };
  const toAnswering = () => {
    step(READ_MS + 1);
    step();
    expect(game.phase.kind).toBe('answering');
  };
  const submit = (text: string) => {
    $<HTMLInputElement>('#guess').value = text;
    $<HTMLFormElement>('form').dispatchEvent(new Event('submit', { cancelable: true }));
    step();
  };
  const answerFor = (tier?: TierId) => {
    const entries = SET.entries(game.current()!.question.id);
    return (entries.find((e) => !tier || e.tier === tier) ?? entries[0]!).name;
  };
  const revealUp = () => !$('.reveal').hidden && mount.classList.contains('unwinding');
  const unwind = () => {
    $<HTMLButtonElement>('.rv-next').click();
    step();
  };
  const round = () => (game.phase.kind === 'done' || game.phase.kind === 'ready' ? -1 : game.phase.round);
  return { hud, scene, game, mount, $, step, toAnswering, submit, answerFor, revealUp, unwind, round, timeOut: () => step(ANSWER_MS + 10) };
}

/** A page of this rarity. */
const ofRarity = (rarity: Rarity) => CATALOG_ENTRIES.find((e) => e.rarity === rarity)!.id;

beforeEach(() => {
  looks.set({ motion: 'full' });
  prefs.set({ autocorrect: 'confirm', sound: 'full', volume: 3, motion: 'system', searchEngine: 'google', catalogOpens: DEFAULT_PREFS.catalogOpens });
});

describe('the menu', () => {
  const esc = () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));

  it('Esc opens it over a timed round, with the clock big and Restart grayed (one stack a day); Esc resumes', () => {
    const h = setup();
    h.toAnswering();
    const menu = h.$<HTMLElement>('.game-menu');
    expect(menu.hidden).toBe(true);
    esc();
    expect(menu.hidden).toBe(false);
    h.step();
    expect(h.$<HTMLElement>('.gm-head').hidden).toBe(false);
    expect(h.$('.gm-clock').getAttribute('aria-label')).toMatch(/^0:\d\d left$/);
    const buttons = [...menu.querySelectorAll<HTMLButtonElement>('.gm-opts button')];
    expect(buttons.map((b) => [b.textContent, b.disabled])).toEqual([
      ['Resume ▾', false],
      ['Restart', true],
      ['Card Catalog', false],
      ['Settings', false],
    ]);
    // The clock never stops: the game times the round out under the menu.
    h.timeOut();
    expect(h.game.rounds[0]!.miss).toBe('timeout');
    esc();
    expect(menu.hidden).toBe(true);
  });

  it('Esc belongs to an open modal first: it closes that and leaves the menu shut', () => {
    const h = setup();
    h.$<HTMLButtonElement>('[data-el="helpBtn"]').click();
    expect(h.$<HTMLElement>('[data-el="titleHow"]').hidden).toBe(false);
    esc();
    expect(h.$<HTMLElement>('[data-el="titleHow"]').hidden).toBe(true);
    expect(h.$<HTMLElement>('.game-menu').hidden).toBe(true);
  });

  it('in a run, each ending asks for a second press; Esc disarms before it closes', () => {
    document.body.innerHTML = '<div id="app"></div>';
    const mount = document.getElementById('app')!;
    const hud = new Hud(mount);
    hud.bind(new FakeScene() as unknown as Scene, () => 0);
    const run = new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 9 });
    hud.setGame(run, '2026-11-26');
    run.start(0);
    const calls: string[] = [];
    hud.menuRunActions = { abort: () => calls.push('abort'), restart: () => calls.push('restart'), back: () => calls.push('back') };
    hud.update(0, 0);
    esc();
    const labels = () => [...mount.querySelectorAll<HTMLButtonElement>('.gm-opts button')].map((b) => b.textContent);
    expect(labels()).toEqual(['Resume ▾', 'Restart run', 'Abort run', "Back to today's stack"]);
    const abort = () => mount.querySelectorAll<HTMLButtonElement>('.gm-opts .ui-key--secondary')[1]!;
    abort().click();
    expect(labels()[2]).toBe('Press again: abort');
    expect(mount.querySelector('.gm-why')!.textContent).toBe('Nothing answered yet: the run leaves no record.');
    expect(calls).toEqual([]);
    esc();
    expect(labels()[2]).toBe('Abort run');
    expect(mount.querySelector<HTMLElement>('.game-menu')!.hidden).toBe(false);
    abort().click();
    abort().click();
    expect(calls).toEqual(['abort']);
    expect(mount.querySelector<HTMLElement>('.game-menu')!.hidden).toBe(true);
  });
});

describe('HUD flow', () => {
  it('opens the reveal after an accepted answer and waits for Unwind further', () => {
    const h = setup();
    h.toAnswering();
    h.submit(h.answerFor());
    expect(h.game.phase.kind).toBe('between');
    expect(h.revealUp()).toBe(true);
    expect(h.scene.holds.at(-1)).toBe(true);
    // No timer: it stays up.
    h.step(30_000);
    expect(h.revealUp()).toBe(true);
    expect(document.activeElement?.classList.contains('rv-next')).toBe(true);
    h.unwind();
    expect(h.revealUp()).toBe(false);
    expect(h.scene.holds.at(-1)).toBe(false);
    expect(h.game.phase.kind).toBe('reading');
    expect(h.round()).toBe(1);
  });

  it('offers "hide" once the reveal settles; hidden, a "show" bar brings it back, and Unwind still moves on', () => {
    const h = setup();
    h.toAnswering();
    h.submit(h.answerFor());
    const hide = h.$<HTMLButtonElement>('.rv-hide');
    const show = h.$<HTMLButtonElement>('.rv-show');
    expect(h.revealUp()).toBe(true);
    expect(hide.hidden).toBe(true); // not while the reveal is still popping in
    h.step(100);
    expect(hide.hidden).toBe(true);
    h.step(700);
    expect(hide.hidden).toBe(false);
    expect(show.hidden).toBe(true);

    hide.click();
    expect(h.$('.reveal').classList.contains('stowed')).toBe(true);
    expect(show.hidden).toBe(false);
    expect(h.scene.vignette.at(-1)).toBe(false); // the world is uncovered (and its props clickable)
    expect(h.scene.holds.at(-1)).toBe(true); // the reaction keeps holding
    expect(h.revealUp()).toBe(true); // the round still waits on Unwind

    show.click();
    expect(h.$('.reveal').classList.contains('stowed')).toBe(false);
    expect(h.$('.reveal').classList.contains('back')).toBe(true);
    expect(show.hidden).toBe(true);
    expect(h.scene.vignette.at(-1)).toBe(true);

    hide.click();
    h.unwind();
    expect(h.revealUp()).toBe(false);
    expect(show.hidden).toBe(true);
    expect(hide.hidden).toBe(true);
    expect(h.mount.classList.contains('reveal-stowed')).toBe(false);
    expect(h.round()).toBe(1);
  });

  it('when the watchdog fires, what is typed is submitted: a hit dives and reveals, a miss says "<guess>: Not accepted"', () => {
    const h = setup();
    h.toAnswering();
    h.$<HTMLInputElement>('#guess').value = h.answerFor();
    h.timeOut();
    expect(h.game.current()!.locked).toBeDefined();
    expect(h.scene.dives.length).toBe(1);
    expect(h.$<HTMLInputElement>('#guess').value).toBe('');
    expect(h.revealUp()).toBe(true);
    expect(h.$('.rv-name').textContent).not.toBe('Time’s up');

    h.unwind();
    h.step(READ_MS + 1);
    h.step();
    h.$<HTMLInputElement>('#guess').value = 'definitely not an answer';
    h.timeOut();
    expect(h.game.current()!.miss).toBe('timeout');
    expect(h.scene.dives.length).toBe(1);
    expect(h.$('.rv-name').textContent).toBe('Time’s up');
    expect(h.$('.rv-line').textContent).toBe('definitely not an answer: Not accepted');
  });

  it('waits for the dive to land before revealing', () => {
    const h = setup();
    h.toAnswering();
    h.scene.diving = true;
    h.submit(h.answerFor());
    expect(h.revealUp()).toBe(false);
    h.scene.diving = false;
    h.step();
    expect(h.revealUp()).toBe(true);
  });

  it('a timeout gets its own reveal, then Unwind moves on', () => {
    const h = setup();
    h.toAnswering();
    h.timeOut();
    expect(h.game.phase.kind).toBe('between');
    expect(h.revealUp()).toBe(true);
    expect(h.$('.reveal').classList.contains('low-key')).toBe(true);
    expect(h.$('[data-el="rvName"]').textContent).toBe('Time’s up');
    // One short line, not two saying the same thing.
    expect(h.$('[data-el="rvAnswer"]').textContent).toBe('');
    h.unwind();
    expect(h.round()).toBe(1);
  });

  it('a double press of Unwind moves on exactly one round', () => {
    const h = setup();
    h.toAnswering();
    h.submit(h.answerFor());
    const btn = h.$<HTMLButtonElement>('.rv-next');
    btn.click();
    btn.click();
    h.step();
    expect(h.round()).toBe(1);
    expect(h.game.phase.kind).toBe('reading');
  });

  it('Enter while the reveal is up unwinds once and never submits behind it', () => {
    const h = setup();
    h.toAnswering();
    h.submit(h.answerFor());
    const form = h.$<HTMLFormElement>('form');
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    h.step();
    expect(h.revealUp()).toBe(false);
    expect(h.round()).toBe(1);
    expect(h.game.phase.kind).toBe('reading');
  });

  it('Unwind on the last accepted answer leads to the end card', () => {
    const h = setup();
    for (let r = 0; r < 7; r++) {
      h.toAnswering();
      h.submit(h.answerFor());
      expect(h.revealUp()).toBe(true);
      h.unwind();
    }
    expect(h.game.phase.kind).toBe('done');
    expect(h.$('[data-el="result"]').hidden).toBe(false);
    expect(h.revealUp()).toBe(false);
  });

  it('reaching the end plays the end card in; a game that is already over when set (a reload) just renders it', () => {
    const h = setup();
    for (let r = 0; r < 7; r++) {
      h.toAnswering();
      h.submit(h.answerFor());
      h.unwind();
    }
    const card = h.$('[data-el="result"]');
    expect(card.hidden).toBe(false);
    expect(card.classList.contains('settle-in')).toBe(true);
    // The reload: the finished game is handed to the HUD again.
    h.hud.setGame(h.game, '2026-11-26');
    h.step();
    expect(card.hidden).toBe(false);
    expect(card.classList.contains('settle-in')).toBe(false);
    expect(h.$('.eod-stack').classList.contains('is-flying')).toBe(false);
  });

  it('a timeout on the last round leads to the end card, with a timeout row at #0', () => {
    const h = setup();
    for (let r = 0; r < 6; r++) {
      h.toAnswering();
      h.submit(h.answerFor());
      h.unwind();
    }
    h.toAnswering();
    h.timeOut();
    expect(h.revealUp()).toBe(true);
    h.unwind();
    expect(h.game.phase.kind).toBe('done');
    const rows = [...h.mount.querySelectorAll<HTMLButtonElement>('.bt-row')];
    expect(rows).toHaveLength(7);
    expect(rows[0]!.getAttribute('aria-label')).toMatch(/^#0: .+: timed out, no frames$/);
    expect(rows[0]!.querySelector('.bt-q')!.textContent).not.toBe('');
    expect(rows[0]!.classList.contains('timeout')).toBe(true);
  });

  it('a duplicate answer is reported and pushes nothing', () => {
    const h = setup({ unlimited: true });
    h.toAnswering();
    const a = h.answerFor();
    h.submit(a);
    const dives = h.scene.dives.length;
    h.submit(a);
    expect(h.$('[data-el="feedback"]').textContent).toMatch(/already on the stack/);
    expect(h.scene.dives.length).toBe(dives);
  });

  it('pressing Enter on a blank prompt does nothing', () => {
    const h = setup();
    h.toAnswering();
    h.submit('   ');
    expect(h.game.phase.kind).toBe('answering');
    expect(h.round()).toBe(0);
    expect(h.revealUp()).toBe(false);
  });

  it('reduced motion: the panels go still and the reveal still waits for its button', () => {
    looks.set({ motion: 'reduced' });
    const h = setup();
    h.toAnswering();
    h.submit(h.answerFor());
    expect(h.mount.classList.contains('still')).toBe(true);
    expect(h.revealUp()).toBe(true);
    expect(h.scene.vignette.at(-1)).toBe(true);
    h.step(10_000);
    expect(h.revealUp()).toBe(true);
  });
});

describe("the prompt's subtitle (bank/subtitles.json, GitHub #6)", () => {
  it('shows the chips under the prompt from the start, or the subtitle when a category has no chips, and nothing on the reveal', () => {
    const h = setup();
    h.toAnswering();
    const sub = () => h.$('.prompt-sub');
    const chips = () => h.$('.prompt-chips');
    let sawChips = false;
    for (let i = 0; i < 7 && h.game.current(); i++) {
      const id = h.game.current()!.question.id;
      const lock = bankChipsFor(id);
      const want = lock === undefined ? bankSubtitleFor(id) : undefined;
      expect(chips().hidden, id).toBe(lock === undefined);
      expect(sub().hidden, id).toBe(want === undefined);
      if (lock !== undefined) {
        expect(chips().querySelectorAll('.scope-chip').length).toBe(lock.in.length + lock.out.length);
        sawChips = true;
      }
      if (want !== undefined) expect(sub().textContent).toBe(want);
      h.submit(h.answerFor());
      expect(h.$('.prompt-scope').hidden, 'hidden on the reveal').toBe(true);
      h.unwind();
      if (!h.game.current()) break;
      h.toAnswering();
    }
    // The subtitle fallback is pinned in prompt-info.test.ts; here the shipped chips must reach the HUD.
    expect(sawChips).toBe(true);
  });
});

describe("the prompt's scope row and book (src/ui/prompt-info.ts)", () => {
  const MISS = 'qqzzxxqqzz';
  const area = (h: ReturnType<typeof setup>) => h.$('.prompt-info');
  const book = (h: ReturnType<typeof setup>) => h.$<HTMLButtonElement>('.src-book');

  it('shows the sources badge from the start; two misses open nothing, and the feedback is the alert with its icons', async () => {
    const h = setup();
    h.toAnswering();
    const sources = bankSourcesFor(h.game.current()!.question.id)!;
    expect(h.$('.src-badge').hidden).toBe(false);
    expect(h.$('.src-badge .px-globe')).not.toBeNull();
    expect(h.$('.src-badge .src-link').textContent).toBe(sources[0]!.name);
    expect(book(h).hidden).toBe(false);
    expect(area(h).dataset.open).toBe('false');
    h.submit(MISS);
    h.submit(MISS + 'q');
    h.step();
    expect(area(h).dataset.open).toBe('false');
    expect(h.$('.feedback').textContent).not.toMatch(/Hint/);
    await new Promise((r) => requestAnimationFrame(r)); // the alert is written a frame later (so it is re-announced)
    expect(h.$('.feedback .px-cross')).not.toBeNull();
    expect(h.$('.feedback .issue-link .px-flag')).not.toBeNull();
  });

  it('a tap opens the full scope and closes it; the next prompt starts closed again', () => {
    const h = setup();
    h.toAnswering();
    const q = h.game.current()!.question;
    book(h).click();
    h.step();
    expect(area(h).dataset.open).toBe('true');
    expect(book(h).getAttribute('aria-expanded')).toBe('true');
    expect(h.$('.pi-scope').textContent).toBe(bankHintFor(q.id, q.accepts));
    book(h).click();
    h.step();
    expect(area(h).dataset.open).toBe('false');
    book(h).click();
    h.submit(h.answerFor());
    expect(h.revealUp()).toBe(true);
    expect(book(h).hidden).toBe(true);
    h.unwind();
    h.toAnswering();
    expect(area(h).dataset.open).toBe('false');
  });
});

describe('typo correction', () => {
  /** A typo of an answer to the current question that the matcher corrects (drop one inner letter). */
  function typoFor(h: ReturnType<typeof setup>): { typo: string; name: string } {
    const q = h.game.current()!.question;
    for (const t of SET.entries(q.id).filter((t) => t.name.length >= 6)) {
      for (let i = 1; i < t.name.length - 1; i++) {
        const typo = t.name.slice(0, i) + t.name.slice(i + 1);
        const r = SET.check(q.id, typo);
        if (r.kind === 'accepted' && r.corrected && !r.sure) return { typo, name: r.entry.name };
      }
    }
    throw new Error(`no correctable typo for ${q.id}`);
  }

  it('ask first: corrects in place, then Enter accepts the correction', () => {
    const h = setup();
    h.toAnswering();
    const { typo, name } = typoFor(h);
    h.submit(typo);
    const input = h.$<HTMLInputElement>('#guess');
    expect(h.game.phase.kind).toBe('answering');
    expect(input.value).toBe(name);
    expect(input.classList.contains('corrected')).toBe(true);
    expect(h.$('[data-el="feedback"]').textContent).toBe(`Corrected to '${name}'. Press Enter to submit.`);
    h.$<HTMLFormElement>('form').dispatchEvent(new Event('submit', { cancelable: true }));
    h.step();
    expect(h.game.phase.kind).toBe('between');
    expect(h.game.current()!.locked!.entry.name).toBe(name);
  });

  it('an alias is corrected to the canonical name and waits for Enter, even on AUTO', () => {
    const h = setup({ autocorrect: 'auto' });
    h.toAnswering();
    while (h.game.current()!.question.id !== 'lock') {
      h.submit(h.answerFor());
      h.unwind();
      h.toAnswering();
    }
    h.submit('rwlock');
    const input = h.$<HTMLInputElement>('#guess');
    expect(h.game.phase.kind).toBe('answering');
    expect(input.value).toBe('read-write lock');
    expect(input.classList.contains('corrected')).toBe(true);
    expect(h.$('[data-el="feedback"]').textContent).toBe("Corrected to 'read-write lock'. Press Enter to submit.");
    h.$<HTMLFormElement>('form').dispatchEvent(new Event('submit', { cancelable: true }));
    h.step();
    expect(h.game.phase.kind).toBe('between');
    expect(h.game.current()!.locked!.entry.name).toBe('read-write lock');
  });

  it('ask first: editing the correction makes it a new guess', () => {
    const h = setup();
    h.toAnswering();
    const { typo } = typoFor(h);
    h.submit(typo);
    const input = h.$<HTMLInputElement>('#guess');
    input.value = 'definitely not an answer';
    input.dispatchEvent(new Event('input'));
    expect(input.classList.contains('corrected')).toBe(false);
    h.$<HTMLFormElement>('form').dispatchEvent(new Event('submit', { cancelable: true }));
    h.step();
    expect(h.game.phase.kind).toBe('answering');
    expect(h.game.current()!.rejected).toContain('definitely not an answer');
  });

  it('auto: a typo is still shown corrected and waits for Enter (anything but the canonical name asks)', () => {
    const h = setup({ autocorrect: 'auto' });
    h.toAnswering();
    const { typo, name } = typoFor(h);
    h.submit(typo);
    expect(h.game.phase.kind).toBe('answering');
    const input = h.$<HTMLInputElement>('#guess');
    expect(input.value).toBe(name);
    h.submit(input.value);
    expect(h.game.phase.kind).toBe('between');
  });

  it('mobile keyboard: Enter keydown prevents native form-submit blur, ignores IME composition, and OK pointerdown preserves focus', () => {
    const h = setup();
    h.toAnswering();
    const input = h.$<HTMLInputElement>('#guess');
    expect(input.getAttribute('autocorrect')).toBe('off');
    expect(input.getAttribute('enterkeyhint')).toBe('send');

    const { typo, name } = typoFor(h);
    input.focus();
    input.value = typo;

    // IME composition Enter must not submit prematurely.
    const imeEnter = new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, cancelable: true });
    input.dispatchEvent(imeEnter);
    expect(imeEnter.defaultPrevented).toBe(false);
    expect(input.value).toBe(typo);

    // Normal Enter intercepts in keydown (preventDefault stops iOS/Android native Return-key blur) and keeps focus on #guess.
    const firstEnter = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true });
    input.dispatchEvent(firstEnter);
    expect(firstEnter.defaultPrevented).toBe(true);
    expect(h.game.phase.kind).toBe('answering');
    expect(input.value).toBe(name);
    expect(input.classList.contains('corrected')).toBe(true);
    expect(document.activeElement).toBe(input);

    // Tapping OK on Layer 0 GUI prevents pointerdown focus theft.
    const okBtn = h.$<HTMLButtonElement>('.ok-btn');
    const okDown = new PointerEvent('pointerdown', { cancelable: true, bubbles: true });
    okBtn.dispatchEvent(okDown);
    expect(okDown.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(input);

    // Second Enter confirms the suggestion immediately without re-focusing.
    const secondEnter = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true });
    input.dispatchEvent(secondEnter);
    h.step();
    expect(secondEnter.defaultPrevented).toBe(true);
    expect(h.game.phase.kind).toBe('between');
    expect(h.game.current()!.locked!.entry.name).toBe(name);
  });

  it('the Settings modal opens from the gear key in the header, updates switches and 4-bar volume, and closes on Escape or backdrop click', () => {
    const h = setup();
    const gear = h.$<HTMLButtonElement>('.bar-left .prefs-btn');
    const modal = h.$<HTMLElement>('.prefs-modal');
    expect(modal.hidden).toBe(true);
    // Standalone header mute chip and top-left puzzle chip are retired.
    expect(h.mount.querySelector('.sound-btn')).toBeNull();
    expect(h.mount.querySelector('.meta')).toBeNull();

    gear.click();
    expect(modal.hidden).toBe(false);
    expect(gear.getAttribute('aria-expanded')).toBe('true');

    // Typo correction switch: ASK -> AUTO
    const autoStop = h.$<HTMLButtonElement>('.ui-switch[data-pref="autocorrect"] .ks-stop[data-value="auto"]');
    autoStop.click();
    expect(prefs.get().autocorrect).toBe('auto');

    // Sound switch: FULL -> MUTE dims volume meter, MUTE -> SFX restores it
    const volMeter = h.$<HTMLElement>('.ui-vol-meter');
    expect(volMeter.classList.contains('is-muted')).toBe(false);
    h.$<HTMLButtonElement>('.ui-switch[data-pref="sound"] .ks-stop[data-value="off"]').click();
    expect(prefs.get().sound).toBe('off');
    expect(volMeter.classList.contains('is-muted')).toBe(true);
    h.$<HTMLButtonElement>('.ui-switch[data-pref="sound"] .ks-stop[data-value="sfx"]').click();
    expect(prefs.get().sound).toBe('sfx');
    expect(volMeter.classList.contains('is-muted')).toBe(false);

    // Search engine select
    const sel = h.$<HTMLSelectElement>('select[data-pref="searchEngine"]');
    expect(sel.value).toBe('google');
    sel.value = 'kagi';
    sel.dispatchEvent(new Event('change'));
    expect(prefs.get().searchEngine).toBe('kagi');
    prefs.set({ searchEngine: 'google' });

    // The rarities that open the Card Catalog: any number of them, none too
    const pressed = () => [...h.mount.querySelectorAll<HTMLElement>('.multi-key[aria-pressed="true"]')].map((b) => b.dataset.value);
    const rarity = (id: string) => h.$<HTMLButtonElement>(`.multi-key[data-value="${id}"]`);
    expect(pressed()).toEqual(['legendary', 'mythic', 'error']);
    const some = h.$('.settings-catalog .settings-desc').textContent;
    rarity('rare').click();
    rarity('mythic').click();
    expect([pressed(), prefs.get().catalogOpens]).toEqual([['rare', 'legendary', 'error'], ['rare', 'legendary', 'error']]);
    for (const id of ['rare', 'legendary', 'error']) rarity(id).click();
    expect([pressed(), prefs.get().catalogOpens]).toEqual([[], []]);
    expect(h.$('.settings-catalog .settings-desc').textContent).not.toBe(some);

    // 4-bar stepped hardware volume meter
    h.$<HTMLButtonElement>('.ui-vol-meter .vol-bar[data-lvl="4"]').click();
    expect(prefs.get().volume).toBe(4);
    expect(h.$('.ui-vol-meter .vol-pct').textContent).toBe('100%');

    // Escape closes the modal
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(modal.hidden).toBe(true);

    // Reopen and close via backdrop click
    gear.click();
    expect(modal.hidden).toBe(false);
    modal.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    expect(modal.hidden).toBe(true);
  });

  it('opens the Card Catalog only at finds of the rarities chosen in Settings; the button bounces for all', () => {
    const h = setup(), open = vi.spyOn(h.hud, 'openCatalog').mockImplementation(() => {});
    h.toAnswering();
    h.submit(h.answerFor());
    const opened = () => (['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'error'] as const).filter((r) => {
      open.mockClear();
      h.$('[data-el="hudCatalog"]').classList.remove('is-catching');
      h.scene.onSnapLanded?.(ofRarity(r));
      expect(h.$('[data-el="hudCatalog"]').classList.contains('is-catching')).toBe(true);
      return open.mock.calls.length > 0;
    });
    expect(opened()).toEqual(['legendary', 'mythic', 'error']);
    prefs.set({ catalogOpens: ['common', 'epic'] });
    expect(opened()).toEqual(['common', 'epic']);
    prefs.set({ catalogOpens: [] });
    expect(opened()).toEqual([]);
  });

  it('decouples End Card from console data-form and wires top-left Book + Smart-Context prop snap + header ? Help key', () => {
    const h = setup();
    const book = h.$<HTMLButtonElement>('[data-el="hudCatalog"]');
    expect(book.querySelector('svg.hud-catalog-svg')).not.toBeNull();

    // Header `?` opens the unified How-to-Play modal mid-game too
    const helpBtn = h.$<HTMLButtonElement>('[data-el="helpBtn"]');
    const howBackdrop = h.$<HTMLElement>('[data-el="titleHow"]');
    expect(howBackdrop.hidden).toBe(true);
    helpBtn.click();
    expect(howBackdrop.hidden).toBe(false);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(howBackdrop.hidden).toBe(true);

    // Smart-Context prop snap: during active answering timer, catches quietly (never opens the Card Catalog)
    h.toAnswering();
    const openSpy = vi.spyOn(h.hud, 'openCatalog').mockImplementation(() => {});
    h.scene.onSnapLanded?.(ofRarity('legendary'));
    expect(book.classList.contains('is-catching')).toBe(true);
    expect(openSpy).not.toHaveBeenCalled();

    // When idle/between rounds (stowed Reveal / End Card), landing opens the Card Catalog straight at that entry
    h.submit(h.answerFor());
    expect(h.game.phase.kind).toBe('between');
    h.scene.onSnapLanded?.(ofRarity('legendary'));
    expect(openSpy).toHaveBeenCalledWith(ofRarity('legendary'));
    openSpy.mockRestore();

    // End Card marks `.console.has-result` regardless of landing layer form (gui / bios / raw)
    const consoleEl = h.$<HTMLElement>('[data-el="console"]');
    consoleEl.dataset.form = 'bios';
    h.hud.endOfDay([{ kind: 'answer', tier: 'race', name: 'mutex', pushed: 5 }], 35, 1);
    expect(consoleEl.classList.contains('has-result')).toBe(true);
    expect(consoleEl.dataset.form).toBe('bios');
  });
});

describe('end card', () => {
  it('lists the backtrace most recent first, with frame numbers and timeout rows', () => {
    const h = setup();
    h.hud.endOfDay(
      [
        { kind: 'answer', tier: 'race', name: 'mutex', pushed: 5 },
        { kind: 'miss', miss: 'timeout' },
        { kind: 'answer', tier: 'npe', name: 'spinlock', pushed: 2 },
      ],
      7,
      1,
    );
    const rows = [...h.mount.querySelectorAll<HTMLButtonElement>('.bt-row')];
    expect(rows.map((r) => r.getAttribute('aria-label'))).toEqual([
      `#0: spinlock, ${TIERS.npe.name}, frames 6–7`,
      '#1: timed out, no frames',
      `#2: mutex, ${TIERS.race.name}, frames 1–5`,
    ]);
    expect(rows.every((r) => r.querySelector('.bt-more'))).toBe(true);
    // A tap pins a row open; another closes it.
    rows[0]!.click();
    expect(rows[0]!.getAttribute('aria-expanded')).toBe('true');
    rows[0]!.click();
    expect(rows[0]!.getAttribute('aria-expanded')).toBe('false');
    expect(h.mount.querySelector('.glyphs')).toBeNull();
    const issueLinks = [...h.mount.querySelectorAll<HTMLAnchorElement>('.result-links .issue-link')];
    expect(issueLinks).toHaveLength(2);
    expect(issueLinks[0]!.href).toContain('github.com/axvonx/nullion/issues/new');
    expect(issueLinks[1]!.href).toContain('question-idea');
  });

  it('shows "Your stats" from the stats source, and hides it with none, for Endless or without storage', () => {
    const h = setup();
    const stats = { played: 4, streak: 3, bestStreak: 5, avgDepth: 33, bestDepth: 61, tiers: Object.fromEntries(TIER_IDS.map((t, i) => [t, i])) } as never;
    const game = new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    h.hud.setGame(game, '2026-11-26', () => ({ kind: 'ok', stats }));
    h.hud.endOfDay([{ kind: 'answer', tier: 'race', name: 'mutex', pushed: 5 }], 5, 1);
    const box = h.mount.querySelector<HTMLElement>('[data-el="stats"]')!;
    expect(box.hidden).toBe(false);
    expect(box.querySelector('.stats-head')!.textContent).toBe('Your all-time stats');
    expect(box.querySelectorAll('.stats-block')).toHaveLength(2);
    expect(box.textContent).toMatch(/4played/);
    expect(box.textContent).toMatch(/3streak/);
    expect(box.querySelectorAll('.stats-dist li')).toHaveLength(TIER_IDS.length);
    expect(h.mount.querySelector('.stats-warn')).toBeNull();

    h.hud.setGame(game, '2026-11-26', () => ({ kind: 'ok', stats, reset: 'not valid JSON' }));
    h.hud.endOfDay([{ kind: 'answer', tier: 'race', name: 'mutex', pushed: 5 }], 5, 1);
    expect(h.mount.querySelector('.stats-warn')!.textContent).toContain('not valid JSON');

    h.hud.setGame(game, '2026-11-26', () => ({ kind: 'none' }));
    h.hud.endOfDay([{ kind: 'answer', tier: 'race', name: 'mutex', pushed: 5 }], 5, 1);
    expect(box.hidden).toBe(true);
    h.hud.setGame(game, '2026-11-26');
    h.hud.endOfDay([{ kind: 'answer', tier: 'race', name: 'mutex', pushed: 5 }], 5, 1);
    expect(box.hidden).toBe(true);
  });

  it('the title rules quote the game constants', () => {
    const h = setup();
    const text = h.mount.querySelector('[data-el="titleRules"]')!.textContent!;
    expect(text).toContain(`${PROMPTS_PER_DAY} prompts a day, ${ANSWER_MS / 1000} seconds each`);
    expect(text).toContain('midnight');
  });

  it('the share text carries tier glyphs but never the frame scores', async () => {
    const h = setup();
    let copied = '';
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async (t: string) => void (copied = t) },
    });
    h.hud.endOfDay([{ kind: 'answer', tier: 'race', name: 'mutex', pushed: 5 }, { kind: 'miss', miss: 'timeout' }, { kind: 'answer', tier: 'bitflip', name: 'fissile lock', pushed: 13 }], 18, 1);
    h.mount.querySelector<HTMLButtonElement>('[data-el="copy"]')!.click();
    await Promise.resolve();
    expect(copied).toContain(TIERS.race.glyph);
    expect(copied).toContain(TIERS.bitflip.glyph);
    const lines = copied.split('\n');
    expect(lines[0]).toBe('nullion #1');
    expect(lines[1]).toBe('18 stack frames ▪ Kernel');
    expect(lines[2]).not.toMatch(/\d/);
    expect(lines[3]).toBe(location.origin + location.pathname);
    expect(lines).toHaveLength(4);
  });

  it('tracks 7 round slots from "-" to tier-colored frame counts after the dive lands and 0 on timeout', () => {
    const h = setup();
    h.toAnswering();
    // A played slot is its tier's icon with an expansion label; a pending one is '-'.
    const slotTexts = () => [...h.mount.querySelectorAll<HTMLElement>('.slots .slot')].map((s) => s.querySelector('.slot-x')?.textContent ?? s.textContent);
    expect(slotTexts()).toEqual(['-', '-', '-', '-', '-', '-', '-']);
    expect(h.mount.querySelectorAll('.slots .slot')[0]!.classList.contains('active')).toBe(true);

    // Round 0: accept a Race condition (+5) while diving — slot must stay "-" so it doesn't spoil the score!
    h.scene.diving = true;
    h.submit(h.answerFor('race'));
    const slotsMidDive = [...h.mount.querySelectorAll<HTMLElement>('.slots .slot')];
    expect(slotsMidDive[0]!.textContent).toBe('-');
    expect(slotsMidDive[0]!.dataset.tier).toBeUndefined();

    // Once the dive lands, the slot reveals the tier-colored frame count.
    h.scene.diving = false;
    h.step();
    const slotsAfter0 = [...h.mount.querySelectorAll<HTMLElement>('.slots .slot')];
    expect(slotsAfter0[0]!.querySelector('.tier-icon')).not.toBeNull();
    expect(slotsAfter0[0]!.querySelector('.slot-x')!.textContent).toMatch(/^#1 .+Race condition\+5$/);
    expect(slotsAfter0[0]!.querySelector('.slot-x .sq-sep')).not.toBeNull();
    expect(slotsAfter0[0]!.dataset.tier).toBe('race');
    expect(slotsAfter0[0]!.tabIndex).toBe(0); // focusable, so the expansion opens from the keyboard and on tap

    // Round 1: time out → 0
    h.unwind();
    h.toAnswering();
    h.timeOut();
    const slotsAfter1 = [...h.mount.querySelectorAll<HTMLElement>('.slots .slot')];
    expect(slotsAfter1[1]!.querySelector('.slot-x')!.textContent).toBe('#2 timed out+0');
    expect(slotsAfter1[1]!.classList.contains('miss')).toBe(true);
  });

  it('the low-time seconds count down from the round’s own answer time, in Endless too', () => {
    const h = setup();
    const endless = new Game(SET, 7, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless' });
    h.hud.setGame(endless, '2026-11-26');
    const ms = endless.answerMs;
    expect(ms).toBe(ANSWER_MS); // one watchdog everywhere since 2026-12-14 (pins/difficulty-levels.md)
    let now = 0;
    endless.start(now);
    now += READ_MS + 1;
    endless.tick(now);
    h.hud.update(now, 0);
    expect(endless.phase.kind).toBe('answering');
    now += ms - 5000; // 5 s left
    endless.tick(now);
    h.hud.update(now, 0);
    expect(h.$('[data-el=secs]').textContent).toBe('5s');
  });

  it("Endless sounds take Endless's layer, not the Daily layer at the same depth", () => {
    const h = setup();
    const endless = new Game(SET, 7, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless' });
    h.hud.setGame(endless, '2026-11-26');
    let now = 0;
    endless.start(now);
    now += READ_MS + 1;
    endless.tick(now);
    h.hud.update(now, 0);
    expect(endless.phase.kind).toBe('answering');
    const reject = vi.spyOn(sound.game, 'reject');
    try {
      h.$<HTMLInputElement>('#guess').value = 'not a real answer';
      h.$<HTMLFormElement>('form').dispatchEvent(new Event('submit', { cancelable: true }));
      // Depth 0 is Endless's Internet; the Daily stack would say Application.
      expect(reject).toHaveBeenCalledWith('internet');
    } finally {
      reject.mockRestore();
    }
  });

  it('an info notice fades out by itself; an error stays until it is closed', () => {
    vi.useFakeTimers();
    try {
      const h = setup();
      const bar = h.$('[data-el="notice"]');
      h.hud.notify('Resumed.', 'info');
      expect(bar.hidden).toBe(false);
      vi.advanceTimersByTime(7000);
      expect(bar.hidden).toBe(true);
      h.hud.notify('Your save was unreadable.', 'error');
      vi.advanceTimersByTime(60000);
      expect(bar.hidden).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });

  it('Endless history: the last 14 rounds as tier icons; past 14, stacked pager steps back and forward', () => {
    const h = setup();
    const g = new Game(SET, 7, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 11 });
    h.hud.setGame(g, '2026-11-26');
    let now = 0;
    g.start(now);
    for (let i = 0; i < 20; i++) {
      now += READ_MS + 1;
      g.tick(now);
      const name = SET.entries(g.current()!.question.id).find((e) => e.tier === 'npe')!.name;
      expect(g.submit(name, now).kind).toBe('accepted');
      g.advance(now);
    }
    h.hud.update(now, g.depth);
    const icons = () => [...h.mount.querySelectorAll<HTMLElement>('.slots .slot[data-tier]')];
    // 21 rounds: the 21st is being read, so the last 14 are rounds 8-21 (13 answers and the open round's dash).
    expect(icons()).toHaveLength(13);
    expect(icons()[0]!.getAttribute('aria-label')).toMatch(/^#8 /);
    expect(h.mount.querySelectorAll('.slots .slot.pending')).toHaveLength(1);
    expect(h.$('.slots .history-range').textContent).toBe('8–21');
    expect(h.$<HTMLButtonElement>('.slots .history-next').disabled).toBe(true);
    h.$<HTMLButtonElement>('.slots .history-prev').click();
    expect(h.$('.slots .history-range').textContent).toBe('1–14');
    expect(icons()[0]!.getAttribute('aria-label')).toMatch(/^#1 /);
    expect(icons()).toHaveLength(14);
    expect(h.$<HTMLButtonElement>('.slots .history-prev').disabled).toBe(true);
    h.$<HTMLButtonElement>('.slots .history-next').click();
    expect(h.$('.slots .history-range').textContent).toBe('8–21');
    expect(h.$('.slots .endless-round').textContent).toBe('#21');
  });

  it('shows 3 pixel RAM sticks in Endless mode and KERNEL PANIC when the last is lost', () => {
    const h = setup();
    const endless = new Game(SET, 7, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless' });
    h.hud.setGame(endless, '2026-11-26');
    let now = 0;
    endless.start(now);
    h.hud.update(now, 0);
    const sticks = () => [...h.mount.querySelectorAll<HTMLElement>('.bar-mid .hearts .heart')];
    expect(sticks().map((f) => f.dataset.alive)).toEqual(['true', 'true', 'true']);
    expect(sticks().every((f) => f.querySelector('svg.ram-svg') !== null)).toBe(true);
    expect(h.$('[data-el="hearts"]').getAttribute('aria-label')).toBe('3 of 3 RAM sticks');
    // The RAM sticks sit beside the history, in the middle of the header.
    expect(h.$('[data-el="hearts"]').previousElementSibling).toBe(h.$('[data-el="slots"]'));

    // The watchdog blows every RAM stick
    for (let s = 1; s <= 3; s++) {
      now += READ_MS + 1;
      endless.tick(now);
      h.hud.update(now, endless.depth);
      now += endless.answerMs + 1;
      endless.tick(now);
      h.hud.update(now, endless.depth);
      expect(sticks().filter((f) => f.dataset.alive === 'false')).toHaveLength(s);
      endless.advance(now);
      h.hud.update(now, endless.depth);
    }
    expect(endless.phase.kind).toBe('done');
    expect(h.$('[data-el="headline"]').textContent).toContain('KERNEL PANIC');
  });
});

describe('console layout', () => {
  it('the low-time seconds live in the prompt line, not on the card corner', () => {
    const h = setup();
    const secs = h.$('[data-el="secs"]');
    expect(secs.parentElement?.classList.contains('prompt-line')).toBe(true);
  });

  it('grays out the prompt input and counts down 3s → 2s → 1s before opening for answers', () => {
    const h = setup();
    const input = h.$<HTMLInputElement>('#guess');
    const consoleEl = h.$('.console');

    h.step(100);
    expect(consoleEl.classList.contains('reading')).toBe(true);
    expect(input.disabled).toBe(true);
    expect(input.placeholder).toBe('Prompt in 3s');

    h.step(1000);
    expect(input.placeholder).toBe('Prompt in 2s');

    h.step(1000);
    expect(input.placeholder).toBe('Prompt in 1s');

    h.step(1000);
    expect(h.game.phase.kind).toBe('answering');
    expect(consoleEl.classList.contains('reading')).toBe(false);
    expect(input.disabled).toBe(false);
    expect(input.placeholder).toBe('type an answer');
  });

  it('signals cursor reject nudge, low-time brackets, and reveal ghost text', () => {
    const h = setup();
    h.toAnswering();
    expect(h.scene.lowTimes.at(-1)).toBe(false);

    // Rejected guess nudges the cursor.
    h.submit('not a real answer');
    expect(h.scene.rejectNudges).toBe(1);

    // Watchdog below LOW_TIME triggers low-time cursor brackets.
    h.step(Math.round(ANSWER_MS * 0.8));
    expect(h.scene.lowTimes.at(-1)).toBe(true);

    // Accepting an answer clears low-time and sets rvName.dataset.text for tier reveal typography.
    h.submit(h.answerFor('heisenbug'));
    expect(h.scene.lowTimes.at(-1)).toBe(false);
    const rvName = h.$('[data-el="rvName"]');
    expect(rvName.dataset.text).toBe(TIERS.heisenbug.name);
  });
});

describe('title screen', () => {
  it('shows while the game is ready and dives into round 1 on "Unwind the stack"', async () => {
    document.body.innerHTML = '<div id="app"></div>';
    const mount = document.getElementById('app')!;
    const hud = new Hud(mount);
    const scene = new FakeScene();
    let now = 0;
    hud.bind(scene as unknown as Scene, () => now);
    const game = new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    hud.setGame(game, '2026-11-26');
    hud.update(now, 0);

    const title = mount.querySelector<HTMLElement>('[data-el="titleScreen"]')!;
    const startBtn = mount.querySelector<HTMLButtonElement>('[data-el="titleStart"]')!;
    expect(game.phase.kind).toBe('ready');
    expect(title.hidden).toBe(false);
    expect(mount.classList.contains('on-title')).toBe(true);
    expect(startBtn.textContent).toContain('Unwind the stack');
    expect(mount.querySelector('.title-logo')).not.toBeNull();

    // Clicking "How to play" on the title screen launches the interactive tutorial; Escape exits back to the title.
    const howBtn = mount.querySelector<HTMLButtonElement>('[data-el="titleHowBtn"]')!;
    howBtn.click();
    await vi.waitFor(() => expect(mount.querySelector<HTMLElement>('[data-el="tutIntro"]')!.hidden).toBe(false));
    expect(mount.classList.contains('in-tutorial')).toBe(true);
    expect(mount.querySelector('[data-el="tutIntro"]')!.textContent).toContain('There are 7 prompts a day, 25 seconds each');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(mount.classList.contains('in-tutorial')).toBe(false);
    expect(mount.classList.contains('on-title')).toBe(true);

    // Clicking "Unwind the stack" triggers the intro dive and starts round 1.
    startBtn.click();
    expect(game.phase.kind).toBe('reading');
    expect(scene.introDives).toBe(1);
    expect(mount.classList.contains('on-title')).toBe(false);
  });

  it('runs the full interactive How-to-Play tutorial without mutating live game state', async () => {
    document.body.innerHTML = '<div id="app"></div>';
    const mount = document.getElementById('app')!;
    const hud = new Hud(mount);
    const scene = new FakeScene();
    let now = 0;
    hud.bind(scene as unknown as Scene, () => now);
    const game = new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    hud.setGame(game, '2026-11-26');
    hud.update(now, 0);

    await hud.startTutorial(true);
    expect(mount.querySelector<HTMLElement>('[data-el="tutIntro"]')!.hidden).toBe(false);

    // Step 1: Question with real programming-language bank + highlighted console + floating terminal callout.
    mount.querySelector<HTMLButtonElement>('[data-el="tutStart"]')!.click();
    expect(mount.querySelector('[data-el="plain"]')!.textContent).toBe('Name a programming language');
    expect(mount.querySelector('[data-el="console"]')!.classList.contains('tut-spot')).toBe(true);
    expect(mount.querySelector<HTMLElement>('[data-el="tutCallout"]')!.hidden).toBe(false);
    expect(mount.querySelector('[data-el="tutCallout"]')!.textContent).toContain("whatever's accepted first");

    // Submit a real language (Python -> +1 frame, and the dive goes exactly 1 deep, as in the game); RHS stack holds at Application.
    const input = mount.querySelector<HTMLInputElement>('#guess')!;
    input.value = 'Python';
    mount.querySelector<HTMLFormElement>('[data-el="form"]')!.dispatchEvent(new Event('submit', { cancelable: true }));
    hud.update(now, scene.displayDepth);
    expect(scene.dives.at(-1)!.frames).toBe(1);
    expect(scene.dives.at(-1)!.to).toBe(1);
    expect(mount.querySelector<HTMLElement>('[data-el="reveal"]')!.hidden).toBe(false);
    expect(mount.querySelector('[data-el="rvName"]')!.classList.contains('tut-spot')).toBe(true);
    expect(mount.querySelector('[data-el="rvFrames"]')!.classList.contains('tut-spot')).toBe(true);
    expect(mount.querySelectorAll('.layer-stack .ls-block')).toHaveLength(1);
    expect(mount.querySelector('[data-el="tutCallout"]')!.textContent).toContain('unwind more stack frames');

    // Step 3: Illuminated 7-tier bug ladder (BEFORE depth; RHS stack still holds at Application).
    mount.querySelector<HTMLButtonElement>('[data-el="rvNext"]')!.click();
    expect(mount.querySelector<HTMLElement>('[data-el="tutDim"]')!.hidden).toBe(false);
    expect(mount.querySelector<HTMLElement>('[data-el="tutTiersCard"]')!.hidden).toBe(false);
    expect(mount.querySelectorAll('.tut-tiers-list li')).toHaveLength(7);
    expect(mount.querySelectorAll('.tut-tiers-list li.is-own')).toHaveLength(1);
    expect(mount.querySelectorAll('.layer-stack .ls-block')).toHaveLength(1);

    // Step 4: Depth + RHS layer stack spotlight (hitting NEXT on bugs flies the new pieces into the RHS stack).
    mount.querySelector<HTMLButtonElement>('[data-el="tutNext"]')!.click();
    expect(mount.querySelector<HTMLElement>('[data-el="tutTiersCard"]')!.hidden).toBe(true);
    expect(mount.querySelector('.layer-stack')!.classList.contains('tut-spot')).toBe(true);
    expect(mount.querySelector('.layer-stack [data-el="depth"]')).not.toBeNull();
    // 1 frame is Application, as in the game; the next layer down shows greyed out for "deeper" to point at.
    expect(mount.querySelectorAll('.layer-stack .ls-block:not(.ls-ghost)')).toHaveLength(1);
    expect(mount.querySelector<HTMLElement>('.layer-stack .ls-ghost')!.dataset.layer).toBe('runtime');
    expect(mount.querySelector('.layer-stack .ls-block.is-tip-auto')).toBeNull();
    expect(mount.querySelector('[data-el="tutCallout"]')!.textContent).toContain('deeper in the machine');

    // Step 5: Compact tutorial end-card (1 backtrace row, is-tutorial hides Share/stats/links).
    mount.querySelector<HTMLButtonElement>('[data-el="tutNext"]')!.click();
    const result = mount.querySelector<HTMLElement>('[data-el="result"]')!;
    expect(result.hidden).toBe(false);
    expect(result.classList.contains('is-tutorial')).toBe(true);
    expect(mount.querySelectorAll('.bt-row')).toHaveLength(1);
    expect(mount.querySelector('.bt-row')!.getAttribute('aria-expanded')).toBe('true');
    expect(mount.querySelector('.layer-stack .ls-ghost')).toBeNull();
    expect(mount.querySelector('[data-el="tutCallout"]')!.textContent).toContain('Everyone gets the same stack');

    // Step 6: Midnight line.
    mount.querySelector<HTMLButtonElement>('[data-el="tutNext"]')!.click();
    expect(mount.querySelector('[data-el="tutCallout"]')!.textContent).toContain('Unwind the next one at midnight.');

    // Step 7: Final "Ready to play?" stage with "Unwind today’s stack" CTA and "Return to menu" below it.
    mount.querySelector<HTMLButtonElement>('[data-el="tutNext"]')!.click();
    expect(mount.querySelector('[data-el="tutCallout"]')!.textContent).toContain('Ready to play?');
    expect(mount.querySelector('[data-el="tutNext"]')!.textContent).toContain('Unwind today’s stack');
    expect(mount.querySelector('[data-el="tutSkip"]')!.textContent).toBe('Return to menu');
    expect(mount.querySelector<HTMLElement>('[data-el="tutSkip"]')!.hidden).toBe(false);
    expect(game.phase.kind).toBe('ready');
    mount.querySelector<HTMLButtonElement>('[data-el="tutNext"]')!.click();
    expect(mount.classList.contains('in-tutorial')).toBe(false);
    expect(game.phase.kind).toBe('reading');
  });

  it('tutorial opened away from the title ends with one way out (the skip key would do the same as the primary)', async () => {
    document.body.innerHTML = '<div id="app"></div>';
    const mount = document.getElementById('app')!;
    const hud = new Hud(mount);
    const scene = new FakeScene();
    hud.bind(scene as unknown as Scene, () => 0);
    hud.setGame(new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' }), '2026-11-26');
    hud.update(0, 0);

    await hud.startTutorial(false);
    mount.querySelector<HTMLButtonElement>('[data-el="tutStart"]')!.click();
    mount.querySelector<HTMLInputElement>('#guess')!.value = 'Python';
    mount.querySelector<HTMLFormElement>('[data-el="form"]')!.dispatchEvent(new Event('submit', { cancelable: true }));
    mount.querySelector<HTMLButtonElement>('[data-el="rvNext"]')!.click();
    for (let i = 0; i < 4; i++) mount.querySelector<HTMLButtonElement>('[data-el="tutNext"]')!.click();
    expect(mount.querySelector('[data-el="tutCallout"]')!.textContent).toContain('Ready to play?');
    expect(mount.querySelector('[data-el="tutNext"]')!.textContent).toBe('Back to nullion');
    expect(mount.querySelector<HTMLElement>('[data-el="tutSkip"]')!.hidden).toBe(true);
    // Leaving stops the line still typing, too: left running, its timer outlived this file and failed CI (2026-12-23).
    mount.querySelector<HTMLButtonElement>('[data-el="tutNext"]')!.click();
    expect(mount.classList.contains('in-tutorial')).toBe(false);
  });

  it('tutorial timeout shows standalone vignette + Okay step in the same bottom slot, then types APL and dives', async () => {
    vi.useFakeTimers();
    try {
      document.body.innerHTML = '<div id="app"></div>';
      const mount = document.getElementById('app')!;
      const hud = new Hud(mount);
      const scene = new FakeScene();
      let now = 0;
      hud.bind(scene as unknown as Scene, () => now);
      const game = new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
      hud.setGame(game, '2026-11-26');
      hud.update(now, 0);

      await hud.startTutorial(true);
      mount.querySelector<HTMLButtonElement>('[data-el="tutStart"]')!.click();

      // Let the 25s timer expire.
      now += ANSWER_MS + 10;
      hud.update(now, 0);
      expect(mount.querySelector<HTMLElement>('[data-el="tutCallout"]')!.hidden).toBe(false);
      expect(mount.querySelector('[data-el="tutCallout"]')!.textContent).toContain('You timed out. This time I’ll save you, next time I won’t.');
      expect(mount.querySelector('[data-el="tutCallout"]')!.classList.contains('tut-spot')).toBe(true);
      expect(mount.querySelector<HTMLElement>('[data-el="tutDim"]')!.hidden).toBe(false);
      expect(mount.querySelector('[data-el="tutNext"]')!.textContent).toBe('Okay');
      expect(scene.vignette.at(-1)).not.toBe(true);

      // Acknowledge with "Okay" -> types APL and dives into the reveal without repeating the timeout text.
      mount.querySelector<HTMLButtonElement>('[data-el="tutNext"]')!.click();
      expect(mount.querySelector<HTMLElement>('[data-el="tutCallout"]')!.hidden).toBe(true);
      vi.advanceTimersByTime(1500);
      expect(scene.dives.length).toBe(1);
      expect(mount.querySelector<HTMLElement>('[data-el="reveal"]')!.hidden).toBe(false);
      expect(mount.querySelector('[data-el="rvAnswer"]')!.textContent).toContain('APL');
      expect(mount.querySelector('[data-el="tutCallout"]')!.textContent).not.toContain('You timed out');
    } finally {
      vi.useRealTimers();
    }
  });

  it('mid-game ? opens the static modal with the mid-game note without pausing', () => {
    const h = setup();
    h.toAnswering();
    h.$<HTMLButtonElement>('[data-el="helpBtn"]').click();
    expect(h.$<HTMLElement>('[data-el="titleHow"]').hidden).toBe(false);
    expect(h.$('[data-el="titleHowNote"]').textContent).toContain('Finish unwinding your current stack');
    expect(h.mount.classList.contains('in-tutorial')).toBe(false);
    expect(h.game.phase.kind).toBe('answering');
  });

  it('hides in scroll mode', () => {
    document.body.innerHTML = '<div id="app"></div>';
    const mount = document.getElementById('app')!;
    const hud = new Hud(mount);
    const scene = new FakeScene();
    hud.bind(scene as unknown as Scene, () => 0);
    const game = new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    hud.setGame(game, '2026-11-26');
    hud.setScrollMode(true);
    hud.update(0, 0);

    expect(mount.classList.contains('on-title')).toBe(false);
  });
});

describe('resume and end-card extras', () => {
  const finishedSnapshot = () => {
    const g = new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    let t = 0;
    g.start(t);
    for (let i = 0; i < 7; i++) {
      t += READ_MS;
      g.tick(t);
      g.submit(SET.entries(g.rounds[i]!.question.id).find((e) => e.tier === 'bitflip')!.name, t);
      g.advance(t);
    }
    return g.snapshot();
  };

  function mountWith(game: Game, clock: () => number) {
    document.body.innerHTML = '<div id="app"></div>';
    const mount = document.getElementById('app')!;
    const hud = new Hud(mount);
    hud.bind(new FakeScene() as unknown as Scene, clock);
    hud.setGame(game, '2026-11-26');
    return { hud, mount };
  }

  it('a finished day restored from a save opens on the end card, not a fresh game', () => {
    const g = new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    g.restore(finishedSnapshot());
    const { hud, mount } = mountWith(g, () => 0);
    hud.update(0, 91);
    expect(mount.querySelector<HTMLElement>('[data-el="result"]')!.hidden).toBe(false);
    expect(mount.querySelector<HTMLElement>('[data-el="titleScreen"]')!.hidden).toBe(true);
    expect(mount.querySelectorAll('.bt-row')).toHaveLength(7);
  });

  it('the end card counts down to local midnight, then offers a reload', () => {
    const g = new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    g.restore(finishedSnapshot());
    const evening = new Date(2026, 10, 26, 22, 30, 0).getTime(); // puzzle #1 (the epoch day)
    const { hud, mount } = mountWith(g, () => evening);
    const el = mount.querySelector<HTMLElement>('[data-el="nextDay"]')!;
    hud.update(0, 91, evening);
    expect(el.textContent).toBe('Next stack in 1:30:00');
    hud.update(16, 91, evening + 60_000);
    expect(el.textContent).toBe('Next stack in 1:29:00');
    hud.update(32, 91, new Date(2026, 10, 27, 0, 0, 1).getTime());
    expect(el.querySelector('button')?.textContent).toContain('reload');
  });

  it('a debug-date game gets no countdown', () => {
    const g = new Game(SET, 5, { timer: true, unlimited: false, autocorrect: 'confirm' });
    const { hud, mount } = mountWith(g, () => new Date(2026, 10, 26, 22, 0, 0).getTime());
    hud.notify('x');
    hud.update(0, 0);
    expect(mount.querySelector('[data-el="nextDay"]')!.textContent).toBe('Unwind the next stack at midnight.');
  });

  it('notify shows a dismissible notice', () => {
    const g = new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    const { hud, mount } = mountWith(g, () => 0);
    const n = mount.querySelector<HTMLElement>('[data-el="notice"]')!;
    expect(n.hidden).toBe(true);
    hud.notify('Your saved game could not be restored. Starting fresh.');
    expect(n.hidden).toBe(false);
    expect(n.textContent).toContain('Starting fresh');
    hud.clearNotice('Another message.');
    expect(n.hidden).toBe(false);
    hud.clearNotice('Your saved game could not be restored. Starting fresh.');
    expect(n.hidden).toBe(true);
    hud.notify('Your saved game could not be restored. Starting fresh.');
    mount.querySelector<HTMLButtonElement>('[data-el="noticeClose"]')!.click();
    expect(n.hidden).toBe(true);
  });
});

describe('end card answer sheet', () => {
  // The grouped look (answerSheet: groups); the tier-column look is tested in end-card.test.ts.
  beforeEach(() => looks.set({ answerSheet: 'groups' }));
  /** The test bank plus a long off-by-one tail on the first prompt, so "+N more" has something to expand. */
  function sheetSetup(puzzle = 1) {
    const tag = TEST_QUESTIONS[0]!.tag;
    const extra = Array.from({ length: 30 }, (_, i) => ({ name: `filler ${String(i).padStart(2, '0')}`, tags: { [tag]: 'off-by-one' as const } }));
    registerSearchQueries(tag, Object.fromEntries(extra.map((e) => [e.name, e.name])));
    const set = buildAnswerSet('sheet', 'sheet', [...BANK_TERMS, ...extra], TEST_QUESTIONS);
    document.body.innerHTML = '<div id="app"></div>';
    const mount = document.getElementById('app')!;
    const hud = new Hud(mount);
    hud.bind(new FakeScene() as unknown as Scene, () => 0);
    const game = new Game(set, puzzle, { timer: true, unlimited: false, autocorrect: 'confirm' });
    hud.setGame(game, '2026-11-26');
    game.start(0);
    const q = game.rounds[0]!.question;
    const entries = set.entries(q.id);
    const own = entries.find((e) => e.tier === 'off-by-one')!;
    hud.endOfDay([{ kind: 'answer', question: q.id, tier: own.tier, name: own.name, pushed: 1 }], 1, puzzle);
    const toggle = mount.querySelector<HTMLButtonElement>('.bt-sheet-btn')!;
    const panel = mount.querySelector<HTMLElement>('.bt-sheet')!;
    return { mount, toggle, panel, entries, own, q };
  }
  const shownNames = (panel: HTMLElement) => [...panel.querySelectorAll('.sheet-list li')].map((li) => li.firstChild!.textContent);

  it('names the question in the row, links it out from the collapsed row, and links every other answer to a web search for its bank query', () => {
    const h = sheetSetup();
    expect(h.mount.querySelector('.bt-row .bt-q')!.textContent).toBe(h.q.prompt);
    const ref = h.mount.querySelector<HTMLAnchorElement>('a.bt-ref')!;
    expect(ref.getAttribute('aria-label')).toContain(h.q.prompt);
    expect(ref.target).toBe('_blank');
    expect(ref.rel).toContain('noopener');
    expect(new URL(ref.href).hostname).toBe('www.google.com');
    h.toggle.click();
    expect(h.panel.querySelector('.sheet-q')).toBeNull();
    expect(h.panel.querySelector('a.sheet-ref')).toBeNull();
    const other = h.panel.querySelector<HTMLAnchorElement>('a.sheet-a')!;
    const url = new URL(other.href);
    expect(url.hostname).toBe('www.google.com');
    expect(url.searchParams.get('q')!.length).toBeGreaterThan(0);
    expect(other.target).toBe('_blank');
    expect(other.rel).toContain('noopener');
  });

  it('the row\'s hover says what was answered, in which tier, for how many frames', () => {
    const h = sheetSetup();
    const det = h.mount.querySelector('.bt-row .bt-detail')!;
    expect(det.querySelector('.bt-ans')!.textContent).toBe(h.own.name);
    expect(det.querySelector('.bt-tier')!.textContent).toBe(TIERS['off-by-one'].name);
    expect(det.textContent).toContain('+1');
    expect(h.mount.querySelector('.bt-row .bt-detail')!.textContent).toContain('frame 1');
  });

  it('opens and closes from the row arrow, and says so to assistive tech', () => {
    const h = sheetSetup();
    expect(h.panel.hidden).toBe(true);
    expect(h.toggle.getAttribute('aria-expanded')).toBe('false');
    h.toggle.click();
    expect(h.panel.hidden).toBe(false);
    expect(h.toggle.getAttribute('aria-expanded')).toBe('true');
    expect(h.toggle.getAttribute('aria-controls')).toBe(h.panel.id);
    h.toggle.click();
    expect(h.panel.hidden).toBe(true);
    // A real button: reachable and operable by keyboard without extra handlers.
    expect(h.toggle.tagName).toBe('BUTTON');
  });

  it('lists the answers by their own tier, deepest first', () => {
    const h = sheetSetup();
    h.toggle.click();
    const tiers = [...h.panel.querySelectorAll<HTMLElement>('.sheet-head .bt-tier')].map((t) => t.dataset.tier);
    const order = ['bitflip', 'heisenbug', 'race', 'leak', 'npe', 'off-by-one', 'womm'];
    expect(tiers).toEqual(order.filter((t) => h.entries.some((e) => e.tier === t)));
    expect(tiers[0]).toBe('bitflip');
  });

  it('leaves the players own answer out, shows at most 8 per tier, with a +N more count', () => {
    const h = sheetSetup();
    h.toggle.click();
    expect([...h.panel.querySelectorAll('a.sheet-a')].some((a) => a.textContent === h.own.name)).toBe(false);
    const group = [...h.panel.querySelectorAll<HTMLElement>('.sheet-group')].find((g) => g.querySelector<HTMLElement>('.bt-tier')!.dataset.tier === 'off-by-one')!;
    const total = h.entries.filter((e) => e.tier === 'off-by-one').length - 1;
    expect(group.querySelectorAll('.sheet-list li')).toHaveLength(8);
    expect(group.querySelector('.sheet-more')!.textContent).toBe(`+${total - 8} more`);
  });

  it('"+N more" expands the whole tier and collapses again', () => {
    const h = sheetSetup();
    h.toggle.click();
    const group = [...h.panel.querySelectorAll<HTMLElement>('.sheet-group')].find((g) => g.querySelector<HTMLElement>('.bt-tier')!.dataset.tier === 'off-by-one')!;
    const total = h.entries.filter((e) => e.tier === 'off-by-one').length - 1;
    const more = group.querySelector<HTMLButtonElement>('.sheet-more')!;
    more.click();
    expect(group.querySelectorAll('.sheet-list li')).toHaveLength(total);
    expect(more.getAttribute('aria-expanded')).toBe('true');
    more.click();
    expect(group.querySelectorAll('.sheet-list li')).toHaveLength(8);
  });

  it('picks the same answers for a given puzzle and different ones for another', () => {
    const a = sheetSetup(7);
    a.toggle.click();
    const b = sheetSetup(7);
    b.toggle.click();
    const c = sheetSetup(8);
    c.toggle.click();
    expect(shownNames(a.panel)).toEqual(shownNames(b.panel));
    expect(shownNames(a.panel).length).toBeGreaterThan(0);
    // Puzzle 8 draws other prompts and other picks.
    expect(shownNames(a.panel)).not.toEqual(shownNames(c.panel));
  });

  it('never mentions unconfirmed answers', () => {
    const h = sheetSetup();
    h.toggle.click();
    expect(h.panel.textContent).not.toMatch(/\(auto\)|unconfirmed/i);
  });

  it('does not leave .console.morph paused and clipped when Endless WOMM crosses a form boundary', () => {
    const h = setup();
    const endless = new Game(SET, 7, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 13 });
    h.hud.setGame(endless, '2026-11-26');
    let now = 0;
    endless.start(now);
    now += READ_MS + 1;
    endless.tick(now);
    // Start in Application (gui, depth 160 in Endless) so crossing into Bytecode (repl, depth 190) changes console form.
    h.hud.update(now, 160);
    const consoleEl = h.$('.console');
    expect(consoleEl.dataset.form).toBe('gui');

    // Simulate WOMM's forced scroll while frozen/hung crossing into Bytecode (depth 198 -> form 'repl').
    h.scene.fx.freeze = true;
    h.scene.fx.hang = true;
    h.hud.update(now + 16, 198);
    expect(consoleEl.dataset.form).toBe('repl');
    expect(consoleEl.classList.contains('morph')).toBe(false);

    // Even if .morph had been added right before freeze, opening the reveal clears it before showing Unwind further.
    consoleEl.classList.add('morph');
    const womm = SET.entries(endless.current()!.question.id).find((e) => e.tier === 'womm') ?? SET.entries(endless.current()!.question.id)[0]!;
    h.$<HTMLInputElement>('#guess').value = womm.name;
    h.$<HTMLFormElement>('form').dispatchEvent(new Event('submit', { cancelable: true }));
    h.hud.update(now + 32, endless.depth);
    expect(h.mount.classList.contains('unwinding')).toBe(true);
    expect(consoleEl.classList.contains('morph')).toBe(false);
  });
});

describe('the finder over the game', () => {
  const press = (key: string, on: EventTarget = document.activeElement ?? document.body, more: KeyboardEventInit = {}) => {
    const e = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...more });
    on.dispatchEvent(e);
    return e;
  };
  const line = () => document.querySelector<HTMLInputElement>('.cc-finder input')!, isUp = () => line().closest('[hidden]') === null;

  it('opens from the answer box by Ctrl or ⌘ + K, and the half-typed answer, its cursor and the clock are left alone', () => {
    const h = setup();
    h.toAnswering();
    const box = h.$<HTMLInputElement>('#guess'), phase = { ...h.game.phase };
    box.value = 'spinl';
    box.setSelectionRange(3, 3);
    for (const how of [{ ctrlKey: true }, { metaKey: true }]) {
      expect(document.activeElement).toBe(box);
      expect(press('k', box, how).defaultPrevented).toBe(true); // or the browser's own would open
      expect(isUp()).toBe(true);
      expect(document.activeElement).toBe(line());
      h.step();
      expect(press('Escape').defaultPrevented).toBe(true);
      expect(isUp()).toBe(false);
      expect(document.activeElement).toBe(box);
      expect([box.value, box.selectionStart, box.selectionEnd]).toEqual(['spinl', 3, 3]);
    }
    expect(h.$('.game-menu').hidden).toBe(true); // Escape was the finder's
    expect(h.game.phase).toEqual(phase);
    h.timeOut(); // the clock went on
    expect(h.revealUp()).toBe(true);
  });

  it('opens by / only when nothing is typed into, so that an answer can have one', () => {
    const h = setup();
    h.toAnswering();
    expect(press('/', h.$('#guess')).defaultPrevented).toBe(false);
    expect(isUp()).toBe(false);
    h.submit(h.answerFor());
    expect(h.revealUp()).toBe(true);
    expect(press('/').defaultPrevented).toBe(true);
    expect(isUp()).toBe(true);
    press('Escape');
    expect(document.activeElement?.classList.contains('rv-next')).toBe(true);
  });

  it('does not unwind or scroll the stack behind it', () => {
    const h = setup();
    h.toAnswering();
    h.submit(h.answerFor());
    press('/');
    press('Enter');
    expect(h.revealUp()).toBe(true);
    press('Escape');
    h.hud.setScrollMode(true);
    press('/', document.body);
    expect(press('PageDown', window).defaultPrevented).toBe(false);
    press('Escape');
    expect(press('PageDown', window).defaultPrevented).toBe(true);
  });

  it('leaves the keys to a dialog, the menu and How to play', () => {
    const h = setup();
    h.toAnswering();
    const no = (what: string) => {
      for (const e of [press('/', document.body), press('k', document.body, { ctrlKey: true })]) expect(e.defaultPrevented, what).toBe(false);
      expect(isUp(), what).toBe(false);
    };
    h.$('.help-btn').click();
    no('how to play');
    press('Escape');
    h.$('.menu-key').click();
    no('the menu');
    press('Escape');
    press('/', document.body);
    expect(isUp()).toBe(true);
  });

  // Bugs (final review, 2026-12-26): it opened over the finale, and unseen under the loading screen of Endless.
  it('leaves the keys to the finale until its card is there, and to the loading screen', () => {
    vi.useFakeTimers();
    try {
      const h = setup(), taken = () => press('k', document.body, { ctrlKey: true }).defaultPrevented;
      let loading = true;
      h.hud.isLoading = () => loading;
      expect([taken(), isUp()]).toEqual([false, false]);
      loading = false;
      const endless = new Game(SET, 7, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 31 });
      h.hud.setGame(endless, '2026-11-28');
      h.hud.playSingularity([{ kind: 'answer', prompt: 'Name a type of lock', tier: 'bitflip', name: 'MCS lock', pushed: 13 }], 2562, 7);
      expect([taken(), isUp()]).toEqual([false, false]);
      vi.advanceTimersByTime(13500);
      expect(h.$('[data-el="result"]').hidden).toBe(false);
      expect([taken(), isUp()]).toEqual([true, true]);
      press('Escape');
    } finally {
      vi.useRealTimers();
    }
  });

  // Bug (final review, 2026-12-26): a photo that landed in the book closed the finder, with what was typed in it.
  it('is not replaced by a photo that lands in the book', () => {
    const h = setup(), open = vi.spyOn(h.hud, 'openCatalog').mockImplementation(() => {});
    h.toAnswering();
    h.submit(h.answerFor());
    press('/', document.body);
    line().value = 'gol';
    h.scene.onSnapLanded?.(ofRarity('legendary'));
    expect([isUp(), line().value]).toEqual([true, 'gol']);
    expect(open).not.toHaveBeenCalled();
    press('Escape');
    h.scene.onSnapLanded?.(ofRarity('legendary'));
    expect(open).toHaveBeenCalledWith(ofRarity('legendary'));
  });

  // Bug (final review, 2026-12-26): the repeats of the Escape that closed it opened the game's menu, and those of an Enter sent the answer.
  it('gives nothing of a held key to the game when it closes', () => {
    const h = setup();
    h.toAnswering();
    press('k', h.$('#guess'), { ctrlKey: true });
    press('Escape');
    press('Escape', document.activeElement!, { repeat: true });
    expect([isUp(), h.$('.game-menu').hidden]).toEqual([false, true]);
    const said = vi.spyOn(h.game, 'submit');
    h.$<HTMLInputElement>('#guess').value = 'spinl';
    press('Enter', h.$('#guess'), { repeat: true });
    expect(said).not.toHaveBeenCalled();
    press('Enter', h.$('#guess'));
    expect(said).toHaveBeenCalledOnce();
  });

  it('leaves the keys to the interactive How to play, and to an intro that is about to play', async () => {
    const h = setup(), taken = () => [press('/', document.body).defaultPrevented, press('k', document.body, { metaKey: true }).defaultPrevented, isUp()];
    await h.hud.startTutorial(false);
    expect(taken()).toEqual([false, false, false]);
    press('Escape', document.body);
    h.hud.expectIntro();
    expect(taken()).toEqual([false, false, false]);
    h.hud.dropIntro();
    expect(taken()).toEqual([true, true, true]);
  });

  it("puts the cursor in the Card Catalog's own line when that is open, and is put away when it opens", async () => {
    const h = setup();
    press('/', document.body);
    h.hud.openCatalog();
    expect(isUp()).toBe(false);
    await vi.dynamicImportSettled();
    expect(press('/').defaultPrevented).toBe(true);
    expect(isUp()).toBe(false);
    expect(document.activeElement).toBe(document.querySelector('.cc-line input'));
    document.querySelector<HTMLButtonElement>('.cc-close')!.click();
  });
});

describe('the Card Catalog opened during a dive', () => {
  afterEach(() => void vi.restoreAllMocks());

  // Bug (final review, 2026-12-26): the drawer of the layer the cursor was in said it was sealed.
  it('has the layer the cursor is in unsealed, and gives none away that it has yet to reach', () => {
    catalogStore.reset();
    const h = setup(), open = vi.spyOn(CardCatalog.prototype, 'open').mockImplementation(() => {});
    h.toAnswering();
    h.scene.diveTo = () => { h.scene.diving = true; }; // it lands when the test says so
    h.submit(h.answerFor('bitflip'));
    expect(h.game.depth).toBe(13); // OS userspace
    h.scene.displayDepth = 7;
    h.hud.openCatalog();
    expect(open).toHaveBeenLastCalledWith(undefined, 'libraries');
    expect((['runtime', 'libraries', 'userspace'] as const).map((l) => catalogStore.hasReached(l))).toEqual([true, true, false]);
    h.scene.displayDepth = 30; // a spring that overshoots gives nothing away
    h.hud.openCatalog();
    expect((['userspace', 'kernel', 'drivers'] as const).map((l) => catalogStore.hasReached(l))).toEqual([true, false, false]);
  });

  it('unseals nothing by scrolling', () => {
    catalogStore.reset();
    const h = setup();
    vi.spyOn(CardCatalog.prototype, 'open').mockImplementation(() => {});
    h.hud.setScrollMode(true);
    h.scene.displayDepth = 40;
    h.hud.openCatalog();
    expect(catalogStore.hasReached('runtime')).toBe(false);
  });
});

describe('UI focus, watchdog & quip telemetry regressions', () => {
  it('moves focus into the Card Catalog on open so Enter cannot unwind behind it, and guards watchdog focus behind it', () => {
    const h = setup();
    h.toAnswering();
    h.submit(h.answerFor());
    expect(h.revealUp()).toBe(true);
    expect(document.activeElement?.classList.contains('rv-next')).toBe(true);

    // Opening the catalog moves focus off rvNext into the catalog.
    h.hud.openCatalog();
    expect(document.activeElement?.closest('.cc')).toBeTruthy();
    document.querySelector<HTMLButtonElement>('.cc-close')!.click();
    expect(document.activeElement?.classList.contains('rv-next')).toBe(true);

    // Start round 1, open the catalog while answering, and let watchdog expire: focus must stay inside the catalog.
    h.unwind();
    h.toAnswering();
    h.hud.openCatalog();
    expect(document.activeElement?.closest('.cc')).toBeTruthy();
    h.timeOut();
    expect(h.revealUp()).toBe(true);
    expect(document.activeElement?.closest('.cc')).toBeTruthy();
    document.querySelector<HTMLButtonElement>('.cc-close')!.click();
  });

  it('keeps the answer box out of the Card Catalog, and gives it the focus when the catalog closes', () => {
    const h = setup();
    h.hud.openCatalog(); // while the prompt is read
    h.toAnswering(); // the clock starts, and the box takes the focus
    expect(document.activeElement?.closest('.cc')).toBeTruthy();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
    expect(document.activeElement).toBe(h.$('#guess'));
  });

  it('does not scroll the stack with the keys while the Card Catalog is open', () => {
    const h = setup();
    h.hud.setScrollMode(true);
    const press = () => {
      const ev = new KeyboardEvent('keydown', { key: 'PageDown', cancelable: true });
      window.dispatchEvent(ev);
      return ev.defaultPrevented;
    };
    expect(press()).toBe(true);
    h.hud.openCatalog();
    expect(press()).toBe(false);
    document.querySelector<HTMLButtonElement>('.cc-close')!.click();
    expect(press()).toBe(true);
  });

  it('calls quipProvider once on watchdog timeout while keeping direct hud.bark() opening the timeout reveal', () => {
    const h = setup();
    const provider = vi.fn(() => 'Watchdog test quip.');
    h.hud.quipProvider = provider;
    h.toAnswering();
    h.timeOut();
    expect(provider).toHaveBeenCalledTimes(1);
    expect(h.$('[data-el="rvLine"]').textContent).toBe('Watchdog test quip.');

    // Direct hud.bark() (used by the debug inspector) still opens the timeout reveal.
    h.unwind();
    h.hud.bark();
    expect(h.revealUp()).toBe(true);
    expect(h.$('[data-el="rvName"]').textContent).toBe('Time’s up');
  });

  it('shows a bank note only on a Bit Flip or Works-on-my-machine reveal, else the dynamic quip', () => {
    const h = setup();
    h.hud.quipProvider = () => 'Dynamic quip.';
    const playAs = (tier: TierId) => {
      h.toAnswering();
      const entry = SET.entries(h.game.current()!.question.id).find((e) => e.tier === tier)!;
      expect(entry, `round has a ${tier} answer`).toBeDefined();
      const mutable = entry as { note?: string };
      const before = mutable.note;
      mutable.note = 'Bank note.';
      try {
        h.submit(entry.name);
        expect(h.revealUp()).toBe(true);
        return h.$('[data-el="rvLine"]').textContent;
      } finally {
        if (before === undefined) delete mutable.note;
        else mutable.note = before;
      }
    };
    expect(playAs('npe')).toBe('Dynamic quip.');
    h.unwind();
    expect(playAs('bitflip')).toBe('Bank note.');
  });

  it('preserves a restored buzzer draft when Hud.setGame switches from a finished game into an answering game', () => {
    const h = setup();
    // Put HUD into a disabled-input state (`between`).
    h.toAnswering();
    h.submit(h.answerFor());
    expect(h.$<HTMLInputElement>('#guess').disabled).toBe(true);

    // Build a second game currently in `answering`, persist a valid draft for it, and switch via setGame().
    const g2 = new Game(SET, 7, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 19 });
    let t = 0;
    g2.start(t);
    t += READ_MS + 1;
    g2.tick(t);
    expect(g2.phase.kind).toBe('answering');
    const ans = SET.entries(g2.current()!.question.id)[0]!.name;
    const key = `${g2.mode}:${g2.seed}:0:${g2.current()!.question.id}`;
    localStorage.setItem(storageKey('draft'), JSON.stringify({ k: key, v: ans }));

    h.hud.setGame(g2, '2026-11-26');
    // Immediately tick past deadline before hud.update() runs (same order as main.ts): draft must be submitted!
    g2.tick(t + g2.answerMs + 10);
    expect(g2.current()!.locked?.entry.name).toBe(ans);
    expect(g2.current()!.buzzer?.accepted).toBe(true);
  });

  it('stamps answerSec at submit (not after dive), resets scratchpad across idle timeouts, catches Backspace deleted-better, and records 0 hearts', () => {
    vi.useFakeTimers();
    try {
      localStorage.clear();
      const baseTime = new Date('2026-11-28T12:00:00Z').getTime();
      vi.setSystemTime(baseTime);

      document.body.innerHTML = '<div id="app"></div>';
      const mount = document.getElementById('app')!;
      const hud = new Hud(mount);
      const scene = new FakeScene();
      let now = baseTime;
      hud.bind(scene as unknown as Scene, () => now);
      let activeGame = new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 23 });
      hud.setGame(activeGame, '2026-11-28');
      const quips = mountDynamicQuips({ hud, game: () => activeGame });

      const advanceClock = (ms: number) => {
        now += ms;
        vi.setSystemTime(now);
        activeGame.tick(now);
        hud.update(now, scene.displayDepth, now);
      };

      activeGame.start(now);
      advanceClock(READ_MS + 1);
      advanceClock(16);

      // Round 0: paste an answer so pasted=true in round 0 scratchpad, then verify it doesn't leak into round 1 timeout.
      const input = mount.querySelector<HTMLInputElement>('#guess')!;
      const form = mount.querySelector<HTMLFormElement>('form')!;
      const r0Entry = SET.entries(activeGame.current()!.question.id)[0]!;
      input.value = r0Entry.name;
      input.dispatchEvent(new Event('paste'));
      form.dispatchEvent(new Event('submit', { cancelable: true }));
      advanceClock(16);
      expect(quips.lastDecision()!.debug.telemetry.pasted).toBe(true);
      mount.querySelector<HTMLButtonElement>('.rv-next')!.click();
      advanceClock(16);

      // Round 1: idle timeout (no input events) -> pasted MUST be false (scratchpad reset!).
      advanceClock(READ_MS + 1);
      advanceClock(activeGame.answerMs + 10);
      expect(quips.lastDecision()!.debug.telemetry.pasted).toBe(false);
      expect(quips.lastDecision()!.debug.telemetry.heartsBefore).toBe(3);
      expect(quips.lastDecision()!.debug.telemetry.heartsAfter).toBe(2);
      mount.querySelector<HTMLButtonElement>('.rv-next')!.click();
      advanceClock(16);

      // Round 2: submit a rare answer in 1.0s, hold diving=true for 5.8s -> answerSec stays <= 2s!
      advanceClock(READ_MS + 1);
      advanceClock(900);
      const rare = SET.entries(activeGame.current()!.question.id).find((e) => e.tier === 'bitflip' || e.tier === 'heisenbug' || e.tier === 'race')!;
      scene.diving = true;
      input.value = rare.name;
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
      input.dispatchEvent(new Event('input'));
      form.dispatchEvent(new Event('submit', { cancelable: true }));
      advanceClock(5800);
      scene.diving = false;
      advanceClock(16);
      expect(quips.lastDecision()!.debug.telemetry.answerSec).toBeLessThanOrEqual(2);
      mount.querySelector<HTMLButtonElement>('.rv-next')!.click();
      advanceClock(16);

      // Round 3: type a rare answer, backspace it one char at a time, submit a common answer -> deletedBetterTier=true!
      advanceClock(READ_MS + 1);
      advanceClock(500);
      const q3Entries = SET.entries(activeGame.current()!.question.id);
      // Drafts under 4 characters are never checked (dynamic-quips.ts), so the rare answer must be longer.
      const q3Rare = q3Entries.find((e) => (e.tier === 'bitflip' || e.tier === 'heisenbug' || e.tier === 'race') && e.name.length >= 4)!;
      const q3Common = q3Entries.find((e) => e.tier === 'off-by-one' || e.tier === 'womm' || e.tier === 'npe')!;
      input.value = q3Rare.name;
      input.dispatchEvent(new Event('input'));
      for (let i = q3Rare.name.length - 1; i >= 0; i--) {
        input.value = q3Rare.name.slice(0, i);
        input.dispatchEvent(new Event('input'));
      }
      input.value = q3Common.name;
      input.dispatchEvent(new Event('input'));
      form.dispatchEvent(new Event('submit', { cancelable: true }));
      advanceClock(16);
      expect(quips.lastDecision()!.debug.telemetry.deletedBetterTier).toBe(true);
      mount.querySelector<HTMLButtonElement>('.rv-next')!.click();
      advanceClock(16);

      // Lose remaining hearts down to 0 -> heartsAfter must be 0 (not coerced to 3!).
      while (activeGame.hearts > 0) {
        advanceClock(READ_MS + 1);
        advanceClock(activeGame.answerMs + 10);
        if (activeGame.hearts === 0) break;
        mount.querySelector<HTMLButtonElement>('.rv-next')!.click();
        advanceClock(16);
      }
      expect(quips.lastDecision()!.debug.telemetry.heartsAfter).toBe(0);
    } finally {
      vi.useRealTimers();
    }
  });

  it('defaults Enter to Unwind further when reveal is deselected, but does not hijack Enter when another control is focused or an overlay is open', () => {
    const h = setup();
    h.toAnswering();
    h.submit(h.answerFor());
    expect(h.revealUp()).toBe(true);

    // Focus another control (Card Catalog book button): Enter must NOT unwind.
    const book = h.$<HTMLButtonElement>('[data-el="hudCatalog"]');
    book.focus();
    expect(document.activeElement).toBe(book);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', cancelable: true }));
    h.step();
    expect(h.revealUp()).toBe(true);
    expect(h.round()).toBe(0);

    // Open the Card Catalog and blur focus: Enter must NOT unwind behind it.
    h.hud.openCatalog();
    (document.activeElement as HTMLElement | null)?.blur();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', cancelable: true }));
    h.step();
    expect(h.revealUp()).toBe(true);
    expect(h.round()).toBe(0);
    document.querySelector<HTMLButtonElement>('.cc-close')!.click();

    // Deselect everything (simulate clicking the canvas/background -> document.body focused): Enter unwinds by default!
    (document.activeElement as HTMLElement | null)?.blur();
    expect(document.activeElement).toBe(document.body);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', cancelable: true }));
    h.step();
    expect(h.revealUp()).toBe(false);
    expect(h.round()).toBe(1);
  });

  it.each(['room', 'still'] as const)('plays the Landauer Singularity finale over a hole drawn as %s, then its last screen with the run under it, and cleans up on setGame', (by) => {
    vi.useFakeTimers();
    try {
      const h = setup();
      h.scene.holeBy = by;
      const endless = new Game(SET, 7, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 31 });
      h.hud.setGame(endless, '2026-11-28');
      h.hud.playSingularity(
        [{ kind: 'answer', prompt: 'Name a type of lock', tier: 'bitflip', name: 'MCS lock', pushed: 13 }],
        2562,
        7,
      );
      expect(h.mount.classList.contains('in-singularity')).toBe(true);
      expect(h.mount.querySelector('.sg-bg')).not.toBeNull();
      expect(h.hud.worldShows).toBe(true); // the pull plays over the live world

      // Calling playSingularity a second time while active is a no-op (idempotent).
      h.hud.playSingularity([{ kind: 'answer', prompt: 'Duplicate', tier: 'race', name: 'mutex', pushed: 5 }], 2562, 7);
      expect(h.mount.querySelectorAll('.sg-bg')).toHaveLength(1);

      // Advance past the finale: centring (1600ms) + pull (9100ms) + Act 2 (1050ms) +
      // Act 3 card reveal (880ms).
      vi.advanceTimersByTime(13500);
      expect(h.$('[data-el="result"]').hidden).toBe(false);
      expect(h.$('[data-el="result"]').classList.contains('is-bottom')).toBe(true);
      if (by === 'room') expect(h.scene.wakes.at(-1)).toBeUndefined(); // given back
      expect(h.hud.worldShows).toBe(false);
      expect(h.$('[data-el="endSay"]').textContent).toBe('Goodbye, world!');
      // No WebGL here: a picture of the screen stands in for it, and nothing else is missing.
      expect(h.mount.querySelectorAll('img.sg-ending')).toHaveLength(1);
      // The run lies further down: Share before the backtrace, whose answers lie in the room they were given in.
      const share = h.$('[data-el="share"]');
      expect(share.compareDocumentPosition(h.$('[data-el="record"]')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      const rooms = [...h.mount.querySelectorAll('.er-room')];
      expect(rooms).toHaveLength(33);
      const answer = rooms[0]!.querySelector<HTMLButtonElement>('.er-answer')!;
      expect(answer.textContent).toBe('MCS lock');
      const row = rooms[0]!.querySelector<HTMLElement>('.er-rows > li')!;
      expect(row.hidden).toBe(true);
      answer.click();
      expect(row.hidden).toBe(false);
      expect(row.textContent).toContain('Name a type of lock');
      // Bottom summary shows only frames (no dot separator or "Landauer limit" label).
      expect(h.$('[data-el="headline"]').textContent).not.toContain('Landauer limit');

      // Switching games cleans up singularity canvases & classes cleanly.
      h.hud.setGame(new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' }), '2026-11-28');
      expect(h.mount.classList.contains('in-singularity')).toBe(false);
      expect(h.mount.querySelector('.sg-bg')).toBeNull();
      expect(h.mount.querySelector('.sg-ending')).toBeNull();
      expect(h.mount.querySelector('.is-ending')).toBeNull();
      expect(h.hud.worldShows).toBe(true);
      expect(h.$('[data-el="record"]').compareDocumentPosition(h.$('[data-el="share"]')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });

  it('ends a run that reached the bottom when its card comes up, and keeps that card', () => {
    vi.useFakeTimers();
    try {
      const h = setup();
      const g = new Game(SET, 7, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 31 });
      let now = 0;
      g.start(now);
      while (g.depth < g.rules.singularityDepth!) {
        if (g.phase.kind === 'between') g.advance(now);
        now += READ_MS;
        g.tick(now);
        g.submit(SET.entries(g.current()!.question.id).find((e) => e.tier === 'bitflip')!.name, now);
      }
      h.hud.setGame(g, '2026-11-28');
      h.hud.update(now, g.depth);
      expect(h.mount.classList.contains('in-singularity')).toBe(true);
      expect(g.phase.kind).toBe('between'); // a reload during the finale plays it again
      vi.advanceTimersByTime(13500);
      expect(g.phase.kind).toBe('done');
      h.hud.update(now + 13500, g.depth);
      const card = h.$('[data-el="result"]');
      expect(card.classList.contains('is-bottom')).toBe(true);
      expect(h.$('[data-el="endSay"]').textContent).toBe('Goodbye, world!');

      // Its first page is the words alone; scrolled down, the bar comes in, with the house of the run on it.
      const down = () => Number(h.mount.style.getPropertyValue('--end-down'));
      const screen = h.$('.is-ending');
      expect(down()).toBe(0);
      expect(h.mount.classList.contains('end-down')).toBe(false);
      Object.defineProperty(screen, 'clientHeight', { value: 800 });
      screen.scrollTop = 800;
      screen.dispatchEvent(new Event('scroll'));
      expect(down()).toBe(1);
      expect(h.$('.house-hang').hidden).toBe(false);
      expect(card.querySelectorAll('.eod-stack li')).toHaveLength(33);
      // The house is whole while the bar comes in, and folds over the last of the way: the card then lies right under it.
      const px = (name: string) => parseInt(h.mount.style.getPropertyValue(name), 10);
      Object.defineProperty(h.$('[data-el="endTop"]'), 'offsetHeight', { value: 800 });
      let t = now + 13500;
      const topAt = (y: number) => {
        screen.scrollTop = y;
        screen.dispatchEvent(new Event('scroll'));
        for (let i = 0; i < 10; i++) h.hud.update((t += 50), g.depth);
        return px('--card-top');
      };
      expect(topAt(800)).toBe(px('--card-rest'));
      expect(topAt(780)).toBe(px('--card-rest') + 20);
      expect(topAt(600)).toBe(px('--card-rest') + 54);
      expect(topAt(800)).toBe(px('--card-rest'));

      // Out into the house, and into another room: the world is back.
      const settle = () => {
        for (let i = 0; i < 40; i++) h.hud.update((t += 50), g.depth);
      };
      settle();
      const rooms = () => [...h.mount.querySelectorAll<HTMLButtonElement>('.house-rooms button')];
      h.$<HTMLButtonElement>('.house-key').click();
      settle();
      expect(card.matches('.folding, .stowed')).toBe(true);
      expect(h.hud.worldShows).toBe(false);
      rooms()[4]!.click();
      settle();
      const fourth = layersFor('endless')[4]!.from;
      expect(h.scene.visits).toEqual([fourth]);
      expect(h.hud.worldShows).toBe(true);
      expect(h.hud.wandering).toBe(true);

      // The card brought up there has no page of words, which are not behind it.
      vi.advanceTimersByTime(400);
      expect(h.$('[data-el="endTop"]').hidden).toBe(true); // nothing of it lies over the world
      h.$<HTMLButtonElement>('[data-el="eodShow"]').click();
      expect(h.$('[data-el="endTop"]').hidden).toBe(true);
      expect(down()).toBe(1);

      // The lowest room is the last screen again, at its words.
      h.$<HTMLButtonElement>('.house-key').click();
      settle();
      rooms().at(-1)!.click();
      settle();
      expect(h.scene.visits).toEqual([fourth, g.depth]); // unseen: the catalog and the echo of sounds go by where the player is
      expect(h.hud.worldShows).toBe(false);
      expect(h.hud.wandering).toBe(false);
      expect(card.matches('.folding, .stowed')).toBe(false);
      expect(h.$('[data-el="endTop"]').hidden).toBe(false);
      expect(down()).toBe(0);
      expect(document.activeElement).toBe(h.$('[data-el="endTop"]')); // not left on the bar, which is gone

      // The card opened over the house has its words again once the player is back at them.
      screen.scrollTop = 800;
      screen.dispatchEvent(new Event('scroll'));
      h.$<HTMLButtonElement>('.house-key').click();
      settle();
      vi.advanceTimersByTime(400);
      h.$<HTMLButtonElement>('[data-el="eodShow"]').click();
      expect(h.$('[data-el="endTop"]').hidden).toBe(true);
      rooms().at(-1)!.click();
      settle();
      expect(h.$('[data-el="endTop"]').hidden).toBe(false);
      expect(down()).toBe(0);

      h.hud.setGame(new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' }), '2026-11-28');
      expect(h.mount.classList.contains('end-up')).toBe(false);
      expect(h.$('.house-hang').hidden).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('the house of a finished run', () => {
  /** A day played to its end, every answer of one tier, and long enough after it for the little house to hang. */
  function finished(tier: TierId = 'race') {
    const h = setup();
    for (let r = 0; r < 7; r++) {
      h.toAnswering();
      expect(h.$('.house-hang').hidden).toBe(true);
      h.submit(h.answerFor(tier));
      h.unwind();
    }
    for (let i = 0; i < 100; i++) h.step(50);
    const settle = () => {
      for (let i = 0; i < 40; i++) h.step(50);
    };
    const press = (key: string) => {
      const ev = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
      (document.activeElement ?? document.body).dispatchEvent(ev);
      return ev;
    };
    return { ...h, settle, press, key: h.$<HTMLButtonElement>('.house-key'), card: h.$('[data-el="result"]'), rooms: () => [...h.mount.querySelectorAll<HTMLButtonElement>('.house-rooms button')] };
  }

  it('hangs from the panel once the day is over, over a card that starts below it', () => {
    const h = finished();
    expect(h.$('.house-hang').hidden).toBe(false);
    expect(h.mount.classList.contains('has-house')).toBe(true);
    expect(h.mount.style.getPropertyValue('--card-top')).toMatch(/^\d+px$/);
    expect(h.hud.wandering).toBe(false);
  });

  it('keeps to its roof and rock, comes down when scrolled up past the top of the card, and folds as the card is read on', () => {
    const h = finished();
    const px = (name: string) => parseInt(h.mount.style.getPropertyValue(name), 10);
    const tall = () => parseInt(h.key.style.height, 10);
    const screen = h.$('.console');
    const wheel = (deltaY: number) => {
      h.$('[data-el="wordmark"]').dispatchEvent(new WheelEvent('wheel', { deltaY, bubbles: true }));
      h.settle();
    };
    const folded = px('--card-rest');
    const small = tall();
    expect(px('--card-top')).toBe(folded);
    wheel(-120);
    const whole = px('--card-top');
    expect(whole - folded).toBe(tall() - small);
    expect(whole - folded).toBe(14 * Math.ceil(layersFor('daily').filter((l) => l.from <= h.game.depth).length / 2)); // every storey
    // down again
    wheel(120);
    expect(px('--card-top')).toBe(folded);
    // reading on folds it, and a scroll up only counts at the top
    wheel(-120);
    screen.scrollTop = 40;
    screen.dispatchEvent(new Event('scroll'));
    h.settle();
    expect(px('--card-top')).toBe(folded);
    wheel(-120);
    expect(px('--card-top')).toBe(folded);
    screen.scrollTop = 0;
    // a nudge is not enough
    wheel(-4);
    expect(px('--card-top')).toBe(folded);
    // by key
    h.press('ArrowUp');
    h.settle();
    expect(px('--card-top')).toBe(whole);
    // whole as the way back out of the big one, folded again in a room
    wheel(120);
    h.key.click();
    h.settle();
    expect(tall()).toBe(small + whole - folded);
    h.press('Escape');
    h.settle();
    expect(tall()).toBe(small);
  });

  it('opens over the world with the card put away, and goes back into a room of the run', () => {
    const h = finished();
    const depth = h.game.depth;
    h.key.click();
    h.settle();
    expect(h.card.matches('.folding, .stowed')).toBe(true);
    expect(h.$('.house-big').hidden).toBe(false);
    expect(h.hud.wandering).toBe(true);
    expect(h.rooms().map((b) => b.textContent)).toEqual(layersFor('daily').filter((l) => l.from <= depth).map((l) => l.name));
    h.rooms()[2]!.click();
    h.settle();
    expect(h.scene.visits).toEqual([layersFor('daily')[2]!.from]);
    expect(h.$('.house-big').hidden).toBe(true);
    // the run itself is not touched, and the panels go on telling how it ended
    expect(h.game.depth).toBe(depth);
    expect(h.game.phase.kind).toBe('done');
    // the last room is where the run ended, not its top
    h.key.click();
    h.settle();
    h.rooms().at(-1)!.click();
    expect(h.scene.visits.at(-1)).toBe(depth);
  });

  it('by keyboard: arrows go from room to room, Enter would press one, Escape goes back in without the menu', () => {
    const h = finished();
    h.key.click();
    h.settle();
    const n = h.rooms().length;
    expect(h.press('ArrowUp').defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(h.rooms()[n - 2]);
    h.press('Home');
    expect(document.activeElement).toBe(h.rooms()[0]);
    h.press('ArrowUp');
    expect(document.activeElement).toBe(h.rooms()[0]);
    h.press('Escape');
    h.settle();
    expect(h.$<HTMLElement>('.game-menu').hidden).toBe(true);
    expect(h.$('.house-big').hidden).toBe(true);
    expect(h.scene.visits).toEqual([]); // back where it was
    expect(document.activeElement).toBe(h.key);
    h.press('Escape');
    expect(h.$<HTMLElement>('.game-menu').hidden).toBe(false);
  });

  it('an answer in the panel shows the room it landed in while the house is open, and nothing before', () => {
    const h = finished();
    const slots = () => [...h.mount.querySelectorAll<HTMLElement>('.slot[data-round]')];
    slots()[0]!.click();
    h.step();
    expect(h.$('.house-big').hidden).toBe(true);
    h.key.click();
    h.settle();
    slots()[0]!.focus();
    slots()[0]!.click();
    h.settle();
    expect(document.activeElement).not.toBe(slots()[0]); // or its label would stay up
    const first = layerIndexAt(h.game.rounds[0]!.locked!.pushed);
    const here = slots().map((s, i) => (s.classList.contains('here') ? i : -1)).filter((i) => i >= 0);
    let depth = 0;
    expect(here).toEqual(h.game.rounds.flatMap((r, i) => (layerIndexAt((depth += r.locked!.pushed)) === first ? [i] : [])));
  });

  it('the show key brings the card back over it, and the little house puts it away again', () => {
    const h = finished();
    h.key.click();
    h.settle();
    h.$<HTMLButtonElement>('[data-el="eodShow"]').click();
    h.settle();
    expect(h.card.matches('.folding, .stowed')).toBe(false);
    h.key.click();
    h.settle();
    expect(h.card.matches('.folding, .stowed')).toBe(true);
    expect(h.$('.house-big').hidden).toBe(false); // still out in the house
  });

  it('is taken down by a new game, and by scroll mode', () => {
    const h = finished();
    h.key.click();
    h.settle();
    h.hud.setScrollMode(true);
    h.step();
    expect(h.$('.house-hang').hidden).toBe(true);
    expect(h.$('.house-big').hidden).toBe(true);
    h.hud.setScrollMode(false);
    h.settle();
    h.hud.setGame(new Game(SET, 1, { timer: true, unlimited: false, autocorrect: 'confirm' }), '2026-11-26');
    expect(h.$('.house-hang').hidden).toBe(true);
    expect(h.mount.classList.contains('has-house')).toBe(false);
    expect(h.hud.wandering).toBe(false);
  });

  it('a room pressed while it is still opening is gone into as soon as it is open', () => {
    const h = finished();
    h.key.click();
    h.step(50);
    h.rooms()[1]!.click();
    expect(h.scene.visits).toEqual([]);
    h.settle();
    expect(h.scene.visits).toEqual([layersFor('daily')[1]!.from]);
    expect(h.$('.house-big').hidden).toBe(true);
  });

  it('leaves the keys to the card that is brought back over it', () => {
    const h = finished();
    h.key.click();
    h.settle();
    h.$<HTMLButtonElement>('[data-el="eodShow"]').click();
    h.settle();
    const had = document.activeElement;
    expect(h.press('ArrowUp').defaultPrevented).toBe(false);
    expect(h.press('Home').defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(had);
  });

  it('How to play, opened from a room of the house, comes back to where the run ended', () => {
    const h = finished();
    h.key.click();
    h.settle();
    h.rooms()[0]!.click();
    h.settle();
    expect(h.scene.displayDepth).toBe(0);
    void h.hud.startTutorial();
    h.step();
    expect(h.$('.house-hang').hidden).toBe(true);
    h.press('Escape');
    h.settle();
    expect(h.$('.house-hang').hidden).toBe(false);
    expect(h.scene.displayDepth).toBe(h.game.depth);
  });

  it('is dragged by one finger: a second one neither moves it nor lets go, and a swipe across is not a press', () => {
    const h = finished();
    h.key.click();
    h.settle();
    const big = h.$('.house-big');
    big.setPointerCapture = () => undefined;
    const point = (type: string, x: number, y: number, isPrimary = true) => {
      big.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, isPrimary, button: 0, pointerType: 'touch', pointerId: isPrimary ? 1 : 2, bubbles: true, cancelable: true }));
      h.step();
    };
    point('pointerdown', 300, 300);
    point('pointerdown', 500, 700, false);
    point('pointermove', 500, 690, false);
    point('pointerup', 500, 690, false);
    expect(big.classList.contains('is-held')).toBe(true);
    for (let x = 280; x > 60; x -= 40) point('pointermove', x, 300);
    point('pointerup', 60, 300);
    expect(big.classList.contains('is-held')).toBe(false);
    expect(h.scene.visits).toEqual([]);
    expect(h.mount.classList.contains('house-open')).toBe(true);
  });

  it('cuts under reduced motion', () => {
    looks.set({ motion: 'reduced' });
    const h = finished();
    h.key.click();
    h.step();
    expect(h.$('.house-big').hidden).toBe(false);
    h.rooms()[0]!.click();
    h.step();
    expect(h.$('.house-big').hidden).toBe(true);
  });
});
