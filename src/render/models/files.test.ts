import { afterEach, describe, expect, it, vi } from 'vitest';
import { hasModel, loadModel } from './files';
import { brings, Missing } from './missing';
import manifest from './models.json';

describe('fetching a model', () => {
  afterEach(() => void vi.unstubAllGlobals());

  it('rejects when a file does not arrive, and asks for it again next time', async () => {
    const asked: string[] = [], pack = manifest.packs.libraries;
    vi.stubGlobal('fetch', (url: string) => (asked.push(url.split('/').at(-1)!), Promise.resolve(new Response('', { status: 503 }))));
    for (let n = 1; n <= 2; n++) {
      const error = await loadModel('ant-libraries').catch((e: unknown) => e);
      expect(error).toBeInstanceOf(Missing);
      expect(String(error)).toContain('503');
      expect(asked.filter((f) => f === pack)).toHaveLength(n);
      expect(asked.filter((f) => f === manifest.shared)).toHaveLength(n);
    }
  });

  it('says a file is missing when the network is, and that a key is wrong when it is', async () => {
    vi.stubGlobal('fetch', () => Promise.reject(new TypeError('Failed to fetch')));
    await expect(loadModel('ant-libraries')).rejects.toBeInstanceOf(Missing);
    const error = await loadModel('nobody').catch((e: unknown) => e);
    expect(error).not.toBeInstanceOf(Missing);
    expect(String(error)).toContain('invariant violated');
  });

  // Bug (review, 2026-12-25): whatever import() rejected with was told as a file that did not arrive.
  it('does not take a bug in three.js as it starts for a file that did not come', async () => {
    vi.stubGlobal('fetch', () => new Promise(() => undefined));
    vi.doMock('three', () => {
      throw new Error('a bug as it starts');
    });
    vi.resetModules(); // or the three.js an earlier test brought is still there
    const error = await (await import('./files')).loadModel('ant-libraries').catch((e: unknown) => e);
    vi.doUnmock('three');
    expect(String(error)).not.toContain('did not arrive');
    expect(String((error as Error).cause)).toContain('a bug as it starts'); // vitest's own error is around it
  });

  it('tells a module whose file did not come from one that failed', async () => {
    const gone = new TypeError('Failed to fetch dynamically imported module: http://localhost/assets/look.js'), bug = new TypeError('a bug');
    const error = await brings(Promise.reject(gone), 'what draws them').catch((e: unknown) => e);
    expect(error).toBeInstanceOf(Missing);
    expect((error as Error).cause).toBe(gone);
    await expect(brings(Promise.reject(bug), 'what draws them')).rejects.toBe(bug);
  });

  it('knows which keys have one', () => {
    expect([hasModel('ant-libraries'), hasModel('nobody'), hasModel('toString')]).toEqual([true, false, false]);
  });
});
