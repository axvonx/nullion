import { describe, expect, it } from 'vitest';
import { DAILY_LAYERS, ENDLESS_LAYERS, TRUE_ENDLESS_LAYERS, ALL_LAYER_IDS, type Layer } from '../core/layers';
import { LAYER_ART } from '../layers';
import { AUDIBLE_HZ } from '../layers/shared/bed';
import { C_MAJOR, C_MINOR, hzOf, midiOf, pitchClass } from './tonal';

// The tonal map (docs/sound.md): the game is in C; Daily and Endless fall down C minor, True Endless is C major.
const STACKS: [string, readonly Layer[], readonly number[]][] = [
  ['Daily', DAILY_LAYERS, C_MINOR],
  ['Endless', ENDLESS_LAYERS, C_MINOR],
  ['True Endless', TRUE_ENDLESS_LAYERS, C_MAJOR],
];

describe('tonal map', () => {
  it('names notes in scientific pitch', () => {
    expect(midiOf('C4')).toBe(60);
    expect(hzOf('C4')).toBeCloseTo(261.63, 2);
    expect(hzOf('C1', 12)).toBeCloseTo(hzOf('C2'), 6);
  });

  for (const [name, stack, key] of STACKS) {
    it(`${name}: every root and bed voice is a note of its key, and roots never rise going down`, () => {
      let last = Infinity;
      for (const l of stack) {
        const { root, drones } = LAYER_ART[l.id].sound;
        const m = midiOf(root);
        expect(key, `${l.id} root ${root}`).toContain(pitchClass(m));
        for (const d of drones) expect(key, `${l.id} voice +${d.interval}`).toContain(pitchClass(m + d.interval));
        expect(m, `${l.id} (${root}) is above the layer before it`).toBeLessThanOrEqual(last);
        last = m;
      }
    });
  }

  it('Daily runs from C4 at Application to C1 at Ring −3, and Endless resolves on C1 at the Landauer limit', () => {
    expect(LAYER_ART.application.sound.root).toBe('C4');
    expect(LAYER_ART['ring-3'].sound.root).toBe('C1');
    expect(LAYER_ART.landauer.sound.root).toBe('C1');
    expect(DAILY_LAYERS[0]!.id).toBe('application');
    expect(DAILY_LAYERS.at(-1)!.id).toBe('ring-3');
    expect(ENDLESS_LAYERS.at(-1)!.id).toBe('landauer');
  });

  it('every layer but the frozen ones has bed voices (what its humming things play), one of them audible on speakers', () => {
    for (const id of ALL_LAYER_IDS) {
      const { root, drones } = LAYER_ART[id].sound;
      if (LAYER_ART[id].frozenTime) {
        expect(drones, `${id} is frozen and must be silent`).toEqual([]);
        continue;
      }
      expect(drones.length, `${id} has no bed`).toBeGreaterThan(0);
      expect(Math.max(...drones.map((d) => hzOf(root, d.interval))), `${id}'s bed is all below ${AUDIBLE_HZ} Hz`).toBeGreaterThanOrEqual(AUDIBLE_HZ);
    }
  });
});
