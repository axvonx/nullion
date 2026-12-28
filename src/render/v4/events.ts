import { enforce } from '../../core/enforce';
import type { LayerId } from '../../core/layers';
import type { PlaceGeom } from './place';
type PlacementGate = NonNullable<PlaceGeom['gate']>;
import { ent, type EntityDef } from './kit';

/**
 * Event days in the world (docs/events.md): props that exist only while an event from bank/themes.md is on (Cyber
 * Monday's burning server), and the active-event state the layers read (Application's sky banner).
 *
 * Event props live in their layer's library (appended after borrowing, so no other layer copies them) and are gated
 * like Field Manual rarities: absent unless their event is active, then required, so the day always shows them.
 * On an ordinary day the gated pool is exactly the old one, so placement is unchanged.
 */

let active: readonly string[] = [];

/** The events on now (main.ts: eventsOn for today, or `?event=<key>` to preview one). */
export function setActiveEvents(keys: readonly string[]): void {
  for (const k of keys) enforce(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(k), `events: bad event key ${k}`);
  active = [...keys];
}

export function activeEvents(): readonly string[] {
  return active;
}

/** Sky banner text per event (Application). Events without one fly nothing. */
export const BANNERS: Readonly<Record<string, string>> = {
  'cyber-monday': 'CYBER MONDAY · 0% UPTIME',
  'ada-lovelace-day': 'HAPPY ADA LOVELACE DAY',
  'new-year': 'HAPPY NEW YEAR · Y2K SAFE',
};

// ---------------------------------------------------------------------------------------------
// Cyber Monday: everything is down.

/** A server rack on fire: flames lick off the top, smoke drifts up. */
const serverFire = ent('ev-server-fire', [[18, 30]], (p) => {
  p.box(1, 8, 16, 22, '#2a3042', '#14161f');
  for (let u = 0; u < 5; u++) {
    p.r(3, 10 + u * 4, 12, 3, u % 2 ? '#3a4258' : '#323a4e');
    p.p(13, 11 + u * 4, '#5a2020'); // dead LEDs
  }
  p.r(3, 9, 12, 1, '#4a1810'); // scorched top
}, {
  noFlip: true,
  anim: (p, _w, _h, _v, t) => {
    const f = (k: number) => Math.floor((Math.sin(t * 9 + k * 1.7) + 1) * 1.5); // 0..3, per tongue
    for (let k = 0; k < 4; k++) {
      const x = 3 + k * 3;
      const hgt = 3 + f(k);
      p.r(x, 9 - hgt, 3, hgt, '#e8541e');
      p.r(x + 1, 9 - hgt + 1, 1, Math.max(1, hgt - 2), '#ffc23a');
    }
    p.glow(9, 6, 12, 'rgba(255,120,40,0.35)');
    const s = (t * 6) % 8;
    p.p(6 + Math.round(Math.sin(t) * 1), Math.round(4 - s * 0.5), '#6a6a72'); // a smoke puff rising
  },
});

/** A dead rack: every light out but one red LED, blinking. */
const deadRack = ent('ev-dead-rack', [[16, 26]], (p) => {
  p.box(0, 0, 16, 26, '#262a36', '#12141b');
  for (let u = 0; u < 6; u++) {
    p.r(2, 2 + u * 4, 12, 3, '#2e3342');
    p.p(11, 3 + u * 4, '#20242e');
    p.p(12, 3 + u * 4, '#20242e');
  }
}, {
  anim: (p, _w, _h, _v, t) => {
    if (Math.floor(t * 2) % 2 === 0) p.p(12, 11, '#ff3b3b');
  },
});

/** A browser window that only says 503. */
const page503 = ent('ev-503', [[30, 20]], (p) => {
  p.box(0, 0, 30, 20, '#f4f1ea', '#7a7f8f');
  p.r(1, 1, 28, 4, '#c9ccd6');
  p.p(3, 3, '#e0605e');
  p.p(5, 3, '#e6a23c');
  p.p(7, 3, '#59c08a');
  p.t('503', 8, 15, '#d0605e');
}, { text: true, cap: 1 });

/** A shopping cart with a red error badge. */
const cartError = ent('ev-cart-error', [[18, 15]], (p) => {
  p.r(0, 1, 3, 1, '#55607a'); // handle
  p.r(2, 2, 1, 2, '#55607a');
  p.frame(3, 3, 12, 6, '#55607a');
  p.r(4, 5, 10, 1, '#8a93a8');
  p.r(5, 9, 9, 1, '#55607a');
  p.disc(6, 12, 1, '#2a3042');
  p.disc(12, 12, 1, '#2a3042');
  p.disc(15, 2, 2, '#e0464a');
  p.p(15, 1, '#ffffff');
  p.p(15, 2, '#ffffff');
  p.p(15, 4, '#ffffff');
});

/** The spinning wait cursor, forever. */
const throbber = ent('ev-throbber', [[11, 11]], (p) => {
  p.ring(5, 5, 4, '#9aa3b8');
}, {
  noFlip: true,
  anim: (p, _w, _h, _v, t) => {
    const a = t * 6;
    for (let k = 0; k < 3; k++) {
      const b = a - k * 0.5;
      p.p(5 + Math.round(Math.cos(b) * 4), 5 + Math.round(Math.sin(b) * 4), k === 0 ? '#3d6cc4' : k === 1 ? '#5b8ee6' : '#a8caf0');
    }
  },
});

/** Event props by layer. Each is placed only while its event is active (and then always). */
export const EVENT_PROPS: Readonly<Partial<Record<LayerId, readonly { event: string; def: EntityDef }[]>>> = {
  application: [
    { event: 'cyber-monday', def: cartError },
    { event: 'cyber-monday', def: page503 },
    { event: 'cyber-monday', def: throbber },
  ],
  userspace: [
    { event: 'cyber-monday', def: serverFire },
    { event: 'cyber-monday', def: deadRack },
  ],
};

/** A layer's event entity definitions (for its library). */
export function eventDefs(layer: LayerId): EntityDef[] {
  return (EVENT_PROPS[layer] ?? []).map((e) => e.def);
}

/** The rarity gate with event props added: absent unless their event is in `events`, then required. */
export function withEvents(base: PlacementGate | undefined, events: readonly string[]): PlacementGate {
  const on = new Set(events);
  const eventOf = new Map<string, string>();
  for (const [layer, list] of Object.entries(EVENT_PROPS)) for (const e of list ?? []) eventOf.set(`${layer}:${e.def.id}`, e.event);
  return {
    absent: (layer, id) => {
      const ev = eventOf.get(`${layer}:${id}`);
      return ev !== undefined ? !on.has(ev) : (base?.absent(layer, id) ?? false);
    },
    required: (layer) => [
      ...(base?.required(layer) ?? []),
      ...(EVENT_PROPS[layer] ?? []).filter((e) => on.has(e.event)).map((e) => e.def.id),
    ],
  };
}
