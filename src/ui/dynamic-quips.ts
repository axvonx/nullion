// The live quip controller: binds the pure quip engine (src/game/quip-engine.ts) to the HUD, the DOM
// and saved state (src/storage.ts). The engine decides which line to say; this file watches the game and shows it.
import { clamp } from '../core/math';
import { isSignificantFuzzyMatch } from '../core/match';
import { layerAt, layerIndexAt, layersFor } from '../core/modes';
import { InvalidRecord, store, type Codec } from '../storage';
import { loadBest } from '../game/endless-save';
import { hasAnswer, type Game, type Round } from '../game/game';
import {
  createRunState,
  deserializeRunState,
  serializeRunState,
  stepQuipEngine,
  TIER_RANK,
  type QuipDecision,
  type QuipRunState,
  type QuipTier,
  type SerializedQuipRunState,
} from '../game/quip-engine';
import type { Hud } from './hud';

// ---------------------------------------------------------------------------
// Live Controller (mounts on Hud + DOM; enabled by default in production)
// ---------------------------------------------------------------------------

const DEBUG_LOG = import.meta.env.DEV || import.meta.env.VITE_DEBUG === '1';
/** The toggle is stored as 0 or 1 (what earlier builds wrote, as the strings '0' and '1'). */
const TOGGLE: Codec<boolean> = {
  decode(j) {
    if (j === 0 || j === 1) return j === 1;
    throw new InvalidRecord(`the quips toggle was ${JSON.stringify(j)}, not 0 or 1`);
  },
  encode: (on) => (on ? 1 : 0),
};
const toggleRecord = () => store.record('quips.enabled', TOGGLE);

/** What the quip engine is told about hearts in a mode without them: always full, so it never reads a loss. */
const NO_HEARTS = 3;

function heartsOf(g: Game): number {
  return g.rules.hearts ? g.hearts : NO_HEARTS;
}


interface PersistedQuipRun {
  v: 2;
  runKey: string;
  state: SerializedQuipRunState;
  history: QuipDecision[];
  prevHearts: number;
  prevDepth: number;
  prevBestDepth: number | null;
}

const isNum = (x: unknown) => typeof x === 'number' && Number.isFinite(x);
const RUN_CODEC: Codec<PersistedQuipRun> = {
  decode(j) {
    const r = j as Partial<PersistedQuipRun> | null;
    const st = r?.state as Record<string, unknown> | undefined;
    const lists = ['usedLines', 'oneOffsFired', 'milestonesFired'];
    if (!r || r.v !== 2 || typeof r.runKey !== 'string' || typeof st !== 'object' || st === null || !Array.isArray(r.history) ||
      !isNum(r.prevHearts) || !isNum(r.prevDepth) || !(r.prevBestDepth === null || isNum(r.prevBestDepth)) ||
      lists.some((k) => st[k] !== undefined && !Array.isArray(st[k])))
      throw new InvalidRecord('the saved quip state was not readable');
    return r as PersistedQuipRun;
  },
};
/** One saved quip run per mode that has one: `quips.run.daily` and `quips.run.endless`. */
const runRecord = (mode: 'daily' | 'endless') => store.family('quips.run.*', RUN_CODEC).at(mode);
/** The game's saved quip slot, or null for a mode whose runs are never resumed (True Endless): its quips start over. */
const runRecordFor = (g: Game) => (g.rules.persistsDaily || g.rules.persistsRun ? runRecord(g.rules.quips) : null);

function completedRoundsCount(g: Game): number {
  let n = 0;
  for (const r of g.rounds) if (r.locked || r.timedOut || r.missed) n += 1;
  return n;
}

export interface DynamicQuipsController {
  isEnabled(): boolean;
  setEnabled(on: boolean): void;
  lastDecision(): QuipDecision | null;
  history(): readonly QuipDecision[];
  subscribe(fn: () => void): () => void;
  reset(): void;
}

export function mountDynamicQuips(hooks: { hud: Hud; game(): Game }): DynamicQuipsController {
  const savedToggle = toggleRecord().read();
  let enabled = savedToggle.kind === 'ok' ? savedToggle.value : true;

  let runGame: Game | null = null;
  let state: QuipRunState = createRunState('daily', 42);
  let lastDec: QuipDecision | null = null;
  let historyList: QuipDecision[] = [];
  const listeners = new Set<() => void>();
  const emit = () => {
    for (const fn of listeners) fn();
  };
  let prevBestDepth = Infinity;
  let prevHearts = 3;
  let prevDepth = 0;
  let prevRevealPropClicks = 0;
  let prevRevealHideToggles = 0;

  // Per-round live telemetry scratchpad
  let trackedRound = -1;
  let roundStartMs = 0;
  let answerCommittedMs: number | null = null;
  let firstKeyMs: number | null = null;
  let keystrokes = 0;
  let pasted = false;
  let tabAwaySec = 0;
  let hiddenAtMs: number | null = null;
  let typedBeforeAwayFrac = 0;
  let maxDraftRank = 0;
  let typoConfirmations = 0;
  let significantFuzzySaved = false;
  let duplicateAttempts = 0;
  let shortRejectTimes: number[] = [];
  let hintProbe = false;

  const resetRoundScratch = (roundIdx: number, g?: Game) => {
    trackedRound = roundIdx;
    roundStartMs =
      g && g.phase.kind === 'answering' && g.phase.until !== null ? g.phase.until - g.answerMs : Date.now();
    answerCommittedMs = null;
    firstKeyMs = null;
    keystrokes = 0;
    pasted = false;
    tabAwaySec = 0;
    hiddenAtMs = null;
    typedBeforeAwayFrac = 0;
    maxDraftRank = 0;
    typoConfirmations = 0;
    significantFuzzySaved = false;
    duplicateAttempts = 0;
    shortRejectTimes = [];
    hintProbe = false;
  };

  const clearPersistedRun = (g?: Game) => {
    if (g) runRecordFor(g)?.remove();
    else {
      runRecord('daily').remove();
      runRecord('endless').remove();
    }
  };

  const savePersistedRun = (g: Game) => {
    runRecordFor(g)?.write({
      v: 2,
      runKey: g.runId,
      state: serializeRunState(state),
      history: historyList,
      prevHearts,
      prevDepth,
      prevBestDepth: Number.isFinite(prevBestDepth) ? prevBestDepth : null,
    }); // unavailable or full: quips just start over after a reload
  };

  const loadPersistedRun = (g: Game): boolean => {
    const r = runRecordFor(g)?.read(); // an unreadable one is quarantined; the app's notice says so
    if (r?.kind !== 'ok' || r.value.runKey !== g.runId) return false; // another day's or run's: not this one
    const saved = r.value;
    const completed = completedRoundsCount(g);
    // A restarted run has 0 completed rounds (or fewer than the saved history): start clean.
    if (completed === 0 || saved.history.length > completed) {
      clearPersistedRun(g);
      return false;
    }
    state = deserializeRunState(saved.state);
    historyList = saved.history;
    lastDec = historyList.length > 0 ? historyList[historyList.length - 1]! : null;
    prevHearts = saved.prevHearts;
    prevDepth = saved.prevDepth;
    prevBestDepth = saved.prevBestDepth ?? Infinity;
    return true;
  };


  const ensureRun = (g: Game) => {
    if (runGame === g) return;
    runGame = g;
    prevRevealPropClicks = 0;
    prevRevealHideToggles = 0;
    if (!loadPersistedRun(g)) {
      state = createRunState(g.rules.quips, g.seed || g.puzzle);
      lastDec = null;
      historyList = [];
      const completed = completedRoundsCount(g);
      // If Round 0 already timed out before ensureRun ran, start from the run's initial hearts/depth so that loss is recorded.
      prevHearts = completed <= 1 ? (g.rules.hearts ? g.rules.hearts.max : NO_HEARTS) : heartsOf(g);
      prevDepth = completed <= 1 ? 0 : g.depth;
      const best = loadBest(store, false); // quips say nothing about a bad best: the app's notice does
      prevBestDepth = best.kind === 'best' ? best.best.depth : Infinity;
    }
    resetRoundScratch(-1, g);
    emit();
  };

  const input = hooks.hud.root.querySelector<HTMLInputElement>('#guess');
  const form = hooks.hud.root.querySelector<HTMLFormElement>('[data-el="form"]');
  const rvHide = hooks.hud.root.querySelector<HTMLElement>('[data-el="rvHide"]');
  const rvShow = hooks.hud.root.querySelector<HTMLElement>('[data-el="rvShow"]');

  const syncRound = () => {
    const g = hooks.game();
    ensureRun(g);
    if (g.phase.kind === 'answering' && g.phase.round !== trackedRound) {
      resetRoundScratch(g.phase.round, g);
    }
    return g;
  };

  input?.addEventListener('keydown', (ev) => {
    if (!enabled) return;
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const g = syncRound();
    if (g.phase.kind !== 'answering') return;
    if (ev.key.length === 1 || ev.key === 'Backspace') {
      keystrokes += 1;
      if (firstKeyMs === null) firstKeyMs = Date.now();
    }
  });

  input?.addEventListener('input', () => {
    if (!enabled) return;
    const g = syncRound();
    if (g.phase.kind !== 'answering') return;
    const cur = g.current();
    const val = input.value.trim();
    if (val.length >= 4 && cur) {
      const chk = g.set.check(cur.question.id, val);
      if (chk.kind === 'accepted' && !hasAnswer(cur, chk.entry)) {
        maxDraftRank = Math.max(maxDraftRank, TIER_RANK[chk.entry.tier]);
      }
    }
  });

  input?.addEventListener('paste', () => {
    if (!enabled) return;
    const g = syncRound();
    if (g.phase.kind !== 'answering') return;
    pasted = true;
    keystrokes += 1;
    if (firstKeyMs === null) firstKeyMs = Date.now();
  });

  form?.addEventListener(
    'submit',
    () => {
      if (!enabled) return;
      const g = syncRound();
      if (g.phase.kind !== 'answering' || !input) return;
      const cur = g.current();
      const val = input.value.trim();
      if (!cur || !val) return;
      const chk = g.set.check(cur.question.id, val);
      if (chk.kind === 'rejected') {
        if (val.length <= 3) {
          const now = Date.now();
          shortRejectTimes.push(now);
          if (shortRejectTimes.length >= 2 && now - shortRejectTimes[shortRejectTimes.length - 2]! <= 4000) {
            hintProbe = true;
          }
        }
      } else if (hasAnswer(cur, chk.entry)) {
        duplicateAttempts += 1;
      } else {
        if (isSignificantFuzzyMatch(val, chk)) {
          typoConfirmations += 1;
          significantFuzzySaved = true;
        }
        // Stamp submission time before the dive animation runs (skip when the submit only shows a typo suggestion).
        if (chk.sure || !chk.corrected || input.classList.contains('corrected')) {
          answerCommittedMs = Date.now();
        }
      }
    },
    true,
  );

  document.addEventListener('visibilitychange', () => {
    if (!enabled) return;
    const g = syncRound();
    if (document.visibilityState === 'hidden') {
      if (g.phase.kind !== 'answering') return;
      hiddenAtMs = Date.now();
      const len = input?.value.trim().length ?? 0;
      typedBeforeAwayFrac = len >= 4 ? 0.6 : len / 8;
    } else if (hiddenAtMs !== null) {
      tabAwaySec += (Date.now() - hiddenAtMs) / 1000;
      hiddenAtMs = null;
    }
  });

  rvHide?.addEventListener('click', () => {
    if (enabled) prevRevealHideToggles += 1;
  });
  rvShow?.addEventListener('click', () => {
    if (enabled) prevRevealHideToggles += 1;
  });
  hooks.hud.onPropCollect = () => {
    if (enabled && hooks.hud.isRevealOpen) prevRevealPropClicks += 1;
  };

  const provideQuip = (roundIdx: number, r: Round, kind: QuipTier): string | undefined => {
    if (!enabled) return undefined;
    const g = hooks.game();
    ensureRun(g);
    const existing = historyList.find((d) => d.roundIdx === roundIdx);
    if (existing) {
      lastDec = existing;
      emit();
      return existing.quip;
    }

    const now = Date.now();
    if (hiddenAtMs !== null) {
      tabAwaySec += (now - hiddenAtMs) / 1000;
      hiddenAtMs = null;
    }
    const sameRound = trackedRound === roundIdx;
    const timerSec = Math.max(1, g.answerMs / 1000);
    const endMs = answerCommittedMs ?? now;
    const answerSec =
      kind === 'timeout' || r.buzzer?.accepted
        ? timerSec
        : sameRound && roundStartMs > 0
          ? clamp((endMs - roundStartMs) / 1000, 0.2, timerSec)
          : timerSec * 0.4;
    const ttfkSec =
      sameRound && firstKeyMs !== null && roundStartMs > 0
        ? clamp((firstKeyMs - roundStartMs) / 1000, 0, answerSec)
        : answerSec;

    const layer = layerAt(g.depth, g.mode).name;
    const heartsAfter = heartsOf(g);
    const heartsBefore = prevHearts;

    let crossedMilestone: 'ring-2' | 'uarch' | 'landauer' | null = null;
    if (g.rules.quips === 'endless') {
      // Milestone lines are Endless quips (Daily has its own Ring −2, which is no milestone).
      const fromIdx = layerIndexAt(prevDepth, g.mode);
      const toIdx = layerIndexAt(g.depth, g.mode);
      if (toIdx > fromIdx) {
        const crossed = layersFor(g.mode).slice(fromIdx + 1, toIdx + 1);
        for (const l of crossed) {
          if (l.id === 'landauer') crossedMilestone = 'landauer';
          else if (l.id === 'uarch' && crossedMilestone !== 'landauer') crossedMilestone = 'uarch';
          else if (l.id === 'ring-2' && !crossedMilestone) crossedMilestone = 'ring-2';
        }
      }
    }

    const passedPersonalBest = g.rules.persistsRun && prevBestDepth < Infinity && prevDepth <= prevBestDepth && g.depth > prevBestDepth;
    const finalRank = TIER_RANK[kind];
    const buzzerSignificant = Boolean(
      r.locked?.corrected &&
        isSignificantFuzzyMatch(r.locked.guess, { kind: 'accepted', entry: r.locked.entry, corrected: true }),
    );

    const dec = stepQuipEngine(state, {
      roundIdx,
      tier: kind,
      layer,
      answerSec,
      timerSec,
      semanticRejects: r.rejected.length,
      typoConfirmations: sameRound ? typoConfirmations : 0,
      autocorrectSaved: (sameRound && significantFuzzySaved) || buzzerSignificant,
      hintProbe: sameRound && hintProbe,
      duplicateAttempts: sameRound ? duplicateAttempts : 0,
      keystrokes: sameRound ? keystrokes : kind === 'timeout' ? 0 : 8,
      ttfkSec,
      watchdogCommitted: Boolean(r.buzzer?.accepted),
      deletedBetterTier: sameRound && maxDraftRank > finalRank && finalRank > 0,
      tabAwaySec: sameRound ? tabAwaySec : 0,
      typedBeforeAwayFrac: sameRound ? typedBeforeAwayFrac : 0,
      pasted: sameRound && pasted,
      propClicksPrevReveal: prevRevealPropClicks,
      hideTogglesPrevReveal: prevRevealHideToggles,
      heartsBefore,
      heartsAfter,
      passedPersonalBest,
      crossedMilestone,
    });

    lastDec = dec;
    historyList.push(dec);
    prevHearts = heartsAfter;
    prevDepth = g.depth;
    prevRevealPropClicks = 0;
    prevRevealHideToggles = 0;
    resetRoundScratch(-1);
    savePersistedRun(g);
    if (DEBUG_LOG) {
      console.info(`[quips] R${roundIdx + 1} (${kind}) [${dec.kind}] ${dec.chosenKey} c=${dec.confidence} -> "${dec.quip}"`);
    }
    emit();
    return dec.quip;
  };

  const applyHook = () => {
    hooks.hud.quipProvider = enabled ? provideQuip : undefined;
  };
  applyHook();
  // Mounted after the first startDay(), so there is a game; an error here is a bug and must surface, not switch the
  // quips off without a word.
  ensureRun(hooks.game());

  const syncActiveGame = () => {
    const g = hooks.game();
    if (g && runGame !== g) ensureRun(g);
  };

  return {
    isEnabled: () => enabled,
    setEnabled(on: boolean) {
      enabled = on;
      toggleRecord().write(on); // unavailable or full: applies to this page only
      applyHook();
      emit();
    },
    lastDecision: () => {
      syncActiveGame();
      return lastDec;
    },
    history: () => {
      syncActiveGame();
      return historyList;
    },
    subscribe(fn: () => void) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    reset() {
      clearPersistedRun();
      runGame = null;
      lastDec = null;
      historyList = [];
      emit();
    },
  };
}
