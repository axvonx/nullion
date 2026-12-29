import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { TIER_IDS } from '#src/core/tiers';
import { RARITY_IDS } from '#src/data/catalog-format';
import { gameCss } from '#src/test-support/stylesheets';
import { HUES, RARITY_INK, TIER_INK } from './palette';

describe('the palette', () => {
  const css = gameCss();
  /** A variable's value, through the variable it stands for. */
  const value = (name: string): string | undefined => {
    const v = new RegExp(`^\\s*${name}:\\s*([^;]+);`, 'm').exec(css)?.[1]?.trim();
    const other = /^var\((--[\w-]+)\)$/.exec(v ?? '')?.[1];
    return other ? value(other) : v?.toLowerCase();
  };

  it('is the same in the stylesheets', () => {
    for (const [id, hex] of Object.entries(HUES)) expect(value(`--${id}`), `--${id} in tokens.css`).toBe(hex);
    for (const id of TIER_IDS) expect(value(`--t-${id.replaceAll('-', '')}`), `the tier ${id} in tokens.css`).toBe(TIER_INK[id]);
    // Common has no line of its own in the flat catalog, and Error is inked out.
    for (const id of RARITY_IDS) if (id !== 'common' && id !== 'error') expect(value(`--r-${id}`), `the rarity ${id} in tokens.css`).toBe(RARITY_INK[id].color);
  });

  it('is used by name', () => {
    // The loading screen's sheet is there before tokens.css and its variables.
    const HOME = new Set(['palette.ts', 'loading/loading.css']);
    const names = new Map(Object.entries(HUES).map(([id, hex]) => [hex as string, id]));
    const hits: string[] = [];
    for (const f of readdirSync('src', { recursive: true, encoding: 'utf8' })) {
      if (!/\.(ts|css)$/.test(f) || f.endsWith('.test.ts') || f.startsWith('test-support/') || HOME.has(f)) continue;
      readFileSync(`src/${f}`, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          for (const [hex] of line.matchAll(/#[0-9a-f]{6}\b/gi)) {
            const id = names.get(hex.toLowerCase());
            const own = f === 'ui/chrome/tokens.css' && new RegExp(`^\\s*--${id}: ${hex};$`).test(line);
            if (id && !own) hits.push(`src/${f}:${i + 1}: ${hex} is ${f.endsWith('.css') ? `var(--${id})` : id.toUpperCase().replace('-', '_')}`);
          }
        });
    }
    expect(hits, 'take it from src/palette.ts, or by its variable in a stylesheet').toEqual([]);
  });
});
