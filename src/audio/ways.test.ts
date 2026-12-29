import { existsSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LAYERS } from '#src/core/layers';
import { CROSSINGS, crossingInto } from '#src/render/world/crossings';
import { SoundEngine } from './sound';
import { WAY_SOUNDS } from './ways';

const ALL = Object.keys(WAY_SOUNDS);
const RECORDED = ALL.length;

describe('the ways down, as recordings', () => {
  it('has one for every way of the daily and some of Endless, made for the length and the room it has now', () => {
    for (const l of LAYERS.slice(1)) expect(WAY_SOUNDS, l.id).toHaveProperty(crossingInto(l.id)!.id);
    // Endless's own ways without a recording take the usual fall's sounds until theirs are made.
    const recorded = CROSSINGS.filter((c) => WAY_SOUNDS[c.id]);
    // A crossing's length changed? Its recording is timed to the picture: make it again (docs/sound.md, "The ways down").
    expect(Object.entries(WAY_SOUNDS).map(([id, w]) => [id, w.seconds, w.to])).toEqual(recorded.map((c) => [c.id, c.seconds, c.into]));
    for (const id of Object.keys(WAY_SOUNDS)) expect(existsSync(`src/audio/ways/${id}.m4a`), id).toBe(true);
  });
});

describe('playing one', () => {
  afterEach(() => vi.unstubAllGlobals());
  /** An engine with every recording read, on a clock that stands at 10 s. */
  async function engine(ok = true) {
    const started: number[][] = [];
    const gains: number[] = [];
    const param = { setValueAtTime: (v: number) => gains.push(v), setTargetAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, cancelScheduledValues() {} };
    const node = () => ({ connect() {}, disconnect() {}, gain: { ...param }, threshold: param, knee: param, ratio: param, attack: param, release: param, start: (...a: number[]) => started.push(a), stop() {}, buffer: null });
    class Ctx {
      currentTime = 10;
      sampleRate = 44100;
      state = 'running';
      destination = {};
      createGain = node;
      createBufferSource = node;
      createPeriodicWave = () => ({});
      createDynamicsCompressor = node;
      resume = async () => {};
    }
    const read = vi.fn(async () => ({ duration: 5 }));
    vi.stubGlobal('window', { AudioContext: Ctx, setTimeout, clearTimeout });
    vi.stubGlobal('OfflineAudioContext', class { decodeAudioData = read; });
    vi.stubGlobal('fetch', async () => ({ ok, status: ok ? 200 : 404, arrayBuffer: async () => new ArrayBuffer(8) }));
    const e = new SoundEngine();
    e.out.unlock();
    return { e, started, gains, read };
  }

  it('lines the middle of the recording up with the middle of the way', async () => {
    const { e, started, read } = await engine();
    e.ways.want(ALL);
    await vi.waitFor(() => expect(read).toHaveBeenCalledTimes(RECORDED));
    await Promise.resolve();
    const { mid } = WAY_SOUNDS.ledge!;
    expect(e.ways.play('ledge', mid + 0.4)).toBe(true); // a fall before it: it waits
    expect(e.ways.play('ledge', mid - 0.3)).toBe(true); // a dive that sets off sooner than the film did: it joins late
    expect(started[0]![0]).toBeCloseTo(10.4);
    expect(started[0]![1]).toBe(0);
    expect(started[1]![0]).toBe(10);
    expect(started[1]![1]).toBeCloseTo(0.3);
  });

  it("fetches only the stack's own, and the rest when another stack asks", async () => {
    const { e, read } = await engine();
    e.ways.want(['ledge', 'stair', 'a way without a recording']);
    await vi.waitFor(() => expect(read).toHaveBeenCalledTimes(2));
    await Promise.resolve();
    expect(e.ways.play('harness', 1)).toBe(false);
    e.ways.want(['ledge', 'harness']);
    await vi.waitFor(() => expect(read).toHaveBeenCalledTimes(3));
    await Promise.resolve();
    expect(e.ways.play('harness', 1)).toBe(true);
  });

  it('leaves the usual sounds to it when a recording is missing or sound is off', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const missing = await engine(false);
    missing.e.ways.want(ALL);
    await vi.waitFor(() => expect(warn).toHaveBeenCalledTimes(RECORDED));
    expect(missing.e.ways.play('ledge', 1)).toBe(false);
    warn.mockRestore();
    const off = await engine();
    off.e.setMode('off');
    off.e.ways.want(ALL);
    await Promise.resolve();
    expect(off.read).not.toHaveBeenCalled(); // and nothing is fetched
    expect(off.e.ways.play('ledge', 1)).toBe(false);
    off.e.setMode('full');
    await vi.waitFor(() => expect(off.read).toHaveBeenCalledTimes(RECORDED));
  });
});
