import { enforce } from '#src/core/enforce';

/**
 * Search links: an answer on the end card's answer sheet opens a web search for its query (bank/search/<id>.json),
 * never a page, because pages move and searches don't. A web page cannot read the browser's default search engine,
 * so the player picks one in Settings (default Google).
 */
export const SEARCH_ENGINES = {
  google: { label: 'Google', base: 'https://www.google.com/search?q=' },
  duckduckgo: { label: 'DuckDuckGo', base: 'https://duckduckgo.com/?q=' },
  bing: { label: 'Bing', base: 'https://www.bing.com/search?q=' },
  kagi: { label: 'Kagi', base: 'https://kagi.com/search?q=' },
} as const;

export type SearchEngineId = keyof typeof SEARCH_ENGINES;
export const SEARCH_ENGINE_IDS = Object.keys(SEARCH_ENGINES) as SearchEngineId[];
export const DEFAULT_SEARCH_ENGINE: SearchEngineId = 'google';

/**
 * The engine a stored preference names. A stored value that is not an engine we offer (an engine dropped later, or
 * hand-edited site data) is an expected condition: it falls back to the default rather than breaking links.
 */
export function engineOf(stored: unknown): SearchEngineId {
  return typeof stored === 'string' && Object.hasOwn(SEARCH_ENGINES, stored) ? (stored as SearchEngineId) : DEFAULT_SEARCH_ENGINE;
}

/** The URL of a search for `query` on `engine`. An empty query is a bug in whoever built it. */
export function searchUrl(query: string, engine: unknown): string {
  enforce(query.trim().length > 0, 'searchUrl: empty query');
  return SEARCH_ENGINES[engineOf(engine)].base + encodeURIComponent(query.trim());
}
