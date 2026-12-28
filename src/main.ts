import { text } from './text';
import { installFatalHandlers, renderFatal } from './fatal';
import { BANK, VERSION } from './version';
import '@fontsource/silkscreen/400.css';
import '@fontsource/vt323/400.css';
import './style.css';
import { buildAnswerSet, growingAnswerSet, type AnswerSet, type AnswerSetSource } from './core/answers';
import { manualStore } from './game/manual';
import { enforce } from './core/enforce';
import { formatLocalDate, parseLocalDate, puzzleNumber } from './core/day';
import { layerAt, rulesFor } from './core/modes';
import { BANK_QUESTIONS, fetchQuestion, loadBankTerms, scheduledQuestions, withBankStrip } from './data/bank';
import { Game } from './game/game';
import { mountDynamicQuips } from './ui/dynamic-quips';
import { Session } from './game/session';
import { LOOK_SLOTS, looks, type LookSlot } from './looks';
import { Scene } from './render/scene';
import { prepareSingularityScore } from './render/singularity';
import { ENDLESS_SINGULARITY_DEPTH } from './core/modes';
import { DEFAULT_SETTINGS, settings, type Settings } from './settings';
import { prefs } from './prefs';
import type { LayerId, StackMode } from './core/layers';
import { ChunkLoadError } from './data/chunk-load';
import { savedRunPlan } from './game/endless-save';
import type { Dive } from './render/world3d/dive';
import { mountWorld } from './render/world3d/mount';
import { MUSIC_PICKS, type MusicPick } from './render/world3d/music';
import { requestPersistentStorage, sameShape, store, type Problem } from './storage';
import { sound } from './audio/sound';
import { startFavicon } from './ui/favicon';
import { rowsOf } from './ui/end-card';
import { Hud } from './ui/hud';
import { READ_MS } from './game/game';
import themesText from '../bank/themes.md?raw';
import { eventsOn, parseThemes } from './data/schedule';
import { setActiveEvents } from './render/v4/events';
import { loading } from './loading/screen';
import { progress } from './loading/progress';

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

/** The pools' growing sets: what one Endless run fetched is there for the next. */
const POOLS = new Map<string, AnswerSet>();

/** How long after a failed fetch of the next prompt it is tried again. */
const AGAIN_MS = 4000;

/** The white-out into Endless covers the page after this long: the world behind it is no longer drawn, and leaves the machine to the load. */
const WHITE_MS = 340;

const SETS: Record<string, AnswerSetSource> = {
  bank: {
    id: 'bank',
    label: 'Answer bank (approved categories in bank/)',
    pool: BANK_QUESTIONS,
    // A frozen per-day schedule, so approving categories never reshuffles a day already in play.
    daily: scheduledQuestions,
    load: async (qs) => {
      const terms = await loadBankTerms(qs.map((q) => q.id), (share) => progress.part('words', share * 0.95));
      const set = buildAnswerSet('bank', 'Answer bank', terms, withBankStrip(qs));
      progress.part('words', 1);
      return set;
    },
    open: () => growingAnswerSet('bank', 'Answer bank', BANK_QUESTIONS, fetchQuestion),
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

/** How long a machine keeps to still pictures before the rooms are tried again. */
const STILL_DAYS = 7;

async function boot() {
  progress.part('words', 0);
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
  window.addEventListener('pointerup', () => sound.unlock(), { once: true }); // a finger may start sound only as it lifts
  window.addEventListener('keydown', () => sound.unlock(), { once: true });

  // A new player (nothing of the game's saved in this browser) gets the intro once, over the day once it has loaded.
  // Debug links go where they point; `?intro=1` plays it there, over a fresh day.
  const debugQuery = DEBUG && location.search !== '';
  const introLink = debugQuery && new URLSearchParams(location.search).has('intro');
  const playIntro = introLink || (!debugQuery && store.usage() === 'empty');

  const hud = new Hud(mount);
  hud.isLoading = () => loading.underWay;
  // The loading screen covers the title until the first room stands (docs/loading.md); the intro has a beginning of its own.
  if (playIntro) loading.drop();
  hud.expectIntro();
  /** Let the player through once room `id` stands, or as soon as they skip. */
  const untilRoom = (id: LayerId, then: (shown: boolean) => void, rush = false) => {
    const dive = world?.dive;
    if (!dive || loading.room !== id) {
      loading.drop();
      if (dive) dive.atTop = false;
      return then(false);
    }
    loading.stands = () => dive.awayFrom(id) || dive.stills || dive.rooms.has(id);
    loading.ready({
      stands: loading.stands,
      stills: () => dive.stills,
      leave: (drawing, shown) => {
        dive.sketched(id, drawing);
        then(shown);
        if (drawing && !rush) {
          hud.notify(text('notices.loading.skipped'), 'info');
          hud.root.querySelector('.notice')!.classList.toggle('under-title', id === 'application');
        }
      },
    }, rush);
  };
  const scene = new Scene(hud.canvasEl);
  scene.collect = (entryId, layer) => manualStore.log(entryId, layer);
  // The game in play and its saves (src/game/session.ts): one per (re)start, set by startDay().
  let session!: Session;
  let game!: Game;
  // Debug deep link: ?seed=N pins v4's world seed (otherwise it is the day's puzzle number).
  const seedParam = DEBUG ? new URLSearchParams(location.search).get('seed') : null;
  const seedOverride = seedParam === null ? undefined : Number(seedParam);
  if (seedOverride !== undefined) enforce(Number.isInteger(seedOverride), `?seed must be an integer, got ${seedParam}`);
  const flushSave = () => session.flush();
  // Entering Endless from the end card teleports into the run (no title screen); set until that game is up.
  let teleport = false;
  let enteredAt = 0;
  /** How often each world has been drawn. */
  const drawn = new WeakMap<Dive, number>();
  // The `?endless=` URL param and the inspector's Stack mode name a mode by string: identity, not a rule, so compared here.
  const endlessParam = DEBUG ? new URLSearchParams(location.search).get('endless') : null;
  let endlessDebugMode: 'off' | 'endless' | 'true-endless' =
    endlessParam === 'true' ? 'true-endless' : endlessParam === '1' ? 'endless' : 'off';


  // The 3D rooms (src/render/world3d/), one world per day and stack. True Endless keeps the drawn world. A machine that could not carry them gets their still
  // pictures for a week or until the game's next version (which may be lighter), then another try. Debug: ?world=2d keeps the old drawn world, ?world=3d brings the dive viewer.
  const stillUntil = store.record('world.still', { decode: (json) => ({ game: '', ...sameShape({ until: 0 }).decode(json) }) });
  const worldParam = DEBUG ? new URLSearchParams(location.search).get('world') : null;
  let world: { day: number; mode: StackMode; rooms: string; music: string; dive: Dive } | undefined;
  // Debug deep link: ?rooms=frames (or workers) sets where the 3D rooms run, and saves it, like the menu does.
  const roomsParam = DEBUG ? new URLSearchParams(location.search).get('rooms') : null;
  if (roomsParam !== null) {
    enforce(roomsParam === 'workers' || roomsParam === 'frames', `?rooms=${roomsParam}: expected workers or frames`);
    settings.set({ rooms: roomsParam });
  }
  // Debug deep link: ?music=squeeze-daisy (MUSIC_PICKS) sets who plays the day's tune and which, and saves it, like the menu does; ?music=day ends it.
  const musicParam = DEBUG ? new URLSearchParams(location.search).get('music') : null;
  if (musicParam !== null) {
    enforce(musicParam in MUSIC_PICKS, `?music=${musicParam}: expected one of ${Object.keys(MUSIC_PICKS).join(', ')}`);
    settings.set({ music: musicParam });
  }
  const showWorld = (mode: StackMode, day: number) => {
    const { rooms, music: pick, musicRest } = settings.get();
    const music = `${pick} ${musicRest}`;
    if ((world?.day === day && world.mode === mode && world.rooms === rooms && world.music === music) || worldParam !== null) return;
    world?.dive.dispose();
    world = undefined;
    scene.backdrop = undefined;
    if (mode === 'true-endless') return;
    const saved = stillUntil.read();
    world = {
      day,
      mode,
      rooms,
      music,
      dive: mountWorld(scene, mode, day, {
        frames: rooms === 'frames',
        music: pick as MusicPick,
        rest: musicRest,
        playing: () => settings.get().mode === 'scroll' || (DEBUG && new URLSearchParams(location.search).has('depth')) || (game.phase.kind !== 'ready' && game.phase.kind !== 'done') || hud.wandering,
        stillOnly: saved.kind === 'ok' && saved.value.until > day && saved.value.game === VERSION,
        onSlow: () => stillUntil.write({ until: day + STILL_DAYS, game: VERSION }),
      }),
    };
  };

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
    let set: AnswerSet;
    if (rules.promptSource === 'day') set = await source.load(source.daily(daySeed));
    else {
      set = POOLS.get(source.id) ?? source.open();
      POOLS.set(source.id, set);
      // a saved run is restored from the answers to what it asked; one that names a prompt no longer in the pool is reported by its loader
      const inPool = new Set(set.questions.map((q) => q.id));
      const asked = (rules.persistsRun && !fresh ? savedRunPlan(store)?.asked : undefined) ?? [];
      await set.prepare(asked.filter((id) => inPool.has(id)), (share) => progress.part('words', share * 0.9));
    }
    if (gen !== restartGen) return;
    // Resume today's game after a reload, unless this is Endless, a debug mode, or an explicit debug restart.
    const depthDeepLink = DEBUG && new URLSearchParams(location.search).has('depth');
    const next = new Session(store, set, {
      puzzle: daySeed,
      mode,
      timer: s.timer,
      unlimited: s.unlimited,
      autocorrect: prefs.get().autocorrect,
      date: s.date,
      scroll: s.mode === 'scroll' || depthDeepLink,
      outside: s.outsideTier !== 'off',
      fresh,
    }, clock);
    const now = next.game.rounds[next.game.rounds.length - 1]!.question.id;
    if (!set.has(now)) {
      await set.prepare([now]);
      if (gen !== restartGen) return;
    }
    if (rules.promptSource === 'pool') progress.part('words', 1);
    session = next;
    game = session.game;
    hud.outsideTier = s.outsideTier === 'off' ? null : s.outsideTier;
    const notice = session.notice;
    // Endless is offered on the end card once the day is done (released 2026-11-27).
    const shown = session;
    hud.endless = () => ({
      ...shown.endless(),
      enter: () => {
        teleportTo('endless');
      },
      back: () => {
        endlessDebugMode = 'off';
        restart();
      },
    });
    // The menu ends a run three ways (src/ui/menu.ts); each records it (or not) through the save before moving on.
    const running = game;
    const endRun = () => {
      running.abort();
      hud.runAborted();
      shown.flush();
    };
    hud.menuRunActions = rules.promptSource === 'pool'
      ? {
          abort: () => {
            endRun();
            hud.onPhaseChange();
          },
          restart: () => {
            endRun();
            teleportTo(mode === 'true-endless' ? 'true-endless' : 'endless');
          },
          back: () => {
            endRun();
            endlessDebugMode = 'off';
            restart();
          },
        }
      : null;
    scene.setStackMode(mode);
    showWorld(mode, daySeed);
    // Everyone sees the same world on a given day: landmarks and scatter are both seeded by the puzzle (or ?seed=N).
    // An Endless run builds its own world from its run seed (a resumed run gets the same one back).
    const worldSeed = seedOverride ?? (rules.promptSource === 'pool' ? game.seed : daySeed);
    scene.setWorldSeed(worldSeed, seedOverride ?? worldSeed * 997);
    if (teleport) hud.expectIntro();
    // Only a real daily game counts toward stats: the same rule as the save (Endless and every debug mode never do).
    hud.setGame(game, formatLocalDate(date), shown.persisting
      ? () => {
          requestPersistentStorage();
          return shown.finish();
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
      if (game.tick(clock())) hud.onPhaseChange();
      const p = game.phase;
      if (world) {
        // (after a restart it is the same world, looked at from far below)
        world.dive.park();
        world.dive.atTop = true;
        drawn.delete(world.dive);
      }
      untilRoom(layerAt(game.depth, mode).id, (shown) => {
        hud.uncover(false);
        hud.teleportIn(shown);
      }, p.kind === 'reading' || p.kind === 'answering');
    }
    sound.setLayer(rules.soundLayerId ?? layerAt(game.depth, mode).id);
  };


  const restart = (fresh = false) => {
    startDay(fresh).catch(showFatal);
  };

  /** Into an Endless run, a new one or the saved one: the loading screen draws the room it stands in, if that isn't there yet. */
  const teleportTo = (mode: 'endless' | 'true-endless') => {
    endlessDebugMode = mode;
    teleport = true;
    enteredAt = performance.now();
    if (mode === 'endless') {
      const { id } = layerAt(savedRunPlan(store)?.depth ?? 0, mode);
      if (world?.mode !== mode || !world.dive.rooms.has(id)) loading.start(id, 0, 'card');
    }
    restart();
  };

  hud.bind(scene, clock);
  // All sound stops while the tab is hidden or the window unfocused, and comes back with it (fixed, no setting).
  const syncBackground = () => sound.setBackground(document.visibilityState === 'hidden' || !document.hasFocus());
  document.addEventListener('visibilitychange', syncBackground);
  window.addEventListener('blur', syncBackground);
  window.addEventListener('focus', syncBackground);
  syncBackground();
  if (introLink) endlessDebugMode = 'off';
  await startDay(introLink);
  if (introLink) hud.setScrollMode(false);
  // Saved data that couldn't be read was reset (its text kept in a quarantine slot): say so, after the day's own
  // notices, for every record whose reader doesn't say it in its own words; later ones as they happen.
  const tellStorage = (ps: readonly Problem[]) => {
    const mine = ps.filter((p) => !p.callerReports);
    if (mine.length) hud.notify(text('notices.storage.reset', { reason: mine.map((p) => p.reason).join('; ') }), 'error');
  };
  tellStorage(store.problems());
  store.onProblem((p) => tellStorage([p]));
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
  if (DEBUG && new URLSearchParams(location.search).get('world') === '3d') scene.backdrop = (await import('./debug/world3d')).mountWorld3d({ scene, game: () => game, day: puzzleNumber(new Date()), mode: endlessDebugMode === 'endless' ? 'endless' : 'daily' });
  scene.markStarted();
  if (playIntro) {
    sound.prepare(); // makes the page wait, so before the film's first picture
    // Marked as seen before it plays; where that can't be kept it doesn't play, rather than play on every visit.
    if (introLink || store.record('intro.seen', sameShape({ on: true })).write({ on: true }) === 'ok') hud.playIntro();
    else hud.dropIntro();
  } else if (game.phase.kind === 'ready' && game.mode === 'daily' && game.depth === 0 && (!DEBUG || location.search === '')) untilRoom('application', () => hud.uncover(true));
  else {
    loading.drop();
    hud.uncover(true);
  }
  if (DEBUG) Object.assign((window as unknown as { nullion: object }).nullion, { loading, progress, game: () => game, world: () => world?.dive, song: () => sound.stageNow() }); // for the recorder and scripts/perf

  // Endless has the answers to what it may ask next fetched while the round before is played.
  let looked: { game: Game; rev: number } | undefined;
  let again = Infinity;
  const fetchAhead = (wall: number) => {
    if (looked?.game === game && looked.rev === game.rev && wall < again) return;
    looked = { game, rev: game.rev };
    again = Infinity;
    const g = game;
    const need = g.upNext().map((q) => q.id).filter((id) => !g.set.has(id));
    if (!need.length) return;
    g.set.prepare(need).then(
      () => {
        if (g === game) hud.clearNotice(text('notices.endless.waiting'));
      },
      (e: unknown) => {
        if (!(e instanceof ChunkLoadError)) return showFatal(e);
        console.warn(e);
        if (g !== game) return;
        again = clock() + AGAIN_MS;
        if (!g.awaiting) return;
        // online, the page is older than the site and its files are gone: showing the error reloads it, and the run is saved
        if (navigator.onLine) showFatal(e);
        hud.notify(text('notices.endless.waiting'), 'error');
      },
    );
  };

  let soundStands = false;
  const tick = (now: number) => {
    const wall = clock();
    if (game.tick(wall)) hud.onPhaseChange();
    flushSave();
    fetchAhead(wall);
    // Behind the intro's black nothing of the world shows, so it neither draws nor hums.
    if (scene.backdrop) scene.backdrop.held = !hud.worldMayBuild;
    // behind the loading screen the old world stands still, and the new one is drawn twice (it takes its size from that), then only built
    if (world && (teleport ? now - enteredAt > WHITE_MS : loading.covers && (drawn.get(world.dive) ?? 0) >= 2)) {
      sound.setHum(null);
      if (!teleport) world.dive.unseen();
    } else if (hud.manualHidesWorld && !scene.diving) {
      scene.backdrop?.unseen(true); // its hum and music go on; a dive is let finish, for the round waits for it
    } else if (hud.worldShows) {
      scene.tick(now);
      if (world) drawn.set(world.dive, (drawn.get(world.dive) ?? 0) + 1);
    } else {
      sound.setHum(null);
      scene.backdrop?.unseen();
    }
    // It makes the page wait: behind the loading screen, and only once the first room is on its way in its worker, which this must not hold up.
    if (!soundStands && (!world || (drawn.get(world.dive) ?? 0) >= 2)) {
      soundStands = true;
      sound.prepare();
    }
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
        await game.set.prepare(game.set.questions.map((q) => q.id));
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
    (await import('./debug/void-door')).mountVoidDoor({ hud, game: () => game });
    const { mountDebugMenu } = await import('./debug/menu');
    mountDebugMenu({
      scene,
      hud,
      game: () => game,
      restart: () => restart(true),
      playIntro: () => {
        endlessDebugMode = 'off';
        startDay(true).then(() => {
          hud.setScrollMode(false);
          hud.playIntro();
        }).catch(showFatal);
      },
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
