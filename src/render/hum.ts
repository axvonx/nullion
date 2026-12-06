import type { LayerId } from '../core/layers';
import type { HumAt } from '../audio/sound';
import type { Band } from './art-common';

/**
 * Of `best` so far and the humming things just drawn in `layer`'s band (`takeHums`), the one nearest the screen's
 * centre that is on screen and inside its band, as the sound engine's `setHum` wants it: distance 0 at the centre,
 * 1 at the screen's edge (docs/sound.md, "Background noise").
 */
export function nearestHum(
  best: HumAt | null,
  hums: readonly { x: number; y: number; level: number }[],
  layer: LayerId,
  b: Band,
  W: number,
  H: number,
): HumAt | null {
  for (const h of hums) {
    if (h.x < 0 || h.x >= W || h.y < Math.max(0, b.top) || h.y >= Math.min(H, b.bottom)) continue;
    const distance = Math.min(1, Math.max(Math.abs(h.x - W / 2) / (W / 2), Math.abs(h.y - H / 2) / (H / 2)));
    if (!best || distance < best.distance) best = { layer, pan: (h.x / W) * 2 - 1, level: h.level, distance };
  }
  return best;
}
