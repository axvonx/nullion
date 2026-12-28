import { describe, expect, it } from 'vitest';
import { C_MAJOR, C_PENTATONIC, hzOfMidi, nearestInKey, sfxHz } from './tonal';

describe('tonal map', () => {
  it('counts scale degrees from C5', () => {
    expect(sfxHz(0)).toBeCloseTo(523.25, 2);
    expect(sfxHz(7)).toBeCloseTo(2 * sfxHz(0), 6);
    expect(sfxHz(-3)).toBeCloseTo(hzOfMidi(67), 6); // G4
    expect(sfxHz(0, -1)).toBeCloseTo(sfxHz(0) / 2, 6);
  });

  it('moves a pitch to the nearest note of its key', () => {
    expect(nearestInKey(450)).toBeCloseTo(440, 6);
    expect(nearestInKey(hzOfMidi(65), C_MAJOR)).toBeCloseTo(hzOfMidi(65), 6); // F is in C major
    expect([64, 67].map(hzOfMidi).map((hz) => hz.toFixed(3))).toContain(nearestInKey(hzOfMidi(65.6), C_PENTATONIC).toFixed(3));
  });
});
