import { afterEach, describe, expect, it, vi } from 'vitest';
import { hasModel, loadModel } from './files';
import manifest from './models.json';

describe('fetching a model', () => {
  afterEach(() => void vi.unstubAllGlobals());

  it('rejects when a file does not arrive, and asks for it again next time', async () => {
    const asked: string[] = [], pack = manifest.packs.libraries;
    vi.stubGlobal('fetch', (url: string) => (asked.push(url.split('/').at(-1)!), Promise.resolve(new Response('', { status: 503 }))));
    for (let n = 1; n <= 2; n++) {
      await expect(loadModel('ant-libraries')).rejects.toThrow('503');
      expect(asked.filter((f) => f === pack)).toHaveLength(n);
      expect(asked.filter((f) => f === manifest.shared)).toHaveLength(n);
    }
  });

  it('knows which keys have one', () => {
    expect([hasModel('ant-libraries'), hasModel('nobody'), hasModel('toString')]).toEqual([true, false, false]);
  });
});
