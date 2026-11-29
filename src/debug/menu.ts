import type { AnswerSetSource } from '../core/answers';
import { LAYERS, MAX_DEPTH } from '../core/layers';
import { TIERS } from '../core/tiers';
import type { Game } from '../game/game';
import type { DynamicQuipsController } from '../game/quip-engine';
import { LOOK_SLOTS, looks, type LookSlot } from '../looks';
import type { Scene } from '../render/scene';
import type { Hud } from '../ui/hud';
import { settings } from '../settings';
import './menu.css';
import { puzzleNumber } from '../core/day';
import { browserStorage } from '../game/daily-save';
import { loadBest } from '../game/endless-save';
import { readStats } from '../game/stats';
import { DEFAULT_BRACKET, mountPlayerIcon, type Cosmetics } from '../ui/player-icon';
import { PlayerMenu, type PlayerProfile } from '../ui/player-menu';
import { sampleExtras, sampleProfile } from './player-sample';
import { enforce } from '../core/enforce';
import { mountQuipDrawer } from './quip-drawer';
import { mountRail } from './rail';

export interface DebugHooks {
  scene: Scene;
  hud: Hud;
  game(): Game;
  restart(): void;
  triggerSingularity(): Promise<void>;
  sets: Record<string, AnswerSetSource>;
  quips: DynamicQuipsController;
}

/** Debug build only. Everything here is generated from the settings, looks and tier tables. */
export function mountDebugMenu(h: DebugHooks) {
  const btn = document.createElement('button');
  btn.className = 'dbg-toggle';
  btn.dataset.ownScroll = '';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Debug menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.textContent = '🐞';

  const panel = document.createElement('aside');
  panel.className = 'dbg-panel';
  panel.dataset.ownScroll = '';
  panel.hidden = true;
  document.body.append(btn, panel);
  mountRail(h);
  // Player icon prototype (debug-only until the player menu exists): copies the scene's cursor into the dock.
  const dock = document.querySelector<HTMLElement>('[data-el="barLeft"]');
  enforce(dock, 'debug: no top-left dock to mount the player icon in');
  const icon = mountPlayerIcon(dock, () => h.scene.cursorLook());
  let cosmetics: Cosmetics = { bracket: DEFAULT_BRACKET };
  const realProfile = (today: number): PlayerProfile => {
    const storage = browserStorage();
    const best = loadBest(storage);
    return {
      today,
      daily: readStats(storage, today),
      endlessBest: best.kind === 'best' ? best.best : null,
      ...(best.kind === 'invalid' ? { endlessNote: `Your Endless best couldn't be read and was removed: ${best.reason}` } : {}),
      ...sampleExtras(today),
    };
  };
  const menu = new PlayerMenu(document.body, {
    load: (src) => (src === 'sample' ? sampleProfile(puzzleNumber(new Date())) : realProfile(puzzleNumber(new Date()))),
    cosmetics: () => cosmetics,
    equip: (c) => {
      cosmetics = c;
      icon.setCosmetics(c);
    },
    onUnread: (n) => icon.setBadge(n),
  });
  icon.button.addEventListener('click', () => menu.toggle(icon.button));
  const { quips } = h;
  mountQuipDrawer(quips, h);

  btn.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    btn.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) render();
  });

  function section(title: string) {
    const s = document.createElement('section');
    const h3 = document.createElement('h3');
    h3.textContent = title;
    s.append(h3);
    panel.append(s);
    return s;
  }

  function row(parent: HTMLElement, label: string, control: HTMLElement) {
    const l = document.createElement('label');
    l.className = 'dbg-row';
    const span = document.createElement('span');
    span.textContent = label;
    l.append(span, control);
    parent.append(l);
  }

  function select(options: Record<string, string>, value: string, onChange: (v: string) => void) {
    const s = document.createElement('select');
    for (const [k, v] of Object.entries(options)) s.add(new Option(v, k, false, k === value));
    s.addEventListener('change', () => onChange(s.value));
    return s;
  }

  function check(value: boolean, onChange: (v: boolean) => void) {
    const c = document.createElement('input');
    c.type = 'checkbox';
    c.checked = value;
    c.addEventListener('change', () => onChange(c.checked));
    return c;
  }

  function button(label: string, onClick: () => void) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', onClick);
    return b;
  }

  function render() {
    panel.innerHTML = '';
    const st = settings.get();

    const play = section('Play');
    row(play, 'Mode', select({ play: 'Play', scroll: 'Scroll only (no answers)' }, st.mode, (v) => settings.set({ mode: v as 'play' | 'scroll' })));
    const date = document.createElement('input');
    date.type = 'date';
    date.value = st.date;
    date.addEventListener('change', () => settings.set({ date: date.value }));
    row(play, 'Date (blank = today)', date);
    row(play, 'Watchdog timer', check(st.timer, (v) => settings.set({ timer: v })));
    row(play, 'Unlimited answers', check(st.unlimited, (v) => settings.set({ unlimited: v })));
    row(
      play,
      'Dynamic quips',
      check(quips.isEnabled(), (v) => {
        quips.setEnabled(v);
        render();
      }),
    );
    row(
      play,
      'Outside answers (Wikipedia)',
      select(
        { off: 'Off', 'off-by-one': 'Accept at Off-by-one (1)', race: 'Accept at Race condition (5)', heisenbug: 'Accept at Heisenbug (8)' },
        st.outsideTier,
        (v) => settings.set({ outsideTier: v as 'off' | 'off-by-one' | 'race' | 'heisenbug' }),
      ),
    );
    row(play, 'Answer set', select(Object.fromEntries(Object.values(h.sets).map((s) => [s.id, s.label])), st.answerSet, (v) => settings.set({ answerSet: v })));
    const actions = document.createElement('div');
    actions.className = 'dbg-buttons';
    actions.append(
      button('Restart day', () => h.restart()),
      button('Next round', () => h.game().advance(Date.now())),
      button('How to play tutorial', () => {
        panel.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
        void h.hud.startTutorial(h.game().phase.kind === 'ready');
      }),
    );
    play.append(actions);

    const depth = section('Depth');
    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '0';
    slider.max = String(MAX_DEPTH + 4);
    slider.step = '0.5';
    slider.value = String(Math.round(h.scene.displayDepth * 2) / 2);
    const out = document.createElement('output');
    out.textContent = slider.value;
    slider.addEventListener('input', () => {
      h.scene.setTarget(Number(slider.value));
      out.textContent = slider.value;
    });
    row(depth, 'Frames', slider);
    depth.append(out);
    const jumps = document.createElement('div');
    jumps.className = 'dbg-buttons';
    for (const l of LAYERS) jumps.append(button(l.name, () => h.scene.setTarget(l.from + 0.5)));
    depth.append(jumps);

    const lk = section('Looks');
    const state = looks.get();
    for (const slot of Object.keys(LOOK_SLOTS) as LookSlot[]) {
      const def = LOOK_SLOTS[slot];
      row(lk, def.label, select(def.options as Record<string, string>, String(state[slot]), (v) => looks.set({ [slot]: v } as never)));
    }
    lk.append(button('Reset looks', () => {
      looks.set(Object.fromEntries(Object.entries(LOOK_SLOTS).map(([k, v]) => [k, v.default])) as never);
      render();
    }));

    if (quips.isEnabled()) {
      const qs = section('Dynamic quips (last reveal)');
      const d = quips.lastDecision();
      const qpre = document.createElement('pre');
      qpre.textContent = d
        ? `R${d.roundIdx + 1} · ${d.tier} · [${d.kind}] ${d.chosenKey} (c=${d.confidence})\n"${d.quip}" (${d.charLen} chars)\n` +
          `Top: ${d.topCandidates.map(([k, c, w]) => `${k}(c=${c},w=${w})`).join(', ')}`
        : 'No reveal yet. Play a round to inspect.';
      qs.append(qpre, button('Reset quip memory', () => {
        quips.reset();
        render();
      }));
    }

    const log = section('Rejected guesses (this day)');
    const g = h.game();
    const rejected = g.rounds.flatMap((r) => r.rejected.map((guess) => ({ question: r.question.id, guess })));
    const pre = document.createElement('pre');
    pre.textContent = rejected.length ? rejected.map((x) => `${x.question}: ${x.guess}`).join('\n') : 'None yet.';
    log.append(pre, button('Copy as JSON', () => void navigator.clipboard.writeText(JSON.stringify(rejected, null, 2))));

    const ans = section('Answers for the current question');
    const cur = g.current();
    const details = document.createElement('details');
    const sum = document.createElement('summary');
    sum.textContent = cur ? `${cur.question.prompt} (${g.set.entries(cur.question.id).length})` : 'No round in progress';
    details.append(sum);
    if (cur) {
      const ul = document.createElement('ul');
      for (const e of [...g.set.entries(cur.question.id)].sort((a, b) => TIERS[a.tier].frames - TIERS[b.tier].frames)) {
        const li = document.createElement('li');
        li.dataset.tier = e.tier;
        li.textContent = `${e.name} · ${TIERS[e.tier].name}`;
        ul.append(li);
      }
      details.append(ul);
    }
    ans.append(details);
  }

  // Keep the panel's log and answer list fresh while it's open.
  setInterval(() => {
    if (!panel.hidden && !panel.contains(document.activeElement)) render();
  }, 1500);
}
