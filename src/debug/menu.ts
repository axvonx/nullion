import type { AnswerSetSource } from '#src/core/answers';
import type { Game } from '#src/game/game';
import type { DynamicQuipsController } from '#src/ui/dynamic-quips';
import { looks } from '#src/looks';
import type { Scene } from '#src/render/scene';
import type { Hud } from '#src/ui/hud';
import { settings } from '#src/settings';
import { puzzleNumber } from '#src/core/day';
import { store } from '#src/storage';
import { loadBest, loadRuns } from '#src/game/endless-save';
import { loadOpened, saveOpened } from '#src/game/achievements';
import { catalogStore } from '#src/game/catalog';
import { placeholderViews } from './achievement-placeholders';
import { playEarned } from '#src/ui/player/achievement-earned';
import { readStats } from '#src/game/stats';
import { DEFAULT_BRACKET, mountPlayerIcon, type Cosmetics } from '#src/ui/player/player-icon';
import { PlayerMenu, type DataSource, type PlayerProfile } from '#src/ui/player/player-menu';
import { openSampleAchievements, sampleExtras, sampleProfile } from './player-sample';
import { enforce } from '#src/core/enforce';
import { TIERS, type TierId } from '#src/core/tiers';
import { FINISHES, makeDemos, type FinishHow } from './demos';
import { DEFAULT_PINS, debugEntries, playFinale, statusLine } from './entries';
import { scrollFinale } from './scroll-finale';
import { mountInspector } from './inspector';
import { mountDesk, type DeskView } from './desk';
import { Registry } from './registry';
import { paceMeter } from './pace-meter';

/** The stack mode the debug build is playing: identity strings, as `?endless=` names them (see main.ts). */
export type StackChoice = 'off' | 'endless';

export interface DebugHooks {
  scene: Scene;
  hud: Hud;
  game(): Game;
  restart(): void;
  /** Restart the day and play the first-run intro over it. */
  playIntro(): void;
  stackMode(): StackChoice;
  /** Switch Daily / Endless; restarts. */
  setStackMode(m: StackChoice): void;
  /** Play the Endless finale; `onCardRendered` runs once the end card has finished its entrance. */
  triggerSingularity(opts?: { onCardRendered?: () => void }): Promise<void>;
  sets: Record<string, AnswerSetSource>;
  quips: DynamicQuipsController;
}

/**
 * Debug build only. Every control lives in the registry (`entries.ts`); the inspector (`inspector.ts`) shows it.
 * Shortcuts: ` opens and closes it, / searches, ← / → step the glitch demo while its reveal is open.
 */
export function mountDebugMenu(h: DebugHooks) {
  mountPlayerMenu(h);

  const demos = makeDemos(h);
  const reg = new Registry();
  // The prompt desk judges with the answer set play uses (Run → Answer set), mounted the first time it opens.
  let desk: { view: DeskView; set: string } | undefined;
  const ui = {
    close: () => inspector.close(),
    copy: (text: string, what: string) => copy(h, text, what),
    openDesk: () => {
      const id = settings.get().answerSet;
      const source = h.sets[id];
      enforce(source, `debug: no answer set ${id}`);
      if (desk?.set !== id) {
        desk?.view.close();
        desk = { view: mountDesk(source, ui.copy), set: id };
      }
      desk.view.open();
    },
  };
  reg.add(...debugEntries(h, demos, ui)).seal(DEFAULT_PINS);
  const inspector = mountInspector(reg, { status: () => statusLine(h), copy: ui.copy, footer: 'data.desk' });

  paceMeter.watch(h.scene);

  // Scrolling to the bottom of Endless in scroll-only mode plays the finale (toggle in Events; scroll-finale.ts).
  scrollFinale.watch({
    depth: () => h.scene.displayDepth,
    active: () => h.hud.isScrollMode && h.game().mode === 'endless',
    play: () => playFinale(h, demos, ui),
  });

  // Anything that changes a control's value outside the inspector (a restart, the game, another tab) refreshes it.
  settings.subscribe(() => reg.changed());
  looks.subscribe(() => reg.changed());
  h.quips.subscribe(() => reg.changed());

  window.addEventListener('keydown', (ev) => {
    if (ev.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
    const by = ev.key === 'ArrowRight' || ev.key === 'ArrowDown' ? 1 : ev.key === 'ArrowLeft' || ev.key === 'ArrowUp' ? -1 : 0;
    if (by && demos.stepGlitch(by)) ev.preventDefault();
  });

  // `?endcard=1` goes straight to the sample day's end card (for looking at it without the three-minute demo),
  // after the first frame has picked a console form and the day's categories have loaded.
  if (new URLSearchParams(location.search).has('endcard')) window.setTimeout(() => demos.endCard(), 800);
  // `?finish=usual` (or shallow, perfect) really ends the run that is up, with real answers.
  const finish = new URLSearchParams(location.search).get('finish');
  if (finish !== null) {
    enforce(finish in FINISHES, `?finish=${finish}: no such way`);
    window.setTimeout(() => void demos.finishRun(finish as FinishHow), 800);
  }
  // `?tier=<id>` plays one tier's dive, reaction and reveal (Events → the tier demos), for screenshots: once the title
  // is gone (press its start button), so the reveal isn't under it.
  const tierParam = new URLSearchParams(location.search).get('tier');
  if (tierParam) {
    enforce(tierParam in TIERS, `?tier=${tierParam}: no such tier`);
    const title = document.querySelector<HTMLElement>('[data-el="titleScreen"]');
    enforce(title, '?tier: no title screen');
    const wait = window.setInterval(() => {
      if (!title.hidden) return;
      window.clearInterval(wait);
      window.setTimeout(() => demos.tier(tierParam as TierId), 1200);
    }, 200);
  }
}

/**
 * Clipboard writes fail on plain-http LAN addresses (a phone on the dev server) and when permission is denied:
 * an expected condition, so fall back to a prompt the text can be copied from.
 */
function copy(h: DebugHooks, text: string, what: string) {
  const fallback = () => window.prompt(`${what}: copy it from here`, text);
  if (!navigator.clipboard) return void fallback();
  navigator.clipboard.writeText(text).then(
    () => h.hud.notify(`${what} copied`, 'info'),
    () => fallback(),
  );
}

/** Player icon and menu prototype (debug-only until the player menu ships): copies the scene's cursor into the dock. */
function mountPlayerMenu(h: DebugHooks) {
  const dock = document.querySelector<HTMLElement>('[data-el="barLeft"]');
  enforce(dock, 'debug: no top-left dock to mount the player icon in');
  const icon = mountPlayerIcon(dock, () => h.scene.cursorLook());
  let cosmetics: Cosmetics = { bracket: DEFAULT_BRACKET };
  const realProfile = (today: number): PlayerProfile => {
    const best = loadBest(store);
    const daily = readStats(store, today);
    const runs = loadRuns(store);
    const opened = loadOpened(store);
    // An unreadable record was removed by its loader: the tab says so.
    const unreadable = [runs, opened].flatMap((x) => (x.kind === 'invalid' ? [x.reason] : []));
    return {
      ...(unreadable.length ? { achievementsInvalid: unreadable.join('; ') } : {}),
      today,
      daily,
      achievements: placeholderViews(
        { days: daily.kind === 'ok' ? daily.days : {}, runs: runs.kind === 'runs' ? runs.runs : [], catalogFound: catalogStore.foundCount() },
        opened.kind === 'ok' ? opened.opened : new Set(),
      ),
      endlessBest: best.kind === 'best' ? best.best : null,
      ...(best.kind === 'invalid' ? { endlessInvalid: best.reason } : {}),
      ...sampleExtras(today),
    };
  };
  let source: DataSource = 'real';
  const menu = new PlayerMenu(document.body, {
    load: (src) => {
      source = src;
      return src === 'sample' ? sampleProfile(puzzleNumber(new Date())) : realProfile(puzzleNumber(new Date()));
    },
    openAchievements: (ids) => {
      if (source === 'sample') return openSampleAchievements(ids);
      const opened = loadOpened(store);
      saveOpened(store, new Set([...(opened.kind === 'ok' ? opened.opened : []), ...ids]));
    },
    cosmetics: () => cosmetics,
    equip: (c) => {
      cosmetics = c;
      icon.setCosmetics(c);
    },
    onUnread: (n) => icon.setBadge(n),
  });
  icon.button.addEventListener('click', () => menu.toggle(icon.button));

  // Achievements earned since the page loaded play once the end card has settled, the moment records change (a day
  // or an Endless run ends), then the menu reloads so the badge counts them.
  const earnedNow = () => realProfile(puzzleNumber(new Date())).achievements.filter((a) => a.earned);
  const announced = new Set(earnedNow().map((a) => a.id));
  h.hud.onEndCardSettled(() => {
    const fresh = earnedNow().filter((a) => !announced.has(a.id));
    if (!fresh.length) return;
    fresh.forEach((a) => announced.add(a.id));
    void playEarned(fresh, icon.button).then(() => menu.reload());
  });
}
