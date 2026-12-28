import { TIER_BLURBS } from './tier-blurbs';
import { jiggleClock, jiggleReach, jiggleSlow } from '../render/reaction-fx';
import { VERSION_LABEL } from '../version';
import { PROMPTS_PER_DAY, TRUE_ENDLESS_LAYERS, byLayer } from '../core/layers';
import { layerAt, layerIndexAt, layersFor, rulesFor } from '../core/modes';
import { TIER_IDS, TIERS, type TierId } from '../core/tiers';
import { ANSWER_MS } from '../core/modes';
import { READ_MS, type Game, type Round, type SubmitResult } from '../game/game';
import type { Stats, StatsOutcome } from '../game/stats';
import { look, reducedMotion } from '../looks';
import type { Scene } from '../render/scene';
import { FORMS, type FormId } from './forms';
import { LAYER_ART } from '../layers';
import { playOnHover, tierIcon, tierIconSmall } from './tier-icons';
import { text, variants } from '../text';
import { $, elementsOf, framesLabel, refLink, replay, setSqText, setText, sqSep } from './dom';
import { END_CARD_HTML, EndCard, rowsOf, type RecordRow , type EndlessHook } from './end-card';
import { REVEAL_HTML, REVEAL_MS, Reveal } from './reveal';
import { TableCheck, type TableCheckOpts } from './table-check';
import { TUTORIAL_QUESTION, Tutorial } from './tutorial';
import { Intro } from './intro/intro';
import { mountPrefsMenu } from './prefs-menu';
import { GameMenu, type MenuRunActions } from './menu';
import { createModal, type ModalHandle } from './modal';
import { mountTactileChrome } from './tactile';
import { TitleLogo } from './title-logo';
import { titlePlace } from './title-place';
import { LayerStack, makeLayerIcon } from './layer-stack';
import { hudBookSvg } from './manual-icon';
import { Finder, isFinderKey } from './manual/finder';
import { FieldManual } from './manual/manual';
import { manualStore } from '../game/manual';
import { sound } from '../audio/sound';
import { bankChipsFor, bankHintFor, bankSourcesFor, bankSubtitleFor } from '../data/bank';
import { PromptInfo, pixelIcon } from './prompt-info';
import { missedAnswerUrl } from './issues';
import { mountVisualViewport } from './viewport';
import { enforce } from '../core/enforce';
import { wordmarkCanvas } from './wordmark';
import { mountUiScale, toCss } from './ui-scale';
import { recordMiss } from '../game/misses';
import { House, type HouseRun, type RoomView } from './house/house';
import { InvalidRecord, store, type Codec } from '../storage';
import { pixelScale } from '../render/cursor-geom';
import { prepareSingularityScore, SingularityFinale } from '../render/singularity';

/** The answer being typed, kept across a reload of the same round (`k` is the round's draftScope). */
interface Draft {
  k: string;
  v: string;
}
const DRAFT_CODEC: Codec<Draft> = {
  decode(j) {
    const d = j as Partial<Draft> | null;
    if (d && typeof d.k === 'string' && typeof d.v === 'string') return { k: d.k, v: d.v };
    throw new InvalidRecord('the saved draft answer was not readable');
  },
};
const draftRecord = () => store.record('draft', DRAFT_CODEC);

/** Below this share of the answer time left, the watchdog goes into its low-time state. */
export const LOW_TIME = 0.25;
/** The reading phase types the call in at this many ms per character. */
const TYPE_MS = 28;
const SQ_SEP_HTML = '<span class="sq-sep" aria-hidden="true"></span>';

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** The console's BIOS footer: each line of `console.bios-footer` is a key, a space, then what it does. */
function biosFooterHtml(): string {
  return variants('console.bios-footer')
    .map((line) => {
      const sp = line.indexOf(' ');
      enforce(sp > 0, `console.bios-footer: "${line}" is not "<key> <action>"`);
      return `<b>${escapeHtml(line.slice(0, sp))}</b> ${escapeHtml(line.slice(sp + 1))}`;
    })
    .join(SQ_SEP_HTML);
}

function answerPlaceholder(): string {
  return typeof window !== 'undefined' && window.innerWidth <= 520 ? text('console.placeholder.narrow') : text('console.placeholder');
}

/** What each layer is (`LAYER_ART[id].blurb`), for the stack's tooltips. */
const LAYER_BLURBS = byLayer((id) => LAYER_ART[id].blurb);

/** How long an info notice stays before it fades (errors stay until closed). */
const NOTICE_INFO_MS = 6000;
const NOTICE_FADE_MS = 400;

/** Rounds Endless's history bar shows at once. */
const HISTORY_DESKTOP = 14;
const HISTORY_PHONE = 7;

/** How long the teleport card into Endless stays up (reduced motion: shorter, no flash). */
const TELEPORT_MS = 1800;
const TELEPORT_STILL_MS = 900;

/** 12×8 Pixel RAM Stick (DIMM) SVG for Endless lives (seated stick vs empty dark DIMM socket; docs/ui-style.md §9.4). */
export function pixelRamSvg(alive: boolean): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 12 8');
  svg.setAttribute('width', '24');
  svg.setAttribute('height', '16');
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('ram-svg');
  // 1px black outline with side DIMM retention notches (x=0,11 y=3), edge-connector seam (y=5), and off-center DDR key notch (x=6 y=6..7).
  const outline =
    '<path fill="#000" d="M0 0h12v1H0zM0 1h1v2H0zM1 3h1v1H1zM0 4h1v4H0zM11 1h1v2h-1zM10 3h1v1h-1zM11 4h1v4h-1zM1 5h10v1H1zM6 6h1v1H6zM1 7h5v1H1zM7 7h4v1H7z"/>';
  svg.innerHTML = alive
    ? outline +
      '<path fill="#2aa85e" d="M1 1h10v2H1zM2 3h8v1H2zM1 4h10v1H1z"/>' +
      '<path fill="#6ee89a" d="M1 1h10v1H1z"/>' +
      '<path fill="#1d7a46" d="M1 4h10v1H1z"/>' +
      '<path fill="#181622" d="M2 2h2v2H2zM5 2h2v2H5zM8 2h2v2H8z"/>' +
      '<path fill="#5c6578" d="M2 2h1v1H2zM5 2h1v1H5zM8 2h1v1H8z"/>' +
      '<path fill="#d98a00" d="M1 6h5v1H1zM7 6h4v1H7z"/>' +
      '<path fill="#ffd666" d="M1 6h1v1H1zM3 6h1v1H3zM5 6h1v1H5zM7 6h1v1H7zM9 6h1v1H9z"/>'
    : outline +
      '<path fill="#2c2838" d="M1 1h10v2H1zM2 3h8v1H2zM1 4h10v1H1z"/>' +
      '<path fill="#544e66" d="M1 1h10v1H1z"/>' +
      '<path fill="#1b1824" d="M2 2h2v2H2zM5 2h2v2H5zM8 2h2v2H8z"/>' +
      '<path fill="#423c54" d="M1 6h5v1H1zM7 6h4v1H7z"/>';
  return svg;
}

/** The HUD's `[data-el]` elements, checked when it mounts (src/ui/dom.ts elementsOf). */
const HUD_ELS = [
  'bar',
  'barLeft',
  'barRight',
  'caret',
  'console',
  'feedback',
  'form',
  'hearts',
  'helpBtn',
  'hudBook',
  'hudBookBadge',
  'notice',
  'noticeClose',
  'noticeText',
  'piScope',
  'plain',
  'promptChips',
  'promptInfo',
  'promptScope',
  'promptSub',
  'scrollHint',
  'secs',
  'slots',
  'srcBadge',
  'srcBook',
  'teNav',
  'titleHead',
  'titleHowBtn',
  'titleHowNote',
  'titleRules',
  'titleScreen',
  'titleStart',
  'titleStartText',
  'titleTag',
  'titleTiers',
  'titleTiersHeading',
  'watchdog',
] as const;

export class Hud {
  readonly root: HTMLElement;
  private canvas: HTMLCanvasElement;
  private els: Readonly<Record<(typeof HUD_ELS)[number], HTMLElement>>;
  private promptInfo: PromptInfo;
  private input: HTMLInputElement;
  private game: Game | undefined;
  private scene: Scene | undefined;
  private scrollMode = false;
  private lastDepth = 0;
  private lastNow = 0;
  private lag = 0;
  private lagStr = '';
  private floatEls: HTMLElement[] = [];
  private still: boolean | undefined;
  private shownFrames = -1;
  private form: FormId | undefined;
  /** The prompt line's identity (text + form); a new one restarts typing. */
  private promptKey = '';
  private barked = -1;
  /** The round whose watchdog buzzer submit has been handled (play). */
  private buzzed = -1;
  private lastReadSec = -1;
  private lastLowSec = -1;
  private slotsSig = '';
  /** The game clock (wall-clock ms in production), set by bind(). Used wherever a deadline is read or set. */
  private clock: () => number = () => Date.now();
  private demo = false;
  /** Outside answers (debug prototype, src/game/outside-check.ts): the tier a rejected guess scores if Wikipedia
   *  backs it; null (always, in production) leaves rejected guesses rejected. Set by main.ts on every (re)start. */
  outsideTier: TierId | null = null;
  private readonly mountEl: HTMLElement;
  /** A teleport into Endless is playing: the title stays hidden while the game waits to start. */
  private teleporting = false;
  private teleportTimer = 0;
  private noticeTimer = 0;
  /** Which rounds Endless's history bar shows: the latest, or a page of older ones (picked in its dropdown). */
  private historyPage: number | 'latest' = 'latest';
  /** Endless from the end card (set by main.ts); null where it isn't offered. */
  endless: () => EndlessHook | null = () => null;
  /** Ending the run from the menu (main.ts sets it once a game is up; only pooled runs ask). */
  menuRunActions: MenuRunActions | null = null;
  private readonly menu: GameMenu;
  private titleLogo: TitleLogo;
  private layerStack: LayerStack;
  private manual: FieldManual;
  private readonly finder: Finder;
  private titleOpen = false;
  /** The first-run intro, while its layer is up; and whether it still holds the title screen back. */
  private intro: Intro | undefined;
  private introHoldsTitle = false;
  private titleTimer = 0;
  private topicKey = '';
  /** Cached bottom edge of the top HUD bar (CSS px), updated on resize/slot change to avoid 60Hz forced reflow. */
  private barBottomCss = 52;
  private readonly reveal: Reveal;
  private readonly card: EndCard;
  private readonly tableCheck: TableCheck;
  private readonly howModal: ModalHandle;
  private readonly tutorial: Tutorial;
  private readonly singularity = new SingularityFinale();
  /** The way back up a finished run's stack, hanging from the round panel. */
  private readonly house: House;
  private houseShown = false;
  private singularityTriggered = false;

  /**
   * Debug hooks. `watchdogOverride` shows this share of time left instead of the game's (the rail's timer demo);
   * `formOverride` pins the console's form instead of following the layer (the rail's form preview).
   */
  watchdogOverride: ((now: number) => number) | undefined;
  formOverride: FormId | undefined;
  quipProvider: ((round: number, r: Round, kind: TierId | 'timeout') => string | undefined) | undefined;
  onPropCollect: (() => void) | undefined;

  constructor(mount: HTMLElement) {
    this.mountEl = mount;
    // The scene is a full-bleed backdrop; every piece of UI floats over it as a panel.
    mount.innerHTML = `
      <canvas class="scene" aria-label="Your cursor descending through the software stack"></canvas>
      <header class="bar" data-el="bar">
        <span class="bar-left" data-el="barLeft"><button type="button" class="hud-book float" data-el="hudBook" aria-label="Field Manual"><span class="hud-book-badge" data-el="hudBookBadge" hidden></span></button></span>
        <span class="bar-mid"><span class="chip slots float" data-el="slots" aria-label="Round scores"></span></span>
        <span class="bar-right" data-el="barRight"><span class="chip hearts float" data-el="hearts" hidden></span><button type="button" class="ui-key ui-key--icon help-btn float" data-el="helpBtn" aria-label="How to play" aria-haspopup="dialog" aria-expanded="false" aria-controls="title-how">?</button></span>
      </header>
      <div class="notice" data-el="notice" role="alert" hidden><span data-el="noticeText"></span><button type="button" class="ui-key ui-key--icon notice-close" data-el="noticeClose" aria-label="Dismiss">×</button></div>
      <nav class="chip te-nav float" data-el="teNav" hidden aria-label="True Endless realms"></nav>
      <section class="title-screen" data-el="titleScreen" aria-label="Nullion" hidden>
        <div class="title-head" data-el="titleHead"></div>
        <div class="title-foot">
          <p class="title-tag" data-el="titleTag"></p>
          <button type="button" class="ui-key ui-key--primary title-start" data-el="titleStart"><span data-el="titleStartText"></span><span class="title-arrow" aria-hidden="true">▾</span></button>
          <button type="button" class="ui-key ui-key--secondary title-how-btn" data-el="titleHowBtn" aria-haspopup="dialog" aria-expanded="false" aria-controls="title-how">${escapeHtml(text('title.how.button'))}</button>
          <div class="build-tag title-build" aria-label="Version">${VERSION_LABEL}</div>
        </div>
      </section>
      <section class="console panel float" data-el="console" aria-label="Prompt">
        <div class="titlebar" data-el="titlebar" aria-hidden="true"><span class="close">x</span></div>
        <div class="watchdog" data-el="watchdogWrap"><div class="watchdog-fill" data-el="watchdog"></div></div>
        <div class="prompt-head"><button type="button" class="src-book" data-el="srcBook" aria-expanded="false" aria-controls="prompt-info" hidden></button><div class="prompt-text"><div class="plain" data-el="plain"></div><div class="prompt-scope" data-el="promptScope" hidden><span class="prompt-chips" data-el="promptChips" hidden></span><p class="prompt-sub" data-el="promptSub" hidden></p><span class="src-badge" data-el="srcBadge" role="group" aria-label="${escapeHtml(text('console.sources.label'))}" hidden></span></div></div></div>
        <div class="prompt-info" id="prompt-info" data-el="promptInfo" data-open="false"><div class="pi-inner"><p class="pi-scope" data-el="piScope"></p></div></div>
        <form class="prompt-line" data-el="form" autocomplete="off">
          <label for="guess" class="caret" data-el="caret">&gt;</label>
          <input id="guess" name="guess" aria-label="Your answer" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" enterkeyhint="send" placeholder="${escapeHtml(text('console.placeholder'))}" /><kbd class="enter-key" aria-hidden="true">⏎</kbd>
          <span class="wd-secs" data-el="secs" aria-hidden="true"></span>
          <span class="bracket" aria-hidden="true">]</span>
          <button type="submit" class="ok-btn">${escapeHtml(text('console.ok'))}</button>
          <button type="button" class="ui-key ui-key--primary rv-show" data-el="rvShow" hidden aria-label="Show the reveal again">show ▴</button>
          <button type="button" class="ui-key ui-key--primary rv-next" data-el="rvNext">${escapeHtml(text('console.next'))} ▾</button>
        </form>
        <div class="bios-footer" aria-hidden="true">${biosFooterHtml()}</div>
        <output class="feedback" data-el="feedback" aria-live="polite"></output>
${END_CARD_HTML}
        <div class="scroll-hint" data-el="scrollHint" hidden>${variants('console.scroll-hint').map(escapeHtml).join(SQ_SEP_HTML)}</div>
      </section>
${REVEAL_HTML}`;
    this.root = mount;
    this.canvas = $(mount, 'canvas');
    this.input = $(mount, '#guess');
    // Unified Windowed Modal for How to Play (accessible from both Title and header `?` key anytime).
    this.howModal = createModal(mount, {
      id: 'title-how',
      title: 'How to play',
      backdropDataEl: 'titleHow',
      dialogClass: 'title-how-modal',
      onOpen: () => {
        this.els.titleHowBtn.setAttribute('aria-expanded', 'true');
        this.els.helpBtn.setAttribute('aria-expanded', 'true');
      },
      onClose: () => {
        this.els.titleHowBtn.setAttribute('aria-expanded', 'false');
        this.els.helpBtn.setAttribute('aria-expanded', 'false');
      },
    });
    this.howModal.body.innerHTML = `
      <ul class="title-rules" data-el="titleRules"></ul>
      <div class="title-how-title title-how-sub" data-el="titleTiersHeading"></div>
      <ol class="title-tiers" data-el="titleTiers"></ol>
      <p class="title-how-note" data-el="titleHowNote"></p>`;
    this.els = elementsOf(mount, HUD_ELS);
    this.promptInfo = new PromptInfo({
      book: this.els.srcBook as HTMLButtonElement,
      area: this.els.promptInfo,
      scope: this.els.piScope,
      row: this.els.promptScope,
      chips: this.els.promptChips,
      sub: this.els.promptSub,
      badge: this.els.srcBadge,
    });
    this.titleLogo = new TitleLogo();
    this.els.titleHead.append(this.titleLogo.canvas);
    this.layerStack = new LayerStack((id) => sound.stackCrunch(id), LAYER_BLURBS);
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
      openManual: () => this.openManual(),
      endless: () => this.endless(),
      ending: (at) => {
        this.root.classList.toggle('end-up', at !== null);
        this.root.classList.toggle('end-down', at !== null && at.down > 0);
        this.root.style.setProperty('--end-down', String(at?.down ?? 1));
        this.root.style.setProperty('--end-dim', String(at?.dim ?? 0));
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
      showPrompt: (prompt, elapsed) => this.showPrompt(prompt, elapsed),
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
    this.manual = new FieldManual(document.body); // above the HUD's stacking context (and the debug inspector)
    this.finder = new Finder(document.body, { open: (entryId) => this.openManual(entryId) });
    window.addEventListener('keydown', (ev) => {
      if (this.root.isConnected && isFinderKey(ev) && this.find()) ev.preventDefault(); // else it is the browser's
    });
    this.els.hudBook.prepend(hudBookSvg(32));
    this.els.hudBook.addEventListener('click', () => this.openManual());
    const syncManualBadges = () => {
      const unread = manualStore.unreadCount();
      this.els.hudBookBadge.textContent = String(unread);
      this.els.hudBookBadge.hidden = unread === 0;
      this.els.hudBook.classList.toggle('has-unread', unread > 0);
      this.els.hudBook.setAttribute('aria-label', unread > 0 ? `Field Manual (${unread} new)` : 'Field Manual');
    };
    syncManualBadges();
    manualStore.subscribe(syncManualBadges);
    this.els.titleTag.textContent = text('title.tag');
    this.els.titleStartText.textContent = text('title.start');
    setSqText(this.els.titleTiersHeading, text('title.tiers.heading'));
    this.els.titleHowNote.textContent = text('title.how.midgame');
    this.buildTitleRules();
    this.buildTitleTiers();
    const prefsMenu = mountPrefsMenu(mount, this.els.barRight);
    this.menu = new GameMenu(mount, this.els.barLeft, {
      game: () => this.game,
      clock: () => this.clock(),
      busy: () => this.isBusy() || (this.house.isOpen && !(this.card.isShown && !this.card.isStowed)),
      openManual: () => this.openManual(),
      openSettings: () => prefsMenu.open(),
      runActions: () => {
        const a = this.menuRunActions;
        if (!a) throw new Error('menu: a pooled run without run actions (main.ts sets hud.menuRunActions)');
        return a;
      },
    });
    this.house = new House(mount, $(mount, '.bar-mid'), this.els.slots, {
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
    this.floatEls = [...mount.querySelectorAll<HTMLElement>('.float')];
    mountTactileChrome(); // on document.body: the Field Manual mounts there, outside #app
    // Lives as long as the page (one Hud per page), so its cleanup is never needed.
    // The zoom first: the viewport tracker converts its pixels with it (and its resize listener runs after).
    mountUiScale();
    mountVisualViewport();
    this.measureBarBottom();
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => this.measureBarBottom()).observe(this.els.bar);
    }
    window.addEventListener('resize', () => this.measureBarBottom());
  }

  private measureBarBottom() {
    const b = Math.ceil(toCss(this.els.bar.getBoundingClientRect().bottom));
    if (b > 0) this.barBottomCss = b;
  }

  /** The rules, with every number read from the game's own constants. */
  private buildTitleRules() {
    const frames = TIER_IDS.map((id) => TIERS[id].frames);
    const lines = [
      text('title.rule.prompts', { prompts: PROMPTS_PER_DAY, seconds: ANSWER_MS / 1000 }),
      text('title.rule.answer'),
      text('title.rule.frames', { min: Math.min(...frames), max: Math.max(...frames) }),
      text('title.rule.depth'),
      text('title.rule.bugs'),
      text('title.rule.same'),
      text('title.rule.midnight'),
    ];
    this.els.titleRules.replaceChildren(
      ...lines.map((t) => {
        const li = document.createElement('li');
        setSqText(li, t);
        return li;
      }),
    );
  }

  private buildTitleTiers() {
    const ol = this.els.titleTiers;
    ol.replaceChildren();
    for (const id of TIER_IDS) {
      const t = TIERS[id];
      const li = document.createElement('li');
      const name = refLink(t.name, t.wiki, t.name);
      name.title = TIER_BLURBS[id];
      name.classList.add('tt-name', `tier-${t.id}`);
      const frames = document.createElement('span');
      frames.className = 'tt-frames';
      frames.textContent = `+${t.frames}`;
      const icon = tierIcon(t.id);
      playOnHover(li, icon);
      li.append(icon, name, frames);
      ol.append(li);
    }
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
    return this.menu.isOpen || this.manual.isOpen || this.finder.isOpen || this.howModal.isOpen() || this.root.querySelector('.ui-modal-backdrop:not([hidden])') !== null;
  }

  /** Something has the keys to itself: a dialog, How to play or the intro. */
  private isBusy(): boolean {
    return this.hasOpenOverlay() || this.tutorial.isActive || this.introHoldsTitle || this.intro !== undefined;
  }

  /** The loading screen is up, or about to be: main.ts says. */
  isLoading: () => boolean = () => false;

  /** The cursor into the search of the Field Manual: its own line while it is open, else the finder over the game. False where neither can be had now. */
  private find(): boolean {
    if (this.manual.isOpen) return this.manual.find();
    if ((this.isBusy() || (this.finalePlayed && !this.card.isShown) || this.isLoading()) && !this.finder.isOpen) return false;
    this.finder.show();
    return true;
  }

  bind(scene: Scene, now: () => number) {
    this.scene = scene;
    this.clock = now;
    scene.onDive = (tier, from, to) => this.layerStack.showRarity(tier, from, to);
    // Entering a layer (on a dive, in the replay, at boot) shows its name card.
    const submitGuess = () => {
      if (this.tutorial.handleSubmit(this.input.value, now())) return;
      if (this.singularityTriggered || this.singularity.isActive) return;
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
      this.saveDraft();
      if (!this.input.classList.contains('corrected')) return;
      this.input.classList.remove('corrected');
      this.els.feedback.textContent = '';
    });

    this.els.noticeClose.addEventListener('click', () => (this.els.notice.hidden = true));

    // Title screen: "Unwind the stack" dives into round 1. Hovering or clicking the logo triggers a glitch pulse.
    this.titleLogo.onBurst = (ev) => {
      const foot = this.els.titleScreen.querySelector('.title-foot');
      enforce(foot, 'hud: the title screen has no start card');
      scene.triggerTitleGlitch(ev, [foot.getBoundingClientRect()]);
      sound.playTitleGlitch(ev.kind);
    };
    this.els.titleStart.addEventListener('click', () => this.startFromTitle(now()));
    this.els.titleStart.addEventListener('pointerenter', () => this.titleLogo.pulse('bitflip'));
    this.titleLogo.canvas.addEventListener('click', () => this.titleLogo.pulse());
    this.els.titleHowBtn.addEventListener('click', () => this.openHowToPlay(this.els.titleHowBtn));
    this.els.helpBtn.addEventListener('click', () => this.openHowToPlay(this.els.helpBtn));

    // Smart-Context prop-snap loop (docs/ui-style.md §7.3): fly photos directly to the top-left Book icon.
    scene.snapTarget = () => {
      const book = this.els.hudBook;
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

    // Scroll-only mode: fast, responsive free movement through the entire Daily or Endless stack.
    let scrollTarget = 0;
    const nudge = (d: number) => {
      const rules = rulesFor(this.game?.mode ?? 'daily');
      const cap = rules.maxDepth + rules.scroll.capExtra;
      // Accumulate on scrollTarget so rapid wheel/trackpad flicks aren't swallowed by camera smoothing
      if (Math.abs(scrollTarget - scene.displayDepth) > rules.scroll.snapGap) {
        scrollTarget = scene.displayDepth;
      }
      scrollTarget = Math.min(cap, Math.max(0, scrollTarget + d));
      scene.setTarget(scrollTarget);
    };
    window.addEventListener(
      'wheel',
      (ev) => {
        if (!this.scrollMode || ev.target instanceof HTMLInputElement || ev.target instanceof HTMLSelectElement) return;
        // Panels scroll themselves, as does anything marked `data-own-scroll` (the debug menu and rail: production code
        // never names debug classes, which the deploy's leak check enforces).
        if (ev.target instanceof Element && ev.target.closest('.panel, [data-own-scroll], .mn, .ui-modal-backdrop')) return;
        ev.preventDefault();
        const mult = ev.shiftKey ? 3 : 1;
        nudge((ev.deltaY / rulesFor(this.game?.mode ?? 'daily').scroll.wheelDivisor) * mult);
      },
      { passive: false },
    );
    // Touch-drag scrolling for scroll-only mode (and True Endless) on phones and tablets.
    let touchY = 0;
    let touchActive = false;
    window.addEventListener(
      'touchstart',
      (ev) => {
        if (!this.scrollMode || ev.touches.length !== 1) {
          touchActive = false;
          return;
        }
        const target = ev.target;
        if (
          target instanceof Element &&
          target.closest('.panel, [data-own-scroll], .mn, .ui-modal-backdrop, .layer-stack, .bar, .te-nav, input, select, button, a')
        ) {
          touchActive = false;
          return;
        }
        touchY = ev.touches[0]!.clientY;
        touchActive = true;
      },
      { passive: true },
    );
    window.addEventListener(
      'touchmove',
      (ev) => {
        if (!touchActive || !this.scrollMode || ev.touches.length !== 1) return;
        const y = ev.touches[0]!.clientY;
        const dy = touchY - y;
        touchY = y;
        if (Math.abs(dy) < 0.5) return;
        ev.preventDefault();
        nudge(dy / (rulesFor(this.game?.mode ?? 'daily').scroll.wheelDivisor * 0.6));
      },
      { passive: false },
    );
    const endTouchScroll = () => {
      touchActive = false;
    };
    window.addEventListener('touchend', endTouchScroll, { passive: true });
    window.addEventListener('touchcancel', endTouchScroll, { passive: true });
    window.addEventListener('keydown', (ev) => {
      if (!this.root.isConnected || this.manual.isOpen || this.finder.isOpen) return; // the Field Manual and its finder have the keys while they are open
      if (ev.key === 'Enter' && !ev.defaultPrevented && !ev.metaKey && !ev.ctrlKey && !ev.altKey && this.reveal.isOpen && !this.hasOpenOverlay() && !this.singularityTriggered && !this.singularity.isActive) {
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
      if (!this.scrollMode || ev.target instanceof HTMLInputElement || ev.target instanceof HTMLSelectElement) return;
      const rules = rulesFor(this.game?.mode ?? 'daily');
      if (ev.key === 'Home') {
        ev.preventDefault();
        scrollTarget = 0;
        scene.setTarget(0);
        return;
      }
      if (ev.key === 'End') {
        ev.preventDefault();
        scrollTarget = rules.maxDepth;
        scene.setTarget(scrollTarget);
        return;
      }
      const step = {
        ArrowDown: rules.scroll.arrowStep,
        ArrowUp: -rules.scroll.arrowStep,
        PageDown: rules.scroll.pageStep,
        PageUp: -rules.scroll.pageStep,
      }[ev.key];
      if (step === undefined) return;
      ev.preventDefault();
      nudge(step);
    });
  }

  /**
   * Smart-Context catch rule when a first-sighting prop photo reaches the top-left Book icon:
   * - Always bounce the book icon (except under reduced motion).
   * - Never interrupt an active prompt clock (`reading` / `answering`).
   * - Never replace something that is open: the finder with what is typed in it, a page being read, a dialog.
   * - When idle/exploring (stowed Reveal, End Card, Title, Scroll mode), open the Field Manual at the new entry.
   */
  private onPropSnapLanded(entryId: string) {
    this.onPropCollect?.();
    const book = this.els.hudBook;
    if (book && !reducedMotion()) {
      book.classList.remove('is-catching');
      void book.offsetWidth;
      book.classList.add('is-catching');
    }
    const phase = this.game?.phase.kind;
    const timerActive = phase === 'reading' || phase === 'answering';
    if (!timerActive && !this.hasOpenOverlay()) {
      this.openManual(entryId);
    }
  }

  private draftScope(g: Game | undefined): string | null {
    if (!g || this.demo || this.scrollMode || g.phase.kind !== 'answering') return null;
    const r = g.rounds[g.phase.round];
    if (!r) return null;
    return `${g.runId}:${g.phase.round}:${r.question.id}`;
  }

  private saveDraft() {
    const key = this.draftScope(this.game);
    const val = this.input.value;
    if (!key || !val) draftRecord().remove();
    else draftRecord().write({ k: key, v: val }); // unavailable or full: the draft just isn't kept
  }

  private clearDraft() {
    draftRecord().remove();
  }

  private restoreDraft(g: Game) {
    const key = this.draftScope(g);
    const r = key ? draftRecord().read() : null;
    if (r?.kind === 'ok' && r.value.k === key) {
      this.input.value = r.value.v;
      return;
    }
    this.input.value = '';
  }

  setGame(g: Game, _dateLabel: string, statsSource?: () => StatsOutcome) {
    if (this.tutorial.isActive) this.tutorial.exit(false);
    this.singularity.stop();
    this.singularityTriggered = false;
    this.game = g;
    // A game that arrives already over (a reload of a finished day or run) shows its end card at once, no entrance.
    this.arrivedDone = g.phase.kind === 'done';
    if (g.rules.singularityDepth !== null) prepareSingularityScore();
    this.houseShown = false;
    this.house.offer(undefined);
    this.historyPage = 'latest';
    this.restoreDraft(g);
    // Match input disabled state to the incoming game's phase immediately so a restored buzzer draft isn't dropped on mode switch.
    this.input.disabled = g.phase.kind !== 'answering';
    // The watchdog submits whatever is typed when it fires (Game.tick).
    g.draft = () => (this.input.disabled ? '' : this.input.value);
    this.els.notice.hidden = true;
    this.endDemo();
    // A restored `between` round already barked/buzzed before reload; skip re-firing those side effects.
    this.barked = g.phase.kind === 'between' ? g.phase.round : -1;
    this.buzzed = g.phase.kind === 'between' ? g.phase.round : -1;
    this.lastReadSec = -1;
    this.lastLowSec = -1;
    this.slotsSig = '';
    sound.stopReactions();
    this.reveal.reset(g);
    this.scene?.setVignette(false);
    this.scene?.setHold(false, true);
    this.promptKey = '';
    this.card.reset(g, statsSource);
    this.els.feedback.textContent = '';
    this.howModal.setOpen(false);
    this.layerStack.flushTo(g.depth, g.mode);
    this.syncSlots(g);
    this.syncTrueEndlessNav(g.rules.realmNav);
    this.syncTitle();
  }

  /** Populate the LHS True Endless realm navigator (small icons + on-hover names + click-to-scroll). */
  private syncTrueEndlessNav(show: boolean) {
    const nav = this.els.teNav;
    if (!nav) return;
    nav.hidden = !show;
    if (!show) return;
    if (nav.childElementCount === 0) {
      for (const l of TRUE_ENDLESS_LAYERS) {
        const theme = LAYER_ART[l.id].stackTheme;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'te-nav-btn';
        btn.dataset.layer = l.id;
        btn.setAttribute('aria-label', l.name);
        btn.title = l.name;
        btn.style.setProperty('--te-accent', theme.accent);
        const icon = makeLayerIcon(theme);
        const tip = document.createElement('span');
        tip.className = 'te-nav-tip';
        tip.textContent = l.name;
        btn.append(icon, tip);
        btn.onclick = () => this.scene?.setTarget(l.from + 2);
        nav.append(btn);
      }
    }
  }

  /**
   * Wire the debug-build top-right Endless mode dropdown (off / endless / true-endless). Mode strings are compared
   * here only as the dropdown's option identity (the `<select>` values and its CSS class), not as game rules.
   */

  /** Render the 7 round score slots (Daily), or the hearts, the answer history and the round counter (Endless). */
  private syncSlots(g: Game) {
    const active = g.phase.kind === 'reading' || g.phase.kind === 'answering' || g.phase.kind === 'between' ? g.phase.round : -1;
    // Hold the current round's slot at '-' while its dive is still sinking so we never spoil the tier/score early.
    const pendingSink =
      g.phase.kind === 'between' && (Boolean(this.scene?.diving) || this.reveal.shownRound < g.phase.round) ? g.phase.round : -1;
    const state = (i: number): string => {
      const r = g.rounds[i]!;
      if (i === pendingSink) return '-';
      if (r.locked) return `${r.locked.entry.tier}:${r.locked.pushed}`;
      return r.miss === 'timeout' || g.phase.kind === 'done' || (active > i && !r.locked) ? '0' : '-';
    };
    this.els.hearts.hidden = g.rules.roundCounter !== 'hearts';
    if (g.rules.roundCounter === 'hearts') return this.syncEndlessBar(g, active, state);
    const sig = `${active}|${pendingSink}|` + g.rounds.map((_, i) => state(i)).join(',');
    if (sig === this.slotsSig) return;
    this.slotsSig = sig;
    const wrap = this.els.slots;
    wrap.replaceChildren(...g.rounds.map((r, i) => this.roundSlot(r, i, state(i), active)));
    this.measureBarBottom();
  }

  /**
   * One round's slot. A played round shows the cursor in its tier's pose; hover, focus or tap expands it to the
   * answer, the tier and the frames it pushed. Rounds still to come are a dim dash.
   */
  private roundSlot(r: Round, i: number, state: string, active: number): HTMLElement {
    const s = document.createElement('span');
    s.className = 'slot';
    s.dataset.round = String(i);
    const expand = (label: string) => {
      s.tabIndex = 0;
      s.setAttribute('aria-label', label);
      const x = document.createElement('span');
      x.className = 'slot-x';
      setSqText(x, label);
      s.append(x);
    };
    if (state !== '-' && r.locked) {
      const t = TIERS[r.locked.entry.tier];
      s.dataset.tier = t.id;
      s.append(tierIconSmall(t.id));
      expand(`#${i + 1} ${r.locked.entry.name} ▪ ${t.name} ▪ +${r.locked.pushed}`);
    } else if (state === '0') {
      s.classList.add('miss');
      s.append(tierIconSmall('timeout'));
      expand(`#${i + 1} ${r.miss === 'timeout' ? 'timed out' : 'skipped'} ▪ +0`);
    } else {
      s.classList.add('pending');
      s.textContent = '-';
      if (i === active) s.classList.add('active');
      s.title = `Round ${i + 1}`;
    }
    return s;
  }

  /**
   * Endless's bar: the hearts, then the answer history (the last 14 rounds, 7 on a phone; once a run is longer, a
   * dropdown on the left picks older ones by number: "1–14", "15–28", …), then the round counter.
   */
  private syncEndlessBar(g: Game, active: number, state: (i: number) => string) {
    const hearts = g.rules.hearts;
    enforce(hearts, `mode ${g.mode} counts hearts but has no heart rules`);
    const per = window.matchMedia('(max-width: 480px)').matches ? HISTORY_PHONE : HISTORY_DESKTOP;
    const n = g.rounds.length;
    const pages = Math.ceil(n / per);
    if (this.historyPage !== 'latest' && this.historyPage >= pages) this.historyPage = 'latest';
    const from = this.historyPage === 'latest' ? Math.max(0, n - per) : this.historyPage * per;
    const to = Math.min(n, from + per);
    const left = g.hearts;
    const shown: number[] = [];
    for (let i = from; i < to; i++) shown.push(i);
    const sig = `endless|${left}|${n}|${per}|${this.historyPage}|${active}|` + shown.map(state).join(',');
    if (sig === this.slotsSig) return;
    this.slotsSig = sig;
    const wrap = this.els.slots;
    wrap.replaceChildren();
    wrap.setAttribute('aria-label', `Rounds ${from + 1} to ${to} of ${n}`);
    // The RAM sticks sit in their own chip in the top-right bar (12×8 Pixel DIMMs).
    const heartsEl = this.els.hearts;
    heartsEl.replaceChildren();
    heartsEl.setAttribute('aria-label', `${left} of ${hearts.max} RAM sticks`);
    for (let i = 0; i < hearts.max; i++) {
      const alive = i < left;
      const f = document.createElement('span');
      f.className = alive ? 'slot heart' : 'slot heart lost';
      f.dataset.alive = String(alive);
      f.append(pixelRamSvg(alive));
      f.title = alive ? 'RAM stick: a timeout or skip blows one' : 'Empty DIMM slot: a Bit Flip or more frames reseat it';
      heartsEl.append(f);
    }
    if (n > per) {
      const pager = document.createElement('span');
      pager.className = 'history-pager';
      pager.setAttribute('role', 'group');
      pager.setAttribute('aria-label', 'Round history pages');

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'ui-key ui-key--quiet history-prev';
      prevBtn.textContent = '◀';
      prevBtn.setAttribute('aria-label', 'Earlier rounds');
      prevBtn.disabled = this.historyPage === 0;
      prevBtn.addEventListener('click', () => {
        if (this.historyPage === 'latest') {
          this.historyPage = Math.max(0, Math.floor((from - 1) / per));
        } else {
          this.historyPage = Math.max(0, this.historyPage - 1);
        }
        this.syncSlots(g);
      });

      const range = document.createElement('span');
      range.className = 'history-range';
      range.textContent = `${from + 1}–${to}`;

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'ui-key ui-key--quiet history-next';
      nextBtn.textContent = '▶';
      nextBtn.setAttribute('aria-label', 'Later rounds');
      nextBtn.disabled = this.historyPage === 'latest';
      nextBtn.addEventListener('click', () => {
        if (this.historyPage === 'latest') return;
        const nextPage = this.historyPage + 1;
        this.historyPage = nextPage >= pages - 1 ? 'latest' : nextPage;
        this.syncSlots(g);
      });

      pager.append(prevBtn, range, nextBtn);
      wrap.append(pager);
    }
    for (const i of shown) wrap.append(this.roundSlot(g.rounds[i]!, i, state(i), active));
    const rc = document.createElement('span');
    rc.className = 'slot endless-round';
    rc.textContent = `#${n}`;
    rc.title = `Endless round ${n}`;
    wrap.append(rc);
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
    clearTimeout(this.teleportTimer);
    this.mountEl.querySelector('.teleport')?.remove();
    // The end card's white-out hands over to the teleport's flash, which starts white.
    for (const w of document.querySelectorAll('.endless-whiteout')) w.remove();
    const still = reducedMotion();
    const card = document.createElement('div');
    card.className = still ? 'teleport still-tp' : 'teleport';
    if (goesOn) card.classList.add('goes-on');
    card.setAttribute('role', 'status');
    card.setAttribute('aria-label', 'nullion endless');
    const word = wordmarkCanvas('nullion', 6);
    word.classList.add('tp-word');
    const sub = wordmarkCanvas('ENDLESS', 3);
    sub.classList.add('tp-sub');
    card.append(word, sub);
    this.mountEl.append(card);
    const fresh = g.phase.kind === 'ready';
    this.teleporting = fresh;
    this.syncTitle();
    sound.unlock();
    sound.diveStart();
    this.teleportTimer = window.setTimeout(() => {
      card.remove();
      this.teleporting = false;
      if (fresh && this.game === g && g.phase.kind === 'ready') {
        g.start(this.clock());
        this.onPhaseChange();
      }
    }, still ? TELEPORT_STILL_MS : TELEPORT_MS);
  }

  /** The intro is about to play: the UI stays hidden, and out of reach, while the day loads. */
  expectIntro() {
    this.introHoldsTitle = true;
    this.root.classList.add('in-intro');
    this.root.inert = true;
  }

  /** The loading screen has gone. Into Endless there is no title: `teleportIn` follows. */
  uncover(toTitle: boolean) {
    this.introHoldsTitle = false;
    this.root.classList.remove('in-intro');
    this.root.inert = false;
    if (toTitle) this.syncTitle();
  }

  /** The intro won't play after all: on to the title. */
  dropIntro() {
    this.introHoldsTitle = false;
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
    this.introHoldsTitle = true;
    this.demo = true;
    this.demoPrompt = TUTORIAL_QUESTION.prompt;
    this.root.classList.add('demo');
    if (this.form) this.showPrompt(this.demoPrompt, Infinity); // else the first update() shows it, with the form it picks
    this.input.disabled = true;
    this.syncTitle();
    this.intro = new Intro({
      world: scene,
      root: this.root,
      prompt: this.els.console,
      input: this.input,
      reset: () => {
        this.endDemo();
        this.layerStack.closeRarity(0);
        this.layerStack.flushTo(0, g.mode);
      },
      toTitle: () => {
        this.introHoldsTitle = false;
        this.syncTitle();
      },
      play: () => {
        if (this.game !== g || g.phase.kind !== 'ready') return; // the day was restarted from the debug menu meanwhile
        g.start(this.clock());
        this.introHoldsTitle = false;
        this.onPhaseChange();
      },
      done: () => {
        this.intro = undefined;
        this.introHoldsTitle = false;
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
    const on = g !== undefined && face != null && g.phase.kind === 'done' && !this.demo && !this.scrollMode && !this.tutorial.isActive && !this.intro && (!this.finalePlayed || this.card.isShown) && layerIndexAt(g.depth, g.mode) > 0;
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

  /** Whether the world may take steps long enough to be seen: not while the intro's film runs. */
  get worldMayBuild(): boolean {
    return this.intro?.letsBuild ?? true;
  }

  private startFromTitle(now: number) {
    const g = this.game;
    if (!g || g.phase.kind !== 'ready') return;
    sound.unlock();
    sound.diveStart();
    this.hideTitle();
    this.scene?.introDive();
    g.start(now);
    this.onPhaseChange();
  }

  private syncTitle() {
    const want = this.game?.phase.kind === 'ready' && !this.scrollMode && !this.demo && !this.teleporting && !this.introHoldsTitle;
    if (want) this.showTitle();
    else this.hideTitle();
  }

  private showTitle() {
    clearTimeout(this.titleTimer);
    const el = this.els.titleScreen;
    this.positionTitle();
    el.classList.remove('out');
    el.hidden = false;
    this.root.classList.add('on-title');
    if (!this.titleOpen) {
      this.titleOpen = true;
      this.titleLogo.start();
      this.els.titleStart.focus({ preventScroll: true });
    }
  }

  private hideTitle() {
    this.root.classList.remove('on-title');
    if (!this.titleOpen) {
      this.els.titleScreen.hidden = true;
      return;
    }
    this.titleOpen = false;
    this.titleLogo.stop();
    this.scene?.clearTitleGlitches();
    this.howModal.setOpen(false);
    const el = this.els.titleScreen;
    el.classList.add('out');
    clearTimeout(this.titleTimer);
    this.titleTimer = window.setTimeout(() => {
      el.hidden = true;
      el.classList.remove('out');
    }, 220);
  }

  /** Frame the live cursor's bracket mark between the pixel wordmark above and the CTA below. */
  private positionTitle() {
    const scene = this.scene;
    if (!scene) return;
    const mark = scene.markCss();
    const logo = this.els.titleScreen.querySelector<HTMLElement>('.title-logo')!.offsetHeight;
    const { logoBottom, footTop } = titlePlace(toCss(window.innerWidth || 1280), toCss(window.innerHeight || 800), mark, logo);
    const st = this.els.titleScreen.style;
    st.setProperty('--logo-bottom', `${logoBottom}px`);
    st.setProperty('--foot-top', `${footTop}px`);
  }

  /** The game's phase changed: the console settles into its new content. */
  /** A run just ended from the menu: drop its open reveal (the end card follows on the next update). */
  runAborted() {
    this.reveal.close(false);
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
    if (this.titleOpen) this.positionTitle();
    const activeMode = this.game?.mode ?? 'daily';
    this.updateMotion(now, depthShown);
    this.mirrorReaction(now);
    this.reveal.update(now);
    this.layerStack.tickRarity(depthShown);
    this.layerStack.setRightReserve(this.scene?.uiReserveRightCss ?? 0);
    this.layerStack.setTopOffset(this.barBottomCss > 0 ? Math.max(50, this.barBottomCss + 6) : 52);
    this.layerStack.setVisible(!this.titleOpen && look('layerStack') === 'on');
    // In active play (and the interactive tutorial), hold the RHS stack during dives so newly reached layers appear only when triggered.
    // The intro's fall is only a taste: its stack stays as it is.
    if (!this.tutorial.isActive && !this.intro && (this.scrollMode || this.demo || !this.game || this.game.phase.kind === 'ready')) {
      this.layerStack.sync(depthShown, activeMode, { animate: !this.scrollMode, reduced: reducedMotion() });
    }
    if (rulesFor(activeMode).realmNav && !this.els.teNav.hidden) {
      const curId = layerAt(Math.max(0, depthShown), activeMode).id;
      for (const btn of this.els.teNav.querySelectorAll<HTMLElement>('.te-nav-btn')) {
        btn.classList.toggle('active', btn.dataset.layer === curId);
      }
    }
    this.tutorial.update(wall);
    const tutFrames = this.tutorial.displayedFrames();
    const frames = tutFrames !== undefined ? tutFrames : Math.round(depthShown);
    if (frames !== this.shownFrames) {
      this.shownFrames = frames;
      this.layerStack.setFrames(framesLabel(frames));
    }
    const form = this.formOverride ?? LAYER_ART[layerAt(depthShown, activeMode).id].form;
    if (form !== this.form) this.applyForm(form);

    const override = this.watchdogOverride?.(now);
    this.root.classList.toggle('wd-demo', override !== undefined);
    if (override !== undefined) this.setWatchdog(override, ANSWER_MS);

    const g = this.game;
    this.syncPromptInfo(g);
    if (!g || this.demo || this.scrollMode) {
      if (this.topicKey !== '') {
        this.topicKey = '';
        this.scene?.setQuestionTopic?.(undefined, 0);
      }
      return;
    }

    const p = g.phase;
    const r = g.current();
    const wantTopic = r && (p.kind === 'reading' || p.kind === 'answering' || p.kind === 'between') ? `${g.puzzle}|${p.round}|${r.question.id}` : '';
    if (wantTopic !== this.topicKey) {
      this.topicKey = wantTopic;
      this.scene?.setQuestionTopic?.(wantTopic ? r!.question.id : undefined, wantTopic ? g.puzzle * 31 + (p.kind === 'reading' || p.kind === 'answering' || p.kind === 'between' ? p.round : 0) : 0);
    }
    let left: number;
    this.els.console.classList.toggle('resting', p.kind === 'between');
    this.els.console.classList.toggle('reading', p.kind === 'reading');
    if (p.kind === 'reading') {
      // A short boot beat: the question types in while the input is grayed out with a 3s → 2s → 1s countdown.
      this.showPrompt(r!.question.prompt, wall - (p.until - READ_MS));
      const secs = Math.max(1, Math.ceil((p.until - wall) / 1000));
      if (secs !== this.lastReadSec) {
        this.lastReadSec = secs;
        sound.countdownTick(secs, layerAt(depthShown, g.mode).id);
      }
      const wantPlaceholder = text('console.countdown', { secs });
      if (this.input.placeholder !== wantPlaceholder) this.input.placeholder = wantPlaceholder;
      left = 1;
      this.input.disabled = true;
    } else if (p.kind === 'answering') {
      this.showPrompt(r!.question.prompt, Infinity);
      left = p.until === null ? 1 : Math.max(0, (p.until - wall) / g.answerMs);
      const ph = answerPlaceholder();
      if (this.input.placeholder !== ph) this.input.placeholder = ph;
      if (this.input.disabled) {
        this.lastReadSec = -1;
        this.lastLowSec = -1;
        sound.roundOpen(layerAt(depthShown, g.mode).id);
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
        this.clearDraft();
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
        this.barkFx();
      }
      // In Endless, reaching the center of the Landauer Limit circle triggers the Singularity Finale instead of a normal reveal.
      const finaleAt = g.rules.singularityDepth;
      if (finaleAt !== null && g.depth >= finaleAt && !this.scene?.diving && !this.singularityTriggered) {
        this.playSingularity(rowsOf(g), g.depth, g.puzzle);
      } else if (!this.singularityTriggered && !this.singularity.isActive && this.reveal.shownRound !== p.round && !this.scene?.diving) {
        // The round waits on the reveal's button. Open the reveal once the dive has landed (or at once for a timeout);
        // opening it here rather than from the dive's callback means an interrupted dive can't strand the round.
        this.reveal.showRound(p.round, r!);
      }
    } else if (p.kind === 'done') {
      this.input.disabled = true;
      left = 0;
      if (!this.card.isShown) this.endOfDay(rowsOf(g), g.depth, g.puzzle, { arrived: this.arrivedDone });
      this.card.updateNextDay(wall);
      this.showPrompt('', Infinity);
    } else {
      this.showPrompt('', Infinity);
      left = 1;
    }
    this.syncSlots(g);
    if (override === undefined) this.setWatchdog(left, g.answerMs, p.kind === 'answering' && p.until !== null);
  }

  /** A visible message for things the player should know (a save that could not be restored, a resume). */
  /** A notice bar. Info ("Resumed your run") fades out by itself; an error stays until it is closed. */
  notify(message: string, kind: 'info' | 'error' = 'error') {
    clearTimeout(this.noticeTimer);
    const el = this.els.notice;
    el.classList.toggle('info', kind === 'info');
    el.classList.remove('fading');
    this.els.noticeText.textContent = message;
    el.hidden = false;
    if (kind === 'info') {
      this.noticeTimer = window.setTimeout(() => {
        el.classList.add('fading');
        this.noticeTimer = window.setTimeout(() => (el.hidden = true), reducedMotion() ? 0 : NOTICE_FADE_MS);
      }, NOTICE_INFO_MS);
    }
  }

  /** Dismiss the notice bar if it is still showing `message` (for a wait that has ended). */
  clearNotice(message: string) {
    if (this.els.noticeText.textContent !== message) return;
    clearTimeout(this.noticeTimer);
    this.els.notice.hidden = true;
    this.els.notice.classList.remove('fading');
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

  /** Show the question in the current form, typed in over `elapsed` ms (all at once under reduced motion). */
  private showPrompt(prompt: string, elapsed: number) {
    const form = this.form;
    if (!form) throw new Error('Hud.showPrompt before the first update() picked a form');
    const view = FORMS[form];
    const key = `${form}|${prompt}`;
    if (key !== this.promptKey) {
      this.promptKey = key;
      setText(this.els.caret, view.caret());
      replay(this.els.plain, 'settle-in');
    }
    const n = reducedMotion() ? prompt.length : Math.max(0, Math.floor(elapsed / TYPE_MS));
    const typed = n >= prompt.length ? prompt : `${prompt.slice(0, n)}▌`;
    setText(this.els.plain, typed);
  }

  private applyForm(form: FormId) {
    const first = this.form === undefined;
    this.form = form;
    this.els.console.dataset.form = form;
    this.promptKey = '';
    // While the world is frozen/hung (WOMM's forced scroll), CSS pauses `.float` animations — starting `.morph`
    // then would freeze `.console` at its 0% `clip-path: inset(0 0 100% 0)` keyframe and hide "Unwind further".
    if (!first) {
      if (this.scene?.fx.freeze || this.scene?.fx.hang) this.els.console.classList.remove('morph');
      else replay(this.els.console, 'morph');
    }
    if (this.demo) this.showPrompt(this.demoPrompt, Infinity);
  }

  /**
   * Bar fill, low-time state and the seconds readout that only appears when time is short. `left` is the share of
   * the round's time left and `durationMs` the round's whole answer time.
   */
  private setWatchdog(left: number, durationMs: number, timed = true) {
    this.els.watchdog.style.transform = `scaleX(${left})`;
    const low = timed && left > 0 && left < LOW_TIME;
    this.els.watchdog.classList.toggle('low', low);
    this.els.console.classList.toggle('low', low);
    this.scene?.setLowTime(low);
    const lowSecs = low ? Math.ceil((left * durationMs) / 1000) : -1;
    if (lowSecs > 0 && lowSecs !== this.lastLowSec) {
      this.lastLowSec = lowSecs;
      sound.lowTimeTick(layerAt(this.scene?.displayDepth ?? 0, this.game?.mode).id);
    } else if (!low) {
      this.lastLowSec = -1;
    }
    setText(this.els.secs, low ? `${lowSecs}s` : '');
  }

  private barkFx() {
    replay(this.els.console, 'bark');
    sound.bark();
  }

  /** Timeout: the watchdog barks: the card jolts and flashes red (only the flash, under reduced motion). */
  bark() {
    this.barkFx();
    this.reveal.showTimeout();
  }

  /**
   * Panels float: a CSS bob, plus a lag that follows the scene's speed so they drift with the descent
   * and ease back when it stops. Static under reduced motion.
   */
  private updateMotion(now: number, depth: number) {
    const still = reducedMotion();
    if (still !== this.still) {
      this.still = still;
      this.root.classList.toggle('still', still);
    }
    const dt = this.lastNow ? Math.min(0.1, (now - this.lastNow) / 1000) : 0;
    const v = dt > 0 ? (depth - this.lastDepth) / dt : 0;
    this.lastNow = now;
    this.lastDepth = depth;
    const locked = still || !!this.scene?.fx.freeze || !!this.scene?.fx.hang;
    const want = locked ? 0 : Math.max(-10, Math.min(10, -v * 0.9));
    const next = this.lag + (want - this.lag) * (1 - Math.exp(-dt * 4));
    if (Math.abs(next - this.lag) > 0.05 || (locked && this.lag !== 0)) {
      this.lag = locked ? 0 : next;
      const nextStr = Math.abs(this.lag) < 0.05 ? '' : `0 ${this.lag.toFixed(1)}px`;
      if (nextStr !== this.lagStr) {
        this.lagStr = nextStr;
        for (const el of this.floatEls) el.style.translate = nextStr;
      }
    }
  }

  private fxShown = '';
  /** The floating UI's half of a tier reaction: freeze, hang grey, invert or tint, and racing/shaking panels + screen. */
  private mirrorReaction(now: number) {
    const fx = this.scene?.fx;
    if (!fx) return;
    const key = `${fx.freeze}|${fx.hang}|${fx.flip}`;
    if (key !== this.fxShown) {
      this.fxShown = key;
      this.root.classList.toggle('freeze', fx.freeze);
      this.root.classList.toggle('hang', fx.hang);
      this.root.classList.toggle('flip', fx.flip === 'invert');
      this.root.classList.toggle('tint', fx.flip === 'tint');
    }
    // High-intensity jiggle (WOMM's buildup) shakes the entire viewport so everything trembles right before the freeze.
    if (fx.jiggle > 1.05) {
      const amp = (fx.jiggle - 1.05) * 4.5;
      const sx = Math.round(Math.sin(now / 23) * amp);
      const sy = Math.round(Math.cos(now / 29) * amp * 0.8);
      this.root.style.transform = `translate(${sx}px, ${sy}px)`;
    } else if (this.root.style.transform) {
      this.root.style.transform = '';
    }
    const panels = [this.els.console, this.els.hudBook, this.layerStack.el];
    panels.forEach((el, i) => {
      if (fx.jiggle <= 0) {
        if (el.style.translate !== this.lagStr) el.style.translate = this.lagStr;
        return;
      }
      const slow = jiggleSlow(fx.jiggle);
      const reach = jiggleReach(fx.jiggle);
      const t = jiggleClock(now, fx.jiggle);
      const dx = Math.round(Math.sin(t / (41 * slow) + i * 2.1) * 3 * reach);
      const dy = Math.round(Math.cos(t / (49 * slow) + i * 1.3) * 2 * reach);
      el.style.translate = `${dx}px ${(this.lag + dy).toFixed(1)}px`;
    });
  }

  /**
   * Outside answers (debug): look a rejected guess up on Wikipedia. A pass is accepted like a bank answer, if the
   * round is still open; every verdict is logged to the console and kept in `window.nullionOutside` for counting.
   * A failed lookup shows in the feedback line (never a silent reject).
   */
  private lookOutside(guess: string, tier: TierId, scene: Scene, g: Game) {
    const p = g.phase;
    const cur = g.current();
    if (p.kind !== 'answering' || !cur) return;
    const round = p.round;
    const prompt = cur.question.prompt;
    const fb = this.els.feedback;
    const pending = document.createElement('span');
    pending.className = 'fb-hint';
    pending.replaceChildren(sqSep(), 'checking Wikipedia…');
    requestAnimationFrame(() => fb.append(pending));
    const log = ((window as unknown as { nullionOutside?: object[] }).nullionOutside ??= []);
    // Loaded on first use: only the debug build's outside-answers setting gets here, so production never fetches it.
    import('../game/outside-check').then(({ checkOutside, browserFetchJson }) => checkOutside(guess, prompt, browserFetchJson)).then(
      (v) => {
        pending.remove();
        log.push({ prompt, guess, ...v });
        console.info(`[outside] ${prompt} | ${guess} → ${v.kind === 'accept' ? `ACCEPT "${v.title}" (${v.evidence})` : `reject: ${v.reason}`}`);
        if (v.kind !== 'accept' || g !== this.game) return;
        const res = g.acceptOutside(round, guess, v.title, tier, this.clock());
        if (res.kind === 'accepted') this.onSubmit(res, scene, g);
      },
      (err: unknown) => {
        pending.replaceChildren(sqSep(), `Wikipedia check failed: ${err instanceof Error ? err.message : String(err)}`);
        console.error('[outside]', err);
      },
    );
  }

  private onSubmit(res: SubmitResult, scene: Scene, g: Game) {
    const fb = this.els.feedback;
    this.input.classList.remove('corrected');
    switch (res.kind) {
      case 'ignored':
        return;
      case 'rejected': {
        this.input.value = '';
        this.clearDraft();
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
        sound.reject(layerAt(scene.displayDepth, g.mode).id);
        if (cur) recordMiss(store, { q: cur.question.id, prompt: cur.question.prompt, guess: res.guess, at: this.clock() });
        if (this.outsideTier) this.lookOutside(res.guess, this.outsideTier, scene, g);
        return;
      }
      case 'duplicate':
        this.input.value = '';
        this.clearDraft();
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
        this.saveDraft();
        this.input.classList.add('corrected');
        this.input.focus({ preventScroll: true });
        this.input.setSelectionRange(res.entry.name.length, res.entry.name.length);
        fb.className = 'feedback hint';
        fb.textContent = text('console.suggestion', { name: res.entry.name });
        sound.suggest(layerAt(scene.displayDepth, g.mode).id);
        replay(fb, 'settle-in');
        return;
      case 'accepted': {
        this.input.value = '';
        this.clearDraft();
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
      default: {
        const unknown: never = res;
        throw new Error(`Hud: unhandled submit result ${JSON.stringify(unknown)}`);
      }
    }
  }

  /** The finale has started for this game (it stays true on its victory card, until the next game). */
  get finalePlayed(): boolean {
    return this.singularityTriggered || this.singularity.isActive;
  }

  /** Play the Landauer limit's finale: the pull, the black, then Endless's last screen with the run's card under it. */
  playSingularity(rows: RecordRow[], depth: number, puzzle: number, onCardRendered?: () => void) {
    if (!this.scene) throw new Error('Hud.playSingularity before bind()');
    if (this.singularityTriggered || this.singularity.isActive) return;
    this.singularityTriggered = true;
    this.reveal.close(false);
    // The stack holds new layers back during play; show the run's whole stack before the finale unwinds it.
    this.layerStack.flushTo(depth, 'endless');
    this.layerStack.setFrames(framesLabel(depth));
    this.singularity.start({
      root: this.root,
      words: text('end-card.ending.message'),
      cursorWarp: (warp) => this.scene!.setCursorWarp(warp),
      worldWarp: (warp) => this.scene!.setWorldWarp(warp),
      hole: () => this.scene!.landauerHoleCss(),
      wake: (w) => this.scene!.wakeHole(w),
      viewShift: (px) => this.scene!.setViewShift(px),
      stack: {
        blocks: this.layerStack.blockEls(),
        counter: this.layerStack.depthEl,
      },
      origin: () => this.scene!.landauerCenterCss(),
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
    if (!arrived) sound.endOfDay();
    // Clear transient info notices so they never overlap the End Card wordmark.
    if (!this.els.notice.hidden && this.els.notice.classList.contains('info')) {
      this.els.notice.hidden = true;
    }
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

  /** Open the Field Manual (used by the title/end-of-day buttons and the debug inspector). */
  openManual(entryId?: string) {
    this.finder.hide();
    // It opens at the drawer of the layer the player is at; on the title screen they are at none, so it opens where it was left.
    const g = this.game;
    const atLayer = g && this.scene && (g.phase.kind !== 'ready' || this.scrollMode) ? layerAt(this.scene.displayDepth, g.mode).id : undefined;
    // On the way down the reveal has yet to unseal what the dive passes. Those the cursor has come to are in sight already; the rest stay the reveal's to tell.
    if (g && atLayer && !this.scrollMode && !this.demo && !this.tutorial.isActive) {
      const come = Math.min(layerIndexAt(this.scene!.displayDepth, g.mode), layerIndexAt(g.depth, g.mode));
      for (const l of layersFor(g.mode).slice(0, come + 1)) manualStore.noteReached(l.id);
    }
    this.manual.open(entryId, atLayer);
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
    this.promptKey = '';
    this.showPrompt(prompt, Infinity);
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
