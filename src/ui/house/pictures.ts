import type { LayerId } from '../../core/layers';
import { pictureFor } from '../../render/world3d/picture';
import { StillRoom } from '../../render/world3d/room';
import { sheet } from './canvas';

/** How wide the rooms' stills are (scripts/world3d/stills.mjs). */
const WIDE = { wide: 480, phone: 195 } as const;

/** Pictures of rooms as this screen frames them, cut from their stills, each as its still arrives. */
export class Pictures {
  private readonly stills: { still: StillRoom; cut: HTMLCanvasElement | undefined }[];
  /** How many are there. */
  count = 0;

  constructor(ids: readonly LayerId[], upright: boolean, private readonly shape: number) {
    this.stills = ids.map((id) => ({ still: new StillRoom(id, upright ? 'phone' : 'wide'), cut: undefined }));
    this.w = WIDE[upright ? 'phone' : 'wide'];
  }
  private readonly w: number;

  get all() {
    return this.count === this.stills.length;
  }

  at(i: number): HTMLCanvasElement | undefined {
    return this.stills[i]?.cut;
  }

  /** Cut those that have arrived since; whether there were any. */
  gather(): boolean {
    const before = this.count;
    for (const s of this.stills) {
      if (s.cut || !s.still.ready) continue;
      const h = Math.round(this.w * this.shape);
      const pic = pictureFor(this.w, h, 0);
      const [c, g] = sheet(this.w, h);
      s.still.paint(g, Math.round((this.w - pic.w) / 2), pic.framing === 'phone' ? 0 : Math.round((h - pic.h) / 2), pic.w, pic.view);
      s.cut = c;
      this.count++;
    }
    return this.count > before;
  }
}
