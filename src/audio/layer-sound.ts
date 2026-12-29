import type { LayerId } from '#src/core/layers';
import { LAYER_ART } from '#src/layers/index';
import type { SoundKit, Timbre } from './voices';

/** One layer sound recipe: `t` is the audio clock now, `pan` the call's stereo position. */
export type SoundRecipe = (k: SoundKit, t: number, pan: number) => void;

/** Everything the sound engine knows about a layer; the engine holds no per-layer tables of its own. */
export interface SoundProfile {
  timbre: Timbre;
  /** A critter's call, tuned to C major pentatonic (game-sounds.ts, `flourishKit`); it and the two below are the layer's own notes in its arrival flourish. */
  critterCall?: SoundRecipe;
  /** A small thing happening in the layer. */
  artifact?: SoundRecipe;
  /** The layer's landmark at work. */
  setpiece?: SoundRecipe;
  /** The boundary-crossing sound; none: the engine's default layered blip. */
  cross?: (k: SoundKit, t: number) => void;
}

/** The layer's synth timbre and space depth (`LAYER_ART[layer].sound`). */
export const timbreFor = (layer: LayerId): Timbre => LAYER_ART[layer].sound.timbre;

/** Time stops in some layers (SMM): no ambience, no critter or event sounds. */
const isSilent = (layer: LayerId): boolean => LAYER_ART[layer].frozenTime === true;

/** One note of a layer's arrival flourish: when (seconds after landing) and which of the layer's own sounds. */
export interface ArrivalNote {
  at: number;
  kind: 'critter' | 'foley' | 'setpiece' | 'cross';
}

/**
 * The arrival flourish's six notes for `layer`: its own sounds in turn (critter call, foley, setpiece, crossing,
 * those it has), each a little sooner after the last. None for a silent layer or one with no sounds of its own.
 */
export function arrivalNotes(layer: LayerId): ArrivalNote[] {
  if (isSilent(layer)) return [];
  const s = LAYER_ART[layer].sound;
  const kinds = (
    [
      ['critter', s.critterCall],
      ['foley', s.artifact],
      ['setpiece', s.setpiece],
      ['cross', s.cross],
    ] as const
  )
    .filter(([, r]) => r)
    .map(([k]) => k);
  if (!kinds.length) return [];
  return Array.from({ length: 6 }, (_, i) => ({ at: 0.42 * i * (1 - i * 0.04), kind: kinds[i % kinds.length]! }));
}
