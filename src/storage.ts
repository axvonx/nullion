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
  // The Card Catalog's. It was the Field Manual, and players' finds are saved under that name: renaming a key loses them.
  'manual.v2',
  'manual.v1', // legacy: read once by production to migrate (its key, nullion.manual.v1, predates the prefix)
  'manual.page', // legacy raw text (not JSON): only ever removed
  'manual.spread',
  'achievements.opened',
  'draft',
  'quips.enabled',
  'quips.run.*',
  'prefs',
  'settings',
  'looks.4',
  'intro.seen', // the first-run intro has played (docs/intro.md)
  'world.still', // this machine could not carry the 3D rooms: still pictures until that day (src/render/world/)
  'void.entered', // the player has been through "Here goes Nothing" (docs/void.md); the debug build only, for now
  // Debug builds only (the inspector's own state).
  'view',
  'registry',
  'scrollFinale',
  'playerMode',
  'desk.misses',
] as const;
type AnyName = (typeof KEY_NAMES)[number];
export type KeyName = Exclude<AnyName, `${string}.*`>;
export type FamilyName = Extract<AnyName, `${string}.*`>;

/** What is wrong with stored data. Code and tests go by this; the message is for people, and may be reworded. */
export type RecordFault =
  /** The text is not JSON. */
  | 'not-json'
  /** A field is missing or of the wrong type. */
  | 'shape'
  /** Written by a version this build does not know. */
  | 'version'
  /** The right type, but not one of the values it may have. */
  | 'value'
  /** Another day's, mode's or run's. */
  | 'other-game'
  /** It names something the game no longer has. */
  | 'gone'
  /** Its parts do not agree with each other. */
  | 'contradiction';

/** Thrown by a codec for data that is present but not what it should be. Its message is the reason shown. */
export class InvalidRecord extends Error {
  constructor(readonly code: RecordFault, reason: string) {
    super(reason);
    this.name = 'InvalidRecord';
  }
}

/** A stored record that could not be read. It has been quarantined. */
export interface Unreadable {
  kind: 'invalid';
  code: RecordFault;
  reason: string;
}

export type Read<T> = { kind: 'none' } | { kind: 'ok'; value: T } | Unreadable;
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

export interface ReadOpts {
  /** The reader tells the player about an `invalid` read itself (see Problem.callerReports). */
  callerReports?: boolean;
}

export interface Problem {
  key: string;
  code: RecordFault;
  reason: string;
  /** Where the raw text went, or null when it could not be kept (storage refused the write). */
  quarantine: string | null;
  /** The reader says it in its own words (today's save: "restarting the unwind"); otherwise the app's generic notice
   *  does (main.ts), so no unreadable record goes unmentioned. */
  callerReports: boolean;
}

export interface Store {
  readonly debug: boolean;
  record<T>(name: KeyName, codec: Codec<T>, opts?: ReadOpts): Rec<T>;
  family<T>(name: FamilyName, codec: Codec<T>, opts?: ReadOpts): Family<T>;
  /** `defaults` fill fields a saved object lacks (a setting added since); the codec sees the merged object. */
  live<T extends object>(name: KeyName, codec: Codec<T>, defaults: T): Live<T>;
  /** Whether this browser holds anything of the game's: 'empty' is a new player. */
  usage(): 'empty' | 'used' | 'unavailable';
  /** Every unreadable record found so far, for the player-facing notice. */
  problems(): readonly Problem[];
  onProblem(fn: (p: Problem) => void): () => void;
}

/** For codecs: a JSON object, its fields still unchecked. */
export const isObject = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

/** A codec for any JSON value, for records whose readers validate on their own (being migrated to real codecs). */
export const ANY: Codec<unknown> = { decode: (json) => json };

/** For small debug records: every field present with the same JSON type as in `defaults` (array, object or scalar). */
export function sameShape<T extends object>(defaults: T): Codec<T> {
  const kind = (v: unknown) => (Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v);
  return {
    decode(json) {
      const o = json as Record<string, unknown>;
      for (const [k, v] of Object.entries(defaults)) {
        if (kind(o[k]) !== kind(v)) throw new InvalidRecord('shape', `${k} is ${JSON.stringify(o[k])}, expected a ${kind(v)}`);
      }
      return o as T;
    },
  };
}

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

  const quarantine = (name: string, raw: string, { code, message: reason }: InvalidRecord, callerReports: boolean): Problem => {
    const slot = keyOf(`quarantine.${name}`);
    const kept = rawSet(slot, raw) === 'ok';
    rawRemove(keyOf(name));
    const p: Problem = { key: keyOf(name), code, reason, quarantine: kept ? slot : null, callerReports };
    problems.push(p);
    for (const fn of listeners) fn(p);
    return p;
  };

  const makeRecord = <T>(name: string, codec: Codec<T>, callerReports = false): Rec<T> => {
    const key = keyOf(name);
    return {
      key,
      read(): Read<T> {
        const raw = rawGet(key);
        if (raw === null) return { kind: 'none' };
        let fault: InvalidRecord;
        try {
          return { kind: 'ok', value: codec.decode(JSON.parse(raw)) };
        } catch (e) {
          if (e instanceof SyntaxError) fault = new InvalidRecord('not-json', `not valid JSON (${e.message})`);
          else if (e instanceof InvalidRecord) fault = e;
          else throw e; // a bug in the codec, not bad data
        }
        quarantine(name, raw, fault, callerReports);
        return { kind: 'invalid', code: fault.code, reason: fault.message };
      },
      write: (value) => rawSet(key, JSON.stringify(codec.encode ? codec.encode(value) : value)),
      remove: () => rawRemove(key),
    };
  };

  const familyPrefix = (name: FamilyName) => name.slice(0, -1); // 'daily.*' -> 'daily.'

  return {
    debug,
    record: (name, codec, opts) => makeRecord(name, codec, opts?.callerReports ?? false),
    family<T>(name: FamilyName, codec: Codec<T>, opts?: ReadOpts): Family<T> {
      const prefix = familyPrefix(name);
      const full = keyOf(prefix);
      return {
        at: (id) => makeRecord(prefix + id, codec, opts?.callerReports ?? false),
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
          if (!isObject(json)) throw new InvalidRecord('shape', 'not an object');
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
    usage() {
      if (!backend) return 'unavailable';
      const mine = storageKey('', debug);
      const others = debug ? null : storageKey('', true); // the debug build's keys start with production's prefix
      try {
        for (let i = 0; i < backend.length; i++) {
          const k = backend.key(i);
          if (k?.startsWith(mine) && !(others && k.startsWith(others))) return 'used';
        }
      } catch {
        return 'unavailable';
      }
      return 'empty';
    },
    problems: () => problems,
    onProblem(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}

/**
 * A debug-only record in the production build: always its defaults, never read (a debug build on the same origin
 * may have saved one) and never written (a write is a bug).
 */
export function fixedLive<T extends object>(name: KeyName, defaults: T): Live<T> {
  return {
    get: () => defaults,
    set() {
      throw new Error(`${name} is debug-only: the production build never writes it`);
    },
    subscribe: () => () => undefined,
  };
}

/**
 * Ask the browser to keep this site's storage (saves, stats, the Card Catalog) when it clears idle sites. Called once
 * a day is finished, not at load: Firefox asks the player, and a prompt on first paint would be noise. A browser
 * without the API, or one that answers no, is an expected condition; the game plays the same either way.
 */
export function requestPersistentStorage(): void {
  const storage = (navigator as Navigator & { storage?: StorageManager }).storage;
  if (!storage?.persist) return;
  void storage.persist();
}

/** The app's store: browser storage, namespaced by build (debug builds write `nullion.debug.*`). */
export const store: Store = openStore(browserBackend(), DEBUG);
