// @vitest-environment happy-dom
import { beforeAll, describe, expect, it } from 'vitest';
import { sampleDays, sampleProfile } from '../debug/player-sample';
import { computeStats } from '../game/stats';
import { DEFAULT_BRACKET, type Cosmetics } from './player-icon';
import { capabilityHex, PlayerMenu, rarestTier, type Achievement, type PlayerProfile } from './player-menu';

beforeAll(() => {
  const ctx = new Proxy({}, { get: () => () => undefined, set: () => true });
  HTMLCanvasElement.prototype.getContext = (() => ctx) as never;
  HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
});

const TODAY = 1000;

function setup(load: (src: 'real' | 'sample') => PlayerProfile = () => sampleProfile(TODAY)) {
  document.body.innerHTML = '<button id="t">you</button>';
  let cosmetics: Cosmetics = { bracket: DEFAULT_BRACKET };
  const badge: number[] = [];
  const menu = new PlayerMenu(document.body, { load, cosmetics: () => cosmetics, equip: (c) => (cosmetics = c), onUnread: (n) => badge.push(n) });
  menu.toggle(document.getElementById('t'));
  const tab = (name: string) => [...document.querySelectorAll<HTMLButtonElement>('.pm-tab')].find((b) => b.textContent === name)!;
  const panel = () => document.querySelector('.pm-panel')!.textContent!;
  return { menu, tab, panel, badge, cosmetics: () => cosmetics };
}

describe('player menu', () => {
  it('opens on You and renders every tab', () => {
    const { tab, panel } = setup();
    expect(panel()).toMatch(/Deepest you've gone/);
    for (const name of ['History', 'Achievements', 'Cursor', 'Consumables', 'Tapes', 'You']) {
      tab(name).click();
      expect(tab(name).getAttribute('aria-selected')).toBe('true');
      expect(panel().length).toBeGreaterThan(0);
    }
  });

  it('clears the unread badge once Achievements is opened', () => {
    const { tab, badge } = setup();
    expect(badge.at(-1)).toBe(1);
    tab('Achievements').click();
    expect(badge.at(-1)).toBe(0);
  });

  it('shows hidden achievements as ??? and equips cosmetics', () => {
    const { tab, panel, cosmetics } = setup();
    tab('Achievements').click();
    expect(panel()).toMatch(/\?\?\?/);
    expect(panel()).not.toMatch(/Santa hat stay/);
    tab('Cursor').click();
    const santa = [...document.querySelectorAll<HTMLButtonElement>('.pm-item')].find((b) => b.textContent?.includes('Santa'))!;
    santa.click();
    expect(cosmetics().hat).toBe('santa');
  });

  it('says plainly when there is no daily record, or when it cannot be read', () => {
    const none = setup(() => ({ ...sampleProfile(TODAY), daily: { kind: 'none' } }));
    expect(none.panel()).toMatch(/No finished days yet/);
    const bad = setup(() => ({ ...sampleProfile(TODAY), daily: { kind: 'invalid', reason: 'not valid JSON' } }));
    expect(bad.panel()).toMatch(/can't be read: not valid JSON/);
  });
});

describe('player menu helpers', () => {
  it('names the rarest tier scored', () => {
    const stats = computeStats(sampleDays(TODAY), TODAY);
    expect(rarestTier(stats.tiers)).toBe('bitflip');
    expect(rarestTier({ 'off-by-one': 2, womm: 0, npe: 1, leak: 0, race: 0, heisenbug: 0, bitflip: 0 })).toBe('npe');
  });

  it('sets one capability bit per earned achievement, in list order', () => {
    const a = (progress: number): Achievement => ({ id: String(progress), name: '', desc: '', progress, goal: 1, ink: '#000' });
    expect(capabilityHex([a(1), a(0), a(1)])).toBe('000005');
    expect(() => capabilityHex(Array.from({ length: 25 }, () => a(1)))).toThrow();
  });
});
