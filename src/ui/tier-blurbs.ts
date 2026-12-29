import type { TierId } from '#src/core/tiers';
import { text } from '#src/text';

/** Each tier's one-line description (writing/tiers.md), shown as its tooltip in How to play's tier guide. */
export const TIER_BLURBS: Record<TierId, string> = {
  'off-by-one': text('tiers.off-by-one.blurb'),
  womm: text('tiers.womm.blurb'),
  npe: text('tiers.npe.blurb'),
  leak: text('tiers.leak.blurb'),
  race: text('tiers.race.blurb'),
  heisenbug: text('tiers.heisenbug.blurb'),
  bitflip: text('tiers.bitflip.blurb'),
};
