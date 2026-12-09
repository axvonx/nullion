import { prefs } from './prefs';
import { DEBUG } from './keys';
import { fixedLive, store, type Codec } from './storage';

/**
 * Visual alternatives, switchable live from the debug menu.
 * To draft a new alternative: add an option here, then branch on it where the look is drawn.
 * The debug menu builds its controls from this table, so nothing else needs wiring.
 */
export const LOOK_SLOTS = {
  layerStack: {
    label: 'RHS layer stack',
    options: { on: 'On (top-down stack)', off: 'Off' },
    default: 'on',
  },
  cursor: {
    label: 'Cursor',
    options: { evolving: 'Changes with layer', arrow: 'Always arrow', block: 'Always block', bit: 'Always bit' },
    default: 'evolving',
  },
  palette: {
    label: 'Color depth',
    options: { 'per-layer': 'Drops as you descend', full: 'Always full color' },
    default: 'per-layer',
  },
  dither: {
    label: 'Low-color dithering',
    options: { bayer: 'Ordered (Bayer)', none: 'Hard threshold' },
    default: 'bayer',
  },
  rain: {
    label: 'Rain (kernel and below)',
    options: { hex: 'Hexdump', matrix: 'Matrix glyphs', off: 'Off' },
    default: 'off',
  },
  scanlines: {
    label: 'Scanlines',
    options: { auto: 'Kernel and below', always: 'Everywhere', off: 'Off' },
    default: 'auto',
  },
  tearing: {
    label: 'Layer-crossing effects (tear, mirror, freeze, 1-bit)',
    options: { on: 'On', off: 'Off' },
    default: 'on',
  },
  ghosting: {
    label: 'Ghosting in Ring −1',
    options: { on: 'On', off: 'Off' },
    default: 'on',
  },
  freeze: {
    label: 'Ring −2 freezes time',
    options: { on: 'On', off: 'Off' },
    default: 'on',
  },
  singularity: {
    label: 'Singularity pull (Endless finale)',
    options: { orbit: 'Orbit: stack unwinds into orbit', lens: 'Lens: zoom out, then swallow', sheet: 'Rubber sheet (original)' },
    default: 'orbit',
  },
  rarity: {
    label: 'Reveal rarity indicator',
    options: { stack: 'Tier gauge under the RHS stack', pips: '7 pips under the name (old)', gauge: 'Depth gauge on the left (draft)' },
    default: 'stack',
  },
  answerSheet: {
    label: 'End card answer sheet',
    options: { column: 'Tier column + search (draft)', groups: 'Grouped list' },
    default: 'column',
  },
  motion: {
    label: 'Motion',
    options: { system: 'Follow system setting', full: 'Full', reduced: 'Reduced' },
    default: 'system',
  },
} as const;

export type LookSlot = keyof typeof LOOK_SLOTS;
export type LookValue<S extends LookSlot> = keyof (typeof LOOK_SLOTS)[S]['options'];
type LookState = { [S in LookSlot]: LookValue<S> };

const defaults = Object.fromEntries(Object.entries(LOOK_SLOTS).map(([k, v]) => [k, v.default])) as LookState;

/**
 * Bumped when look defaults change meaningfully (v3 art, rain off; v4 art; the v1–v3 art, card manual, mosaic reveal and entrance card looks retired), so saved choices from older builds don't
 * mask the new defaults. Old choices are dropped: they are debug preferences, not player data.
 *
 * Debug builds share localStorage with production (keys.ts), so the key carries the debug prefix, and the production
 * build never reads looks at all: `look()` gives it the defaults. (Before 0.8.3 the key was the unprefixed
 * `nullion.looks.4`, so a tester's Motion "full" overrode the player's reduced-motion choice in production.)
 */
/**
 * A saved value an older build allowed but this one doesn't (an option renamed or removed) is expected stale
 * storage: that slot reads as its default, and the console says so. Anything else unreadable is the store's to report.
 */
const LOOKS_CODEC: Codec<LookState> = {
  decode(json) {
    const cur = json as Record<string, unknown>;
    const out = { ...defaults } as Record<string, unknown>;
    const stale: string[] = [];
    for (const k of Object.keys(LOOK_SLOTS) as LookSlot[]) {
      if (String(cur[k]) in LOOK_SLOTS[k].options) out[k] = cur[k];
      else stale.push(k);
    }
    if (stale.length) console.warn(`looks: resetting stale saved values for ${stale.join(', ')}`);
    return out as LookState;
  },
};

export const looks = DEBUG ? store.live('looks.4', LOOKS_CODEC, defaults) : fixedLive('looks.4', defaults);

export function look<S extends LookSlot>(slot: S): LookValue<S> {
  return looks.get()[slot];
}

const mq = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : undefined;

/** Flashes, tearing, rain, flicker, cursor sway and floating panels are off (static) when this is true. */
export function reducedMotion(): boolean {
  const m = look('motion');
  if (m === 'reduced') return true;
  if (m === 'full') return false;
  const p = prefs.get().motion;
  if (p === 'reduced') return true;
  if (p === 'full') return false;
  return mq?.matches ?? false;
}
