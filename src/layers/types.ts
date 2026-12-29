import type { SoundProfile } from '#src/audio/layer-sound';
import type { DailyLayerId } from '#src/core/layers';
import type { CursorForm } from '#src/render/cursor-geom';
import type { PaletteMode } from '#src/render/palettes';

/**
 * The console card takes the idiom of the layer the cursor is in, the way the cursor changes form:
 * a GUI dialog up top, then a REPL, a shell, a serial console, BIOS setup, and barer logs below.
 * In every form the plain-language prompt stays readable and the input is the same real <input>.
 */
export type FormId = 'gui' | 'repl' | 'shell' | 'serial' | 'bios' | 'hyper' | 'smm' | 'raw';

/** How a layer's badge in the stack moves while it is the one the player is in. */
export type StackAnim = 'blink' | 'pulse' | 'tick' | 'scan' | 'beat' | 'none';

export interface LayerTheme {
  /** Primary signature color matched to the layer's world palette. */
  accent: string;
  /** Secondary highlight pixel color inside the 9×9 icon. */
  hi: string;
  /** Faint thematic fill tint behind the block. */
  tint: string;
  /** Subtle border/outline color when passed (active uses `accent`). */
  border: string;
  /** 9×9 pixel bitmap: '#' = accent, '+' = hi, '.' = dim ink, ' ' = empty. */
  icon: readonly string[];
  /** Subtle idle animation style for the icon / indicator. */
  anim: StackAnim;
}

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
