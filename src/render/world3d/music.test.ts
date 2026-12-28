import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { inPhrase, PLAYERS } from '../../audio/tracks';
import { tuneOf } from '../../game/music';
import { MUSIC_PICKS, musicFor, waiting, type MusicPick } from './music';
import cast from './cast.json';
import rooms from './rooms.json';

const day = (has: boolean) => Array.from({ length: 200 }, (_, i) => i + 1).find((d) => (tuneOf(d, 'daily') !== undefined) === has)!;

describe("the day's tune, as the rooms are told of it", () => {
  it('is there for both players on a day with one, and not at all on another', () => {
    const m = musicFor(day(true), 'daily')!;
    expect(Object.keys(m.told.turns).sort()).toEqual(Object.values(PLAYERS).sort());
    expect(m.told.who).toBeUndefined();
    for (const k of Object.values(PLAYERS)) expect(m.tracks[k]!.turns).toBe(m.told.turns[k]);
    expect(musicFor(day(false), 'daily')).toBeUndefined();
  });

  it('can be another for the debug menu, on any day', () => {
    for (const pick of Object.keys(MUSIC_PICKS) as MusicPick[]) {
      const m = musicFor(day(false), 'daily', pick, 9);
      if (pick === 'day' || pick === 'none') expect(m).toBeUndefined();
      else expect(m!.tracks[m!.told.who!]!.id).toBe(pick);
    }
  });

  it('is waited for in a rest', () => {
    const { told } = musicFor(day(true), 'daily')!;
    const turns = Object.values(told.turns)[0]!;
    for (let wall = 0; wall < 60; wall += 0.7) expect(inPhrase(turns, waiting(told, wall))).toBe(false);
  });

  it('has its players in the rooms that can be told, and only there (pack.mjs, after a change to the workshop)', () => {
    const code = (id: string) => rooms.rooms[id as keyof typeof rooms.rooms].parts.filter((f) => f.startsWith(`${id}-`)).map((f) => readFileSync(`public/world/${f}`, 'utf8')).join('');
    for (const [id, key] of [['application', PLAYERS.squeeze], ['userspace', PLAYERS.organ]] as const) {
      expect(cast[id].critters).toContain(key);
      expect(code(id)).toContain('SP_MUSIC.turns');
    }
    for (const id of ['internet', 'me-minix-user', 'kernel']) expect(code(id)).not.toContain('SP_MUSIC.turns');
  });
});
