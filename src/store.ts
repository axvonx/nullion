/** Tiny persisted store. Storage may be unavailable (private mode, blocked site data): fall back to memory. */
export function persisted<T extends object>(key: string, defaults: T) {
  let value: T = { ...defaults };
  try {
    const raw = localStorage.getItem(key);
    if (raw) value = { ...defaults, ...(JSON.parse(raw) as Partial<T>) };
  } catch {
    // Storage is a convenience here; running without it is an expected condition, not a bug.
  }
  const subs = new Set<(v: T) => void>();
  return {
    get: () => value,
    set(patch: Partial<T>) {
      value = { ...value, ...patch };
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        /* see above */
      }
      for (const s of subs) s(value);
    },
    subscribe(fn: (v: T) => void) {
      subs.add(fn);
      return () => subs.delete(fn);
    },
  };
}

/**
 * Ask the browser to keep this site's storage (saves, stats, the Field Manual) when it clears idle sites. Called once
 * a day is finished, not at load: Firefox asks the player, and a prompt on first paint would be noise. A browser
 * without the API, or one that answers no, is an expected condition; the game plays the same either way.
 */
export function requestPersistentStorage(): void {
  const storage = (navigator as Navigator & { storage?: StorageManager }).storage;
  if (!storage?.persist) return;
  void storage.persist();
}
