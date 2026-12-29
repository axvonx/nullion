import { byLayer } from '#src/core/layers';
import { layerAt, layerIndexAt, layersFor, rulesFor, ANSWER_MS } from '#src/core/modes';
import { TIERS, type TierId } from '#src/core/tiers';
import { READ_MS, type Game, type Round, type SubmitResult } from '#src/game/game';
import type { Stats, StatsOutcome } from '#src/game/stats';
import { look, reducedMotion } from '#src/looks';
import type { Scene } from '#src/render/scene';
import type { FormId } from '#src/layers/types';
import { LAYER_ART } from '#src/layers/index';
import { text } from '#src/text';
import { $, elementsOf, framesLabel, replay, sqSep } from './dom';
import { EndCard, rowsOf, type RecordRow, type EndlessHook } from '#src/ui/end-card/end-card';
import { REVEAL_MS, Reveal } from '#src/ui/reveal/reveal';
import { TableCheck, type TableCheckOpts } from './table-check';
import { TUTORIAL_QUESTION, Tutorial } from './tutorial';
import { Intro } from '#src/ui/intro/intro';
import { mountPrefsMenu } from './prefs-menu';
import { GameMenu, type MenuRunActions } from './menu';
import { type ModalHandle } from './modal';
import { mountTactileChrome } from './tactile';
import { LayerStack } from './layer-stack';
import { catalogIconSvg } from './catalog-icon';
import { Finder, isFinderKey } from '#src/ui/catalog/finder';
import { CardCatalog } from '#src/ui/catalog/card-catalog';
import { catalogEntryById, catalogStore } from '#src/game/catalog';
import { sound } from '#src/audio/sound';
import { bankChipsFor, bankHintFor, bankSourcesFor, bankSubtitleFor } from '#src/data/bank';
import { PromptInfo, pixelIcon } from './prompt-info';
import { missedAnswerUrl } from './issues';
import { mountVisualViewport } from './viewport';
import { enforce, unreachable } from '#src/core/enforce';
import { prefs } from '#src/prefs';
import { mountUiScale } from '#src/pixel/ui-scale';
import { recordMiss } from '#src/game/misses';
import { House, type HouseRun, type RoomView } from '#src/ui/house/house';
import { pixelScale } from '#src/render/cursor-geom';
import { prepareSingularityScore, SingularityFinale } from '#src/render/singularity';
import { Notice } from './notice';
import { HUD_ELS, HUD_HTML, type HudEls } from './hud-html';
import { clearDraft, draftOf, saveDraft } from './draft';
import { howToPlay } from './how-to-play';
import { lookOutside } from './outside';
import { PanelMotion } from './panel-motion';
import { PromptPanel } from './prompt-panel';
import { RoundBar } from './round-bar';
import { ScrollControls } from './scroll-controls';
import { teleportCard } from './teleport';
import { TitleScreen } from '#src/ui/title/title-screen';
import { store } from '#src/storage';

function answerPlaceholder(): string {
  return typeof window !== 'undefined' && window.innerWidth <= 520 ? text('console.placeholder.narrow') : text('console.placeholder');
}

/** What each layer is (`LAYER_ART[id].blurb`), for the stack's tooltips. */
const LAYER_BLURBS = byLayer((id) => LAYER_ART[id].blurb);

export class Hud {
  readonly root: HTMLElement;
  private canvas: HTMLCanvasElement;
  private els: HudEls;
  private promptInfo: PromptInfo;
  private input: HTMLInputElement;
  private game: Game | undefined;
  private scene: Scene | undefined;
  private scrollMode = false;
  private readonly motion: PanelMotion;
  private shownFrames = -1;
  private readonly panel: PromptPanel;
  private barked = -1;
  /** The round whose watchdog buzzer submit has been handled (play). */
  private buzzed = -1;
  private lastReadSec = -1;
  /** The game clock (wall-clock ms in production), set by bind(). Used wherever a deadline is read or set. */
  private clock: () => number = () => Date.now();
  private demo = false;
  /** Outside answers (debug prototype, src/game/outside-check.ts): the tier a rejected guess scores if Wikipedia
   *  backs it; null (always, in production) leaves rejected guesses rejected. Set by main.ts on every (re)start. */
  outsideTier: TierId | null = null;
  /** What keeps the title away while the game waits to start: the teleport into Endless, or the first-run intro (from before the day has loaded until it gives way). */
  private titleHeld: 'teleport' | 'intro' | undefined;
  private readonly notice: Notice;
  private readonly rounds: RoundBar;
  /** Endless from the end card (set by main.ts); null where it isn't offered. */
  endless: () => EndlessHook | null = () => null;
  /** Ending the run from the menu (main.ts sets it once a game is up; only pooled runs ask). */
  menuRunActions: MenuRunActions | null = null;
  private readonly menu: GameMenu;
  private readonly title: TitleScreen;
  private layerStack: LayerStack;
  private catalog: CardCatalog;
  private readonly finder: Finder;
  /** The first-run intro, while its layer is up. */
  private intro: Intro | undefined;
  private readonly reveal: Reveal;
  private readonly card: EndCard;
  private readonly tableCheck: TableCheck;
  private readonly howModal: ModalHandle;
  private readonly tutorial: Tutorial;
  private readonly singularity = new SingularityFinale();
  /** The way back up a finished run's stack, hanging from the round panel. */
  private readonly house: House;
  private houseShown = false;
  /** The finale has started for this game (it stays true on its victory card, until the next game). */
  finalePlayed = false;

  /**
   * Debug hooks. `watchdogOverride` shows this share of time left instead of the game's (the rail's timer demo);
   * `formOverride` pins the console's form instead of following the layer (the rail's form preview).
   */
  watchdogOverride: ((now: number) => number) | undefined;
  formOverride: FormId | undefined;
  quipProvider: ((round: number, r: Round, kind: TierId | 'timeout') => string | undefined) | undefined;
  onPropCollect: (() => void) | undefined;

  constructor(mount: HTMLElement) {
    // The scene is a full-bleed backdrop; every piece of UI floats over it as a panel.
    mount.innerHTML = HUD_HTML;
    this.root = mount;
    this.canvas = $(mount, 'canvas');
    this.input = $(mount, '#guess');
    this.howModal = howToPlay(mount, () => [this.els.titleHowBtn, this.els.helpBtn]);
    this.els = elementsOf(mount, HUD_ELS);
    this.panel = new PromptPanel(this.els);
    this.promptInfo = new PromptInfo({
      book: this.els.srcBook as HTMLButtonElement,
      area: this.els.promptInfo,
      scope: this.els.piScope,
      row: this.els.promptScope,
      chips: this.els.promptChips,
      sub: this.els.promptSub,
      badge: this.els.srcBadge,
    });
    this.title = new TitleScreen(mount, { screen: this.els.titleScreen, head: this.els.titleHead, start: this.els.titleStart }, () => this.scene, () => {
      this.scene?.clearTitleGlitches();
      this.howModal.setOpen(false);
    });
    this.notice = new Notice(this.els.notice, this.els.noticeText, this.els.noticeClose);
    this.rounds = new RoundBar(this.els.slots, this.els.hearts, (round) => Boolean(this.scene?.diving) || this.reveal.shownRound < round);
    this.layerStack = new LayerStack((id) => sound.game.stackCrunch(id), LAYER_BLURBS);
    mount.append(this.layerStack.el);
    this.reveal = new Reveal(mount, {
      scene: () => this.scene,
      game: () => this.game,
      layerStack: this.layerStack,
      isDemo: () => this.demo,
      isScrollMode: () => this.scrollMode,
      clock: () => this.clock(),
      canFocus: () => !this.hasOpenOverlay(),
      quipProvider: (round, r, kind) => this.quipProvider?.(round, r, kind),
    });
    this.card = new EndCard($(mount, '[data-el="result"]'), {
      game: () => this.game,
      clock: () => this.clock(),
      notify: (message, kind) => this.notify(message, kind),
      openCatalog: () => this.openCatalog(),
      endless: () => this.endless(),
      ending: (at) => {
        this.root.classList.toggle('end-up', at !== null);
        this.root.classList.toggle('end-down', at !== null && at.down > 0);
        this.root.style.setProperty('--end-down', String(at?.down ?? 1));
        this.root.style.setProperty('--end-dim', String(at?.dim ?? 0));
        this.house.cardAbove(at?.above ?? null);
      },
      atEnd: () => !this.singularity.isAside && !this.house.isOpen,
    });
    this.tutorial = new Tutorial({
      root: mount,
      consoleEl: this.els.console,
      plainEl: this.els.plain,
      input: this.input,
      feedbackEl: this.els.feedback,
      depthEl: this.layerStack.depthEl,
      scene: () => this.scene,
      reveal: this.reveal,
      card: this.card,
      layerStack: this.layerStack,
      clock: () => this.clock(),
      isTitleReady: () => this.game?.phase.kind === 'ready' && !this.scrollMode,
      startLiveFromTitle: () => this.startFromTitle(this.clock()),
      showPrompt: (prompt, elapsed) => this.panel.show(prompt, elapsed),
      setWatchdog: (left, durationMs, timed) => this.setWatchdog(left, durationMs, timed),
      onStart: () => {
        this.demo = true;
        this.root.classList.add('demo');
        this.howModal.setOpen(false);
        this.syncTitle();
      },
      onExit: () => {
        this.endDemo();
        const g = this.game;
        if (g) {
          this.layerStack.flushTo(g.depth, g.mode);
          if (g.phase.kind === 'done') this.card.show(rowsOf(g), g.depth, g.puzzle);
        }
        this.syncTitle();
      },
      notify: (message, kind) => this.notify(message, kind),
    });
    this.tableCheck = new TableCheck(mount, () => this.scene);
    this.catalog = new CardCatalog(document.body); // above the HUD's stacking context (and the debug inspector)
    this.finder = new Finder(document.body, { open: (entryId) => this.openCatalog(entryId) });
    window.addEventListener('keydown', (ev) => {
      if (this.root.isConnected && isFinderKey(ev) && this.find()) ev.preventDefault(); // else it is the browser's
    });
    this.els.hudCatalog.prepend(catalogIconSvg(32));
    this.els.hudCatalog.addEventListener('click', () => this.openCatalog());
    const syncCatalogBadges = () => {
      const unread = catalogStore.unreadCount();
      this.els.hudCatalogBadge.textContent = String(unread);
      this.els.hudCatalogBadge.hidden = unread === 0;
      this.els.hudCatalog.classList.toggle('has-unread', unread > 0);
      this.els.hudCatalog.setAttribute('aria-label', unread > 0 ? `Card Catalog (${unread} new)` : 'Card Catalog');
    };
    syncCatalogBadges();
    catalogStore.subscribe(syncCatalogBadges);
    this.els.titleTag.textContent = text('title.tag');
    this.els.titleStartText.textContent = text('title.start');
    const prefsMenu = mountPrefsMenu(mount, this.els.barLeft);
    this.menu = new GameMenu(mount, this.els.barLeft, {
      game: () => this.game,
      clock: () => this.clock(),
      busy: () => this.isBusy() || (this.house.isOpen && !(this.card.isShown && !this.card.isStowed)),
      openCatalog: () => this.openCatalog(),
      openSettings: () => prefsMenu.open(),
      runActions: () => {
        const a = this.menuRunActions;
        if (!a) throw new Error('menu: a pooled run without run actions (main.ts sets hud.menuRunActions)');
        return a;
      },
    });
    this.house = new House(mount, $(mount, '.bar'), this.els.slots, {
      world: this.canvas,
      view: () => this.roomView(),
      visit: (room) => this.visitRoom(room),
      cardUp: () => this.card.isShown && !this.card.isStowed,
      putCardAway: () => this.card.stow(true, true),
      keysFree: () => !this.isBusy(),
    });
    // While the house is open, an answer in the panel is a way to the room it landed in.
    this.els.slots.addEventListener('click', (ev) => {
      const s = ev.target instanceof Element ? ev.target.closest<HTMLElement>('.slot[data-round]') : null;
      if (!s || !this.house.isOpen) return;
      this.house.show(this.landings()[Number(s.dataset.round)]!);
      s.blur(); // its label stays up while it has the focus, and would hang over the house and the room after it
    });
    this.motion = new PanelMotion(mount, [...mount.querySelectorAll<HTMLElement>('.float')], [this.els.console, this.els.barLeft, this.layerStack.el]);
    mountTactileChrome(); // on document.body: the Card Catalog mounts there, outside #app
    // Lives as long as the page (one Hud per page), so its cleanup is never needed.
    // The zoom first: the viewport tracker converts its pixels with it (and its resize listener runs after).
    mountUiScale();
    mountVisualViewport();
  }

  get canvasEl() {
    return this.canvas;
  }

  /** True when the console shows its prompt content (play mode, or a debug demo in scroll mode). */
  get showsPrompt() {
    return !this.scrollMode || this.demo;
  }

  get isRevealOpen() {
    return this.reveal.isOpen;
  }

  private hasOpenOverlay(): boolean {
    return this.menu.isOpen || this.catalog.isOpen || this.finder.isOpen || this.howModal.isOpen() || this.root.querySelector('.ui-modal-backdrop:not([hidden])') !== null;
  }

  /** Something has the keys to itself: a dialog, How to play or the intro. */
  private isBusy(): boolean {
    return this.hasOpenOverlay() || this.tutorial.isActive || this.titleHeld === 'intro' || this.intro !== undefined;
  }

  /** The loading screen is up, or about to be: main.ts says. */
  isLoading: () => boolean = () => false;

  /** The cursor into the search of the Card Catalog: its own line while it is open, else the finder over the game. False where neither can be had now. */
  private find(): boolean {
    if (this.catalog.isOpen) return this.catalog.find();
    if ((this.isBusy() || (this.finalePlayed && !this.card.isShown) || this.isLoading()) && !this.finder.isOpen) return false;
    this.finder.show();
    return true;
  }

  bind(scene: Scene, now: () => number) {
    this.scene = scene;
    this.clock = now;
    const submitGuess = () => {
      if (this.tutorial.handleSubmit(this.input.value, now())) return;
      if (this.finalePlayed) return;
      // Enter while the reveal is up means "Unwind further", once; never a submit behind the reveal.
      if (this.reveal.isOpen) {
        this.reveal.unwind(now());
        return;
      }
      const g = this.game;
      if (!g || this.demo) return;
      const guess = this.input.value;
      if (!guess.trim()) return;
      const res = g.submit(guess, now());
      this.onSubmit(res, scene, g);
    };
    this.els.form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      submitGuess();
    });
    // Intercept Enter in keydown so mobile browsers (iOS Safari / Android) never run native form-submit teardown
    // that blurs #guess and dismisses the soft keyboard on autocorrected suggestions, rejects, or duplicates.
    this.input.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Enter' || ev.isComposing || ev.keyCode === 229) return;
      ev.preventDefault();
      submitGuess();
    });
    // Tapping the GUI OK button must not steal focus from #guess and drop the mobile keyboard.
    this.els.form.querySelector('.ok-btn')?.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
    });
    // Editing a correction makes it just a new guess: drop the correction's mark and hint, and persist the draft.
    this.input.addEventListener('input', () => {
      saveDraft(this.draftScope(this.game), this.input.value);
      if (!this.input.classList.contains('corrected')) return;
      this.input.classList.remove('corrected');
      this.els.feedback.textContent = '';
    });

    // Title screen: "Unwind the stack" dives into round 1. Hovering or clicking the logo triggers a glitch pulse.
    this.title.logo.onBurst = (ev) => {
      const foot = this.els.titleScreen.querySelector('.title-foot');
      enforce(foot, 'hud: the title screen has no start card');
      scene.triggerTitleGlitch(ev, [foot.getBoundingClientRect()]);
      sound.game.titleGlitch(ev.kind);
    };
    this.els.titleStart.addEventListener('click', () => this.startFromTitle(now()));
    this.els.titleStart.addEventListener('pointerenter', () => this.title.logo.pulse('bitflip'));
    this.title.logo.canvas.addEventListener('click', () => this.title.logo.pulse());
    this.els.titleHowBtn.addEventListener('click', () => this.openHowToPlay(this.els.titleHowBtn));
    this.els.helpBtn.addEventListener('click', () => this.openHowToPlay(this.els.helpBtn));

    // Smart-Context prop-snap loop (docs/ui-style.md §7.3): fly photos directly to the top-left Book icon.
    scene.snapTarget = () => {
      const book = this.els.hudCatalog;
      if (!book || this.canvas.width <= 0 || this.canvas.height <= 0) return null;
      const br = book.getBoundingClientRect();
      const cr = this.canvas.getBoundingClientRect();
      if (br.width <= 0 || cr.width <= 0 || cr.height <= 0) return null;
      return {
        x: ((br.left + br.width / 2 - cr.left) / cr.width) * this.canvas.width,
        y: ((br.top + br.height / 2 - cr.top) / cr.height) * this.canvas.height,
      };
    };
    scene.onSnapLanded = (entryId) => this.onPropSnapLanded(entryId);

    const scroll = new ScrollControls(scene, () => this.scrollMode, () => rulesFor(this.game?.mode ?? 'daily'));
    window.addEventListener('keydown', (ev) => {
      if (!this.root.isConnected || this.catalog.isOpen || this.finder.isOpen) return; // the Card Catalog and its finder have the keys while they are open
      if (ev.key === 'Enter' && !ev.defaultPrevented && !ev.metaKey && !ev.ctrlKey && !ev.altKey && this.reveal.isOpen && !this.hasOpenOverlay() && !this.finalePlayed) {
        // Default Enter to "Unwind further" when nothing else is focused (e.g., after clicking the canvas/background).
        const active = document.activeElement;
        const nothingElseFocused =
          !active || active === document.body || active === document.documentElement || active === this.root || active === this.canvas;
        if (nothingElseFocused) {
          ev.preventDefault();
          this.reveal.unwind(now());
          return;
        }
      }
      scroll.key(ev);
    });
  }

  /**
   * Smart-Context catch rule when a first-sighting prop photo reaches the top-left Book icon:
   * - Always bounce the book icon (except under reduced motion).
   * - Never interrupt an active prompt clock (`reading` / `answering`).
   * - Never replace something that is open: the finder with what is typed in it, a page being read, a dialog.
   * - Only for the rarities chosen in Settings (`prefs.catalogOpens`): common finds would open it again and again.
   * - When idle/exploring (stowed Reveal, End Card, Title, Scroll mode), open the Card Catalog at the new entry.
   */
  private onPropSnapLanded(entryId: string) {
    const entry = catalogEntryById(entryId);
    enforce(entry, `hud: a photo landed of ${entryId}, which has no page`);
    this.onPropCollect?.();
    const book = this.els.hudCatalog;
    if (book && !reducedMotion()) {
      book.classList.remove('is-catching');
      void book.offsetWidth;
      book.classList.add('is-catching');
    }
    const phase = this.game?.phase.kind;
    const timerActive = phase === 'reading' || phase === 'answering';
    if (!timerActive && !this.hasOpenOverlay() && prefs.get().catalogOpens.includes(entry.rarity)) {
      this.openCatalog(entryId);
    }
  }

  private draftScope(g: Game | undefined): string | null {
    if (!g || this.demo || this.scrollMode || g.phase.kind !== 'answering') return null;
    const r = g.rounds[g.phase.round];
    if (!r) return null;
    return `${g.runId}:${g.phase.round}:${r.question.id}`;
  }

  setGame(g: Game, _dateLabel: string, statsSource?: () => StatsOutcome) {
    if (this.tutorial.isActive) this.tutorial.exit(false);
    this.singularity.stop();
    this.finalePlayed = false;
    this.game = g;
    // A game that arrives already over (a reload of a finished day or run) shows its end card at once, no entrance.
    this.arrivedDone = g.phase.kind === 'done';
    if (g.rules.singularityDepth !== null) prepareSingularityScore();
    this.houseShown = false;
    this.house.offer(undefined);
    this.input.value = draftOf(this.draftScope(g));
    // Match input disabled state to the incoming game's phase immediately so a restored buzzer draft isn't dropped on mode switch.
    this.input.disabled = g.phase.kind !== 'answering';
    // The watchdog submits whatever is typed when it fires (Game.tick).
    g.draft = () => (this.input.disabled ? '' : this.input.value);
    this.notice.hide();
    this.endDemo();
    // A restored `between` round already barked/buzzed before reload; skip re-firing those side effects.
    this.barked = g.phase.kind === 'between' ? g.phase.round : -1;
    this.buzzed = g.phase.kind === 'between' ? g.phase.round : -1;
    this.lastReadSec = -1;
    this.panel.rewind();
    this.rounds.reset();
    sound.stopReactions();
    this.reveal.reset(g);
    this.scene?.setVignette(false);
    this.scene?.setHold(false);
    this.panel.forget();
    this.card.reset(g, statsSource);
    this.els.feedback.textContent = '';
    this.howModal.setOpen(false);
    this.layerStack.flushTo(g.depth, g.mode);
    this.rounds.sync(g);
    this.syncTitle();
  }

  /** Whether scrolling moves the camera (scroll-only mode), not answers. */
  get isScrollMode(): boolean {
    return this.scrollMode;
  }

  setScrollMode(on: boolean) {
    this.scrollMode = on;
    this.root.classList.toggle('scroll-mode', on);
    this.els.scrollHint.hidden = !on;
    this.syncTitle();
  }

  /**
   * Into Endless from the end card: no title screen. A white flash wipes the old world, the camera is already at the
   * top of the new stack, and a card shows `nullion` with `ENDLESS` under it in the title face; when it goes, a new
   * run starts its first reading countdown (a resumed run keeps its own clock and just gets the card). Reduced
   * motion: no flash, a shorter card.
   */
  /** `goesOn`: the loading screen already stands there with the name, so no flash and no second entrance. */
  teleportIn(goesOn = false) {
    const g = this.game;
    enforce(g, 'Hud.teleportIn before setGame()');
    const fresh = g.phase.kind === 'ready';
    teleportCard(this.root, goesOn, () => {
      if (this.titleHeld === 'teleport') this.titleHeld = undefined;
      if (fresh && this.game === g && g.phase.kind === 'ready') {
        g.start(this.clock());
        this.onPhaseChange();
      }
    });
    if (fresh) this.titleHeld = 'teleport';
    this.syncTitle();
    sound.out.unlock();
    sound.game.diveStart();
  }

  /** The intro is about to play: the UI stays hidden, and out of reach, while the day loads. */
  expectIntro() {
    this.titleHeld = 'intro';
    this.root.classList.add('in-intro');
    this.root.inert = true;
  }

  /** The loading screen has gone. Into Endless there is no title: `teleportIn` follows. */
  uncover(toTitle: boolean) {
    this.titleHeld = undefined;
    this.root.classList.remove('in-intro');
    this.root.inert = false;
    if (toTitle) this.syncTitle();
  }

  /** The intro won't play after all: on to the title. */
  dropIntro() {
    this.titleHeld = undefined;
    this.root.classList.remove('in-intro');
    this.root.inert = false;
    this.syncTitle();
  }

  /**
   * The first-run intro (src/ui/intro, docs/intro.md) over a day that hasn't started: it borrows the prompt panel and
   * the world for its middle, then starts round 1, or, skipped, leaves the player on the title screen.
   */
  playIntro() {
    const g = this.game;
    const scene = this.scene;
    enforce(g && scene, 'Hud.playIntro before bind() and setGame()');
    enforce(g.phase.kind === 'ready' && g.mode === 'daily' && !this.scrollMode, 'the intro plays over a daily stack that has not started');
    enforce(!this.intro, 'the intro is already playing');
    this.titleHeld = 'intro';
    this.demo = true;
    this.demoPrompt = TUTORIAL_QUESTION.prompt;
    this.root.classList.add('demo');
    if (this.panel.form) this.panel.show(this.demoPrompt, Infinity); // else the first update() shows it, with the form it picks
    this.input.disabled = true;
    this.syncTitle();
    this.intro = new Intro({
      world: scene,
      root: this.root,
      prompt: this.els.console,
      input: this.input,
      reset: () => {
        this.endDemo();
        this.layerStack.flushTo(0, g.mode);
      },
      toTitle: () => {
        this.titleHeld = undefined;
        this.syncTitle();
      },
      play: () => {
        if (this.game !== g || g.phase.kind !== 'ready') return; // the day was restarted from the debug menu meanwhile
        g.start(this.clock());
        this.titleHeld = undefined;
        this.onPhaseChange();
      },
      done: () => {
        this.intro = undefined;
        this.titleHeld = undefined;
      },
    });
  }

  /** Whether the world can be seen: the intro covers it for most of its length, and Endless's last screen while the player is at it, and then the scene need not draw. */
  get worldShows(): boolean {
    return (this.intro?.worldShows ?? true) && !this.singularity.hidesWorld;
  }

  /** The player is back in the rooms of a finished run: the world is there to be in, and its music plays. */
  get wandering(): boolean {
    return this.house.wandering && this.worldShows;
  }

  /** The layer each round left the player in, as rooms from the top. */
  private landings(): number[] {
    const g = this.game;
    enforce(g, 'Hud.landings before setGame()');
    let depth = 0;
    return g.rounds.map((r) => layerIndexAt((depth += r.locked?.pushed ?? 0), g.mode));
  }

  /** Stand in a room of the finished run: the last one where the run ended, the others at their top. */
  private visitRoom(room: number) {
    const { game: g, scene } = this;
    enforce(g && scene, 'Hud.visitRoom before bind() and setGame()');
    const last = layerIndexAt(g.depth, g.mode) === room;
    if (this.finalePlayed) this.singularity.aside(!last); // the way back to the bottom of Endless is to its last screen
    scene.visit(last ? g.depth : layersFor(g.mode)[room]!.from);
  }

  /** What the room the player stands in looks like now: the world, or Endless's last screen. */
  private roomView(): RoomView {
    const W = window.innerWidth, H = Math.max(window.innerHeight, document.documentElement.clientHeight || 0);
    if (this.finalePlayed && !this.singularity.isAside) {
      const image = this.singularity.picture();
      enforce(image, 'hud: the last screen has no picture');
      const [iw, ih] = image instanceof HTMLImageElement ? [image.naturalWidth, image.naturalHeight] : [image.width, image.height];
      const k = Math.min(iw / W, ih / H); // it covers the screen, whatever its own shape
      return { image, x: (iw - W * k) / 2, y: (ih - H * k) / 2, w: W * k, h: H * k, cursor: false };
    }
    const image = this.canvas;
    const scale = pixelScale(W, H, window.devicePixelRatio);
    return { image, x: 0, y: 0, w: Math.min(image.width, W / scale), h: Math.min(image.height, H / scale), cursor: true };
  }

  /**
   * A finished run has a house (ModeRules.house), wherever its end card is: not over a demo or a lesson. A run that never left its first room has nowhere to go back to.
   */
  private syncHouse(now: number) {
    const g = this.game;
    const face = g?.rules.house;
    const on = g !== undefined && face !== undefined && g.phase.kind === 'done' && !this.demo && !this.scrollMode && !this.tutorial.isActive && !this.intro && (!this.finalePlayed || this.card.isShown) && layerIndexAt(g.depth, g.mode) > 0;
    if (on !== this.houseShown) {
      this.houseShown = on;
      this.house.offer(on ? this.houseOf(g, face) : undefined);
    }
    this.house.update(now);
    // back at the end of Endless: its words, and the card under them
    if (this.finalePlayed && this.card.isShown && !this.house.isOpen && !this.singularity.isAside) this.card.backToWords();
  }

  private houseOf(g: Game, face: HouseRun['face']): HouseRun {
    const stack = layersFor(g.mode);
    const at = layerIndexAt(g.depth, g.mode);
    const mine = stack.slice(0, at + 1);
    const kernel = mine.findIndex((l) => l.id === g.rules.kernelLayerId);
    return {
      rooms: mine.map((l) => ({ id: l.id, name: l.name, tint: LAYER_ART[l.id].stackTheme.accent })),
      ground: kernel < 0 ? mine.length : kernel,
      at,
      face,
      total: stack.length,
      landed: this.landings(),
      arrived: this.arrivedDone || this.finalePlayed, // it comes in with the bar there
    };
  }

  /** Whether the Card Catalog's card catalog stands over all of the window. */
  get catalogHidesWorld(): boolean {
    return this.catalog.hidesAll;
  }

  /** Whether the world may take steps long enough to be seen: not while the intro's film runs. */
  get worldMayBuild(): boolean {
    return this.intro?.letsBuild ?? true;
  }

  private startFromTitle(now: number) {
    const g = this.game;
    if (!g || g.phase.kind !== 'ready') return;
    sound.out.unlock();
    sound.game.diveStart();
    this.title.hide();
    this.scene?.introDive();
    g.start(now);
    this.onPhaseChange();
  }

  private syncTitle() {
    const want = this.game?.phase.kind === 'ready' && !this.scrollMode && !this.demo && !this.titleHeld;
    if (want) this.title.show();
    else this.title.hide();
  }

  /** The game's phase changed: the console settles into its new content. */
  /** A run just ended from the menu: drop its open reveal (the end card follows on the next update). */
  runAborted() {
    this.reveal.close();
  }

  /** A notice bar. Info ("Resumed your run") fades out by itself; an error stays until it is closed. */
  notify(message: string, kind: 'info' | 'error' = 'error') {
    this.notice.show(message, kind);
  }

  /** Dismiss the notice bar if it is still showing `message` (for a wait that has ended). */
  clearNotice(message: string) {
    this.notice.clear(message);
  }

  onPhaseChange() {
    replay(this.els.console, 'settle');
  }

  /** Per-frame refresh of the timed parts, the console's form and the panels' float. */
  update(now: number, depthShown: number, wall: number = now) {
    this.syncTitle();
    // The panels go on telling how the run ended, whichever of its rooms the player is back in.
    if (this.game && this.house.wandering) depthShown = this.game.depth;
    this.syncHouse(now);
    this.intro?.update(now);
    this.menu.update(wall);
    if (this.title.open) this.title.place();
    const activeMode = this.game?.mode ?? 'daily';
    this.motion.follow(now, depthShown, this.scene?.fx);
    if (this.scene) this.motion.react(now, this.scene.fx);
    this.reveal.update(now);
    this.layerStack.setVisible(!this.title.open && look('layerStack') === 'on');
    // In play the stack follows the dive, but no further than the answer goes: a landing overshoots a little.
    // The tutorial adds its own layer when it comes to explain them, and the intro's fall is only a taste: its stack stays as it is.
    if (!this.tutorial.isActive && !this.intro && (this.scrollMode || this.demo || !this.game || this.game.phase.kind === 'ready')) {
      this.layerStack.sync(depthShown, activeMode, { animate: !this.scrollMode, reduced: reducedMotion() });
    } else if (!this.tutorial.isActive && !this.intro && this.game) {
      this.layerStack.follow(Math.min(depthShown, this.game.depth), activeMode, reducedMotion());
    }
    this.tutorial.update(wall);
    const tutFrames = this.tutorial.displayedFrames();
    const frames = tutFrames !== undefined ? tutFrames : Math.round(depthShown);
    if (frames !== this.shownFrames) {
      this.shownFrames = frames;
      this.layerStack.setFrames(framesLabel(frames));
    }
    const form = this.formOverride ?? LAYER_ART[layerAt(depthShown, activeMode).id].form;
    if (form !== this.panel.form) {
      this.panel.setForm(form, Boolean(this.scene?.fx.freeze || this.scene?.fx.hang));
      if (this.demo) this.panel.show(this.demoPrompt, Infinity);
    }

    const override = this.watchdogOverride?.(now);
    this.root.classList.toggle('wd-demo', override !== undefined);
    if (override !== undefined) this.setWatchdog(override, ANSWER_MS);

    const g = this.game;
    this.syncPromptInfo(g);
    if (!g || this.demo || this.scrollMode) return;

    const p = g.phase;
    const r = g.current();
    let left: number;
    this.els.console.classList.toggle('resting', p.kind === 'between');
    this.els.console.classList.toggle('reading', p.kind === 'reading');
    if (p.kind === 'reading') {
      // A short boot beat: the question types in while the input is grayed out with a 3s → 2s → 1s countdown.
      this.panel.show(r!.question.prompt, wall - (p.until - READ_MS));
      const secs = Math.max(1, Math.ceil((p.until - wall) / 1000));
      if (secs !== this.lastReadSec) {
        this.lastReadSec = secs;
        sound.game.countdownTick(secs, layerAt(depthShown, g.mode).id);
      }
      const wantPlaceholder = text('console.countdown', { secs });
      if (this.input.placeholder !== wantPlaceholder) this.input.placeholder = wantPlaceholder;
      left = 1;
      this.input.disabled = true;
    } else if (p.kind === 'answering') {
      this.panel.show(r!.question.prompt, Infinity);
      left = p.until === null ? 1 : Math.max(0, (p.until - wall) / g.answerMs);
      const ph = answerPlaceholder();
      if (this.input.placeholder !== ph) this.input.placeholder = ph;
      if (this.input.disabled) {
        this.lastReadSec = -1;
        this.panel.rewind();
        sound.game.roundOpen(layerAt(depthShown, g.mode).id);
        this.input.disabled = false;
        this.input.focus({ preventScroll: true });
        this.els.feedback.textContent = '';
      }
    } else if (p.kind === 'between') {
      const ph = answerPlaceholder();
      if (this.input.placeholder !== ph) this.input.placeholder = ph;
      this.input.disabled = true;
      left = 0;
      // The watchdog fired with an answer in the box and it was accepted: it dives like a normal submit.
      if (r!.buzzer && this.buzzed !== p.round) {
        this.buzzed = p.round;
        this.input.value = '';
        clearDraft();
        this.input.classList.remove('corrected');
        const lk = r!.locked;
        if (!r!.buzzer.accepted) recordMiss(store, { q: r!.question.id, prompt: r!.question.prompt, guess: r!.buzzer.guess, at: this.clock() });
        else if (lk?.corrected) recordMiss(store, { q: r!.question.id, prompt: r!.question.prompt, guess: lk.guess, at: this.clock(), as: lk.entry.name });
        if (r!.buzzer.accepted && lk && this.scene) {
          this.els.feedback.className = 'feedback ok';
          this.els.feedback.textContent = lk.corrected ? text('console.corrected', { name: lk.entry.name }) : '';
          this.scene.diveTo(g.depth, lk.entry.tier, lk.pushed);
        }
      }
      if (r!.miss === 'timeout' && this.barked !== p.round) {
        this.barked = p.round;
        this.panel.bark();
      }
      // In Endless, reaching the center of the Landauer Limit circle triggers the Singularity Finale instead of a normal reveal.
      const finaleAt = g.rules.singularityDepth;
      if (finaleAt !== null && g.depth >= finaleAt && !this.scene?.diving && !this.finalePlayed) {
        this.playSingularity(rowsOf(g), g.depth, g.puzzle);
      } else if (!this.finalePlayed && this.reveal.shownRound !== p.round && !this.scene?.diving) {
        // The round waits on the reveal's button. Open the reveal once the dive has landed (or at once for a timeout);
        // opening it here rather than from the dive's callback means an interrupted dive can't strand the round.
        this.reveal.showRound(p.round, r!);
      }
    } else if (p.kind === 'done') {
      this.input.disabled = true;
      left = 0;
      if (!this.card.isShown) this.endOfDay(rowsOf(g), g.depth, g.puzzle, { arrived: this.arrivedDone });
      this.card.updateNextDay(wall);
      this.panel.show('', Infinity);
    } else {
      this.panel.show('', Infinity);
      left = 1;
    }
    this.rounds.sync(g);
    if (override === undefined) this.setWatchdog(left, g.answerMs, p.kind === 'answering' && p.until !== null);
  }

  /**
   * The prompt's scope (src/ui/prompt-info.ts): the chips or subtitle and the sources badge under the question, and
   * the book, whose area holds the full scope sentence; shown while a prompt is up (reading or answering).
   */
  private syncPromptInfo(g: Game | undefined) {
    const p = g?.phase;
    const cur = g?.current();
    if (!g || !cur || this.demo || this.scrollMode || (p?.kind !== 'reading' && p?.kind !== 'answering')) {
      this.promptInfo.hide();
      return;
    }
    const qid = cur.question.id;
    this.promptInfo.sync({
      qid: `${g.puzzle}|${p.round}|${qid}`,
      scope: bankHintFor(qid, cur.question.accepts) ?? undefined,
      chips: bankChipsFor(qid),
      subtitle: bankSubtitleFor(qid),
      sources: bankSourcesFor(qid),
    });
  }

  private setWatchdog(left: number, durationMs: number, timed = true) {
    const low = this.panel.setWatchdog(left, durationMs, timed, layerAt(this.scene?.displayDepth ?? 0, this.game?.mode).id);
    this.scene?.setLowTime(low);
  }

  /** Timeout: the watchdog barks: the card jolts and flashes red (only the flash, under reduced motion). */
  bark() {
    this.panel.bark();
    this.reveal.showTimeout();
  }

  /** Outside answers (debug): a rejected guess that Wikipedia backs is accepted like a bank answer, if the round is still open. */
  private lookOutside(guess: string, tier: TierId, scene: Scene, g: Game) {
    const p = g.phase;
    const cur = g.current();
    if (p.kind !== 'answering' || !cur) return;
    lookOutside(guess, cur.question.prompt, this.els.feedback, (title) => {
      if (g !== this.game) return;
      const res = g.acceptOutside(p.round, guess, title, tier, this.clock());
      if (res.kind === 'accepted') this.onSubmit(res, scene, g);
    });
  }

  private onSubmit(res: SubmitResult, scene: Scene, g: Game) {
    const fb = this.els.feedback;
    this.input.classList.remove('corrected');
    switch (res.kind) {
      case 'ignored':
        return;
      case 'rejected': {
        this.input.value = '';
        clearDraft();
        fb.className = 'feedback fault';
        const cur = g.current();
        const url = missedAnswerUrl({ prompt: cur?.question.prompt, guesses: cur?.rejected, puzzle: g.puzzle });
        // Clear first, so a repeat of the same line is announced again by screen readers.
        fb.replaceChildren();
        requestAnimationFrame(() => {
          const no = document.createElement('span');
          no.className = 'fb-rejected';
          no.append(pixelIcon('cross'), res.spelling ? text('console.check-spelling') : text('console.rejected'));
          const link = document.createElement('a');
          link.className = 'issue-link';
          link.href = url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.append(pixelIcon('flag'), text('console.missing-link'));
          fb.replaceChildren(no, sqSep(), link);
        });
        replay(this.els.console, 'reject');
        scene.rejectNudge();
        sound.game.reject(layerAt(scene.displayDepth, g.mode).id);
        if (cur) recordMiss(store, { q: cur.question.id, prompt: cur.question.prompt, guess: res.guess, at: this.clock() });
        if (this.outsideTier) this.lookOutside(res.guess, this.outsideTier, scene, g);
        return;
      }
      case 'duplicate':
        this.input.value = '';
        clearDraft();
        fb.className = 'feedback';
        fb.textContent = text('console.duplicate', { name: res.entry.name });
        replay(fb, 'settle-in');
        return;
      case 'suggestion':
        // A typo correction goes in the misses log as "typed X, scored as Y": if X is a different, missing answer, this
        // is the only way it reaches the pipeline (GitHub #10). Aliases and other spellings are not logged.
        if (res.corrected) {
          const cur = g.current();
          enforce(cur, 'a suggestion with no current round');
          recordMiss(store, { q: cur.question.id, prompt: cur.question.prompt, guess: res.guess, at: this.clock(), as: res.entry.name });
        }
        // Ask first: the typo is corrected in place and marked; Enter submits the correction, editing makes a new guess.
        this.input.value = res.entry.name;
        saveDraft(this.draftScope(this.game), this.input.value);
        this.input.classList.add('corrected');
        this.input.focus({ preventScroll: true });
        this.input.setSelectionRange(res.entry.name.length, res.entry.name.length);
        fb.className = 'feedback hint';
        fb.textContent = text('console.suggestion', { name: res.entry.name });
        sound.game.suggest(layerAt(scene.displayDepth, g.mode).id);
        replay(fb, 'settle-in');
        return;
      case 'accepted': {
        this.input.value = '';
        clearDraft();
        const t = TIERS[res.entry.tier];
        fb.className = 'feedback ok';
        fb.textContent = res.corrected ? text('console.corrected', { name: res.entry.name }) : '';
        // The reveal opens from update() once the dive has landed (the round then waits on its button).
        // In Endless, cap the dive camera at the Landauer Event Horizon center so big final answers never overshoot it.
        const finaleAt = g.rules.singularityDepth;
        const diveTarget = finaleAt === null ? g.depth : Math.min(g.depth, finaleAt);
        if (res.pushed > 0) scene.diveTo(diveTarget, t.id, res.pushed);
        else scene.react(t.id);
        return;
      }
      default:
        return unreachable(res, 'Hud: a submit result');
    }
  }

  /** Play the Landauer limit's finale: the pull, the black, then Endless's last screen with the run's card under it. */
  playSingularity(rows: RecordRow[], depth: number, puzzle: number, onCardRendered?: () => void) {
    if (!this.scene) throw new Error('Hud.playSingularity before bind()');
    if (this.finalePlayed) return;
    this.finalePlayed = true;
    this.reveal.close();
    // Whatever is still landing lands now: the finale unwinds the run's whole stack.
    this.layerStack.flushTo(depth, 'endless');
    this.layerStack.foldPicture();
    this.layerStack.setFrames(framesLabel(depth));
    this.singularity.start({
      root: this.root,
      words: text('end-card.ending.message'),
      cursorWarp: (warp) => this.scene!.setCursorWarp(warp),
      hole: () => this.scene!.landauerHoleCss(),
      wake: (w) => this.scene!.wakeHole(w),
      viewShift: (px) => this.scene!.setViewShift(px),
      stack: {
        blocks: this.layerStack.blockEls(),
        counter: this.layerStack.depthEl,
      },
      onShowCard: () => {
        // The run ends here and not sooner: a reload during the finale plays it again. (The debug finale's run may stop short of the bottom.)
        const g = this.game;
        if (g?.endsAfterThisRound) g.advance(this.clock());
        this.card.show(rows, depth, puzzle, { bottom: true });
        if (onCardRendered) void this.cardEntranceDone().then(onCardRendered);
        this.announceCardSettled();
      },
    });
  }

  private readonly cardSettled: (() => void)[] = [];
  /** The current game was already over when it was set (a reload): its end card renders without an entrance. */
  private arrivedDone = false;

  /** Run `cb` whenever an end card has finished its entrance: where queued celebrations (achievements) play. */
  onEndCardSettled(cb: () => void) {
    this.cardSettled.push(cb);
  }

  private announceCardSettled() {
    void this.cardEntranceDone().then(() => this.cardSettled.forEach((cb) => cb()));
  }

  /** Resolves when the end card's entrance animations (not its looping ones) have finished, from the next frame on. */
  private async cardEntranceDone(): Promise<void> {
    await new Promise((r) => requestAnimationFrame(r));
    const anims = this.els.console.getAnimations({ subtree: true }).filter((a) => a.effect?.getComputedTiming().iterations !== Infinity);
    // A cancelled animation (the card closed mid-entrance) rejects `finished`: that's an expected end, not a failure.
    await Promise.all(anims.map((a) => a.finished.catch(() => undefined)));
  }

  /**
   * End of day: the result card, straight away (no replay): the day's backtrace, most recent frame first. Reaching
   * the end plays its entrance (sound, settle, the stack flying in); `arrived` (the game was already over when it
   * loaded, e.g. a reload) just renders it.
   */
  endOfDay(rows: RecordRow[], depth: number, puzzle: number, opts?: { arrived?: boolean }) {
    if (!this.scene) throw new Error('Hud.endOfDay before bind()');
    const arrived = opts?.arrived ?? false;
    if (!arrived) sound.game.endOfDay();
    // Clear transient info notices so they never overlap the End Card wordmark.
    this.notice.hideInfo();
    // The right-hand stack folds into the summary card: note where its blocks are before the card hides it.
    const mode = this.game?.mode ?? 'daily';
    this.layerStack.flushTo(depth, mode);
    const label = framesLabel(depth);
    this.layerStack.setFrames(label);
    const from = this.layerStack.blockRects();
    const depthFrom = this.layerStack.depthRect();
    this.card.show(rows, depth, puzzle, { still: arrived });
    this.card.flyStackIn(from, arrived || reducedMotion(), depthFrom, label);
    this.announceCardSettled();
  }

  // ---------------------------------------------------------------------------------------------
  // Debug demos (driven by the debug inspector's Events; these only show content, they never touch game state).

  /** The end card with made-up lifetime stats, for any game (even one that has not started). */
  demoEndOfDay(rows: RecordRow[], depth: number, puzzle: number, stats: Stats) {
    if (!this.game) throw new Error('Hud.demoEndOfDay before setGame()');
    this.card.reset(this.game, () => ({ kind: 'ok', stats }));
    this.endOfDay(rows, depth, puzzle);
  }

  private demoPrompt = '';

  /** Open the Card Catalog (used by the title/end-of-day buttons and the debug inspector). */
  openCatalog(entryId?: string) {
    this.finder.hide();
    // It opens at the drawer of the layer the player is at; on the title screen they are at none, so it opens where it was left.
    const g = this.game;
    const atLayer = g && this.scene && (g.phase.kind !== 'ready' || this.scrollMode) ? layerAt(this.scene.displayDepth, g.mode).id : undefined;
    // On the way down the reveal has yet to unseal what the dive passes. Those the cursor has come to are in sight already; the rest stay the reveal's to tell.
    if (g && atLayer && !this.scrollMode && !this.demo && !this.tutorial.isActive) {
      const come = Math.min(layerIndexAt(this.scene!.displayDepth, g.mode), layerIndexAt(g.depth, g.mode));
      for (const l of layersFor(g.mode).slice(0, come + 1)) catalogStore.noteReached(l.id);
    }
    this.catalog.open(entryId, atLayer);
  }

  /** Show a prompt in the console without a running round, even in scroll mode. */
  demoBegin(prompt: string) {
    this.demo = true;
    this.syncTitle();
    this.demoPrompt = prompt;
    this.root.classList.add('demo');
    this.card.hide();
    this.els.feedback.textContent = '';
    this.input.disabled = true;
    this.panel.forget();
    this.panel.show(prompt, Infinity);
  }

  /**
   * The demo's half of a landing: the reveal (the rail plays it when its dive lands). The demo presses
   * "Unwind further" itself after `autoMs`, so demos keep flowing; `then` runs on that press.
   */
  demoReveal(tier: TierId, name: string, frames: number, autoMs = REVEAL_MS, then?: () => void, opts?: { note?: string; glitchForce?: boolean }) {
    this.reveal.demo(tier, name, frames, autoMs, then, opts);
  }

  demoTableCheck(opts: TableCheckOpts) {
    this.tableCheck.run(opts);
  }

  /** Open How to Play: interactive tutorial when idle (title / end card / scroll), or the static cheat-sheet mid-stack. */
  private openHowToPlay(opener: HTMLElement) {
    if (this.tutorial.isActive) {
      this.tutorial.exit(false);
      return;
    }
    const phase = this.game?.phase.kind;
    const midGame = phase === 'reading' || phase === 'answering' || phase === 'between';
    if (midGame || this.finalePlayed) { // the lesson plays in the world, which is gone at the end of Endless
      this.howModal.toggle(opener);
      return;
    }
    void this.startTutorial(phase === 'ready' && !this.scrollMode);
  }

  /** Launch the interactive How-to-Play tutorial directly (used by Title/End-Card ? and the debug menu). */
  startTutorial(fromTitle = false) {
    // out of a finished run's house, back to where the run ended: its house is hung afresh, there
    const savedDepth = (this.wandering ? this.game?.depth : this.scene?.displayDepth) ?? this.game?.depth ?? 0;
    return this.tutorial.start({ fromTitle, savedDepth, savedScroll: this.scrollMode });
  }

  private endDemo() {
    this.demo = false;
    this.root.classList.remove('demo');
  }
}
