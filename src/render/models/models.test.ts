import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { LayerId } from '../../core/layers';
import { ROOM_CAST } from '../../game/manual-registry';
import castPlatesJson from './cast-plates.json';
import look from './look.json';
import manifestJson from './models.json';

/** What scripts/world3d/models.mjs writes. */
interface ModelManifest {
  shared: string;
  packs: Record<LayerId, string>;
  models: Record<string, { layer: LayerId; secs: number; view: { yaw: number; pitch: number; half: number; cx: number; cy: number; light: number; keep?: number }; room: [w: number, h: number, tilted: number]; fit?: [side: number, tilt: number]; still?: boolean }>;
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

  it('knows how much room every model takes to turn, its still included (scripts/world3d/reach.mjs after models.mjs)', () => {
    const { picture, canvas } = look;
    expect([(canvas.w - picture.w) % 16, (canvas.h - picture.h) % 16], 'the patterns of see-through paint fall as on the still').toEqual([0, 0]);
    for (const [k, m] of Object.entries(manifest.models)) {
      expect(m.room, k).toHaveLength(3);
      const [w, h, tilted] = m.room, [pw, ph, x, y] = castPlates[k] as [number, number, number, number];
      expect([w % 2, h % 2, tilted % 2], `${k}: whole pixels either side of the middle`).toEqual([0, 0, 0]);
      expect(w <= canvas.w && h <= tilted && tilted <= canvas.h, `${k}: ${m.room}`).toBe(true);
      expect(w / 2, k).toBeGreaterThanOrEqual(Math.max(picture.w / 2 - x, x + pw - picture.w / 2));
      expect(h / 2, k).toBeGreaterThanOrEqual(Math.max(picture.h / 2 - y, y + ph - picture.h / 2));
      expect(m.still, `${k}: still`).toBeOneOf([undefined, true]);
      expect(!m.fit || (m.fit.length === 2 && Math.min(...m.fit) >= 0.4 && Math.min(...m.fit) < 1 && Math.max(...m.fit) <= 1), `${k}: ${m.fit}`).toBe(true);
    }
  });
});
