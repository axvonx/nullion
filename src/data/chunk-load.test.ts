import { describe, expect, it } from 'vitest';
import { ChunkLoadError, chunkLoader } from './chunk-load';

const noSleep = () => Promise.resolve();

describe('chunkLoader', () => {
  it('retries a failed import until it loads', async () => {
    const load = chunkLoader({ sleep: noSleep });
    let calls = 0;
    const v = await load('bank/x.md', () => (++calls < 3 ? Promise.reject(new TypeError('Failed to fetch dynamically imported module')) : Promise.resolve('ok')));
    expect(v).toBe('ok');
    expect(calls).toBe(3);
  });

  it('waits the backoff before each retry', async () => {
    const waits: number[] = [];
    const load = chunkLoader({ backoff: [5, 50], sleep: async (ms) => void waits.push(ms) });
    let calls = 0;
    await load('x', () => (++calls < 3 ? Promise.reject(new Error('503')) : Promise.resolve(1)));
    expect(waits).toEqual([5, 50]);
  });

  it('fails loudly, naming the chunk and the reload, once retries run out', async () => {
    const load = chunkLoader({ backoff: [1, 1], sleep: noSleep });
    let calls = 0;
    const p = load('bank/sources/named-graph.json', () => {
      calls++;
      return Promise.reject(new TypeError('Failed to fetch dynamically imported module: /assets/named-graph-X.js'));
    });
    await expect(p).rejects.toBeInstanceOf(ChunkLoadError);
    await expect(p).rejects.toThrow(/bank\/sources\/named-graph\.json after 3 tries .*reload the page/);
    expect(calls).toBe(3);
  });

  it('keeps at most `concurrency` imports in flight', async () => {
    const load = chunkLoader({ concurrency: 3, sleep: noSleep });
    let active = 0;
    let peak = 0;
    const job = async () => {
      active++;
      peak = Math.max(peak, active);
      await new Promise((r) => setTimeout(r, 1));
      active--;
      return active;
    };
    await Promise.all(Array.from({ length: 20 }, () => load('x', job)));
    expect(peak).toBe(3);
  });
});
