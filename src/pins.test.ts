import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Pins: deferred work and watch-outs, one file each in pins/ (format: docs/pins.md, owner 2026-12-03). The status
// line counts them; this keeps the headers it reads well-formed and every `wake: pin:<slug>` pointing at a real pin,
// so resolving a pin cannot silently leave another waiting on nothing.
const DIR = new URL('../pins/', import.meta.url);
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const KINDS = ['work', 'watch'];
const SIZES = ['minutes', 'hour', 'session', 'sweeping'];

type Pin = { slug: string; head: Record<string, string>; body: string };

function load(): Pin[] {
  return readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const text = readFileSync(new URL(f, DIR), 'utf8');
      const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
      if (!m) throw new Error(`pins/${f}: no --- header`);
      const head: Record<string, string> = {};
      for (const line of m[1]!.split('\n')) {
        const kv = /^([a-z]+): (.+?)\s*(#.*)?$/.exec(line);
        if (!kv) throw new Error(`pins/${f}: bad header line "${line}"`);
        if (kv[1]! in head) throw new Error(`pins/${f}: "${kv[1]}" twice`);
        head[kv[1]!] = kv[2]!;
      }
      return { slug: f.slice(0, -3), head, body: m[2]! };
    });
}

describe('pins/', () => {
  const pins = load();
  const slugs = new Set(pins.map((p) => p.slug));

  it.each(pins.map((p) => [p.slug, p] as const))('%s has a valid header', (slug, p) => {
    expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(Object.keys(p.head).filter((k) => !['kind', 'pinned', 'reviewed', 'size', 'wake'].includes(k))).toEqual([]);
    expect(KINDS).toContain(p.head.kind);
    expect(SIZES).toContain(p.head.size);
    expect(p.head.pinned).toMatch(DATE);
    expect(p.head.reviewed).toMatch(DATE);
    expect(p.head.reviewed! >= p.head.pinned!, 'reviewed is before pinned').toBe(true);
    expect(p.body).toMatch(/^# \S/m);
  });

  it.each(pins.filter((p) => p.head.wake).map((p) => [p.slug, p.head.wake!] as const))(
    '%s has a wake the status line understands',
    (slug, wake) => {
      const ref = /^pin:(.+)$/.exec(wake);
      if (ref) {
        expect(slugs.has(ref[1]!), `waits on pins/${ref[1]}.md, which does not exist: rewrite it to "woke: <date> <why>"`).toBe(true);
        expect(ref[1]).not.toBe(slug);
        return;
      }
      expect(wake).toMatch(/^(\d{4}-\d{2}-\d{2}|when: .+|woke: \d{4}-\d{2}-\d{2} .+)$/);
    },
  );
});
