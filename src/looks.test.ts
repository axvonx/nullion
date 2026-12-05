// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';

/** Looks are debug-menu choices. Debug builds share localStorage with production, so production must never read them. */
describe('looks storage', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
    localStorage.clear();
  });

  async function freshLooks(debug: boolean) {
    vi.stubEnv('DEV', debug);
    vi.stubEnv('VITE_DEBUG', debug ? '1' : '0');
    vi.resetModules();
    return import('./looks');
  }

  it('production plays the default looks, whatever a debug build saved on the same origin', async () => {
    localStorage.setItem('nullion.looks.4', JSON.stringify({ motion: 'full' }));
    localStorage.setItem('nullion.debug.looks.4', JSON.stringify({ motion: 'full' }));
    const { look, LOOK_SLOTS } = await freshLooks(false);
    expect(look('motion')).toBe(LOOK_SLOTS.motion.default);
  });

  it('a debug build saves and reads looks under the debug prefix only', async () => {
    localStorage.setItem('nullion.looks.4', JSON.stringify({ motion: 'reduced' }));
    const { look, looks } = await freshLooks(true);
    expect(look('motion')).not.toBe('reduced');
    looks.set({ motion: 'full' });
    expect(JSON.parse(localStorage.getItem('nullion.debug.looks.4')!).motion).toBe('full');
    expect(JSON.parse(localStorage.getItem('nullion.looks.4')!).motion).toBe('reduced');
  });
});
