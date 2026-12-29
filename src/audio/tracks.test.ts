import { statSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { inPhrase, laidOut, MADE, REST, trackOf, type Player, type TrackId } from './tracks';
import type { Tune } from '#src/game/music';

const IDS = Object.keys(MADE) as TrackId[];
const track = (id: TrackId, rest?: number) => trackOf(...(id.split('-') as [Player, Tune]), rest);

describe('the tunes critters play', () => {
  it('are two for each of two players, small enough to fetch on their day', () => {
    expect(IDS.sort()).toEqual(['organ-daisy', 'organ-idle', 'squeeze-daisy', 'squeeze-idle']);
    for (const id of IDS) {
      expect(statSync(`src/audio/music/${id}.m4a`).size).toBeLessThan(500_000);
      expect(track(id).url).toContain(id);
    }
  });

  it.each([undefined, 7, 45])('have rests as long as asked (%s), and every note inside its phrase', (rest) => {
    for (const id of IDS) {
      const { turns, secs } = track(id, rest);
      expect(turns[0]!.from).toBe(0);
      expect(turns.at(-1)!.to).toBeCloseTo(secs, 2);
      turns.forEach((t, i) => {
        expect(t.to - t.b).toBeCloseTo(rest ?? REST, 2);
        if (i) expect(t.from).toBeCloseTo(turns[i - 1]!.to, 2);
        expect(t.b - t.a).toBeGreaterThan(18);
        expect(t.b - t.a).toBeLessThan(25);
        for (const [at, len] of t.melody) expect(at >= t.a - 0.01 && at + len <= t.b + 0.01, `${id} ${at}`).toBe(true);
        expect(inPhrase(turns, (t.a + t.b) / 2)).toBe(true);
        expect(inPhrase(turns, t.hold)).toBe(false);
      });
    }
  });

  it('are laid out so that each phrase sounds when its turn says, with silence put into the rests only', () => {
    // a recording in which every sample is its own time
    const rate = 1000;
    const make = (n: number, length: number, sampleRate: number) => {
      const data = Array.from({ length: n }, () => new Float32Array(length));
      return { numberOfChannels: n, length, sampleRate, getChannelData: (c: number) => data[c]! } as unknown as AudioBuffer;
    };
    for (const id of IDS) {
      const { lead, secs, turns: raw } = MADE[id];
      const from = make(2, Math.round((secs + 2 * lead) * rate), rate);
      from.getChannelData(0).forEach((_, i, d) => (d[i] = i / rate));
      const t = track(id);
      const out = laidOut(t, from, make);
      expect(out.length).toBe(Math.round(t.secs * rate));
      const at = (s: number) => out.getChannelData(0)[Math.round(s * rate)]!;
      t.turns.forEach((q, i) => {
        for (const k of ['from', 'a', 'b'] as const) expect(at(q[k] + 0.05), `${id} ${k}`).toBeCloseTo(lead + raw[i]![k] + 0.05, 1);
        expect(at(q.hold + 3)).toBe(0);
        expect(at(q.to - 0.5)).toBeCloseTo(lead + raw[i]!.to - 0.5, 1);
      });
    }
  });
});
