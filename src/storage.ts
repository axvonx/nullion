import { DEBUG, storageKey } from './keys';

/**
 * The one owner of saved data. Every key the game writes is named in KEY_NAMES and read through a codec; nothing
 * else touches localStorage (src/architecture.test.ts). Missing storage (private mode, blocked site data) and a full
 * store are expected conditions and come back as values, never exceptions. A record that is present but unreadable
 * is a finding: it is reported, its raw text is moved to a quarantine slot (so a bug report can carry it), and the
 * caller starts fresh (owner, 2026-12-05).
 */

/** The slice of Storage the game needs: localStorage, or a Map-backed fake in tests. */
export type SaveStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem' | 'key' | 'length'>;

/** Every key the game writes, by name without the build prefix. `.*` names a family (one key per id). */
export const KEY_NAMES = [
  'daily.*',
  'stats',
  'endless.run',
  'endless.best',
  'endless.runs',
  'misses',
  'manual.v2',
  'manual.page',
  'achievements.opened',
  'draft',
  'quips.enabled',
  'quips.run.*',
  'prefs',
  'settings',
  'looks.4',
] as const;
type AnyName = (typeof KEY_NAMES)[number];
export type KeyName = Exclude<AnyName, `${string}.*`>;
export type FamilyName = Extract<AnyName, `${string}.*`>;

/** Thrown by a codec for data that is present but not what it should be. Its message is the reason shown. */
export class InvalidRecord extends Error {}

export type Read<T> = { kind: 'none' } | { kind: 'ok'; value: T } | { kind: 'invalid'; reason: string };
export type WriteResult = 'ok' | 'unavailable' | 'full';

export interface Codec<T> {
  /** Validate parsed JSON and return the value. Throw InvalidRecord with a reason; never return a made-up default. */
  decode(json: unknown): T;
  /** What to store (default: the value itself). */
  encode?(value: T): unknown;
}

export interface Rec<T> {
  readonly key: string;
  read(): Read<T>;
  write(value: T): WriteResult;
  remove(): void;
}

export interface Family<T> {
  at(id: string): Rec<T>;
  /** The ids with a stored record, in no particular order. */
  ids(): string[];
}

/** A record kept in memory with subscribers (preferences): reads once, writes on every set. */
export interface Live<T> {
  get(): T;
  set(patch: Partial<T>): void;
  subscribe(fn: (value: T) => void): () => void;
}

export interface Problem {
  key: string;
  reason: string;
  /** Where the raw text went, or null when it could not be kept (storage refused the write). */
  quarantine: string | null;
}

export interface Store {
  readonly debug: boolean;
  record<T>(name: KeyName, codec: Codec<T>): Rec<T>;
  family<T>(name: FamilyName, codec: Codec<T>): Family<T>;
  /** `defaults` fill fields a saved object lacks (a setting added since); the codec sees the merged object. */
  live<T extends object>(name: KeyName, codec: Codec<T>, defaults: T): Live<T>;
  /** Every unreadable record found so far, for the player-facing notice. */
  problems(): readonly Problem[];
  onProblem(fn: (p: Problem) => void): () => void;
}

/** A codec for any JSON value, for records whose readers validate on their own (being migrated to real codecs). */
export const ANY: Codec<unknown> = { decode: (json) => json };

/** Browser storage, or null when it is unavailable (private mode, blocked site data). */
export function browserBackend(): SaveStorage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

function isQuotaError(e: unknown): boolean {
  return e instanceof DOMException && (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED');
}

export function openStore(backend: SaveStorage | null, debug: boolean): Store {
  const problems: Problem[] = [];
  const listeners = new Set<(p: Problem) => void>();
  const keyOf = (name: string) => storageKey(name, debug);

  const rawGet = (key: string): string | null => {
    if (!backend) return null;
    try {
      return backend.getItem(key);
    } catch {
      return null; // unavailable: the same as absent
    }
  };
  const rawSet = (key: string, text: string): WriteResult => {
    if (!backend) return 'unavailable';
    try {
      backend.setItem(key, text);
      return 'ok';
    } catch (e) {
      return isQuotaError(e) ? 'full' : 'unavailable';
    }
  };
  const rawRemove = (key: string) => {
    if (!backend) return;
    try {
      backend.removeItem(key);
    } catch {
      /* unavailable: nothing to remove */
    }
  };

  const quarantine = (name: string, raw: string, reason: string): Problem => {
    const slot = keyOf(`quarantine.${name}`);
    const kept = rawSet(slot, raw) === 'ok';
    rawRemove(keyOf(name));
    const p: Problem = { key: keyOf(name), reason, quarantine: kept ? slot : null };
    problems.push(p);
    for (const fn of listeners) fn(p);
    return p;
  };

  const makeRecord = <T>(name: string, codec: Codec<T>): Rec<T> => {
    const key = keyOf(name);
    return {
      key,
      read(): Read<T> {
        const raw = rawGet(key);
        if (raw === null) return { kind: 'none' };
        let reason: string;
        try {
          return { kind: 'ok', value: codec.decode(JSON.parse(raw)) };
        } catch (e) {
          if (e instanceof SyntaxError) reason = `not valid JSON (${e.message})`;
          else if (e instanceof InvalidRecord) reason = e.message;
          else throw e; // a bug in the codec, not bad data
        }
        quarantine(name, raw, reason);
        return { kind: 'invalid', reason };
      },
      write: (value) => rawSet(key, JSON.stringify(codec.encode ? codec.encode(value) : value)),
      remove: () => rawRemove(key),
    };
  };

  const familyPrefix = (name: FamilyName) => name.slice(0, -1); // 'daily.*' -> 'daily.'

  return {
    debug,
    record: (name, codec) => makeRecord(name, codec),
    family<T>(name: FamilyName, codec: Codec<T>): Family<T> {
      const prefix = familyPrefix(name);
      const full = keyOf(prefix);
      return {
        at: (id) => makeRecord(prefix + id, codec),
        ids() {
          if (!backend) return [];
          const out: string[] = [];
          try {
            for (let i = 0; i < backend.length; i++) {
              const k = backend.key(i);
              if (k?.startsWith(full)) out.push(k.slice(full.length));
            }
          } catch {
            return []; // unavailable
          }
          return out;
        },
      };
    },
    live<T extends object>(name: KeyName, codec: Codec<T>, defaults: T): Live<T> {
      const merged: Codec<T> = {
        decode(json) {
          if (typeof json !== 'object' || json === null || Array.isArray(json)) throw new InvalidRecord('not an object');
          return codec.decode({ ...defaults, ...json });
        },
        ...(codec.encode ? { encode: codec.encode } : {}),
      };
      const rec = makeRecord(name, merged);
      const r = rec.read();
      let value: T = r.kind === 'ok' ? r.value : { ...defaults };
      const subs = new Set<(v: T) => void>();
      return {
        get: () => value,
        set(patch) {
          value = { ...value, ...patch };
          rec.write(value); // unavailable or full: the value still applies for this page; nothing to tell
          for (const s of subs) s(value);
        },
        subscribe(fn) {
          subs.add(fn);
          return () => subs.delete(fn);
        },
      };
    },
    problems: () => problems,
    onProblem(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}

/** The app's store: browser storage, namespaced by build (debug builds write `nullion.debug.*`). */
export const store: Store = openStore(browserBackend(), DEBUG);
