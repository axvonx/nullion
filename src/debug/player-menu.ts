import { loadBest } from '../game/endless-save';
import { computeStats, statsKey, type DayResult } from '../game/stats';
import { look, looks, reducedMotion, type LookValue } from '../looks';
import { createModal } from '../ui/modal';
import './player-menu.css';

type LayoutMode = LookValue<'playerMenu'>;
type IconMode = LookValue<'playerIcon'>;
type TabId = 'status' | 'achievements' | 'tapes';
type HubView = 'overview' | 'achievements' | 'tapes';
type AchFilter = 'all' | 'daily' | 'endless' | 'manual';

interface ProtoAchievement {
  id: string;
  title: string;
  desc: string;
  cat: Exclude<AchFilter, 'all'>;
  cur: number;
  max: number;
  reward: string;
  rewardKind: 'revive' | 'heart' | 'landauer';
  claimed: boolean;
  icon: 'trophy' | 'star' | 'heart' | 'book' | 'bolt' | 'skull';
}

interface ProtoTape {
  id: string;
  label: string;
  date: string;
  depth: number;
  deepestLayer: string;
  stripe: string;
  outcome: 'LANDAUER LIMIT' | 'KERNEL PANIC';
  rounds: number;
  bitFlips: number;
  backtrace: { idx: string; prompt: string; answer: string; frames: string }[];
}

/** Standalone 14×14 pixel Operator ID Badge (sibling artifact to .hud-book). */
function badgeIconSvg(size = 32): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 14 14');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML =
    '<path fill="#0d0b12" d="M5 0h4v2h3v1h1v9h-1v1H2v-1H1V3h1V2h3z"/>' +
    '<path fill="#5d6b80" d="M6 1h2v1H6z"/>' +
    '<path fill="#2a2638" d="M2 3h10v9H2z"/>' +
    '<path fill="#3f3952" d="M3 4h8v1H3z"/>' +
    '<path fill="#ffb000" d="M3 6h4v4H3z"/>' +
    '<path fill="#14111a" d="M4 7h2v1H4zM3 9h4v1H3z"/>' +
    '<path fill="#ebe6d6" d="M8 6h3v1H8zM8 8h2v1H8z"/>' +
    '<path fill="#7ee0a1" d="M8 10h3v1H8z"/>';
  return svg;
}

/** Compact 9×9 pixel operator silhouette for the square .ui-key--icon variant. */
function keyIconSvg(size = 16): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 9 9');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML =
    '<path fill="currentColor" d="M3 1h3v3H3zM2 5h5v1h1v2H1V6h1z"/>' +
    '<path fill="var(--signal)" d="M4 2h1v1H4z"/>';
  return svg;
}

/** Tiny 11×11 pixel icon for achievement cards & loadout slots. */
function miniIconSvg(kind: ProtoAchievement['icon']): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 11 11');
  svg.setAttribute('width', '20');
  svg.setAttribute('height', '20');
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');
  const paths: Record<ProtoAchievement['icon'], string> = {
    trophy: '<path fill="#ffb000" d="M2 1h7v4H8v1H7v1H6v2h2v1H3V9h2V7H4V6H3V5H2z"/><path fill="#ffe082" d="M3 2h2v2H3z"/>',
    star: '<path fill="#7ee0a1" d="M5 1h1v3h3v1H7v1h1v3H6V7H5v2H3V6h1V5H2V4h3z"/>',
    heart: '<path fill="#ff4d6d" d="M2 2h3v1h1V2h3v3H8v1H7v1H6v1H5V7H4V6H3V5H2z"/><path fill="#ffccd5" d="M3 3h1v1H3z"/>',
    book: '<path fill="#8fb7ff" d="M2 1h7v9H2z"/><path fill="#f1f0ec" d="M4 8h4v1H4z"/><path fill="#ffb000" d="M4 3h3v2H4z"/>',
    bolt: '<path fill="#ffb000" d="M6 1H4v4H2l3 5V6h2z"/>',
    skull: '<path fill="#ff5f7a" d="M3 1h5v1h1v4H8v2H7v1H4V8H3V6H2V2h1z"/><path fill="#14111a" d="M3 4h2v1H3zM6 4h2v1H6z"/>',
  };
  svg.innerHTML = paths[kind];
  return svg;
}

function tapeFlySvg(): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 22 14');
  svg.setAttribute('width', '44');
  svg.setAttribute('height', '28');
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.innerHTML =
    '<path fill="#000" d="M1 0h20v1h1v12h-1v1H1v-1H0V1h1z"/>' +
    '<path fill="#262133" d="M1 1h20v12H1z"/>' +
    '<path fill="#ffb000" d="M2 2h18v3H2z"/>' +
    '<path fill="#14111a" d="M4 6h14v5H4z"/>' +
    '<path fill="#ebe6d6" d="M6 7h3v3H6zM13 7h3v3h-3z"/>' +
    '<path fill="#14111a" d="M7 8h1v1H7zM14 8h1v1h-1z"/>';
  return svg;
}

/**
 * Debug-only prototype of the top-left Player Menu (mounted by mountDebugMenu, stripped from production).
 * Lets the owner compare all 3 structural layouts (Tabbed Dossier / Overview Hub / System Dump)
 * and both top-left icon styles (Pixel ID Badge / Square .ui-key--icon) live.
 */
export function mountDebugPlayerMenu(): void {
  const barLeft = document.querySelector<HTMLElement>('[data-el="barLeft"]');
  if (!barLeft) return;

  // Interactive prototype state (in-memory only; never touches real player saves)
  const state = {
    revives: 2,
    extraHearts: 1,
    landauerUnlocked: true,
    activeTab: 'status' as TabId,
    hubView: 'overview' as HubView,
    achFilter: 'all' as AchFilter,
    selectedAchId: 'ach-landauer',
    openTapeId: null as string | null,
    achievements: [
      {
        id: 'ach-landauer',
        title: 'Landauer Limit',
        desc: 'Reach 2,500 frames and survive the singularity in Endless.',
        cat: 'endless',
        cur: 2500,
        max: 2500,
        reward: 'Landauer Pass',
        rewardKind: 'landauer',
        claimed: false,
        icon: 'star',
      },
      {
        id: 'ach-ring3',
        title: 'One in a Nullion',
        desc: 'Descend all the way to Ring −3 in a Daily stack.',
        cat: 'daily',
        cur: 91,
        max: 91,
        reward: '+1 Revive',
        rewardKind: 'revive',
        claimed: false,
        icon: 'trophy',
      },
      {
        id: 'ach-bitflips',
        title: 'Cosmic Ray Magnet',
        desc: 'Trigger 10 Bit Flips across Daily or Endless runs.',
        cat: 'daily',
        cur: 10,
        max: 10,
        reward: '+1 Revive',
        rewardKind: 'revive',
        claimed: true,
        icon: 'bolt',
      },
      {
        id: 'ach-manual',
        title: 'Field Archivist',
        desc: 'Log 25 distinct entities in the Field Manual.',
        cat: 'manual',
        cur: 19,
        max: 25,
        reward: '+1 Extra Heart',
        rewardKind: 'heart',
        claimed: false,
        icon: 'book',
      },
      {
        id: 'ach-kernel',
        title: 'Syscall Regular',
        desc: 'Cross the Kernel boundary 5 days in a row.',
        cat: 'daily',
        cur: 3,
        max: 5,
        reward: '+1 Revive',
        rewardKind: 'revive',
        claimed: false,
        icon: 'heart',
      },
      {
        id: 'ach-panic',
        title: 'Clean Core Dump',
        desc: 'Archive 5 finished Endless tape cartridges.',
        cat: 'endless',
        cur: 4,
        max: 5,
        reward: '+1 Extra Heart',
        rewardKind: 'heart',
        claimed: false,
        icon: 'skull',
      },
    ] as ProtoAchievement[],
    tapes: [
      {
        id: 'tape-04',
        label: 'TAPE #04 · LANDAUER',
        date: '2026-11-28',
        depth: 2562,
        deepestLayer: 'Landauer Limit',
        stripe: '#ffb000',
        outcome: 'LANDAUER LIMIT',
        rounds: 41,
        bitFlips: 4,
        backtrace: [
          { idx: '#40', prompt: 'Name a consensus protocol', answer: 'Paxos · Bit Flip', frames: '+65' },
          { idx: '#39', prompt: 'Name a type of lock', answer: 'MCS lock · Heisenbug', frames: '+42' },
          { idx: '#38', prompt: 'Name a CPU scheduling algorithm', answer: 'EEVDF · Race condition', frames: '+28' },
        ],
      },
      {
        id: 'tape-03',
        label: 'TAPE #03 · RING −2',
        date: '2026-11-26',
        depth: 1840,
        deepestLayer: 'Ring −2 (SMM)',
        stripe: '#8fb7ff',
        outcome: 'KERNEL PANIC',
        rounds: 32,
        bitFlips: 2,
        backtrace: [
          { idx: '#31', prompt: 'Name a Linux syscall', answer: 'io_uring_enter · Heisenbug', frames: '+48' },
          { idx: '#30', prompt: 'Name a memory allocator', answer: 'jemalloc · Memory leak', frames: '+21' },
          { idx: '#29', prompt: 'Name a compression algorithm', answer: 'LZMA · NPE', frames: '+16' },
        ],
      },
      {
        id: 'tape-02',
        label: 'TAPE #02 · KERNEL',
        date: '2026-11-24',
        depth: 940,
        deepestLayer: 'Kernel',
        stripe: '#7ee0a1',
        outcome: 'KERNEL PANIC',
        rounds: 19,
        bitFlips: 1,
        backtrace: [
          { idx: '#18', prompt: 'Name a Unix daemon', answer: 'udevd · Race condition', frames: '+52' },
          { idx: '#17', prompt: 'Name a filesystem', answer: 'ZFS · Memory leak', frames: '+34' },
        ],
      },
      {
        id: 'tape-01',
        label: 'TAPE #01 · DRIVERS',
        date: '2026-11-22',
        depth: 1210,
        deepestLayer: 'Drivers',
        stripe: '#ff5f7a',
        outcome: 'KERNEL PANIC',
        rounds: 23,
        bitFlips: 0,
        backtrace: [
          { idx: '#22', prompt: 'Name a network protocol', answer: 'QUIC · Race condition', frames: '+49' },
          { idx: '#21', prompt: 'Name a sorting algorithm', answer: 'Timsort · NPE', frames: '+24' },
        ],
      },
    ] as ProtoTape[],
  };

  // Top-left Player Menu trigger button beside .hud-book
  const hudBtn = document.createElement('button');
  hudBtn.type = 'button';
  hudBtn.dataset.el = 'hudPlayerDebug';
  hudBtn.setAttribute('aria-label', 'Player menu (debug prototype)');

  const hudBadge = document.createElement('span');
  hudBadge.className = 'pm-hud-badge';
  hudBtn.append(hudBadge);
  barLeft.append(hudBtn);

  function claimableCount(): number {
    return state.achievements.filter((a) => a.cur >= a.max && !a.claimed).length;
  }

  function syncHudButton() {
    const iconMode: IconMode = look('playerIcon');
    hudBtn.innerHTML = '';
    if (iconMode === 'badge') {
      hudBtn.className = 'pm-hud-btn is-badge float';
      hudBtn.append(badgeIconSvg(32));
    } else {
      hudBtn.className = 'pm-hud-btn is-key ui-key ui-key--icon float';
      hudBtn.append(keyIconSvg(16));
    }
    const n = claimableCount();
    hudBadge.textContent = String(n);
    hudBadge.hidden = n === 0;
    hudBtn.append(hudBadge);
    hudBtn.title = n > 0 ? `Player menu (${n} unclaimed)` : 'Player menu (debug prototype)';
  }

  function bounceHudButton() {
    if (reducedMotion()) return;
    hudBtn.classList.remove('is-catching');
    void hudBtn.offsetWidth;
    hudBtn.classList.add('is-catching');
  }

  function playTapeFlyDemo() {
    if (reducedMotion()) {
      bounceHudButton();
      return;
    }
    const target = hudBtn.getBoundingClientRect();
    const startX = window.innerWidth * 0.5 - 22;
    const startY = window.innerHeight * 0.5 - 14;
    const el = document.createElement('div');
    el.className = 'pm-tape-fly';
    el.style.left = `${startX}px`;
    el.style.top = `${startY}px`;
    el.append(tapeFlySvg());
    document.body.append(el);
    requestAnimationFrame(() => {
      const dx = target.left + target.width * 0.5 - (startX + 22);
      const dy = target.top + target.height * 0.5 - (startY + 14);
      el.style.transform = `translate(${dx}px, ${dy}px) scale(0.35) rotate(-14deg)`;
      el.style.opacity = '0.2';
    });
    window.setTimeout(() => {
      el.remove();
      bounceHudButton();
    }, 640);
  }

  const modal = createModal(document.body, {
    id: 'debug-player-menu',
    title: 'Player Dossier · Prototype',
    dialogClass: 'pm-modal',
    onOpen: () => renderModal(),
  });

  hudBtn.addEventListener('click', () => modal.toggle(hudBtn));

  function claimAchievement(a: ProtoAchievement) {
    if (a.claimed || a.cur < a.max) return;
    a.claimed = true;
    if (a.rewardKind === 'revive') state.revives += 1;
    else if (a.rewardKind === 'heart') state.extraHearts += 1;
    else if (a.rewardKind === 'landauer') state.landauerUnlocked = true;
    syncHudButton();
    bounceHudButton();
    renderModal();
  }

  function makeSwitch(
    stops: { id: string; label: string; tone: string }[],
    activeId: string,
    ariaLabel: string,
    onPick: (id: string) => void,
  ): HTMLElement {
    const idx = Math.max(0, stops.findIndex((s) => s.id === activeId));
    const wrap = document.createElement('div');
    wrap.className = 'ui-switch';
    wrap.dataset.stops = String(stops.length);
    wrap.dataset.pos = String(idx);
    wrap.setAttribute('role', 'radiogroup');
    wrap.setAttribute('aria-label', ariaLabel);

    const thumb = document.createElement('div');
    thumb.className = 'ks-thumb';
    thumb.dataset.tone = stops[idx]!.tone;
    thumb.setAttribute('aria-hidden', 'true');
    thumb.textContent = stops[idx]!.label;
    wrap.append(thumb);

    stops.forEach((s, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ks-stop';
      b.setAttribute('role', 'radio');
      b.dataset.i = String(i);
      b.setAttribute('aria-checked', String(i === idx));
      b.textContent = s.label;
      b.addEventListener('click', () => onPick(s.id));
      wrap.append(b);
    });
    return wrap;
  }

  function renderProtoBar(): HTMLElement {
    const bar = document.createElement('div');
    bar.className = 'pm-proto-bar';
    const lbl = document.createElement('span');
    lbl.className = 'pm-proto-label';
    lbl.textContent = 'Debug Prototype';

    const ctrls = document.createElement('div');
    ctrls.className = 'pm-proto-controls';

    ctrls.append(
      makeSwitch(
        [
          { id: 'tabs', label: 'TABS', tone: 'amber' },
          { id: 'hub', label: 'HUB', tone: 'sys' },
          { id: 'dump', label: 'DUMP', tone: 'ok' },
        ],
        look('playerMenu'),
        'Player menu layout',
        (id) => {
          state.openTapeId = null;
          state.hubView = 'overview';
          looks.set({ playerMenu: id as LayoutMode });
        },
      ),
      makeSwitch(
        [
          { id: 'badge', label: 'BADGE', tone: 'amber' },
          { id: 'key', label: 'KEY', tone: 'dim' },
        ],
        look('playerIcon'),
        'Player icon style',
        (id) => looks.set({ playerIcon: id as IconMode }),
      ),
    );

    const flyBtn = document.createElement('button');
    flyBtn.type = 'button';
    flyBtn.className = 'ui-key ui-key--quiet';
    flyBtn.textContent = 'Test tape fly';
    flyBtn.addEventListener('click', () => {
      modal.setOpen(false);
      window.setTimeout(playTapeFlyDemo, 80);
    });
    ctrls.append(flyBtn);

    bar.append(lbl, ctrls);
    return bar;
  }

  function renderLoadout(): HTMLElement {
    const grid = document.createElement('div');
    grid.className = 'pm-loadout';

    const items = [
      {
        name: 'Revives',
        qty: `×${state.revives}`,
        desc: 'Saves an Endless run at 0 hearts before KERNEL PANIC.',
        rainbow: false,
      },
      {
        name: 'Extra Hearts',
        qty: `+${state.extraHearts}`,
        desc: 'Overcharges Endless hearts. Found via world easter eggs.',
        rainbow: false,
      },
      {
        name: 'Landauer Pass',
        qty: state.landauerUnlocked ? 'READY' : 'LOCKED',
        desc: 'Fast-dive straight to 2,500 frames & True Endless.',
        rainbow: state.landauerUnlocked,
      },
    ];

    for (const it of items) {
      const card = document.createElement('div');
      card.className = it.rainbow ? 'pm-item is-rainbow' : 'pm-item';
      const head = document.createElement('div');
      head.className = 'pm-item-head';
      const name = document.createElement('span');
      name.className = 'pm-item-name';
      name.textContent = it.name;
      const qty = document.createElement('span');
      qty.className = 'pm-item-qty';
      qty.textContent = it.qty;
      head.append(name, qty);
      const desc = document.createElement('div');
      desc.className = 'pm-item-desc';
      desc.textContent = it.desc;
      card.append(head, desc);
      grid.append(card);
    }
    return grid;
  }

  function renderStats(): HTMLElement {
    const storage = typeof localStorage !== 'undefined' ? localStorage : null;
    let daysPlayed = 0;
    let bestDaily = 0;
    let bitFlips = 0;
    try {
      const raw = storage?.getItem(statsKey());
      if (raw) {
        const parsed = JSON.parse(raw) as { days?: Record<string, DayResult> };
        if (parsed.days) {
          const computed = computeStats(parsed.days, 0);
          daysPlayed = computed.played;
          bestDaily = computed.bestDepth;
          bitFlips = computed.tiers.bitflip;
        }
      }
    } catch {
      // fallback to sample stats in prototype
    }
    const bestLoad = loadBest(storage);
    const endlessBest = bestLoad.kind === 'best' ? bestLoad.best.depth : 2562;
    const stats = [
      { val: String(daysPlayed || 14), lbl: 'Days played', accent: false },
      { val: String(bestDaily || 78), lbl: 'Daily best', accent: true },
      { val: String(endlessBest), lbl: 'Endless best', accent: true },
      { val: String(bitFlips || 11), lbl: 'Bit Flips', accent: false },
    ];
    const grid = document.createElement('div');
    grid.className = 'pm-stats';
    for (const st of stats) {
      const box = document.createElement('div');
      box.className = 'pm-stat';
      const v = document.createElement('div');
      v.className = st.accent ? 'pm-stat-val is-accent' : 'pm-stat-val';
      v.textContent = st.val;
      const l = document.createElement('div');
      l.className = 'pm-stat-lbl';
      l.textContent = st.lbl;
      box.append(v, l);
      grid.append(box);
    }
    return grid;
  }

  function renderAchievementsFull(): HTMLElement {
    const wrap = document.createElement('div');
    const filters = document.createElement('div');
    filters.className = 'pm-filters';
    const cats: { id: AchFilter; label: string }[] = [
      { id: 'all', label: 'All' },
      { id: 'daily', label: 'Daily' },
      { id: 'endless', label: 'Endless' },
      { id: 'manual', label: 'Manual' },
    ];
    for (const c of cats) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = state.achFilter === c.id ? 'pm-filter is-active' : 'pm-filter';
      b.textContent = c.label;
      b.addEventListener('click', () => {
        state.achFilter = c.id;
        renderModal();
      });
      filters.append(b);
    }
    wrap.append(filters);

    const list = document.createElement('div');
    list.className = 'pm-ach-list';
    const visible = state.achievements.filter((a) => state.achFilter === 'all' || a.cat === state.achFilter);
    for (const a of visible) {
      const unlocked = a.cur >= a.max;
      const claimable = unlocked && !a.claimed;
      const card = document.createElement('div');
      card.className = `pm-ach${!unlocked ? ' is-locked' : ''}${claimable ? ' is-claimable' : ''}`;

      const ico = document.createElement('div');
      ico.className = 'pm-ach-ico';
      ico.append(miniIconSvg(a.icon));

      const mid = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'pm-ach-title';
      title.textContent = a.title;
      const desc = document.createElement('div');
      desc.className = 'pm-ach-desc';
      desc.textContent = a.desc;
      const prog = document.createElement('div');
      prog.className = 'pm-ach-prog';
      const fill = document.createElement('span');
      fill.style.width = `${Math.min(100, Math.round((a.cur / a.max) * 100))}%`;
      prog.append(fill);
      mid.append(title, desc, prog);

      const meta = document.createElement('div');
      meta.className = 'pm-ach-meta';
      const rew = document.createElement('span');
      rew.className = 'pm-ach-reward';
      rew.textContent = a.reward;
      meta.append(rew);
      if (claimable) {
        const claim = document.createElement('button');
        claim.type = 'button';
        claim.className = 'ui-key ui-key--primary pm-ach-claim';
        claim.textContent = 'Claim';
        claim.addEventListener('click', () => claimAchievement(a));
        meta.append(claim);
      } else {
        const st = document.createElement('span');
        st.className = 'pm-ach-done';
        st.textContent = a.claimed ? 'CLAIMED' : `${a.cur}/${a.max}`;
        meta.append(st);
      }

      card.append(ico, mid, meta);
      list.append(card);
    }
    wrap.append(list);
    return wrap;
  }

  function renderTapeCard(t: ProtoTape, onOpen: () => void): HTMLElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = t.outcome === 'LANDAUER LIMIT' ? 'pm-tape is-landauer' : 'pm-tape';
    btn.style.setProperty('--tape-stripe', t.stripe);
    btn.addEventListener('click', onOpen);

    const top = document.createElement('div');
    top.className = 'pm-tape-top';
    const id = document.createElement('span');
    id.className = 'pm-tape-id';
    id.textContent = t.label;
    const dt = document.createElement('span');
    dt.className = 'pm-tape-date';
    dt.textContent = t.date;
    top.append(id, dt);

    const depth = document.createElement('div');
    depth.className = 'pm-tape-depth';
    depth.textContent = `${t.depth.toLocaleString()} frames · ${t.deepestLayer}`;

    const sub = document.createElement('div');
    sub.className = 'pm-tape-sub';
    sub.textContent = `${t.rounds} rounds · ${t.bitFlips} Bit Flip${t.bitFlips === 1 ? '' : 's'} · ${t.outcome}`;

    const spools = document.createElement('div');
    spools.className = 'pm-tape-spools';
    spools.innerHTML = '<span>◎ ─── ◎</span><span>READ-ONLY · VIEW ▸</span>';

    btn.append(top, depth, sub, spools);
    return btn;
  }

  function renderTapeDetail(tape: ProtoTape, backLabel: string, onBack: () => void): HTMLElement {
    const wrap = document.createElement('div');
    const subhead = document.createElement('div');
    subhead.className = 'pm-subhead';
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'ui-key ui-key--quiet';
    back.textContent = backLabel;
    back.addEventListener('click', onBack);
    const lbl = document.createElement('span');
    lbl.className = 'pm-tape-id';
    lbl.textContent = `${tape.label} · ${tape.date}`;
    subhead.append(back, lbl);

    const card = document.createElement('div');
    card.className = 'pm-tape-detail';
    const summary = document.createElement('div');
    summary.className = 'pm-tape-depth';
    summary.textContent = `${tape.depth.toLocaleString()} frames · ${tape.outcome}`;
    const sub = document.createElement('div');
    sub.className = 'pm-tape-sub';
    sub.textContent = `Deepest: ${tape.deepestLayer} · ${tape.rounds} rounds · ${tape.bitFlips} Bit Flips`;

    const rows = document.createElement('div');
    rows.className = 'pm-bt-rows';
    for (const r of tape.backtrace) {
      const row = document.createElement('div');
      row.className = 'pm-bt-row';
      row.innerHTML = `<span class="pm-bt-idx">${r.idx}</span><span>${r.prompt} — <strong>${r.answer}</strong></span><span class="pm-bt-pts">${r.frames}</span>`;
      rows.append(row);
    }

    card.append(summary, sub, rows);
    wrap.append(subhead, card);
    return wrap;
  }

  function renderTapeRack(onPick: (id: string) => void): HTMLElement {
    const rack = document.createElement('div');
    rack.className = 'pm-tape-rack';
    for (const t of state.tapes) {
      rack.append(renderTapeCard(t, () => onPick(t.id)));
    }
    return rack;
  }

  function section(kicker: string, countText: string | null, content: HTMLElement): HTMLElement {
    const s = document.createElement('section');
    s.className = 'pm-section';
    const h = document.createElement('div');
    h.className = 'pm-kicker';
    const left = document.createElement('span');
    left.textContent = kicker;
    h.append(left);
    if (countText) {
      const right = document.createElement('strong');
      right.textContent = countText;
      h.append(right);
    }
    s.append(h, content);
    return s;
  }

  // ── Layout 1: Tabbed Dossier ─────────────────────────────────────────────────────────────
  function renderTabsLayout(container: HTMLElement) {
    const tabs = document.createElement('div');
    tabs.className = 'pm-tabs';
    const claimable = claimableCount();
    const defs: { id: TabId; label: string; pip?: number }[] = [
      { id: 'status', label: 'Status' },
      { id: 'achievements', label: 'Achievements', pip: claimable },
      { id: 'tapes', label: `Tapes (${state.tapes.length})` },
    ];
    for (const d of defs) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = state.activeTab === d.id ? 'pm-tab is-active' : 'pm-tab';
      b.textContent = d.label;
      if (d.pip && d.pip > 0) {
        const pip = document.createElement('span');
        pip.className = 'pm-tab-pip';
        pip.textContent = String(d.pip);
        b.append(pip);
      }
      b.addEventListener('click', () => {
        state.activeTab = d.id;
        state.openTapeId = null;
        renderModal();
      });
      tabs.append(b);
    }
    container.append(tabs);

    if (state.activeTab === 'status') {
      container.append(
        section('Loadout & consumables', 'ENDLESS READY', renderLoadout()),
        section('Lifetime stats', 'DAILY + ENDLESS', renderStats()),
      );
    } else if (state.activeTab === 'achievements') {
      const unlocked = state.achievements.filter((a) => a.cur >= a.max).length;
      container.append(section('Milestones & rewards', `${unlocked}/${state.achievements.length}`, renderAchievementsFull()));
    } else {
      const openTape = state.openTapeId ? state.tapes.find((t) => t.id === state.openTapeId) : null;
      if (openTape) {
        container.append(renderTapeDetail(openTape, '◀ Tape rack', () => {
          state.openTapeId = null;
          renderModal();
        }));
      } else {
        container.append(section('Archived Endless runs', `${state.tapes.length} TAPES`, renderTapeRack((id) => {
          state.openTapeId = id;
          renderModal();
        })));
      }
    }
  }

  // ── Layout 2: Overview Hub + Drill-Downs ─────────────────────────────────────────────────
  function renderHubLayout(container: HTMLElement) {
    if (state.hubView === 'achievements') {
      const subhead = document.createElement('div');
      subhead.className = 'pm-subhead';
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'ui-key ui-key--quiet';
      back.textContent = '◀ Overview';
      back.addEventListener('click', () => {
        state.hubView = 'overview';
        renderModal();
      });
      const ttl = document.createElement('span');
      ttl.className = 'pm-tape-id';
      ttl.textContent = 'ALL ACHIEVEMENTS';
      subhead.append(back, ttl);
      container.append(subhead, renderAchievementsFull());
      return;
    }

    if (state.hubView === 'tapes') {
      const openTape = state.openTapeId ? state.tapes.find((t) => t.id === state.openTapeId) : null;
      if (openTape) {
        container.append(renderTapeDetail(openTape, '◀ Tape rack', () => {
          state.openTapeId = null;
          renderModal();
        }));
        return;
      }
      const subhead = document.createElement('div');
      subhead.className = 'pm-subhead';
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'ui-key ui-key--quiet';
      back.textContent = '◀ Overview';
      back.addEventListener('click', () => {
        state.hubView = 'overview';
        renderModal();
      });
      const ttl = document.createElement('span');
      ttl.className = 'pm-tape-id';
      ttl.textContent = `TAPE RACK (${state.tapes.length})`;
      subhead.append(back, ttl);
      container.append(subhead, renderTapeRack((id) => {
        state.openTapeId = id;
        renderModal();
      }));
      return;
    }

    // Overview landing hub
    container.append(
      section('Operator loadout', 'CONSUMABLES', renderLoadout()),
      section('Lifetime telemetry', null, renderStats()),
    );

    const pinnedWrap = document.createElement('div');
    const row = document.createElement('div');
    row.className = 'pm-hub-row';
    for (const a of state.achievements.slice(0, 3)) {
      const badge = document.createElement('div');
      badge.className = 'pm-hub-badge';
      badge.append(miniIconSvg(a.icon));
      const txt = document.createElement('div');
      txt.className = 'pm-hub-badge-txt';
      txt.textContent = a.title;
      badge.append(txt);
      row.append(badge);
    }
    const allAchBtn = document.createElement('button');
    allAchBtn.type = 'button';
    allAchBtn.className = 'ui-key ui-key--secondary pm-hub-action';
    const claimable = claimableCount();
    allAchBtn.innerHTML = `<span>All achievements (${state.achievements.filter((a) => a.cur >= a.max).length}/${state.achievements.length})${claimable ? ` · ${claimable} claimable` : ''}</span><span>→</span>`;
    allAchBtn.addEventListener('click', () => {
      state.hubView = 'achievements';
      renderModal();
    });
    pinnedWrap.append(row, allAchBtn);
    container.append(section('Featured milestones', null, pinnedWrap));

    const tapeWrap = document.createElement('div');
    const latest = state.tapes[0]!;
    const latestEl = renderTapeCard(latest, () => {
      state.hubView = 'tapes';
      state.openTapeId = latest.id;
      renderModal();
    });
    latestEl.style.width = '100%';
    latestEl.style.marginBottom = '8px';
    const rackBtn = document.createElement('button');
    rackBtn.type = 'button';
    rackBtn.className = 'ui-key ui-key--secondary pm-hub-action';
    rackBtn.innerHTML = `<span>Open tape rack (${state.tapes.length} archived runs)</span><span>→</span>`;
    rackBtn.addEventListener('click', () => {
      state.hubView = 'tapes';
      state.openTapeId = null;
      renderModal();
    });
    tapeWrap.append(latestEl, rackBtn);
    container.append(section('Latest Endless tape', 'READ-ONLY', tapeWrap));
  }

  // ── Layout 3: Single-Scroll System Dump ──────────────────────────────────────────────────
  function renderDumpLayout(container: HTMLElement) {
    container.append(
      section('0x00 · Consumables & perks', 'LOADOUT', renderLoadout()),
      section('0x01 · Lifetime telemetry', 'STATS', renderStats()),
    );

    const achWrap = document.createElement('div');
    const grid = document.createElement('div');
    grid.className = 'pm-ach-grid';
    for (const a of state.achievements) {
      const unlocked = a.cur >= a.max;
      const claimable = unlocked && !a.claimed;
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = `pm-ach-tile${!unlocked ? ' is-locked' : ''}${claimable ? ' is-claimable' : ''}${state.selectedAchId === a.id ? ' is-selected' : ''}`;
      tile.append(miniIconSvg(a.icon));
      const lbl = document.createElement('span');
      lbl.className = 'pm-ach-tile-lbl';
      lbl.textContent = a.title.split(' ')[0]!;
      tile.append(lbl);
      tile.addEventListener('click', () => {
        state.selectedAchId = a.id;
        renderModal();
      });
      grid.append(tile);
    }

    const sel = state.achievements.find((a) => a.id === state.selectedAchId) ?? state.achievements[0]!;
    const insp = document.createElement('div');
    insp.className = 'pm-inspector';
    const left = document.createElement('div');
    const t = document.createElement('div');
    t.className = 'pm-ach-title';
    t.textContent = `${sel.title} (${sel.cur}/${sel.max})`;
    const d = document.createElement('div');
    d.className = 'pm-ach-desc';
    d.textContent = `${sel.desc} · Reward: ${sel.reward}`;
    left.append(t, d);
    insp.append(left);
    if (sel.cur >= sel.max && !sel.claimed) {
      const c = document.createElement('button');
      c.type = 'button';
      c.className = 'ui-key ui-key--primary pm-ach-claim';
      c.textContent = 'Claim';
      c.addEventListener('click', () => claimAchievement(sel));
      insp.append(c);
    }
    achWrap.append(grid, insp);
    container.append(section('0x02 · Achievements shelf', 'TAP TO INSPECT', achWrap));

    const openTape = state.openTapeId ? state.tapes.find((x) => x.id === state.openTapeId) : null;
    if (openTape) {
      container.append(
        section(
          '0x03 · Tape archive',
          'EXPANDED',
          renderTapeDetail(openTape, '◀ Close tape', () => {
            state.openTapeId = null;
            renderModal();
          }),
        ),
      );
    } else {
      container.append(
        section(
          '0x03 · Tape archive',
          `${state.tapes.length} RUNS`,
          renderTapeRack((id) => {
            state.openTapeId = id;
            renderModal();
          }),
        ),
      );
    }
  }

  function renderModal() {
    const mode: LayoutMode = look('playerMenu');
    modal.body.innerHTML = '';
    modal.body.append(renderProtoBar());

    if (mode === 'tabs') renderTabsLayout(modal.body);
    else if (mode === 'hub') renderHubLayout(modal.body);
    else renderDumpLayout(modal.body);
  }

  syncHudButton();
  looks.subscribe(() => {
    syncHudButton();
    if (modal.isOpen()) renderModal();
  });
}
