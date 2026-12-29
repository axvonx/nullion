import type { TierId } from '#src/core/tiers';
import type { ManualRarity } from '#src/game/manual';

/**
 * The colors more than one part of the game uses: the one table. The stylesheets have the same hues as variables (`--amber` and so on in
 * style.css), src/palette.test.ts keeps the two alike and fails on a hue written out by hand anywhere else.
 *
 * A color only one drawing uses stays in that drawing. Black and white need no name. Sums on colors are in src/math/color.ts; what a
 * layer's picture is snapped to is src/render/palettes.ts.
 */
export const HUES = {
  amber: '#ffb000', // the signal: what to press, what counts
  yellow: '#ffe25a',
  orange: '#ff9f43',
  coral: '#ff5f7a', // faults
  magenta: '#ff6ad5', // with cyan, the glitches' split
  violet: '#c58bff',
  blue: '#8fb7ff',
  cyan: '#5fd3e0',
  mint: '#7ee0a1',
  cream: '#ebe6d6', // words on the dark
  bone: '#c9c4b4',
  gray: '#8b8598', // quiet words
  // The chrome's darks, a violet black, from the darkest up.
  'night-1': '#08070b',
  'night-2': '#0d0b12',
  'night-3': '#131118',
  'night-4': '#14111a',
  'night-5': '#1a1722',
  'night-6': '#1e1a29',
  'night-7': '#242030',
  'night-8': '#39334a',
  'night-9': '#4f4861',
};

export const {
  amber: AMBER, yellow: YELLOW, orange: ORANGE, coral: CORAL, magenta: MAGENTA, violet: VIOLET, blue: BLUE, cyan: CYAN, mint: MINT, cream: CREAM, bone: BONE, gray: GRAY,
  'night-1': NIGHT_1, 'night-2': NIGHT_2, 'night-3': NIGHT_3, 'night-4': NIGHT_4, 'night-5': NIGHT_5, 'night-6': NIGHT_6, 'night-7': NIGHT_7, 'night-8': NIGHT_8, 'night-9': NIGHT_9,
} = HUES;

/** Each tier's color (`--t-*` in the stylesheets). */
export const TIER_INK: Readonly<Record<TierId, string>> = {
  'off-by-one': BONE,
  womm: ORANGE,
  npe: BLUE,
  leak: CYAN,
  race: VIOLET,
  heisenbug: MAGENTA,
  bitflip: YELLOW,
};

/** Each rarity's color, as on its key in the Card Catalog, and the pale one of its light. */
export const RARITY_INK: Readonly<Record<ManualRarity, { color: string; pale: string }>> = {
  common: { color: '#8c96a3', pale: '#c3ced9' },
  uncommon: { color: '#3fae68', pale: '#9fe0b4' },
  rare: { color: '#9a5fd0', pale: '#d3b5ef' },
  epic: { color: '#3f8fd8', pale: '#abd2f5' },
  legendary: { color: '#1fae9d', pale: '#92e2d6' },
  mythic: { color: '#e0527f', pale: '#f6b2cb' },
  error: { color: '#1b1c22', pale: '#d9d4e4' },
};
/** A rarity's color on the game's dark: an Error's own is as good as black, so it takes the pale one. */
export const rarityOnDark = (r: ManualRarity): string => (r === 'error' ? RARITY_INK.error.pale : RARITY_INK[r].color);
