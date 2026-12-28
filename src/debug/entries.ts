import { playEarnedDemo } from './achievement-placeholders';
import { LAYERS, MAX_DEPTH } from '../core/layers';
import { layerAt } from '../core/modes';
import { TIERS, TIER_IDS, type TierId } from '../core/tiers';
import { manualStore } from '../game/manual';
import { LOOK_SLOTS, looks, type LookSlot } from '../looks';
import { DEFAULT_SETTINGS, settings, type Settings } from '../settings';
import { MUSIC_PICKS } from '../render/world3d/music';
import { FORM_IDS, FORM_NAMES, type FormId } from '../ui/forms';
import { BANK_LABEL, VERSION_LABEL } from '../version';
import { FINISHES, GLITCH_LINES, TABLE_CHECK_ANIMS, type Demos, type FinishHow } from './demos';
import type { DebugHooks, StackChoice } from './menu';
import { playerMode } from './player-mode';
import { landInVoid } from './void-door';
import { voidEntered } from './void-entered';
import { scrollFinale } from './scroll-finale';
import { quipPanel } from './quip-panel';
import type { Entry } from './registry';

/** What the entries need from the inspector itself (closing it before a full-screen demo, copying text). */
export interface InspectorUi {
  close(): void;
  copy(text: string, what: string): void;
  /** Open the prompt desk (desk.ts). */
  openDesk(): void;
}

const STACK_CHOICES: Record<StackChoice, string> = { off: 'Daily', endless: 'Endless', 'true-endless': 'True Endless' };

/** One setting from `settings.ts`. Every setting change restarts the day (`settings.subscribe` in main.ts), so all are ↻. */
function setting<K extends keyof Settings>(key: K): { get(): Settings[K]; set(v: Settings[K]): void; default: Settings[K]; restarts: true } {
  return { get: () => settings.get()[key], set: (v) => settings.set({ [key]: v } as Partial<Settings>), default: DEFAULT_SETTINGS[key], restarts: true };
}

/** A writing line without its markup (`{gl:shown|alt}` → `shown`, `{sq}` → ``), for a picker label. */
const plain = (line: string) => line.replace(/\{[a-z]+:([^|}]*)[^}]*\}/g, '$1').replace(/\{[a-z]+\}/g, '');
const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

const opts = <T extends string>(ids: readonly T[], label: (id: T) => string) => Object.fromEntries(ids.map((id) => [id, label(id)])) as Record<T, string>;

/**
 * The Singularity finale as the Events button plays it: a simulated Endless run of real bank answers down to the
 * Landauer hole, in player mode (no debug UI until the end card has finished rendering). Also what scrolling to the
 * end of Endless plays (`scroll-finale.ts`).
 */
export function playFinale(h: DebugHooks, demos: Demos, ui: InspectorUi): void {
  ui.close();
  demos.cancel();
  const done = playerMode.enter();
  h.triggerSingularity({ onCardRendered: done }).catch((err: unknown) => {
    done();
    throw err;
  });
}

/** A one-line summary of where the game is: the inspector's status line. */
export function statusLine(h: DebugHooks): string {
  const g = h.game();
  const p = g.phase;
  const where = 'round' in p ? `R${p.round + 1} ${p.kind}` : p.kind;
  const depth = Math.round(h.scene.displayDepth * 2) / 2;
  const hearts = g.rules.hearts ? ` · ${g.hearts}♥` : '';
  return `${STACK_CHOICES[h.stackMode()]} · ${where} · ${depth}f · ${layerAt(depth, g.mode).name}${hearts} · seed ${h.scene.seed}${h.scene.backdrop?.health ? ` · ${h.scene.backdrop.health}` : ''}`;
}

/**
 * The current state as a link, using the deep links main.ts already understands (`?endless`, `?seed`, `?look.*`,
 * `?depth`). Settings other than the stack mode don't travel yet: `untravelled` names them so the copy can say so.
 */
export function stateLink(h: DebugHooks): { url: string; untravelled: string[] } {
  const q = new URLSearchParams();
  const stack = h.stackMode();
  if (stack !== 'off') q.set('endless', stack === 'true-endless' ? 'true' : '1');
  q.set('seed', String(h.scene.seed));
  const lk = looks.get();
  for (const slot of Object.keys(LOOK_SLOTS) as LookSlot[]) if (lk[slot] !== LOOK_SLOTS[slot].default) q.set(`look.${slot}`, String(lk[slot]));
  const s = settings.get();
  if (s.mode === 'scroll') q.set('depth', String(Math.round(h.scene.displayDepth)));
  const untravelled = (Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[]).filter((k) => k !== 'mode' && s[k] !== DEFAULT_SETTINGS[k]);
  return { url: `${location.origin}${location.pathname}?${q}`, untravelled };
}

export function debugEntries(h: DebugHooks, demos: Demos, ui: InspectorUi): Entry[] {
  const quips = quipPanel(h.quips, h);
  const tierOpts = opts(TIER_IDS, (t) => `${TIERS[t].name} (+${TIERS[t].frames})`);

  const run: Entry[] = [
    { id: 'run.stack', group: 'Run', label: 'Stack mode', kind: 'select', keywords: 'endless true daily hearts', options: STACK_CHOICES, get: h.stackMode, set: (v) => h.setStackMode(v as StackChoice), default: 'off', restarts: true },
    { id: 'run.mode', group: 'Run', label: 'Answers', kind: 'select', keywords: 'scroll only browse play', options: { play: 'Play', scroll: 'Scroll only (no answers)' }, ...setting('mode') } as Entry,
    { id: 'run.date', group: 'Run', label: 'Date', kind: 'date', keywords: 'day puzzle override', ...setting('date') },
    { id: 'run.timer', group: 'Run', label: 'Watchdog timer', kind: 'toggle', keywords: 'clock countdown', ...setting('timer') },
    { id: 'run.unlimited', group: 'Run', label: 'Unlimited answers', kind: 'toggle', keywords: 'keep answering', ...setting('unlimited') },
    {
      id: 'run.outside',
      group: 'Run',
      label: 'Outside answers (Wikipedia)',
      kind: 'select',
      keywords: 'wiki unverified',
      options: { off: 'Off', 'off-by-one': 'Accept at Off-by-one (1)', race: 'Accept at Race condition (5)', heisenbug: 'Accept at Heisenbug (8)' },
      ...setting('outsideTier'),
    } as Entry,
    { id: 'run.set', group: 'Run', label: 'Answer set', kind: 'select', keywords: 'bank', options: Object.fromEntries(Object.values(h.sets).map((s) => [s.id, s.label])), ...setting('answerSet') },
    { id: 'run.restart', group: 'Run', label: 'Restart day', kind: 'action', keywords: 'reset fresh', run: () => h.restart() },
    { id: 'run.next', group: 'Run', label: 'Next round', kind: 'action', keywords: 'skip advance', run: () => h.game().advance(Date.now()) },
    {
      id: 'run.tutorial',
      group: 'Run',
      label: 'How-to-play tutorial',
      kind: 'action',
      keywords: 'help onboarding walkthrough',
      run: () => {
        ui.close();
        demos.cancel();
        void h.hud.startTutorial(h.game().phase.kind === 'ready');
      },
    },
  ];

  run.push({
    id: 'run.intro',
    group: 'Run',
    label: 'First-run intro',
    kind: 'action',
    keywords: 'onboarding opening film new player ready',
    run: () => {
      ui.close();
      demos.cancel();
      h.playIntro();
    },
  });

  const world: Entry[] = [
    {
      id: 'world.rooms',
      group: 'World',
      label: '3D rooms run in',
      kind: 'select',
      keywords: 'worker thread lag stutter performance frame iframe',
      options: { workers: 'Workers', frames: 'Frames (the old way)' },
      ...setting('rooms'),
    } as Entry,
    {
      id: 'world.music',
      group: 'World',
      label: "Who plays the day's tune",
      kind: 'select',
      keywords: 'music musician critter squeezebox barrel organ daisy idle song',
      options: MUSIC_PICKS,
      ...setting('music'),
    } as Entry,
    {
      id: 'world.music-rest',
      group: 'World',
      label: 'Rest between its phrases (s)',
      kind: 'range',
      keywords: 'music tune silence pause',
      min: 7,
      max: 60,
      step: 1,
      ...setting('musicRest'),
    } as Entry,
    {
      id: 'world.depth',
      group: 'World',
      label: 'Depth (frames)',
      kind: 'range',
      keywords: 'scroll jump',
      min: 0,
      max: MAX_DEPTH + 4,
      step: 0.5,
      get: () => Math.round(h.scene.displayDepth * 2) / 2,
      set: (v) => h.scene.setTarget(v),
    },
    {
      id: 'world.layer',
      group: 'World',
      label: 'Jump to layer',
      kind: 'action',
      keywords: LAYERS.map((l) => l.name).join(' '),
      args: [{ label: 'layer', options: Object.fromEntries(LAYERS.map((l) => [l.id, l.name])) }],
      run: ([id]) => h.scene.setTarget(LAYERS.find((l) => l.id === id)!.from + 0.5),
    },
    {
      id: 'world.reroll',
      group: 'World',
      label: 'Reroll world seed',
      kind: 'action',
      keywords: 'random dice v4 placement',
      run: () => {
        const seed = demos.reroll();
        h.hud.notify(`World seed ${seed}: reload with ?seed=${seed} to keep it`, 'info');
      },
    },
    {
      id: 'world.form',
      group: 'World',
      label: 'Console form',
      kind: 'select',
      keywords: 'idiom preview prompt console',
      options: { auto: 'Follow the layer', ...opts(FORM_IDS, (f) => FORM_NAMES[f]) },
      get: () => h.hud.formOverride ?? 'auto',
      set: (v) => demos.setForm(v as FormId | 'auto'),
      default: 'auto',
    },
    {
      id: 'world.manual',
      group: 'World',
      label: 'Open Card Catalog',
      kind: 'action',
      keywords: 'book drawers cabinet critters entries',
      run: () => {
        ui.close();
        h.hud.openManual();
      },
    },
    {
      id: 'world.unlock',
      group: 'World',
      label: 'Card Catalog: unlock all',
      kind: 'toggle',
      keywords: 'book entries discoveries',
      get: () => manualStore.isDebugUnlocked,
      set: (v) => manualStore.setDebugUnlockAll(v),
      default: false,
    },
  ];

  const lookEntries: Entry[] = (Object.keys(LOOK_SLOTS) as LookSlot[]).map((slot) => {
    const def = LOOK_SLOTS[slot];
    return {
      id: `looks.${slot}`,
      group: 'Looks',
      label: def.label,
      kind: 'select',
      keywords: `look ${slot}`,
      options: def.options as Record<string, string>,
      get: () => String(looks.get()[slot]),
      set: (v: string) => looks.set({ [slot]: v } as never),
      default: def.default,
    };
  });
  lookEntries.push({
    id: 'looks.reset',
    group: 'Looks',
    label: 'Reset all looks',
    kind: 'action',
    keywords: 'default',
    run: () => looks.set(Object.fromEntries(Object.entries(LOOK_SLOTS).map(([k, v]) => [k, v.default])) as never),
  });

  const events: Entry[] = [
    {
      id: 'events.tier',
      group: 'Events',
      label: 'Dive and reveal',
      kind: 'action',
      keywords: 'tier reaction answer bitflip heisenbug race leak npe womm',
      args: [{ label: 'tier', options: tierOpts }],
      run: ([t]) => demos.tier(t as TierId),
    },
    {
      id: 'events.achievement',
      group: 'Events',
      label: 'Achievement earned',
      kind: 'action',
      keywords: 'achievement unlock toast plate flight',
      args: [{ label: 'which', options: { ...tierOpts, five: 'Five at once' } }],
      run: ([which]) => {
        ui.close();
        void playEarnedDemo(which === 'five' ? 'five' : (which as TierId));
      },
    },
    { id: 'events.timer', group: 'Events', label: 'Watchdog countdown (7 s)', kind: 'action', keywords: 'timer low time alarm', run: () => demos.timer() },
    { id: 'events.bark', group: 'Events', label: 'Watchdog bark (timeout)', kind: 'action', keywords: 'timer timeout', run: () => demos.bark() },
    {
      id: 'events.tableCheck',
      group: 'Events',
      label: 'Table check',
      kind: 'action',
      keywords: 'easter egg verdict squint ledger wiretap',
      args: [
        { label: 'animation', options: opts(TABLE_CHECK_ANIMS, (a) => a) },
        { label: 'verdict', options: { accept: 'accept', reject: 'reject' } },
      ],
      run: ([anim, outcome]) => demos.tableCheck(anim as (typeof TABLE_CHECK_ANIMS)[number], outcome as 'accept' | 'reject'),
    },
    {
      id: 'events.glitch',
      group: 'Events',
      label: 'Glitch text line',
      kind: 'action',
      keywords: 'writing glitch.md heisenbug',
      args: [{ label: 'line', options: Object.fromEntries(GLITCH_LINES.map((l, i) => [String(i), `${i + 1} · ${clip(plain(l), 28)}`])) }],
      run: ([i]) => demos.glitch(Number(i)),
    },
    { id: 'events.sink', group: 'Events', label: 'Perfect-day sink (7 × 13)', kind: 'action', keywords: 'dive boundaries ring −3', run: () => demos.sink() },
    { id: 'events.sampleDay', group: 'Events', label: 'Play a sample day', kind: 'action', keywords: 'demo replay seven answers', run: () => demos.sampleDay() },
    {
      id: 'events.finishRun',
      group: 'Events',
      label: 'Finish this run',
      kind: 'action',
      keywords: 'end day over house way back stack',
      args: [{ label: 'how', options: Object.fromEntries(Object.entries(FINISHES).map(([k, f]) => [k, f.label])) }],
      run: ([how]) => void demos.finishRun(how as FinishHow),
    },
    { id: 'events.endCard', group: 'Events', label: 'Show the end card', kind: 'action', keywords: 'result backtrace stats share endcard', run: () => demos.endCard() },
    {
      id: 'events.singularity',
      group: 'Events',
      label: 'Singularity finale',
      kind: 'action',
      keywords: 'landauer limit endless black hole',
      run: () => playFinale(h, demos, ui),
    },
    {
      id: 'events.scrollFinale',
      group: 'Events',
      label: 'Scrolling to the end of Endless plays the finale',
      kind: 'toggle',
      keywords: 'singularity landauer limit scroll-only bottom black hole',
      get: () => scrollFinale.isOn(),
      set: (v) => scrollFinale.set(v),
      default: true,
    },
    {
      id: 'events.voidEntered',
      group: 'Events',
      label: 'Been through the Void (fast-travel hole in Endless)',
      kind: 'toggle',
      keywords: 'nulland void door here goes nothing fast travel black hole unlock',
      get: () => voidEntered.isOn(),
      set: (v) => voidEntered.set(v),
      default: false,
    },
    {
      id: 'events.landInVoid',
      group: 'Events',
      label: 'Land in the Void (its menu, without the door)',
      kind: 'action',
      keywords: 'nulland void menu lantern landing summon landauer',
      run: () => void landInVoid(),
    },
    {
      id: 'events.playerMode',
      group: 'Events',
      label: 'Finale in player mode (hide debug UI)',
      kind: 'toggle',
      keywords: 'singularity hide inspector clean capture record',
      get: () => playerMode.isOn(),
      set: (v) => playerMode.set(v),
      default: true,
    },
  ];

  const quipEntries: Entry[] = [
    { id: 'quips.on', group: 'Quips', label: 'Dynamic quips', kind: 'toggle', keywords: 'reveal engine', get: () => h.quips.isEnabled(), set: (v) => h.quips.setEnabled(v), default: true },
    { id: 'quips.reset', group: 'Quips', label: 'Reset quip memory', kind: 'action', keywords: 'clear history', run: () => h.quips.reset() },
    { id: 'quips.copy', group: 'Quips', label: 'Copy quip report', kind: 'action', keywords: 'clipboard telemetry markdown', run: () => ui.copy(quips.report(), 'Quip report') },
    { id: 'quips.inspector', group: 'Quips', label: 'Last decision', kind: 'panel', keywords: 'inspector candidates lottery dimensions telemetry', render: quips.render },
  ];

  const rejected = () => {
    const g = h.game();
    return g.rounds.flatMap((r) => r.rejected.map((guess) => ({ question: r.question.id, guess })));
  };
  const data: Entry[] = [
    {
      id: 'data.desk',
      group: 'Data',
      label: 'Prompt desk: any prompt, no clock',
      kind: 'action',
      keywords: 'desk lookup answer test check prompt random score tier inbox',
      run: () => ui.openDesk(),
    },
    {
      id: 'data.link',
      group: 'Data',
      label: 'Copy state as link',
      kind: 'action',
      keywords: 'url share deep link phone',
      run: () => {
        const { url, untravelled } = stateLink(h);
        ui.copy(url, untravelled.length ? `Link (not carried: ${untravelled.join(', ')})` : 'Link');
      },
    },
    {
      id: 'data.rejected',
      group: 'Data',
      label: 'Rejected guesses (this day)',
      kind: 'readout',
      keywords: 'misses log json',
      text: () => rejected().map((x) => `${x.question}: ${x.guess}`).join('\n') || 'None yet.',
      copy: () => JSON.stringify(rejected(), null, 2),
    },
    {
      id: 'data.answers',
      group: 'Data',
      label: 'Answers for the current prompt',
      kind: 'readout',
      keywords: 'bank list tiers cheat',
      text: () => {
        const g = h.game();
        const cur = g.current();
        if (!cur) return 'No round in progress.';
        const es = [...g.set.entries(cur.question.id)].sort((a, b) => TIERS[a.tier].frames - TIERS[b.tier].frames);
        return `${cur.question.prompt} (${es.length})\n${es.map((e) => `${e.name} · ${TIERS[e.tier].name}`).join('\n')}`;
      },
    },
    { id: 'data.version', group: 'Data', label: 'Build', kind: 'readout', keywords: 'version', text: () => `${VERSION_LABEL} · ${BANK_LABEL}` },
  ];

  return [...run, ...world, ...lookEntries, ...events, ...quipEntries, ...data];
}

/** Pinned on first run, until you change your pins. */
export const DEFAULT_PINS = ['events.tier', 'run.restart', 'run.timer'] as const;
