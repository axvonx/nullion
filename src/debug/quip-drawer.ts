import { TIERS } from '../core/tiers';
import type { DebugHooks } from './menu';
import type { DynamicQuipsController, QuipDecision, QuipKind, QuipTier } from './quip-engine';

const DRAWER_OPEN_KEY = 'nullion.dbg.quipDrawerOpen';

const KIND_LABELS: Record<QuipKind, string> = {
  neutral: 'Neutral Tier',
  dim: '1D Pattern',
  pair: '2D Combo',
  stakes: 'Endless Stakes',
  milestone: 'Layer Milestone',
  'one-off': 'One-Off',
};

const KEY_LABELS: Record<string, string> = {
  shallow: 'Shallow',
  deep: 'Deep',
  'break-up': 'Break Up',
  'break-down': 'Break Down',
  fuzzer: 'Fuzzer',
  'womm-habit': 'WOMM Habit',
  'cleaned-up': 'Cleaned Up',
  reflexive: 'Reflexive',
  'clock-rider': 'Clock-Rider',
  'idle-skipper': 'Idle Skipper',
  oscillating: 'Oscillating',
  balanced: 'Balanced',
  moderate: 'Moderate',
  brink: 'Brink (1 Heart)',
  healed: 'Healed (Bit Flip)',
  'new-best': 'New Personal Best',
  'milestone-ring-2': 'Ring −2 Milestone',
  'milestone-uarch': 'Microarchitecture Milestone',
  'milestone-landauer': 'Landauer Limit Milestone',
  'deleted-better': 'Deleted Better Draft',
  'hint-baiter': 'Hint-Baiter',
  'autocorrect-rescue': 'Fuzzy Rescue',
  'duplicate-freeze': 'Duplicate Freeze',
  'sub-2s-sniper': 'Sub-2s Sniper',
  'watchdog-commit': 'Watchdog Commit',
  'dead-air-huddle': 'Dead-Air Huddle',
  'clutch-mode': 'Clutch Mode',
  priorities: 'Priorities',
  'curtain-peeker': 'Curtain-Peeker',
  'phoning-a-friend': 'Phoning a Friend',
  'revenge-run': 'Revenge Run',
  'reliable-cron': 'Reliable Cron',
  'cold-boot': 'Cold Boot',
};

function tierLabel(tier: QuipTier): string {
  return tier === 'timeout' ? 'Timeout' : TIERS[tier].name;
}

function keyLabel(key: string): string {
  if (key.startsWith('neutral:')) {
    const t = key.slice('neutral:'.length) as QuipTier;
    return `Neutral (${tierLabel(t)})`;
  }
  if (key.includes('+')) {
    return key
      .split('+')
      .map((part) => KEY_LABELS[part] ?? part)
      .join(' + ');
  }
  return KEY_LABELS[key] ?? key;
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function pct(v: number): string {
  return `${Math.round(v * 100)}%`;
}

/**
 * Debug build only: a hideable bottom-right drawer that shows comprehensive, human-readable
 * scores, dimension tracking, candidate lottery weights, coherence/cooldown blocks, and
 * round telemetry for the dynamic reveal quip engine.
 */
export function mountQuipDrawer(quips: DynamicQuipsController, hooks: DebugHooks) {
  let open = false;
  try {
    open = localStorage.getItem(DRAWER_OPEN_KEY) === '1';
  } catch {
    open = false;
  }

  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = 'dbg-quip-tab';
  tab.dataset.ownScroll = '';
  tab.setAttribute('aria-label', 'Toggle Quip Inspector drawer');

  const drawer = document.createElement('aside');
  drawer.className = 'dbg-quip-drawer';
  drawer.dataset.ownScroll = '';
  drawer.setAttribute('aria-label', 'Dynamic Quip Inspector');

  document.body.append(tab, drawer);

  const setOpen = (next: boolean) => {
    open = next;
    try {
      localStorage.setItem(DRAWER_OPEN_KEY, next ? '1' : '0');
    } catch {
      /* ignore storage errors */
    }
    render();
  };

  tab.addEventListener('click', () => setOpen(!open));

  const renderRoundSummary = (d: QuipDecision): string => {
    const g = hooks.game();
    const round = g.rounds[d.roundIdx];
    const ans = round?.locked ? `${round.locked.entry.name} (+${round.locked.pushed})` : 'No answer (+0)';
    const modeTag = d.debug.mode === 'endless' ? `Endless · ${d.debug.telemetry.heartsAfter} ♥` : 'Daily';
    return `
      <div class="dbg-q-card">
        <div class="dbg-q-meta">
          <span class="dbg-q-round">Round ${d.roundIdx + 1} · ${esc(modeTag)}</span>
          <span class="dbg-q-pill dbg-q-pill--${esc(d.kind)}">${esc(KIND_LABELS[d.kind])}</span>
        </div>
        <div class="dbg-q-answer">${esc(ans)} · <b>${esc(tierLabel(d.tier))}</b> · ${esc(d.debug.layer)}</div>
        <div class="dbg-q-winner">Selected: <b>${esc(keyLabel(d.chosenKey))}</b></div>
        <blockquote class="dbg-q-quote">“${esc(d.quip)}” <span>(${d.charLen}/60)</span></blockquote>
        <div class="dbg-q-reason">${esc(d.debug.reason)}</div>
      </div>`;
  };

  const renderDimensions = (d: QuipDecision): string => {
    const rows = d.debug.dimensions
      .map((dim) => {
        const fillPct = Math.min(100, Math.max(0, Math.round(dim.confidence * 100)));
        const floorPct = Math.round(dim.floor * 100);
        const statusLabel = {
          winner: 'Selected',
          eligible: 'Eligible',
          'below-floor': 'Below floor',
          blocked: 'Blocked',
          cooldown: 'Cooldown',
          masked: 'Masked',
        }[dim.status];
        return `
          <div class="dbg-q-dim dbg-q-dim--${esc(dim.status)}">
            <div class="dbg-q-dim-top">
              <span><b>${esc(dim.dimension)}</b> → ${esc(keyLabel(dim.pole))}</span>
              <span class="dbg-q-status">${esc(statusLabel)} · ${fillPct}%</span>
            </div>
            <div class="dbg-q-bar" title="Confidence ${fillPct}% (floor ${floorPct}%)">
              <div class="dbg-q-bar-fill" style="width:${fillPct}%"></div>
              <div class="dbg-q-bar-floor" style="left:${floorPct}%"></div>
            </div>
            <div class="dbg-q-dim-sub">${esc(dim.detail)}${dim.reason ? ` — <i>${esc(dim.reason)}</i>` : ''}</div>
          </div>`;
      })
      .join('');
    return `<section class="dbg-q-sec"><h4>Dimensions</h4>${rows}</section>`;
  };

  const renderLottery = (d: QuipDecision): string => {
    const rows = d.debug.lottery
      .map(
        (c) => `
          <tr class="${c.won ? 'is-win' : ''}">
            <td>${c.won ? '★ ' : ''}${esc(keyLabel(c.key))} <span class="dbg-q-tag">${esc(KIND_LABELS[c.kind])}</span></td>
            <td>${c.kind === 'neutral' ? '—' : pct(c.confidence)}</td>
            <td>${c.kind === 'neutral' ? '—' : `${c.recentUses}× (${c.usageMultiplier.toFixed(2)})`}</td>
            <td>${c.weight.toFixed(2)}</td>
            <td><b>${pct(c.winChance)}</b></td>
          </tr>`,
      )
      .join('');

    const filteredHtml = d.debug.filtered.length
      ? `<ul class="dbg-q-filtered">${d.debug.filtered
          .map((f) => `<li><b>${esc(keyLabel(f.key))}</b> (${pct(f.confidence)}): ${esc(f.reason)}</li>`)
          .join('')}</ul>`
      : '';

    return `
      <section class="dbg-q-sec">
        <h4>Candidate Scores &amp; Lottery</h4>
        <table class="dbg-q-table">
          <thead><tr><th>Candidate</th><th>Conf</th><th>12-Rd Uses</th><th>Score</th><th>Odds</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        ${filteredHtml}
      </section>`;
  };

  const renderTelemetry = (d: QuipDecision): string => {
    const t = d.debug.telemetry;
    const cells: [string, string][] = [
      ['Answer time', `${t.answerSec}s / ${t.timerSec}s (${t.timePct}%)`],
      ['First keystroke', `${t.ttfkSec}s (${t.keystrokes} keys)`],
      ['Semantic rejects', `${t.semanticRejects}${t.hintProbe ? ' (hint probe)' : ''}`],
      ['Significant fuzzy', `${t.significantFuzzy ? 'Yes' : 'No'} (run: ${t.totalSignificantFuzzy})`],
      ['Deleted better', t.deletedBetterTier ? 'Yes' : 'No'],
      ['Tab away / Paste', `${t.tabAwaySec}s / ${t.pasted ? 'Yes' : 'No'}`],
      ['Prev reveal', `${t.propClicksPrevReveal} props · ${t.hideTogglesPrevReveal} veils`],
      ['One-off budget', t.oneOffBudget],
    ];
    return `
      <section class="dbg-q-sec">
        <h4>Round Telemetry</h4>
        <dl class="dbg-q-grid">
          ${cells.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
        </dl>
      </section>`;
  };

  const renderHistory = (list: readonly QuipDecision[]): string => {
    if (list.length <= 1) return '';
    const items = [...list]
      .reverse()
      .map(
        (d) =>
          `<li><b>R${d.roundIdx + 1}</b> · ${esc(tierLabel(d.tier))} · <span class="dbg-q-pill dbg-q-pill--${esc(d.kind)}">${esc(KIND_LABELS[d.kind])}</span> ${esc(keyLabel(d.chosenKey))} — “${esc(d.quip)}”</li>`,
      )
      .join('');
    return `
      <details class="dbg-q-sec dbg-q-hist">
        <summary>Run history (${list.length} rounds)</summary>
        <ul>${items}</ul>
      </details>`;
  };

  const formatReport = (): string => {
    const list = quips.history();
    const g = hooks.game();
    const mode = g.mode === 'daily' ? 'Daily' : g.mode === 'endless' ? 'Endless' : 'True Endless';
    const lines: string[] = [
      `# Nullion Quip Inspector (${mode} · Puzzle #${g.puzzle} · Depth ${g.depth} · ${list.length} round${list.length === 1 ? '' : 's'})`,
    ];
    if (list.length === 0) {
      lines.push('', 'No rounds recorded yet.');
      return lines.join('\n');
    }

    const latest = list[list.length - 1]!;
    const latestRound = g.rounds[latest.roundIdx];
    const latestAns = latestRound?.locked ? `${latestRound.locked.entry.name} (+${latestRound.locked.pushed})` : 'No answer (+0)';
    lines.push(
      '',
      `## Latest Round (R${latest.roundIdx + 1})`,
      `- **Answer**: ${latestAns} · **${tierLabel(latest.tier)}** · Layer: ${latest.debug.layer}`,
      `- **Selected**: [${KIND_LABELS[latest.kind]}] **${keyLabel(latest.chosenKey)}** (conf ${pct(latest.confidence)})`,
      `- **Quip**: "${latest.quip}" (${latest.charLen}/60)`,
      `- **Why**: ${latest.debug.reason}`,
      '',
      '### Dimensions',
      ...latest.debug.dimensions.map(
        (dim) =>
          `- **${dim.dimension}** -> ${keyLabel(dim.pole)}: ${pct(dim.confidence)} (${dim.status}${dim.reason ? `: ${dim.reason}` : ''}) — ${dim.detail}`,
      ),
      '',
      '### Candidate Lottery',
      ...latest.debug.lottery.map(
        (c) =>
          `- ${c.won ? '[WINNER] ' : ''}${keyLabel(c.key)} (${KIND_LABELS[c.kind]}): conf ${c.kind === 'neutral' ? '—' : pct(c.confidence)}, 12-rd uses ${c.recentUses}x (${c.usageMultiplier.toFixed(2)}), score ${c.weight.toFixed(2)}, odds ${pct(c.winChance)}`,
      ),
    );
    if (latest.debug.filtered.length > 0) {
      lines.push(
        '',
        '### Filtered / Blocked',
        ...latest.debug.filtered.map((f) => `- ${keyLabel(f.key)} (${pct(f.confidence)}): ${f.reason}`),
      );
    }

    const t = latest.debug.telemetry;
    lines.push(
      '',
      '### Latest Telemetry',
      `- Time: ${t.answerSec}s / ${t.timerSec}s (${t.timePct}%) · First key: ${t.ttfkSec}s (${t.keystrokes} keys)`,
      `- Rejects: ${t.semanticRejects}${t.hintProbe ? ' (hint probe)' : ''} · Significant fuzzy: ${t.significantFuzzy ? 'Yes' : 'No'} (run: ${t.totalSignificantFuzzy}) · Duplicates: ${t.duplicateAttempts}`,
      `- Deleted better: ${t.deletedBetterTier ? 'Yes' : 'No'} · Tab away: ${t.tabAwaySec}s · Paste: ${t.pasted ? 'Yes' : 'No'}`,
      `- Prev reveal: ${t.propClicksPrevReveal} props, ${t.hideTogglesPrevReveal} veils · One-off budget: ${t.oneOffBudget}`,
      '',
      '### Run History',
      ...list.map((d) => {
        const rr = g.rounds[d.roundIdx];
        const ans = rr?.locked ? rr.locked.entry.name : 'timeout';
        const dt = d.debug.telemetry;
        return `- R${d.roundIdx + 1} (${ans} · ${tierLabel(d.tier)} · ${dt.answerSec}s/${dt.timerSec}s · rej:${dt.semanticRejects}${dt.significantFuzzy ? ' · fuzzy' : ''}): [${KIND_LABELS[d.kind]}] ${keyLabel(d.chosenKey)} -> "${d.quip}"`;
      }),
    );
    return lines.join('\n');
  };

  let copiedTimer = 0;

  const render = () => {
    const on = quips.isEnabled();
    const d = quips.lastDecision();

    tab.classList.toggle('is-open', open);
    tab.classList.toggle('is-on', on);
    tab.setAttribute('aria-expanded', String(open));
    const badge = !on ? 'OFF' : d ? KIND_LABELS[d.kind] : 'ON';
    tab.innerHTML = `<span class="dbg-q-dot" aria-hidden="true"></span><span>Quips · ${esc(badge)}</span><span aria-hidden="true">${open ? '▾' : '▴'}</span>`;

    drawer.hidden = !open;
    if (!open) return;

    const bodyHtml = !on
      ? `<div class="dbg-q-empty">Dynamic quips are currently <b>Off</b>. Turn them on above to score rounds and inspect decisions live.</div>`
      : !d
        ? `<div class="dbg-q-empty">Dynamic quips are <b>On</b>. Play a round to see dimension scores, candidate odds, and telemetry here.</div>`
        : `${renderRoundSummary(d)}${renderDimensions(d)}${renderLottery(d)}${renderTelemetry(d)}${renderHistory(quips.history())}`;

    drawer.innerHTML = `
      <header class="dbg-q-head">
        <div class="dbg-q-title">Quip Inspector</div>
        <div class="dbg-q-actions">
          <button type="button" data-action="copy"${quips.history().length === 0 ? ' disabled' : ''}>Copy</button>
          <button type="button" data-action="toggle">${on ? 'On' : 'Off'}</button>
          <button type="button" data-action="reset">Reset</button>
          <button type="button" data-action="hide" aria-label="Hide Quip Inspector">Hide ▾</button>
        </div>
      </header>
      <div class="dbg-q-body">${bodyHtml}</div>`;

    const copyBtn = drawer.querySelector<HTMLButtonElement>('[data-action="copy"]');
    copyBtn?.addEventListener('click', () => {
      const report = formatReport();
      void navigator.clipboard.writeText(report).then(() => {
        clearTimeout(copiedTimer);
        copyBtn.textContent = 'Copied';
        copiedTimer = window.setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 1400);
      });
    });
    drawer.querySelector('[data-action="toggle"]')?.addEventListener('click', () => quips.setEnabled(!quips.isEnabled()));
    drawer.querySelector('[data-action="reset"]')?.addEventListener('click', () => quips.reset());
    drawer.querySelector('[data-action="hide"]')?.addEventListener('click', () => setOpen(false));
  };

  quips.subscribe(render);
  render();
}
