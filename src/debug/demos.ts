import type { Question } from '../core/answers';
import { enforce } from '../core/enforce';
import { LAYERS } from '../core/layers';
import { TIERS, TIER_IDS, type TierId } from '../core/tiers';
import { LAYER_ART } from '../layers';
import { FORM_IDS, type FormId } from '../ui/forms';
import { REVEAL_MS } from '../ui/reveal';
import { computeStats } from '../game/stats';
import glitchMd from '../../writing/debug/glitch.md?raw';
import tableCheckMd from '../../writing/debug/table-check.md?raw';
import type { TableCheckAnim } from '../ui/table-check';
import type { DebugHooks } from './menu';

/**
 * Debug build only: the demos (formerly the icon rail). Each plays an animation without a real round, using real
 * answers from the live game's prompts, never made-up names. No UI here: `entries.ts` exposes them in the inspector.
 */

/**
 * A plausible mixed day's tiers: 33 frames, ending in Kernel (it crosses the syscall boundary). The demo plays them
 * with real answers from the bank, on the live game's prompts (`realAnswer`).
 */
export const SAMPLE_DAY_TIERS: readonly TierId[] = ['race', 'npe', 'heisenbug', 'womm', 'leak', 'bitflip', 'off-by-one'];

export const TABLE_CHECK_ANIMS: readonly TableCheckAnim[] = ['squint', 'ledger', 'wiretap'];

function mdList(md: string): string[] {
  return md
    .split('\n')
    .filter((l) => l.startsWith('- '))
    .map((l) => l.slice(2).trim())
    .filter(Boolean);
}

function mdSection(md: string, name: string): string[] {
  const m = new RegExp(`## ${name}\\n([\\s\\S]*?)(?=\\n## |$)`).exec(md);
  enforce(m, `writing/debug/table-check.md: no '## ${name}' section`);
  return mdList(m[1]!);
}

export const GLITCH_LINES = mdList(glitchMd);
const TC = { checking: mdSection(tableCheckMd, 'checking'), accept: mdSection(tableCheckMd, 'accept'), reject: mdSection(tableCheckMd, 'reject') };
enforce(GLITCH_LINES.length > 0, 'writing/debug/glitch.md has no lines');
enforce(TC.checking.length && TC.accept.length && TC.reject.length, 'writing/debug/table-check.md: a section is empty');

/** Ways to finish a run: the tiers its answers take turns in, and how deep an Endless one goes. */
export const FINISHES = {
  usual: { label: 'usual', tiers: SAMPLE_DAY_TIERS, endless: 1240 },
  shallow: { label: 'shallow', tiers: ['npe', 'off-by-one', 'off-by-one'], endless: 200 },
  perfect: { label: 'all Bit Flips', tiers: ['bitflip'], endless: 2250 },
  bottom: { label: 'the bottom of Endless', tiers: ['bitflip', 'heisenbug'], endless: Infinity },
} as const satisfies Record<string, { label: string; tiers: readonly TierId[]; endless: number }>;
export type FinishHow = keyof typeof FINISHES;

export function makeDemos(h: DebugHooks) {
  // Only one demo at a time: starting another cancels the pending steps of the last.
  let timers: number[] = [];
  let turn = 0;
  const cancel = () => {
    turn++;
    for (const t of timers) clearTimeout(t);
    timers = [];
    h.hud.watchdogOverride = undefined;
  };
  const later = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
  /** Dive, then go on once it has landed: it takes as long as the ways down on it do. */
  const dive = (to: number, tier: TierId, frames: number, react: boolean, landed: () => void) => {
    const mine = turn;
    h.scene.diveTo(to, tier, frames, react, () => {
      if (mine === turn) landed();
    });
  };

  /** The live game's prompt for round `i` (a game that has not started borrows its set's prompts). */
  function promptAt(i: number): Question {
    const g = h.game();
    const here = g.set.questions.filter((x) => g.set.has(x.id)); // Endless has only what it is about to ask
    const q = g.rounds[i]?.question ?? here[i % here.length];
    enforce(q, `demos: no prompt for round ${i}`);
    return q;
  }

  /** A real answer of `tier` to `q` from the live game's set, or of the nearest tier the category has. */
  function realAnswer(q: Question, tier: TierId): { name: string; tier: TierId } {
    const entries = h.game().set.entries(q.id);
    enforce(entries.length > 0, `demos: ${q.id} has no answers`);
    const at = TIER_IDS.indexOf(tier);
    const nearest = [...TIER_IDS].sort((a, b) => Math.abs(TIER_IDS.indexOf(a) - at) - Math.abs(TIER_IDS.indexOf(b) - at));
    for (const t of nearest) {
      const e = entries.find((x) => x.tier === t);
      if (e) return { name: e.name, tier: t };
    }
    throw new Error(`demos: ${q.id} has answers but none in a tier`);
  }

  /** A real answer that has exactly `tier`: the current prompt's if it has one, else any of the set's prompts'. */
  function answerOfTier(tier: TierId): string {
    const g = h.game();
    const p = g.phase;
    const first = 'round' in p ? g.rounds[p.round]!.question : promptAt(0);
    for (const q of [first, ...g.set.questions].filter((x) => g.set.has(x.id))) {
      const e = g.set.entries(q.id).find((x) => x.tier === tier);
      if (e) return e.name;
    }
    throw new Error(`demos: no prompt in this game has a ${tier} answer`);
  }

  function sampleDay() {
    return SAMPLE_DAY_TIERS.map((tier, i) => {
      const q = promptAt(i);
      return { q, ...realAnswer(q, tier) };
    });
  }

  // Rows carry the live game's prompts (and one of its answers in the right tier) so the answer-sheet dropdown works.
  function showSampleEndCard(day: ReturnType<typeof sampleDay>, depth: number) {
    const rows = day.map((d) => ({ kind: 'answer' as const, question: d.q.id, prompt: d.q.prompt, tier: d.tier, name: d.name, pushed: TIERS[d.tier].frames }));
    // Made-up lifetime stats so the card's stats block has something to show.
    const days = { 1: { d: 31, t: ['race', 'npe', null, 'womm', 'leak', 'off-by-one', 'npe'] }, 2: { d: 56, t: ['bitflip', 'race', 'heisenbug', 'womm', 'npe', 'leak', 'off-by-one'] } } as const;
    const stats = computeStats(JSON.parse(JSON.stringify(days)), 3);
    h.hud.demoEndOfDay(rows, depth, 0, stats);
  }

  let glitchAt: number | null = null;
  let tcLine = 0;

  return {
    cancel,

    /** Full watchdog countdown into the low-time state, then the bark. */
    timer() {
      cancel();
      const ms = 7000;
      const start = performance.now();
      h.hud.watchdogOverride = (now) => Math.max(0, 1 - (now - start) / ms);
      later(ms, () => h.hud.bark());
      later(ms + 900, cancel);
    },

    bark() {
      cancel();
      h.hud.bark();
    },

    /** A perfect day's dives (7 × 13) through every boundary to Ring −3, then back up. */
    sink() {
      cancel();
      h.scene.setTarget(0, true);
      const go = (depth: number) =>
        dive(depth, 'bitflip', 13, false, () => {
          if (depth < 7 * 13) later(500, () => go(depth + 13));
          else later(1500, () => h.scene.setTarget(0));
        });
      later(300, () => go(13));
    },

    /** Seven real answers, dives, reactions, then the end-of-day card. */
    sampleDay() {
      cancel();
      h.scene.setTarget(0, true);
      const day = sampleDay();
      h.hud.demoBegin(day[0]!.q.prompt);
      const go = (k: number, depth: number) => {
        const next = day[k];
        if (!next) return showSampleEndCard(day, depth);
        const { tier, name } = next;
        const f = TIERS[tier].frames;
        dive(depth + f, tier, f, true, () => {
          h.hud.demoReveal(tier, name, f);
          later(REVEAL_MS + 600, () => go(k + 1, depth + f));
        });
      };
      later(900, () => go(0, 0));
    },

    /** The sample day's end card straight away (also `?endcard=1`). */
    endCard() {
      cancel();
      const day = sampleDay();
      const total = day.reduce((n, d) => n + TIERS[d.tier].frames, 0);
      h.hud.demoBegin(day[0]!.q.prompt);
      h.scene.setTarget(total, true);
      later(600, () => showSampleEndCard(day, total));
    },

    /**
     * Plays the run that is up to its end, at once, with real answers: unlike the end card's demo the game is really
     * over then, so everything a finished run has is there (the house, the save, the stats).
     */
    async finishRun(how: FinishHow) {
      cancel();
      const g = h.game();
      const over = () => g.phase.kind === 'done'; // (a call: the phase changes under us)
      enforce(!over(), 'debug: this run is over already (Run → Restart day)');
      await g.set.prepare(g.set.questions.map((q) => q.id));
      const now = Date.now();
      const { tiers, endless } = FINISHES[how];
      if (g.phase.kind === 'ready') g.start(now);
      for (let i = 0; !over(); i++) {
        if (g.phase.kind === 'reading') g.advance(now);
        const r = g.current();
        enforce(r, 'debug: a run under way has a prompt');
        if (g.phase.kind === 'answering') {
          const res = g.submit(realAnswer(r.question, tiers[i % tiers.length]!).name, now);
          enforce(res.kind === 'accepted', `debug: ${r.question.id} did not take its own answer`);
        }
        if (g.rules.singularityDepth !== null && g.depth >= g.rules.singularityDepth) break; // the finale takes it from here
        if (g.rules.promptSource === 'pool' && g.depth >= endless) g.abort();
        else g.advance(now);
      }
      const bottom = over() ? null : g.rules.singularityDepth;
      h.scene.setTarget(bottom === null ? g.depth : bottom - 108, true);
      h.hud.onPhaseChange();
      if (bottom !== null) h.scene.diveTo(bottom, 'bitflip', 13); // the finale waits for the last dive to land
    },

    /** One tier's full sequence: a dive by its frames, the cursor's reaction and the screen's mirror, then the reveal. */
    tier(id: TierId) {
      cancel();
      const f = TIERS[id].frames;
      const name = answerOfTier(id);
      h.scene.diveTo(h.scene.displayDepth + f, id, f, true, () => h.hud.demoReveal(id, name, f));
    },

    /** v4's world is seeded once (by the day); reroll it to see other arrangements. Returns the new seed. */
    reroll(): number {
      const seed = Math.floor(Math.random() * 1_000_000);
      h.scene.setWorldSeed(seed);
      return seed;
    },

    /** Show the console in one layer's form (and move the scene there), or 'auto' to follow the layer again. */
    setForm(form: FormId | 'auto') {
      if (form === 'auto') {
        h.hud.formOverride = undefined;
        return;
      }
      enforce(FORM_IDS.includes(form), `demos: no console form '${form}'`);
      h.hud.formOverride = form;
      const layer = LAYERS.find((l) => LAYER_ART[l.id].form === form);
      enforce(layer, `demos: no layer uses form '${form}'`);
      h.scene.setTarget(layer.from + 0.5);
      if (!h.hud.showsPrompt) h.hud.demoBegin('Name a type of lock');
    },

    /** One line of writing/debug/glitch.md in a heisenbug reveal; while it's open, ← / → step through the lines. */
    glitch(i: number) {
      cancel();
      enforce(i >= 0 && i < GLITCH_LINES.length, `demos: no glitch line ${i}`);
      glitchAt = i;
      h.hud.demoReveal('heisenbug', `Glitch ${i + 1}/${GLITCH_LINES.length} (←/→)`, 8, 0, () => (glitchAt = null), {
        note: GLITCH_LINES[i]!,
        glitchForce: true,
      });
    },
    stepGlitch(by: number): boolean {
      if (glitchAt === null) return false;
      this.glitch((glitchAt + by + GLITCH_LINES.length) % GLITCH_LINES.length);
      return true;
    },

    /** The table-check easter egg with an explicit animation and verdict (the lines rotate for variety). */
    tableCheck(anim: TableCheckAnim, outcome: 'accept' | 'reject') {
      cancel();
      const pool = TC[outcome];
      const n = tcLine++;
      h.hud.demoTableCheck({
        anim,
        outcome,
        checkLine: TC.checking[n % TC.checking.length]!,
        verdictLine: pool[n % pool.length]!,
        guess: outcome === 'accept' ? 'futex' : 'quantum mutex',
        onDone: () => {
          if (outcome === 'reject') h.scene.rejectNudge();
        },
      });
    },
  };
}

export type Demos = ReturnType<typeof makeDemos>;
