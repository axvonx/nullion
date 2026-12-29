import { enforce } from '#src/core/enforce';
import { sameShape, store } from '#src/storage';

/**
 * The debug registry: every debug control, demo and readout is declared here once, as data. The inspector
 * (`inspector.ts`) is only a view of it: tabs, search, pins and the "Now" diff are all computed from these entries.
 * DOM-free except for `panel` entries, which render themselves.
 */

export const GROUPS = ['Run', 'World', 'Looks', 'Events', 'Quips', 'Data'] as const;
export type Group = (typeof GROUPS)[number];

interface Base {
  /** Stable id (`run.timer`); pins and remembered args are stored by it. */
  id: string;
  group: Group;
  label: string;
  /** Extra words search should match (synonyms, file names, old rail names). */
  keywords?: string;
}

/** A control with a value. `default` is what "Now" diffs against; `restarts` marks a change that restarts the day. */
interface Valued<T> extends Base {
  get(): T;
  set(v: T): void;
  default: T;
  restarts?: boolean;
}

export interface ToggleEntry extends Valued<boolean> {
  kind: 'toggle';
}
export interface SelectEntry extends Valued<string> {
  kind: 'select';
  /** value → label */
  options: Readonly<Record<string, string>>;
}
export interface DateEntry extends Valued<string> {
  kind: 'date';
}
/** A live slider (depth). Not diffed: it follows the game, it isn't a setting. */
export interface RangeEntry extends Base {
  kind: 'range';
  min: number;
  max: number;
  step: number;
  get(): number;
  set(v: number): void;
}
export interface ArgSpec {
  label: string;
  /** value → label; a function when the choices depend on the live game. */
  options: Readonly<Record<string, string>> | (() => Readonly<Record<string, string>>);
}
export interface ActionEntry extends Base {
  kind: 'action';
  /** Explicit choices instead of hidden cycle counters: the inspector shows one picker per arg. */
  args?: readonly ArgSpec[];
  run(args: readonly string[]): void;
}
export interface ReadoutEntry extends Base {
  kind: 'readout';
  text(): string;
  /** What "Copy" puts on the clipboard (defaults to the text). */
  copy?(): string;
}
/** A self-rendering block (the quip inspector). Rendered when its tab is shown and when `refresh()` is called. */
export interface PanelEntry extends Base {
  kind: 'panel';
  render(el: HTMLElement): void;
}

export type Entry = ToggleEntry | SelectEntry | DateEntry | RangeEntry | ActionEntry | ReadoutEntry | PanelEntry;
export type ValuedEntry = ToggleEntry | SelectEntry | DateEntry;

export const isValued = (e: Entry): e is ValuedEntry => e.kind === 'toggle' || e.kind === 'select' || e.kind === 'date';
/** Pins work on what a single tap can do: flip a toggle, step a select, run an action. */
export const isPinnable = (e: Entry): boolean => e.kind === 'toggle' || e.kind === 'select' || e.kind === 'action';

export function argOptions(a: ArgSpec): Readonly<Record<string, string>> {
  return typeof a.options === 'function' ? a.options() : a.options;
}

/** Display form of a valued entry's value (a select shows its option's label). */
export function showValue(e: ValuedEntry, v = e.get()): string {
  if (e.kind === 'toggle') return v ? 'on' : 'off';
  if (e.kind === 'date') return v === '' ? 'today' : String(v);
  const label = e.options[v as string];
  enforce(label !== undefined, `debug: ${e.id} has value '${String(v)}' that is not one of its options`);
  return label;
}

export interface Diff {
  entry: ValuedEntry;
  value: string;
}

interface Persisted {
  pins: string[];
  /** Last-used args per action, so a pinned action repeats your last choice. */
  args: Record<string, string[]>;
}

export class Registry {
  private entries: Entry[] = [];
  private byId = new Map<string, Entry>();
  private store = store.live<Persisted>('registry', sameShape<Persisted>({ pins: [], args: {} }), { pins: [], args: {} });
  private subs = new Set<() => void>();

  add(...es: Entry[]) {
    for (const e of es) {
      enforce(!this.byId.has(e.id), `debug registry: duplicate id '${e.id}'`);
      enforce(e.label.trim() !== '', `debug registry: '${e.id}' has no label`);
      if (e.kind === 'select') enforce(e.default in e.options, `debug registry: '${e.id}' default '${e.default}' is not an option`);
      this.entries.push(e);
      this.byId.set(e.id, e);
    }
    return this;
  }

  /** Call once every entry is added: drops pins and remembered args of entries that no longer exist (renamed or removed). */
  seal(defaultPins: readonly string[] = []) {
    for (const id of defaultPins) enforce(this.byId.has(id), `debug registry: default pin '${id}' is not an entry`);
    const s = this.store.get();
    const pins = (s.pins.length ? s.pins : [...defaultPins]).filter((id) => this.byId.has(id) && isPinnable(this.byId.get(id)!));
    const stale = s.pins.filter((id) => !pins.includes(id));
    // Expected stale storage (an entry was renamed): drop it, and say so.
    if (stale.length) console.warn(`debug: dropping pins of entries that no longer exist: ${stale.join(', ')}`);
    const args = Object.fromEntries(Object.entries(s.args).filter(([id]) => this.byId.has(id)));
    this.store.set({ pins, args });
    return this;
  }

  all(): readonly Entry[] {
    return this.entries;
  }

  get(id: string): Entry {
    const e = this.byId.get(id);
    enforce(e, `debug registry: no entry '${id}'`);
    return e;
  }

  inGroup(g: Group): Entry[] {
    return this.entries.filter((e) => e.group === g);
  }

  /**
   * Entries matching every word of `query`, best first: label starts with it, then a label word starts with it,
   * then the label contains it, then only keywords / group / option labels match.
   */
  search(query: string): Entry[] {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const scored: [Entry, number][] = [];
    for (const e of this.entries) {
      const label = e.label.toLowerCase();
      const opts =
        e.kind === 'select'
          ? Object.values(e.options).join(' ')
          : e.kind === 'action'
            ? (e.args ?? []).map((a) => Object.values(typeof a.options === 'function' ? {} : a.options).join(' ')).join(' ')
            : '';
      const hay = `${label} ${e.group} ${e.keywords ?? ''} ${opts} ${e.id}`.toLowerCase();
      if (!words.every((w) => hay.includes(w))) continue;
      const q = words.join(' ');
      const score = label.startsWith(q) ? 0 : label.split(/[\s(·:/-]+/).some((w) => w.startsWith(words[0]!)) ? 1 : label.includes(q) ? 2 : 3;
      scored.push([e, score]);
    }
    return scored.sort((a, b) => a[1] - b[1]).map(([e]) => e);
  }

  /** Every valued control that differs from its default: the "Now" card. */
  diffs(): Diff[] {
    return this.entries.filter(isValued).flatMap((e) => (e.get() === e.default ? [] : [{ entry: e, value: showValue(e) }]));
  }

  revert(id: string) {
    const e = this.get(id);
    enforce(isValued(e), `debug registry: '${id}' has no value to revert`);
    (e.set as (v: unknown) => void)(e.default);
    this.changed();
  }

  pins(): Entry[] {
    return this.store.get().pins.map((id) => this.get(id));
  }

  isPinned(id: string) {
    return this.store.get().pins.includes(id);
  }

  togglePin(id: string) {
    const e = this.get(id);
    enforce(isPinnable(e), `debug registry: '${id}' (${e.kind}) can't be pinned`);
    const pins = this.store.get().pins;
    this.store.set({ pins: pins.includes(id) ? pins.filter((p) => p !== id) : [...pins, id] });
    this.changed();
  }

  /** The args an action last ran with (or each arg's first option). */
  lastArgs(e: ActionEntry): string[] {
    const saved = this.store.get().args[e.id] ?? [];
    return (e.args ?? []).map((a, i) => {
      const opts = argOptions(a);
      const v = saved[i];
      return v !== undefined && v in opts ? v : Object.keys(opts)[0]!;
    });
  }

  run(id: string, args?: readonly string[]) {
    const e = this.get(id);
    enforce(e.kind === 'action', `debug registry: '${id}' is not an action`);
    const a = args ?? this.lastArgs(e);
    enforce(a.length === (e.args?.length ?? 0), `debug registry: '${id}' takes ${e.args?.length ?? 0} args, got ${a.length}`);
    e.args?.forEach((spec, i) => enforce(a[i]! in argOptions(spec), `debug registry: '${id}' arg ${spec.label} has no option '${a[i]}'`));
    if (e.args?.length) this.store.set({ args: { ...this.store.get().args, [id]: [...a] } });
    e.run(a);
    this.changed();
  }

  /** Tell views something changed (a setting, a look, the game). */
  changed() {
    for (const fn of this.subs) fn();
  }

  subscribe(fn: () => void) {
    this.subs.add(fn);
    return () => this.subs.delete(fn);
  }
}
