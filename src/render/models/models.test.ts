import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { LayerId } from '../../core/layers';
import { ROOM_CAST } from '../../game/manual-registry';
import castPlatesJson from '../../ui/binder/cast-plates.json';
import manifestJson from './models.json';

/** What scripts/world3d/models.mjs writes. */
interface ModelManifest {
  shared: string;
  packs: Record<LayerId, string>;
  models: Record<string, { layer: LayerId; secs: number; view: { yaw: number; pitch: number; half: number; cx: number; cy: number; light: number; keep?: number } }>;
  stills: Record<string, string>;
}
const manifest = manifestJson as unknown as ModelManifest;
const castPlates = castPlatesJson as unknown as Record<string, number[]>;

describe('the packed models', () => {
  const keys = new Set([...ROOM_CAST.values()].flatMap((s) => [...s]));

  it('has a model or a reason for every key a room holds', () => {
    expect([...keys].filter((k) => !(k in manifest.models) === !(k in manifest.stills))).toEqual([]);
    expect(Object.keys({ ...manifest.models, ...manifest.stills }).filter((k) => !keys.has(k))).toEqual([]);
  });

  it('keeps at most 12 as pictures', () => expect(Object.keys(manifest.stills).length).toBeLessThanOrEqual(12));

  it('has every file it names, and no other', () =>
    expect(readdirSync('public/models').sort()).toEqual([manifest.shared, ...Object.values(manifest.packs)].sort()));

  it('has a pack for the layer of every model', () =>
    expect(Object.entries(manifest.models).filter(([, m]) => !(m.layer in manifest.packs)).map(([k]) => k)).toEqual([]));

  it('knows where every still was cut from', () => {
    for (const [k, p] of Object.entries(castPlates)) {
      expect(p, k).toHaveLength(5);
      expect(Math.min(p[2]!, p[3]!), k).toBeGreaterThanOrEqual(0);
      expect(Number.isFinite(p[4]) && p[4]! >= 0, `${k}: the moment ${p[4]}`).toBe(true);
      expect(p[2]! + p[0]!, k).toBeLessThanOrEqual(150);
      expect(p[3]! + p[1]!, k).toBeLessThanOrEqual(120);
    }
  });
});
