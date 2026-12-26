import { vi } from 'vitest';

/** From now on, what listens on window for these events and was not told to stop, by its signal. vi.restoreAllMocks() ends it. */
export function listeningOnWindow(...types: string[]): Set<string> {
  const still = new Set<string>(), add = window.addEventListener.bind(window);
  let n = 0;
  vi.spyOn(window, 'addEventListener').mockImplementation((type: string, f: unknown, o?: unknown) => {
    const signal = typeof o === 'object' && o !== null ? (o as AddEventListenerOptions).signal : undefined;
    if (types.includes(type) && !signal?.aborted) {
      const one = `${type} ${n++}`;
      still.add(one);
      signal?.addEventListener('abort', () => still.delete(one));
    }
    add(type, f as EventListener, o as AddEventListenerOptions);
  });
  return still;
}
