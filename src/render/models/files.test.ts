import { afterEach, describe, expect, it, vi } from 'vitest';
import { hasModel, loadModel } from './files';
import { Missing } from './missing';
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

  it('knows which keys have one', () => {
    expect([hasModel('ant-libraries'), hasModel('nobody'), hasModel('toString')]).toEqual([true, false, false]);
  });
});
