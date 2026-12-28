import { describe, expect, it } from 'vitest';
import { LAYERS } from '../core/layers';
import { TIERS, TIER_IDS } from '../core/tiers';
import { LAYER_ART } from '../layers';
import { cursorRow, cursorSinkRows, markExtentY, pixelScale } from '../render/cursor-geom';
import { CHIPS_BOTTOM, LINE_TAIL_MIN, NAME_LINE, ONE_LINE_FLOOR, lineLayout, overlaps, revealLayout } from './reveal-layout';

// Mirror the HUD's copy without importing it (it builds DOM): the longest lines it can show.
const LONG_ANSWER = 'Mellor-Crummey Scott lock · +13 stack frames';
const LONG_LINE = 'Everyone thinks they’re the only one who knows this.';

const VIEWPORTS = [
  [1280, 800],
  [390, 844],
  [360, 740],
  [2560, 1440],
  [3840, 2160],
] as const;

describe('reveal layout', () => {
  for (const [vw, vh] of VIEWPORTS)
    for (const [railed, dpr] of [[false, 1], [true, 1], [false, 2]] as const)
      it(`never overlaps at ${vw}×${vh}${railed ? ' with the debug rail' : ''}${dpr > 1 ? ` at ${dpr}x` : ''}`, () => {
        const bad: string[] = [];
        const scale = pixelScale(vw, vh, dpr);
        const rows = Math.ceil(vh / scale);
        for (const sink of [0, 1] as const)
          for (const layer of LAYERS) {
            const m = markExtentY(LAYER_ART[layer.id].cursor, cursorRow(vw, vh, dpr) + cursorSinkRows(rows, sink));
            const mark = { top: m.top * scale, bottom: m.bottom * scale };
            const reveals = [
              ...TIER_IDS.map((id) => ({ name: TIERS[id].name, answer: LONG_ANSWER, line: LONG_LINE })),
              { name: 'Time’s up', answer: '', line: 'No answer, so no frames this round.', lowKey: true },
            ];
            for (const t of reveals) {
              const L = revealLayout(vw, vh, mark, t, railed);
              const where = `${layer.id} / ${t.name} (sink=${sink})`;
              const boxes = { name: L.name, mark: L.mark, body: L.body, console: L.console };
              const keys = Object.keys(boxes) as (keyof typeof boxes)[];
              for (let a = 0; a < keys.length; a++)
                for (let b = a + 1; b < keys.length; b++)
                  if (overlaps(boxes[keys[a]!], boxes[keys[b]!])) bad.push(`${where}: ${keys[a]} overlaps ${keys[b]}`);
              // Order top to bottom: name, cursor mark, details, console.
              if (!(L.name.top >= CHIPS_BOTTOM && L.name.bottom <= L.mark.top && L.mark.bottom <= L.body.top && L.body.bottom <= L.console.top))
                bad.push(`${where}: out of order`);
              if (L.namePx < 16 || L.answerPx < 16) bad.push(`${where}: text shrank below 16px`);
            }
          }
        expect(bad).toEqual([]);
      });

  it('on a desktop every tier name shrinks a little to stay on one line; on a phone, where that would take too much, it wraps at full size', () => {
    const mark = { top: 270, bottom: 330 };
    for (const id of TIER_IDS) {
      const t = { name: TIERS[id].name, answer: LONG_ANSWER, line: LONG_LINE };
      const L = revealLayout(1280, 800, mark, t);
      expect(L.name.bottom - L.name.top, `${t.name} at 1280×800`).toBeCloseTo(L.namePx * NAME_LINE);
      expect(L.namePx).toBeGreaterThanOrEqual(52 * ONE_LINE_FLOOR);
    }
    const phone = revealLayout(390, 844, { top: 300, bottom: 360 }, { name: TIERS.npe.name, answer: LONG_ANSWER, line: LONG_LINE });
    expect(phone.name.bottom - phone.name.top).toBeGreaterThan(phone.namePx * NAME_LINE * 1.5);
    expect(phone.namePx).toBeCloseTo(Math.max(26, 390 * 0.07));
  });
});

describe('the line hung through the reveal', () => {
  // Where the scores, the name, the details and the console are on a computer, a phone, and a phone on its side.
  const SCREENS = { computer: [58, 330, 500, 700], laptop: [56, 200, 370, 600], phone: [46, 280, 450, 700], side: [58, 110, 220, 300] } as const;

  it('ties the rarities beaten to the rope in order, never closer than their names need, and leaves its end loose', () => {
    for (const [screen, [top, nameTop, bodyBottom, floor]] of Object.entries(SCREENS))
      TIER_IDS.forEach((id, at) => {
        const L = lineLayout(id, top, nameTop, bodyBottom, floor);
        const where = `${screen} / ${id}`;
        expect(L.rope, where).toBeDefined();
        expect(L.rope!.bottom, where).toBeLessThan(nameTop);
        if (screen !== 'side') {
          expect(L.beaten.map((r) => r.tier), where).toEqual(TIER_IDS.slice(0, at));
          expect(L.named, where).toBe(at > 0);
        }
        L.beaten.forEach((r, i) => {
          expect(r.y, where).toBeGreaterThan(top);
          expect(r.y, where).toBeLessThanOrEqual(L.rope!.bottom - LINE_TAIL_MIN + 1);
          if (i) expect(r.y - L.beaten[i - 1]!.y, where).toBeGreaterThanOrEqual(L.named ? 17 : 8);
        });
      });
  });

  it('lists the rarer ones between the details and the console, or not at all', () => {
    for (const [screen, [top, nameTop, bodyBottom, floor]] of Object.entries(SCREENS))
      TIER_IDS.forEach((id, at) => {
        const { rarer } = lineLayout(id, top, nameTop, bodyBottom, floor);
        if (screen !== 'side') expect(rarer.map((r) => r.tier), `${screen} / ${id}`).toEqual(TIER_IDS.slice(at + 1));
        for (const r of rarer) expect(r.y > bodyBottom && r.y < floor, `${screen} / ${id} / ${r.tier}`).toBe(true);
      });
    expect(lineLayout('off-by-one', ...SCREENS.side).rarer).toEqual([]);
  });

  it('hangs no rope where the name leaves no room for one', () => {
    expect(lineLayout('leak', 60, 80, 200, 300).rope).toBeUndefined();
  });
});
