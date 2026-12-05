import { text } from './text';
import { installFatalHandlers, renderFatal } from './fatal';
import { BANK, VERSION } from './version';
import '@fontsource/silkscreen/400.css';
import '@fontsource/vt323/400.css';
import './style.css';
import { buildAnswerSet, type AnswerSetSource } from './core/answers';
import { manualStore } from './game/manual';
import { enforce } from './core/enforce';
import { formatLocalDate, parseLocalDate, puzzleNumber } from './core/day';
import { layerAt, rulesFor } from './core/modes';
import { BANK_QUESTIONS, loadBankTerms, scheduledQuestions } from './data/bank';
import { browserStorage, canPersistDaily, clearDaily, loadDaily, saveDaily, type SaveStorage } from './game/daily-save';
import { Game } from './game/game';
import { mountDynamicQuips } from './ui/dynamic-quips';
import { finishDaily } from './game/stats';
import { canPersistRun, clearRun, hasRun, loadBest, loadRun, loadRuns, newRunSeed, savedRunSeed, saveRun } from './game/endless-save';
import { LOOK_SLOTS, looks, type LookSlot } from './looks';
import { Scene } from './render/scene';
import { ENDLESS_SINGULARITY_DEPTH, prepareSingularityScore } from './render/singularity';
import { DEFAULT_SETTINGS, settings, type Settings } from './settings';
import { prefs } from './prefs';
import { requestPersistentStorage, store } from './storage';
import { sound } from './audio/sound';
import { startFavicon } from './ui/favicon';
import { rowsOf } from './ui/end-card';
import { Hud } from './ui/hud';
import { READ_MS } from './game/game';
import themesText from '../bank/themes.md?raw';
import { eventsOn, parseThemes } from './data/schedule';
import { setActiveEvents } from './render/v4/events';

// Event days (docs/events.md): today's day observances from bank/themes.md put their props and banner in the world.
// `?event=cyber-monday` previews one (comma-separated for several; `?event=` for none) in every build: it changes no
// saved state, only what the world looks like.
{
  const param = new URLSearchParams(location.search).get('event');
  setActiveEvents(
    param !== null
      ? param.split(',').filter(Boolean)
      : eventsOn(parseThemes(themesText), new Date()).filter((e) => e.kind === 'day').map((e) => e.event),
  );
}

/**
 * Dev server and `npm run build:debug` include the 🐞 menu; `npm run build` strips it. Kept as a local constant
 * (not imported from keys.ts): the bundler only drops the dynamic import of ./debug/menu when it sees the literal.
 */
const DEBUG = import.meta.env.DEV || import.meta.env.VITE_DEBUG === '1';

const SETS: Record<string, AnswerSetSource> = {
  bank: {
    id: 'bank',
    label: 'Answer bank (approved categories in bank/)',
    pool: BANK_QUESTIONS,
    // A frozen per-day schedule, so approving categories never reshuffles a day already in play.
    daily: scheduledQuestions,
    load: async (qs) => buildAnswerSet('bank', 'Answer bank', await loadBankTerms(qs.map((q) => q.id)), qs),
  },
};

installFatalHandlers();

function showFatal(err: unknown): never {
  renderFatal(err);
  throw err;
}

function activeSettings(): Settings {
  return DEBUG ? settings.get() : DEFAULT_SETTINGS;
}

/**
 * The game clock. Wall-clock time, so a round's deadline keeps running while the page is closed, reloaded or
 * hidden (performance.now() would restart or pause). Injected into the pure game logic; never read from src/game.
 */
const clock = () => Date.now();

async function boot() {
  const mount = document.getElementById('app');
  enforce(mount, '#app missing');
  // Canvas text needs the pixel font loaded before the first frame, or it falls back silently.
  await Promise.all([document.fonts.load('8px Silkscreen'), document.fonts.load('20px VT323')]);
  startFavicon();
  sound.setMode(prefs.get().sound);
  sound.setVolume(prefs.get().volume);
  prefs.subscribe((p) => {
    sound.setMode(p.sound);
    sound.setVolume(p.volume);
  });
  // `nullion.version` in the browser console says which build is running (quote it in bug reports).
  (window as unknown as { nullion: { version: string; bank: typeof BANK } }).nullion = { version: VERSION, bank: BANK };
  window.addEventListener('pointerdown', () => sound.unlock(), { once: true });
  window.addEventListener('keydown', () => sound.unlock(), { once: true });

  const hud = new Hud(mount);
  const scene = new Scene(hud.canvasEl);
  let game!: Game;
  // Debug deep link: ?seed=N pins v4's world seed (otherwise it is the day's puzzle number).
  const seedParam = DEBUG ? new URLSearchParams(location.search).get('seed') : null;
  const seedOverride = seedParam === null ? undefined : Number(seedParam);
  if (seedOverride !== undefined) enforce(Number.isInteger(seedOverride), `?seed must be an integer, got ${seedParam}`);
  // The daily save: set per game by startDay(). Null whenever this game must not touch it.
  const storage = browserStorage();
  let persistTo: SaveStorage | null = null;
  let persisting = false;
  let savedRev = 0;
  // The Endless run save (src/game/endless-save.ts): on for a real Endless run, which also keeps a personal best.
  let persistingRun = false;
  let newBest = false;
  const flushSave = () => {
    if (game.rev === savedRev) return;
    if (persisting) saveDaily(persistTo, game);
    if (persistingRun && saveRun(storage, game, clock())) newBest = true;
    savedRev = game.rev;
  };
  // Entering Endless from the end card teleports into the run (no title screen); set until that game is up.
  let teleport = false;
  // The `?endless=` URL param and the inspector's Stack mode name a mode by string: identity, not a rule, so compared here.
  const endlessParam = DEBUG ? new URLSearchParams(location.search).get('endless') : null;
  let endlessDebugMode: 'off' | 'endless' | 'true-endless' =
    endlessParam === 'true' ? 'true-endless' : endlessParam === '1' ? 'endless' : 'off';


  // Restarts load their categories asynchronously; a newer restart supersedes an older one still loading.
  let restartGen = 0;
  const startDay = async (fresh = false) => {
    const gen = ++restartGen;
    // A saved debug setting can name a set that no longer exists (the hand-written sample, deleted 2026-11-27): reset
    // it to the bank, and say so, rather than quietly playing something else. Carry on with the bank rather than
    // returning: on the first start the settings subscriber that would restart isn't attached yet, and returning left
    // no game for the first frame to tick.
    if (!(activeSettings().answerSet in SETS)) {
      const gone = activeSettings().answerSet;
      settings.set({ answerSet: 'bank' });
      hud.notify(`Debug: the answer set "${gone}" no longer exists; switched to the bank.`, 'info');
    }
    const s = activeSettings();
    const source = SETS[s.answerSet]!;
    const date = s.date ? parseLocalDate(s.date) : new Date();
    const daySeed = puzzleNumber(date);
    const mode = endlessDebugMode === 'off' ? 'daily' : endlessDebugMode;
    // Load only what this game asks: the day's prompts, or the whole pool for Endless.
    const rules = rulesFor(mode);
    const questions = rules.promptSource === 'day' ? source.daily(daySeed) : source.pool;
    const set = await source.load(questions);
    if (gen !== restartGen) return;
    // Resume today's game after a reload, unless this is Endless, a debug mode, or an explicit debug restart.
    const depthDeepLink = DEBUG && new URLSearchParams(location.search).has('depth');
    persistingRun = canPersistRun({ mode, unlimited: s.unlimited, timer: s.timer, scroll: s.mode === 'scroll' || depthDeepLink, outside: s.outsideTier !== 'off' });
    newBest = false;
    if (persistingRun && fresh) clearRun(storage);
    game = new Game(set, daySeed, {
      timer: s.timer,
      unlimited: s.unlimited,
      autocorrect: prefs.get().autocorrect,
      mode,
      // Each Endless run draws its own prompt order; a saved run brings its seed back.
      ...(rules.promptSource === 'pool' ? { seed: (persistingRun ? savedRunSeed(storage) : null) ?? newRunSeed() } : {}),
    });
    persisting = canPersistDaily({ mode, unlimited: s.unlimited, timer: s.timer, date: s.date, scroll: s.mode === 'scroll' || depthDeepLink, outside: s.outsideTier !== 'off' });
    hud.outsideTier = s.outsideTier === 'off' ? null : s.outsideTier;
    persistTo = persisting ? storage : null;
    if (fresh) clearDaily(storage, daySeed);
    let notice: { text: string; kind: 'info' | 'error' } | undefined;
    if (persisting && !fresh) {
      const res = loadDaily(persistTo, game);
      if (res.kind === 'invalid') notice = { text: text('notices.daily.invalid', { reason: res.reason }), kind: 'error' };
      else if (res.kind === 'resumed' && game.phase.kind !== 'done')
        notice = { text: text('notices.daily.resumed'), kind: 'info' };
    }
    if (persistingRun) {
      const res = loadRun(storage, game);
      if (res.kind === 'invalid') notice = { text: text('notices.endless.invalid', { reason: res.reason }), kind: 'error' };
      else if (res.kind === 'resumed') notice = { text: text('notices.endless.resumed'), kind: 'info' };
      const best = loadBest(storage);
      if (best.kind === 'invalid') notice = { text: text('notices.endless.invalid', { reason: best.reason }), kind: 'error' };
      const runs = loadRuns(storage);
      if (runs.kind === 'invalid') notice = { text: text('notices.endless.invalid', { reason: runs.reason }), kind: 'error' };
    }
    // Endless is offered on the end card once the day is done (released 2026-11-27).
    hud.endless = () => {
      const best = loadBest(storage);
      return {
        resume: hasRun(storage),
        best: best.kind === 'best' ? { depth: best.best.depth, isNew: newBest } : null,
        enter: () => {
          endlessDebugMode = 'endless';
          teleport = true;
          restart();
        },
        back: () => {
          endlessDebugMode = 'off';
          restart();
        },
      };
    };
    savedRev = game.rev;
    scene.setStackMode(mode);
    // Everyone sees the same world on a given day: landmarks and scatter are both seeded by the puzzle (or ?seed=N).
    // An Endless run builds its own world from its run seed (a resumed run gets the same one back).
    const worldSeed = seedOverride ?? (rules.promptSource === 'pool' ? game.seed : daySeed);
    scene.setWorldSeed(worldSeed, seedOverride ?? worldSeed * 997);
    // Only a real daily game counts toward stats: the same rule as the save (Endless and every debug mode never do).
    const counted = game;
    hud.setGame(game, formatLocalDate(date), persisting
      ? () => {
          requestPersistentStorage();
          return finishDaily(storage, counted);
        }
      : undefined);
    hud.setScrollMode(s.mode === 'scroll' || rules.forcesScrollMode);
    if (notice) hud.notify(notice.text, notice.kind);
    // Field Manual stamps record the day and the prompt being answered; a save it couldn't read is reported once.
    const stampGame = game;
    manualStore.setContext(() => {
      const ph = stampGame.phase;
      const round = 'round' in ph ? stampGame.rounds[ph.round] : undefined;
      return { puzzle: daySeed, ...(round ? { prompt: round.question.prompt } : {}) };
    });
    const manualNotice = manualStore.takeLoadNotice();
    if (manualNotice) hud.notify(manualNotice, 'error');
    scene.setTarget(game.depth, true);
    if (teleport) {
      teleport = false;
      hud.teleportIn();
    }
    sound.setPuzzleSeed(daySeed);
    sound.setLayer(rules.soundLayerId ?? layerAt(game.depth, mode).id);
  };


  const restart = (fresh = false) => {
    startDay(fresh).catch(showFatal);
  };

  hud.bind(scene, clock);
  // All sound stops while the tab is hidden or the window unfocused, and comes back with it (fixed, no setting).
  const syncBackground = () => sound.setBackground(document.visibilityState === 'hidden' || !document.hasFocus());
  document.addEventListener('visibilitychange', syncBackground);
  window.addEventListener('blur', syncBackground);
  window.addEventListener('focus', syncBackground);
  syncBackground();
  await startDay();
  // A saved setting that couldn't be read was reset to its default (its text kept in a quarantine slot): say so once,
  // after the day's own notices.
  const liveProblems = store.problems().filter((p) => p.live);
  if (liveProblems.length) hud.notify(text('notices.settings.reset', { reason: liveProblems.map((p) => p.reason).join('; ') }), 'error');
  // Only now is there a game: these read it, and the first startDay() awaits the bank load (hiding the tab during it
  // used to throw). A pref change made while it loaded is already in the game, which reads prefs when it starts.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushSave();
  });
  window.addEventListener('pagehide', flushSave);
  // A preference change applies to the game in progress; it never restarts the day.
  prefs.subscribe((p) => {
    game.opts.autocorrect = p.autocorrect;
  });
  const quips = mountDynamicQuips({ hud, game: () => game });

  // Debug deep link: ?depth=N opens scroll-only mode parked at that depth (not persisted).
  const depthParam = DEBUG ? new URLSearchParams(location.search).get('depth') : null;
  if (depthParam !== null) {
    const d = Number(depthParam);
    enforce(Number.isFinite(d) && d >= 0, `?depth must be a non-negative number, got ${depthParam}`);
    hud.setScrollMode(true);
    scene.setTarget(d, true);
  }
  // Debug deep link: ?look.<slot>=<value> sets a look (and saves it, like the menu does), e.g. ?look.rain=hex.
  if (DEBUG) {
    for (const [k, v] of new URLSearchParams(location.search)) {
      if (!k.startsWith('look.')) continue;
      const slot = k.slice(5);
      enforce(slot in LOOK_SLOTS, `?${k}: no look slot '${slot}'`);
      const opts = LOOK_SLOTS[slot as LookSlot].options;
      enforce(v in opts, `?${k}=${v}: expected one of ${Object.keys(opts).join(', ')}`);
      looks.set({ [slot]: v } as never);
    }
  }
  // Debug: ?perf=1 measures the scene's frame time and prints it into the page title (read by headless runs).
  if (DEBUG && new URLSearchParams(location.search).has('perf')) (await import('./debug/perf')).measureFrames(scene);
  scene.markStarted();

  const tick = (now: number) => {
    const wall = clock();
    if (game.tick(wall)) hud.onPhaseChange();
    flushSave();
    scene.tick(now);
    hud.update(now, scene.displayDepth, wall);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  if (DEBUG) {
    let triggeringSingularity = false;
    const triggerSingularity = async (opts: { onCardRendered?: () => void } = {}) => {
      if (triggeringSingularity) return;
      triggeringSingularity = true;
      try {
        // The demo skips the run that would have rendered the score's bed in the background: start it now (it renders
        // in about a second, during the dive; if it is still going when the hole wakes, it joins late, in time).
        prepareSingularityScore();
        endlessDebugMode = 'endless';
        teleport = false;
        await startDay(true);
        // The finale's run is a played run: arriving from scroll-only mode (or with the scroll setting on), the wheel
        // must not move the camera while it plays.
        hud.setScrollMode(false);
        // Procedurally fill the Endless run quickly with real bank answers up to the Landauer circle center.
        const maxSteps = 180;
        let simNow = clock() - maxSteps * (READ_MS + 1);
        game.start(simNow);
        let guard = 0;
        while (game.depth < ENDLESS_SINGULARITY_DEPTH && guard < maxSteps) {
          guard++;
          simNow += READ_MS + 1;
          game.tick(simNow);
          const cur = game.current();
          if (!cur) break;
          const entries = game.set.entries(cur.question.id);
          if (!entries.length) break;
          const pick = entries[Math.floor(Math.random() * entries.length)]!;
          const res = game.submit(pick.name, simNow);
          if (res.kind !== 'accepted') break;
          if (game.depth >= ENDLESS_SINGULARITY_DEPTH) break;
          game.advance(simNow);
        }
        const displayDepth = Math.max(game.depth, ENDLESS_SINGULARITY_DEPTH);
        // Jump just above the Landauer Limit boundary, then dive smoothly into the exact center of the Landauer circle!
        const approachDepth = Math.max(0, ENDLESS_SINGULARITY_DEPTH - 108);
        const runGame = game;
        scene.setTarget(approachDepth, true);
        scene.diveTo(ENDLESS_SINGULARITY_DEPTH, 'bitflip', 13, false, () => {
          if (game !== runGame) return;
          hud.playSingularity(rowsOf(runGame), displayDepth, runGame.puzzle, opts.onCardRendered);
        });
        hud.update(performance.now(), approachDepth, clock());
      } finally {
        triggeringSingularity = false;
      }
    };
    settings.subscribe(() => restart());
    const { mountDebugMenu } = await import('./debug/menu');
    mountDebugMenu({
      scene,
      hud,
      game: () => game,
      restart: () => restart(true),
      stackMode: () => endlessDebugMode,
      setStackMode: (m) => {
        endlessDebugMode = m;
        restart();
      },
      triggerSingularity,
      sets: SETS,
      quips,
    });
  }
}

boot().catch(showFatal);
