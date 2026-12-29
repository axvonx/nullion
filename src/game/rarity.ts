import type { Rarity } from './catalog';

/** The rarities of the Card Catalog, in numbers (docs/card-catalog.md). */

/** The days RARITY_SHARE is measured over: four years of puzzles, fixed so the shown number never drifts. */
export const RATE_WINDOW = 1461;

/**
 * How much of what the 3D rooms' daily deal brings out is of each rarity, in %: what a page shows after the word. Measured by dealing
 * RATE_WINDOW days with the rooms' own rule (design/fidelity/ideas/lib/roll.js); rarity.test.ts deals them again. Props are not dealt.
 */
export const RARITY_SHARE: Readonly<Record<Rarity, number>> = { common: 58, uncommon: 24, rare: 9, epic: 6, legendary: 2, mythic: 0.6, error: 0.4 };

export const rarityShare = (rarity: Rarity): string => `${RARITY_SHARE[rarity]}%`;
