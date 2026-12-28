import { describe, expect, it } from 'vitest';
import { LAYERS, STACK_ORDER } from '../core/layers';
import { MANUAL_ENTRIES, entryForCast, isInRooms } from './manual';
import { chapterNo, homeLayer, isListed, oldName } from './manual-book';
import { drawers } from './manual-file';
import { ROOM_CAST } from './manual-registry';

const DAILY = LAYERS.map((l) => l.id);
const entry = (id: string) => MANUAL_ENTRIES.find((e) => e.id === id)!;

it('says an old name as running text, whatever capitals it was filed with', () => {
  const said = { 'billboard with eyes': 'the billboard with eyes', 'Drawer Ghost': 'the drawer ghost', 'Priority-Inheritance tortoise': 'the priority-inheritance tortoise', 'ELOOP signpost': 'the ELOOP signpost', '500-mile letter': 'the 500-mile letter', 'NaN Moth': 'the NaN moth', 'Error 418': 'error 418', 'I/O Elevator': 'the I/O elevator', 'Nothing to see here': 'nothing to see here', "Silent Bob's guard dog": "Silent Bob's guard dog" };
  for (const [also, want] of Object.entries(said)) expect(oldName(also)).toBe(want);
  for (const e of MANUAL_ENTRIES) if (e.also && !e.also.startsWith('Silent Bob')) expect(oldName(e.also), e.id).toMatch(/^(the )?([\p{Ll}\p{N}’', -]|\p{Lu}{2,}|\p{Lu}\p{N}|I\/O)+$/u);
});

describe('Field Manual chapters', () => {
  it('number the Daily layers 1 to 10 in descent order, and every layer of the stack differently', () => {
    expect(DAILY.map(chapterNo)).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
    expect(new Set(STACK_ORDER.map(chapterNo)).size).toBe(STACK_ORDER.length);
  });

  it('give every entry one home: its shallowest Daily layer, else its shallowest one', () => {
    for (const e of MANUAL_ENTRIES) {
      const layers = e.sightings.map((s) => s.layer).filter((l) => STACK_ORDER.includes(l));
      expect(homeLayer(e), e.id).toBe(layers.find((l) => DAILY.includes(l)) ?? layers[0]);
    }
    // Lock Ness: home in the Kernel, whatever drawer it is taken from. The turnstile is only in Browser.
    expect(homeLayer(entry('lock-ness'))).toBe('kernel');
    expect(homeLayer(entry('br-cors-turnstile'))).toBe('browser');
    // Small Ben is also in the Kthread Kabin (True Endless), which has no drawer.
    expect(homeLayer(entry('small-ben'))).toBe('application');
  });

  it('list what the 3D rooms hold and what the player has logged, and hide an old page that is neither', () => {
    const none = () => false;
    for (const [room, keys] of ROOM_CAST)
      for (const k of keys) {
        const hit = entryForCast(k, room);
        expect(hit, `${k} in ${room} has no page`).toBeDefined();
        expect(isListed(hit!.entry, none), k).toBe(true);
      }
    const lock = entry('lock-ness');
    expect(isInRooms(lock)).toBe(false);
    expect(isListed(lock, none)).toBe(false);
    expect(isListed(lock, (id) => id === 'lock-ness')).toBe(true);
    const lying = (found: string[]) => new Set(drawers('layer', { isFound: (id) => found.includes(id), hasReached: () => true, hasLayer: () => false, isUnread: () => false }).flatMap((d) => d.entries));
    expect(lying([]).has(lock)).toBe(false);
    expect(lying(['lock-ness']).has(lock)).toBe(true);
    expect([...lying([])].every(isInRooms)).toBe(true);
  });
});
