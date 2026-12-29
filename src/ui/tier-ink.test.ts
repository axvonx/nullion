import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { TIER_IDS, TIER_INK } from '#src/core/tiers';

describe('tier colours', () => {
  it("style.css's --t-* variables are core/tiers.ts's TIER_INK", () => {
    const css = readFileSync('src/style.css', 'utf8');
    for (const id of TIER_IDS) {
      const name = `--t-${id.replaceAll('-', '')}`; // --t-offbyone
      const m = new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`).exec(css);
      expect(m?.[1]?.toLowerCase(), `${name} in style.css`).toBe(TIER_INK[id]);
    }
  });
});
