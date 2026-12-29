import { enforce } from '#src/core/enforce';
import { TIERS, TIER_IDS } from '#src/core/tiers';
import { reducedMotion } from '#src/looks';
import { text } from '#src/text';
import { plate, type AchievementView } from './achievements-tab';
import { playTierIcon, tierIconSmall } from '#src/ui/tier-icons';
import { TIER_INK } from '#src/palette';
import './achievement-earned.css';

/**
 * Earning an achievement, scaled by its tier (E3, achievements design session 2026-12-03). The caller holds new ones
 * back during play and calls `playEarned` once the end card has settled.
 * - Off-by-one, Works on my machine and Null pointer exception: a toast under the dock.
 * - Memory leak and up: the plate pushes up frame by frame in the middle of the screen, its icon acts out its bug,
 *   then it flies into the player's cursor icon, which bumps. Rarer tiers hold longer.
 * - Rarest last; more than three at once collapse the commonest into one "+n more" toast, shown first.
 * - Reduced motion: every one is a toast that fades.
 */

const MAX_SHOWN = 3;
const TOAST_MS = 1900;
/** The first tier that earns the push and flight rather than a toast. */
const FLIGHT_FROM = TIER_IDS.indexOf('leak');

const rank = (a: AchievementView) => TIER_IDS.indexOf(a.tier);

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, txt?: string): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
};

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const done = (a: Animation) => a.finished.then(() => undefined, () => undefined);

/** Play `earned` in order of rarity, into `target` (the player's cursor icon). Resolves when the last has gone. */
export async function playEarned(earned: readonly AchievementView[], target: HTMLElement): Promise<void> {
  enforce(earned.every((a) => a.earned), 'playEarned: an achievement that is not earned');
  if (!earned.length) return;
  const sorted = [...earned].sort((a, b) => rank(a) - rank(b));
  const shown = sorted.slice(-MAX_SHOWN);
  const folded = sorted.slice(0, -MAX_SHOWN);
  const still = reducedMotion();
  if (folded.length) await toast(null, text('player.achievements.more', { n: folded.length }), still);
  for (const a of shown) {
    if (still || rank(a) < FLIGHT_FROM) await toast(a, a.name, still);
    else await flight(a, target);
  }
}

async function toast(a: AchievementView | null, name: string, still: boolean): Promise<void> {
  const box = el('div', 'ach-toast');
  box.setAttribute('role', 'status');
  if (a) box.append(tierIconSmall(a.tier, 2));
  const words = el('div', 'ach-toast-words');
  const nm = el('div', 'ach-toast-name', name);
  if (a) nm.style.color = TIER_INK[a.tier];
  words.append(el('div', 'ach-toast-head', text('player.achievements.earned')), nm);
  box.append(words);
  document.body.append(box);
  const inOut = still
    ? [{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }]
    : [{ transform: 'translateX(-24px)', opacity: 0 }, { transform: 'none', opacity: 1, offset: 0.08 }, { transform: 'none', opacity: 1, offset: 0.88 }, { transform: 'translateY(-8px)', opacity: 0 }];
  await done(box.animate(inOut, { duration: TOAST_MS, easing: still ? 'linear' : 'steps(24)', fill: 'forwards' }));
  box.remove();
}

async function flight(a: AchievementView, target: HTMLElement): Promise<void> {
  const tier = rank(a) + 1;
  const stage = el('div', 'ach-earn');
  stage.setAttribute('role', 'status');
  const card = el('div', 'ach-earn-card');
  const p = plate({ ...a, unread: false });
  const label = el('div', 'ach-earn-words');
  const name = el('div', 'ach-earn-name', a.name);
  name.style.color = TIER_INK[a.tier];
  label.append(el('div', 'ach-toast-head', text('player.achievements.earned')), name, el('div', 'ach-earn-tier', TIERS[a.tier].name));
  card.append(p.root, label);
  stage.append(card);
  document.body.append(stage);

  // Push: the plate rises out of a clip one frame slice (4 icon px at 2×) at a time, like frames onto a stack.
  const h = p.root.getBoundingClientRect().height || 200;
  await done(p.root.animate([{ clipPath: `inset(${h}px 0 0 0)` }, { clipPath: 'inset(0 0 0 0)' }], { duration: 120 * tier, easing: `steps(${tier + 4})` }));
  await done(label.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: 'steps(4)', fill: 'forwards' }));
  if (p.icon) playTierIcon(p.icon);
  await wait(700 + 180 * tier);

  // Fly: the plate shrinks into the cursor icon; the words go first.
  label.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, easing: 'steps(3)', fill: 'forwards' });
  const from = p.root.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  await done(
    p.root.animate(
      [{ transform: 'none' }, { transform: `translate(${dx * 0.3}px, ${dy * 0.3 - 40}px) scale(0.6)`, offset: 0.4 }, { transform: `translate(${dx}px, ${dy}px) scale(0.12)`, opacity: 0.6 }],
      { duration: 520, easing: 'steps(10)', fill: 'forwards' },
    ),
  );
  stage.remove();
  await done(target.animate([{ transform: 'none' }, { transform: 'scale(1.25)' }, { transform: 'none' }], { duration: 240, easing: 'steps(3)' }));
}
