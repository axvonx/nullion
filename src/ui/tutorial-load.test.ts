// @vitest-environment happy-dom
import { beforeAll, describe, expect, it, vi } from 'vitest';

/** "How to play" loads the programming-language category over the network: a failure there is expected, never silent. */
const fail = vi.hoisted(() => ({ times: 0, calls: 0 }));
vi.mock('#src/data/bank', async (orig) => {
  const real = await orig<typeof import('#src/data/bank')>();
  return {
    ...real,
    loadBankCategory: (id: string) => {
      fail.calls++;
      if (fail.times > 0) {
        fail.times--;
        return Promise.reject(new Error('Failed to fetch'));
      }
      return real.loadBankCategory(id);
    },
  };
});

const { Hud } = await import('./hud');

beforeAll(() => {
  const ctx = new Proxy({}, { get: (_t, p) => (p === 'measureText' ? (s: string) => ({ width: s.length * 6 }) : p === 'getImageData' ? () => ({ data: new Uint8ClampedArray(4) }) : () => ({ addColorStop: () => undefined, setTransform: () => undefined })), set: () => true });
  HTMLCanvasElement.prototype.getContext = ((kind: string) => (kind === '2d' ? ctx : null)) as never;
  HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
});

describe('How to play when its answers fail to load', () => {
  it('says so, leaves the tutorial, and tries again next time (a failed load is not cached)', async () => {
    document.body.innerHTML = '<div id="app"></div>';
    const mount = document.getElementById('app')!;
    const hud = new Hud(mount);
    fail.times = 1;
    await hud.startTutorial(true);
    expect(mount.classList.contains('in-tutorial')).toBe(false);
    const notice = mount.querySelector<HTMLElement>('[data-el="notice"]')!;
    expect(notice.hidden).toBe(false);
    expect(notice.textContent).toContain('Failed to fetch');

    await hud.startTutorial(true);
    expect(fail.calls).toBe(2);
    expect(mount.querySelector<HTMLElement>('[data-el="tutIntro"]')!.hidden).toBe(false);

    // leave it: its line is still being typed, and the timer would go off after this page is gone (it once failed a deploy)
    mount.querySelector<HTMLElement>('.tut-skip')!.click();
    expect(mount.classList.contains('in-tutorial')).toBe(false);
  });
});
