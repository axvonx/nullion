import type { SoundProfile } from '#src/audio/sound';
import type { DailyLayerId } from '#src/core/layers';
import type { CursorForm } from '#src/render/cursor-geom';
import type { PaletteMode } from '#src/render/palettes';
import type { FormId } from '#src/ui/forms';
import type { LayerTheme } from '#src/ui/layer-stack';

/**
 * Everything the presentation side knows about one layer. Game rules (order, names, thresholds, modes) stay in src/core/layers.ts; this is
 * how a layer is told on screen (meta.ts) and how it sounds (sound.ts). Its room is in src/render/world/. Callers read
 * `LAYER_ART[id].<field>` (index.ts) and never switch on a layer id.
 */
export interface LayerMeta {
  /** The Daily layer this one belongs to: the Card Catalog files its things under it. */
  family: DailyLayerId;
  /** One line a non-systems player can read, shown as you enter the layer. */
  blurb: string;
  /** The Wikipedia article that explains this layer (checked to exist, never a disambiguation page): the end card's stack links to it. */
  wiki: string;
  /** The colours its cursor, bubbles and pops are snapped to. */
  palette: PaletteMode;
  /** The console card's idiom. */
  form: FormId;
  /** The cursor's shape. */
  cursor: CursorForm;
  /** The RHS stack's colours and 9×9 icon. */
  stackTheme: LayerTheme;
  /** Time stops here (SMM): nothing moves and nothing sounds. */
  frozenTime?: true;
}

export interface LayerArt extends LayerMeta {
  sound: SoundProfile;
}
