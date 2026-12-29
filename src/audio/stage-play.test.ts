import { afterEach, describe, expect, it, vi } from 'vitest';
import { sound } from './sound';
import { StageMusic } from './stage-music';
import { trackOf } from './tracks';

/** An audio context that only keeps time, and what was started and stopped on it. */
function clock() {
  const started: number[] = [];
  const stopped: number[] = [];
  const param = () => ({ value: 0, setValueAtTime() {}, setTargetAtTime() {} });
  const node = () => {
    const n = { gain: param(), frequency: param(), Q: param(), positionX: param(), positionY: param(), positionZ: param(), connect: (to: unknown) => to, disconnect() {} };
    return n;
  };
  const ctx = {
    currentTime: 100, sampleRate: 100, outputLatency: 0, state: 'running', createGain: node, createConvolver: node, createChannelSplitter: node, createBiquadFilter: node, createPanner: node,
    createBuffer: (_: number, n: number) => ({ getChannelData: () => new Float32Array(n) }),
    createBufferSource: () => ({ ...node(), start: (_t: number, from: number) => started.push(from), stop: (t: number) => stopped.push(t) }),
  };
  return { ctx: ctx as unknown as AudioContext, set: (t: number) => (ctx.currentTime = t), started, stopped };
}
const TRACK = trackOf('organ', 'daisy');
const HERE = { x: 0, up: 0, near: 1, open: 1 };
function music() {
  const c = clock();
  const m = new StageMusic(TRACK);
  (m as unknown as { buffer: object }).buffer = {};
  return { ...c, m, follow: (at: typeof HERE | null) => m.follow(c.ctx, {} as AudioNode, at, false, false) };
}

describe("a critter's tune as it plays", () => {
  afterEach(() => void vi.restoreAllMocks());

  it('begins at its beginning, and goes round', () => {
    const w = music();
    expect(w.m.now()).toBeUndefined();
    w.follow(HERE);
    expect(w.started).toEqual([0]);
    w.set(110);
    expect(w.m.now()).toBeCloseTo(10);
    w.set(100 + TRACK.secs + 3);
    expect(w.m.now()).toBeCloseTo(3);
  });

  it('begins so that its first note falls where a dive was told to arrive', () => {
    vi.spyOn(performance, 'now').mockReturnValue(5000);
    const w = music();
    w.m.cue(2);
    w.follow({ ...HERE, near: 0.1 });
    w.set(102);
    expect(w.m.now()).toBeCloseTo(TRACK.turns[0]!.a);
  });

  it('goes on while it can only not be heard, and ends a little after it is out of reach', () => {
    const w = music();
    w.follow(HERE);
    w.set(130);
    w.follow({ ...HERE, near: 0.002 });
    w.follow(HERE);
    expect([w.started.length, w.stopped.length]).toEqual([1, 0]);
    w.follow({ ...HERE, near: 0 });
    w.set(131);
    w.follow({ ...HERE, near: 0 });
    expect(w.stopped).toHaveLength(0);
    w.set(132);
    w.follow({ ...HERE, near: 0 });
    expect(w.stopped).toHaveLength(1);
    expect(w.m.now()).toBeUndefined();
  });
});

describe('which music the game holds', () => {
  it("is one tune at a time, and none on the Audio Driver's day", () => {
    const { tunes } = sound.music as unknown as { tunes: Map<string, StageMusic> };
    const want = vi.spyOn(StageMusic.prototype, 'want').mockResolvedValue();
    sound.music.want(TRACK);
    sound.music.want(TRACK);
    expect(tunes.size).toBe(1);
    const stop = vi.spyOn([...tunes.values()][0]!, 'stop');
    sound.music.want(trackOf('organ', 'idle'));
    expect([...tunes.keys()].map((k) => k.split(' ')[0])).toEqual(['organ-idle']);
    expect(stop).toHaveBeenCalled();
    sound.music.want();
    expect(tunes.size).toBe(0);
    expect(want).toHaveBeenCalled();
    want.mockRestore();
  });
});
