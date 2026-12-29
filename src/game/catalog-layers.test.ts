import { describe, expect, it } from 'vitest';
import { LAYERS, STACK_ORDER } from '#src/core/layers';
import { CATALOG_ENTRIES } from './catalog';
import { chapterNo, homeLayer, oldName } from './catalog-layers';

const DAILY = LAYERS.map((l) => l.id);
const entry = (id: string) => CATALOG_ENTRIES.find((e) => e.id === id)!;

it('says an old name as running text, whatever capitals it was filed with', () => {
  const said = { 'billboard with eyes': 'the billboard with eyes', 'Drawer Ghost': 'the drawer ghost', 'Priority-Inheritance tortoise': 'the priority-inheritance tortoise', 'ELOOP signpost': 'the ELOOP signpost', '500-mile letter': 'the 500-mile letter', 'NaN Moth': 'the NaN moth', 'Error 418': 'error 418', 'I/O Elevator': 'the I/O elevator', 'PS/2 Rodent': 'the PS/2 rodent', 'D_OPEN Keyway': 'the D_OPEN keyway', 'Nothing to see here': 'nothing to see here', "Silent Bob's guard dog": "Silent Bob's guard dog" };
  for (const [also, want] of Object.entries(said)) expect(oldName(also)).toBe(want);
  for (const e of CATALOG_ENTRIES) if (e.also && !e.also.startsWith('Silent Bob')) expect(oldName(e.also), e.id).toMatch(/^(the )?([\p{Ll}\p{N}’', -]|\p{Lu}[\p{Lu}_]+#?|\p{Lu}\p{Ll}+\p{Lu}+|kT|\p{Lu}\p{N}|\p{Lu}+\/[\p{Lu}\p{N}])+$/u);
});

describe('Card Catalog chapters', () => {
  it('number the Daily layers 1 to 10 in descent order, and every layer of the stack differently', () => {
    expect(DAILY.map(chapterNo)).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
    expect(new Set(STACK_ORDER.map(chapterNo)).size).toBe(STACK_ORDER.length);
  });

  it('give every entry one home: its shallowest Daily layer, else its shallowest one', () => {
    for (const e of CATALOG_ENTRIES) {
      const layers = e.sightings.map((s) => s.layer);
      expect(homeLayer(e), e.id).toBe(layers.find((l) => DAILY.includes(l)) ?? layers[0]);
    }
    // The golem: home in the Kernel, whatever drawer it is taken from. The turnstile is only in Browser.
    expect(homeLayer(entry('golem-firmware'))).toBe('kernel');
    expect(homeLayer(entry('br-cors-turnstile'))).toBe('browser');
  });
});
