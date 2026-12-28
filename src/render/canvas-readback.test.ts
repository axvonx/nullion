import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * The scene canvas is CPU-backed (`get2d` in surface.ts sets `willReadFrequently`) because it is read back (the
 * reveal's buffer, a snapshot, the drop into 1-bit). A canvas created with a bare `getContext('2d')` can be GPU-backed, and drawing one into the
 * scene makes the frame's `getImageData` fetch its pixels from the browser's GPU process and wait in that process's
 * queue: normally about a millisecond, but hundreds when the GPU process is busy (the rare 300 ms frame, 2026-12-03).
 * So every 2D canvas in the scene's render code asks for `willReadFrequently`.
 */

/** Files whose canvases never reach the scene canvas, and why. */
const EXEMPT: Record<string, string> = {
  'singularity.ts': 'the Endless finale draws on its own on-screen overlay canvases; it only reads the scene as a source',
  'singularity-orbit.ts': 'same overlay as singularity.ts',
  'void-hole.ts': 'the door to the Void draws on its own overlay canvases (ui/void-door.ts), never into the scene',
};

const DIRS = ['src/render'];
const BARE = /getContext\(\s*['"]2d['"]\s*\)/;

describe('canvases drawn into the scene are CPU-backed', () => {
  it('no bare getContext("2d") in the scene render code', () => {
    const offenders: string[] = [];
    for (const dir of DIRS) {
      for (const f of readdirSync(dir, { recursive: true, encoding: 'utf8' })) {
        if (!f.endsWith('.ts') || f.endsWith('.test.ts')) continue;
        const name = f.split('/').pop()!;
        if (name in EXEMPT) continue;
        readFileSync(`${dir}/${f}`, 'utf8')
          .split('\n')
          .forEach((line, i) => {
            if (BARE.test(line)) offenders.push(`${dir}/${f}:${i + 1}`);
          });
      }
    }
    expect(offenders, 'use get2d() from render/surface.ts, or pass { willReadFrequently: true }').toEqual([]);
  });

  it('the exemptions still exist', () => {
    const present = new Set(readdirSync('src/render', { encoding: 'utf8' }));
    for (const name of Object.keys(EXEMPT)) expect(present.has(name), `${name} is exempt but gone`).toBe(true);
  });
});
