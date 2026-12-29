import type { ManualRarity } from '#src/game/manual';

/**
 * What the card catalog sounds like (docs/sound.md): short, dry recordings of real drawers and catches, in public/catalog/sound. Each is
 * played a little differently every time. How loud each is beside the game's own sounds, as the owner approved them (2026-12-28).
 */
export const DRAWER_SOUNDS = {
  open: 0.5, open2: 0.5, shut: 0.55, shut2: 0.55, wing: 0.3, wing2: 0.3, wood: 0.34, wood2: 0.34, locked: 0.5, tick: 0.09, detent: 0.26, latch: 0.3, notch: 0.13, paper: 0.16,
} as const;
export type DrawerSound = keyof typeof DRAWER_SOUNDS;
export const drawerUrl = (name: DrawerSound): string => `${import.meta.env.BASE_URL}catalog/sound/${name}.wav`;

export interface DrawerPlay {
  gain?: number;
  rate?: number;
  pan?: number;
  /** Seconds from now, from where in the recording, and how much of it. */
  wait?: number;
  from?: number;
  dur?: number;
  /** Not again within so many seconds. */
  gap?: number;
  /** Crushed to so many steps. */
  steps?: number;
}

/** The rarer it is, the further its little tune climbs: degrees of C major from C5. Error has none. */
export const RARITY_TUNE: Readonly<Record<ManualRarity, readonly number[]>> = {
  common: [], uncommon: [0], rare: [0, 4], epic: [0, 2, 4], legendary: [0, 2, 4, 7], mythic: [0, 2, 4, 7, 9], error: [],
};
