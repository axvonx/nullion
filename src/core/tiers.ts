import { enforce } from './enforce';

/**
 * Answer tiers, shallow → deep. Ordered by "how hard is this bug to reproduce".
 * Frames are the fixed amount of depth an accepted answer pushes onto the backtrace.
 * `womm` mirrors krillion's "Too Clever": the go-to "obscure" pick that everyone reaches for.
 */
export const TIER_IDS = ['off-by-one', 'womm', 'npe', 'leak', 'race', 'heisenbug', 'bitflip'] as const;
export type TierId = (typeof TIER_IDS)[number];

export interface Tier {
  id: TierId;
  name: string;
  /** The Wikipedia article for the bug this tier is named after, or null where none exists (Works on my machine). */
  wiki: string | null;
  frames: number;
  /** One glyph per tier for the share text. */
  glyph: string;
  /** The owner picks this tier's answers by hand (Bit Flip, Works on my machine): only a pick's bank note is shown. */
  pick: boolean;
}

const TIER_LIST: readonly Tier[] = [
  { id: 'off-by-one', wiki: 'https://en.wikipedia.org/wiki/Off-by-one_error', name: 'Off-by-one', frames: 1, glyph: '⬜', pick: false },
  { id: 'womm', wiki: null, name: 'Works on my machine', frames: 1, glyph: '⌛', pick: true },
  { id: 'npe', wiki: 'https://en.wikipedia.org/wiki/Null_pointer', name: 'Null pointer exception', frames: 2, glyph: '🕳️', pick: false },
  { id: 'leak', wiki: 'https://en.wikipedia.org/wiki/Memory_leak', name: 'Memory leak', frames: 3, glyph: '💧', pick: false },
  { id: 'race', wiki: 'https://en.wikipedia.org/wiki/Race_condition', name: 'Race condition', frames: 5, glyph: '🏁', pick: false },
  { id: 'heisenbug', wiki: 'https://en.wikipedia.org/wiki/Heisenbug', name: 'Heisenbug', frames: 8, glyph: '👻', pick: false },
  { id: 'bitflip', wiki: 'https://en.wikipedia.org/wiki/Soft_error', name: 'Bit Flip', frames: 13, glyph: '⚡', pick: true },
];

/** A record with one value per tier, built from `fn`: complete by construction (the only cast to one). */
export function byTier<T>(fn: (id: TierId) => T): Record<TierId, T> {
  return Object.fromEntries(TIER_IDS.map((id) => [id, fn(id)])) as Record<TierId, T>;
}

export const TIERS: Readonly<Record<TierId, Tier>> = byTier((id) => {
  const t = TIER_LIST.find((x) => x.id === id);
  enforce(t, `TIER_LIST has no ${id}`);
  return t;
});

/** Whether a value (parsed from a save or a bank file) names a tier. */
export function isTierId(x: unknown): x is TierId {
  return (TIER_IDS as readonly unknown[]).includes(x);
}

/** Each tier's colour: the one table (the scene, the finale, the icons; style.css's --t-* must match, a test checks). */
export const TIER_INK: Readonly<Record<TierId, string>> = {
  'off-by-one': '#c9c4b4',
  womm: '#ff9f43',
  npe: '#8fb7ff',
  leak: '#5fd3e0',
  race: '#c58bff',
  heisenbug: '#ff6ad5',
  bitflip: '#ffe25a',
};

export const MAX_TIER_FRAMES = Math.max(...TIER_LIST.map((t) => t.frames));

export function tier(id: TierId): Tier {
  const t = TIERS[id];
  enforce(t, `unknown tier ${id}`);
  return t;
}
