import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_SEARCH_ENGINE, SEARCH_ENGINE_IDS, engineOf, searchUrl } from './search';

describe('search links', () => {
  it('builds engine URLs and encodes the query', () => {
    expect(searchUrl('Jump Point Search pathfinding', 'google')).toBe('https://www.google.com/search?q=Jump%20Point%20Search%20pathfinding');
    expect(searchUrl('C++ & C# "templates"?', 'duckduckgo')).toBe('https://duckduckgo.com/?q=C%2B%2B%20%26%20C%23%20%22templates%22%3F');
    expect(searchUrl('HTTP 301', 'bing').startsWith('https://www.bing.com/search?q=')).toBe(true);
    expect(searchUrl('HTTP 301', 'kagi').startsWith('https://kagi.com/search?q=')).toBe(true);
    for (const id of SEARCH_ENGINE_IDS) expect(new URL(searchUrl('a b', id)).searchParams.get('q')).toBe('a b');
  });

  it('an unknown stored engine reads as the default; an empty query is a bug', () => {
    expect(DEFAULT_SEARCH_ENGINE).toBe('google');
    for (const bad of [undefined, null, 7, '', 'yahoo', 'toString', '__proto__']) expect(engineOf(bad)).toBe('google');
    expect(searchUrl('x', 'yahoo')).toBe('https://www.google.com/search?q=x');
    expect(() => searchUrl('  ', 'google')).toThrow();
  });
});

describe('searchEngine preference persistence', () => {
  beforeEach(() => vi.resetModules());

  async function loadPrefs(stored: string | null) {
    const get = vi.fn(() => stored);
    vi.stubGlobal('localStorage', { getItem: get, setItem: vi.fn() });
    return (await import('./prefs')).prefs;
  }

  it('defaults to google with nothing stored, and keeps a stored engine', async () => {
    expect((await loadPrefs(null)).get().searchEngine).toBe('google');
    vi.resetModules();
    expect(engineOf((await loadPrefs(JSON.stringify({ searchEngine: 'kagi' }))).get().searchEngine)).toBe('kagi');
  });

  it('a stored value we no longer offer still yields the default engine', async () => {
    const p = await loadPrefs(JSON.stringify({ searchEngine: 'altavista' }));
    expect(engineOf(p.get().searchEngine)).toBe('google');
  });

  it('works with storage that throws (an expected condition)', async () => {
    vi.stubGlobal('localStorage', { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } });
    const p = (await import('./prefs')).prefs;
    p.set({ searchEngine: 'bing' });
    expect(p.get().searchEngine).toBe('bing');
  });
});
