import { enforce } from '#src/core/enforce';
import { TIERS } from '#src/core/tiers';
import type { Game, Round } from '#src/game/game';
import { setSqText } from './dom';
import { tierIconSmall } from './tier-icons';

/** Rounds Endless's history bar shows at once. */
const HISTORY_DESKTOP = 14;
const HISTORY_PHONE = 7;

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

/** The panel at the top that tells how each round went, and in Endless how many lives are left. */
export class RoundBar {
  /** What it shows, so that it is only made again when that changes. */
  private sig = '';
  /** Which rounds Endless's history shows: the latest, or a page of older ones. */
  private page: number | 'latest' = 'latest';

  /** `untold`: the game knows how this round went, and the player is still to see it. */
  constructor(private readonly slots: HTMLElement, private readonly hearts: HTMLElement, private readonly untold: (round: number) => boolean) {}

  /** Another game. */
  reset() {
    this.sig = '';
    this.page = 'latest';
  }

  /** Render the 7 round score slots (Daily), or the hearts, the answer history and the round counter (Endless). */
  sync(g: Game) {
    const active = g.phase.kind === 'reading' || g.phase.kind === 'answering' || g.phase.kind === 'between' ? g.phase.round : -1;
    // Hold the current round's slot at '-' while its dive is still sinking so we never spoil the tier/score early.
    const pendingSink =
      g.phase.kind === 'between' && this.untold(g.phase.round) ? g.phase.round : -1;
    const state = (i: number): string => {
      const r = g.rounds[i]!;
      if (i === pendingSink) return '-';
      if (r.locked) return `${r.locked.entry.tier}:${r.locked.pushed}`;
      return r.miss === 'timeout' || g.phase.kind === 'done' || (active > i && !r.locked) ? '0' : '-';
    };
    this.hearts.hidden = g.rules.roundCounter !== 'hearts';
    if (g.rules.roundCounter === 'hearts') return this.endless(g, active, state);
    const sig = `${active}|${pendingSink}|` + g.rounds.map((_, i) => state(i)).join(',');
    if (sig === this.sig) return;
    this.sig = sig;
    const wrap = this.slots;
    wrap.replaceChildren(...g.rounds.map((r, i) => this.roundSlot(r, i, state(i), active)));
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
   * Endless's bar: the hearts, then the answer history (the last 14 rounds, 7 at 1000 px and under; once a run is longer, a
   * dropdown on the left picks older ones by number: "1–14", "15–28", …), then the round counter.
   */
  private endless(g: Game, active: number, state: (i: number) => string) {
    const hearts = g.rules.hearts;
    enforce(hearts, `mode ${g.mode} counts hearts but has no heart rules`);
    const per = window.matchMedia('(max-width: 1000px)').matches ? HISTORY_PHONE : HISTORY_DESKTOP;
    const n = g.rounds.length;
    const pages = Math.ceil(n / per);
    if (this.page !== 'latest' && this.page >= pages) this.page = 'latest';
    const from = this.page === 'latest' ? Math.max(0, n - per) : this.page * per;
    const to = Math.min(n, from + per);
    const left = g.hearts;
    const shown: number[] = [];
    for (let i = from; i < to; i++) shown.push(i);
    const sig = `endless|${left}|${n}|${per}|${this.page}|${active}|` + shown.map(state).join(',');
    if (sig === this.sig) return;
    this.sig = sig;
    const wrap = this.slots;
    wrap.replaceChildren();
    wrap.setAttribute('aria-label', `Rounds ${from + 1} to ${to} of ${n}`);
    // The RAM sticks sit in their own chip beside the history (12×8 Pixel DIMMs).
    const heartsEl = this.hearts;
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
      prevBtn.disabled = this.page === 0;
      prevBtn.addEventListener('click', () => {
        if (this.page === 'latest') {
          this.page = Math.max(0, Math.floor((from - 1) / per));
        } else {
          this.page = Math.max(0, this.page - 1);
        }
        this.sync(g);
      });

      const range = document.createElement('span');
      range.className = 'history-range';
      range.textContent = `${from + 1}–${to}`;

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'ui-key ui-key--quiet history-next';
      nextBtn.textContent = '▶';
      nextBtn.setAttribute('aria-label', 'Later rounds');
      nextBtn.disabled = this.page === 'latest';
      nextBtn.addEventListener('click', () => {
        if (this.page === 'latest') return;
        const nextPage = this.page + 1;
        this.page = nextPage >= pages - 1 ? 'latest' : nextPage;
        this.sync(g);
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
}
