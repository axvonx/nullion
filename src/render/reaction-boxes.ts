import { overlap, type Box } from '#src/math/box';
import { hashInt } from '#src/math/hash';

/** Where the things of the room in view stand this frame, in scene pixels, for the reactions that copy or jiggle them. The Scene owns one. */
export class ReactionBoxes {
  private spots: readonly Box[] = [];

  /** This frame's things. */
  set(spots: readonly Box[]) {
    this.spots = spots;
  }

  /**
   * Up to `n` on-screen boxes for a reaction to copy or jiggle: distinct things in a seeded order (each once), or, with
   * none on screen, a seeded scatter of 24 × 20 cells standing in.
   */
  reactionTargets(seed: number, n: number, W: number, H: number): Box[] {
    const out: Box[] = [];
    const { spots } = this;
    if (spots.length > 0) {
      const order = Array.from({ length: spots.length }, (_, j) => j).sort((a, b) => hashInt(seed + a * 7) - hashInt(seed + b * 7));
      for (const j of order.slice(0, n)) {
        if (overlap(spots[j]!, { x: 0, y: 0, w: W, h: H })) out.push({ ...spots[j]! }); // a copy: a leak keeps it after the things have moved
      }
      return out;
    }
    for (let k = 0; out.length < n && k < n * 4; k++) {
      const x = Math.floor(hashInt(seed + k * 7) * (W - 24));
      const y = Math.floor(hashInt(seed + k * 7 + 1) * (H - 20));
      if (x < 0 || y < 0 || x + 24 > W || y + 20 > H) continue;
      out.push({ x, y, w: 24, h: 20 });
    }
    return out;
  }
}
