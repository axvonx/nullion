import { sound } from '#src/audio/sound';
import { enforce } from '#src/core/enforce';
import type { LayerId } from '#src/core/layers';
import { catalogEntryById, catalogStore, entryForCast } from '#src/game/catalog';
import { LAYER_ART } from '#src/layers/index';
import { reducedMotion } from '#src/looks';
import type { Box } from '#src/math/box';
import { hashInt } from '#src/math/hash';
import { CREAM, rarityOnDark } from '#src/palette';
import { text } from '#src/text';
import { FONT } from './art-common';
import type { Backdrop } from './backdrop';
import { get2d } from './surface';

/** A thing in view with a page in the Card Catalog: where it is on screen, which entry and which layer it logs. */
interface CatalogTarget extends Box {
  entryId: string;
  layer: LayerId;
}

/** Seen props: their hover pill's quiet gray. */
const SEEN_GRAY_TEXT = '#8b8799';
const SEEN_GRAY_EDGE = '#4a4656';
/** How long a first sighting's snapshot plays (flash, then the photo flying off). */
const SNAP_MS = 1100;

/**
 * Colours for an unseen prop's pill: its layer's own stack colours (accent, highlight, border) plus white, each letter
 * (and the outline, i = 99) changing colour every 140 ms on its own, deterministically from the clock.
 */
function unseenColors(layer: LayerId, now: number): (i: number) => string {
  const t = LAYER_ART[layer].stackTheme;
  const set = [t.accent, t.hi, t.border, '#ffffff'];
  const step = Math.floor(now / 140);
  return (i) => set[Math.floor(hashInt(step * 31 + i * 7 + 5) * set.length)]!;
}

/** Clicks on the same prop closer together than this are ignored (no toast pile-up). */
const TOAST_COOLDOWN_MS = 700;
/** "Already seen": the fault red the console uses for a rejected guess. */
const ALREADY_SEEN_RED = '#ff5d73';

/** What the marks go by: the scene, as it stands. */
export interface MarkedStage {
  readonly canvas: HTMLCanvasElement;
  readonly W: number;
  readonly H: number;
  /** The world, if this frame shows it. */
  readonly world: Backdrop | undefined;
  /** The reveal is up over it. */
  readonly covered: boolean;
  /** The cursor is on its way, or the finale has it. */
  readonly away: boolean;
  /** Bit Flip's banner is up. */
  readonly banner: boolean;
  /** Log what was clicked, and say what was new. */
  collect(entryId: string, layer: LayerId): { isNewEntry: boolean; isNewLayer: boolean };
  /** Where a snapshot flies to. */
  snapTarget(): { x: number; y: number } | null;
  /** One has got there. */
  snapLanded(entryId: string): void;
}

/** The Card Catalog in the world: what the pointer is on, a click on it, and the toasts and snapshots that follow. */
export class CatalogMarks {
  /** The pointer, in scene px. */
  hover: { x: number; y: number } | undefined;
  /** Floating in-world toasts when a player clicks & logs a Card Catalog character. */
  private toasts: { key: string; x: number; y: number; text: string; color: string; at: number; repeat?: boolean }[] = [];
  /** Snapshots: the photo of a prop taken when it is first logged (a frozen copy of its pixels), and when. */
  private snaps: { entryId: string; x: number; y: number; w: number; h: number; img: HTMLCanvasElement; at: number }[] = [];
  /** When each (entry, layer) was last acknowledged this visit: repeats say "Already seen", spam is ignored. */
  private ackAt = new Map<string, number>();
  /** The hint slot already spent (see `roomMarks`). */
  private hinted = -1;
  /** No hint before this moment. */
  private hintFrom = 0;

  constructor(private readonly stage: MarkedStage) {}

  /** What the player would log by clicking here. */
  specimenAt({ x, y }: { x: number; y: number }): CatalogTarget | undefined {
    const hit = this.stage.covered ? undefined : this.stage.world?.hit(x, y);
    const found = hit && entryForCast(hit.key, hit.layer);
    return hit && found ? { x: hit.x, y: hit.y, w: hit.w, h: hit.h, entryId: found.id, layer: hit.layer } : undefined;
  }

  /** A click at a point. False: there is nothing to log there. */
  click(pt: { x: number; y: number }): boolean {
    const hit = this.specimenAt(pt);
    if (!hit) return false;
    const entry = catalogEntryById(hit.entryId);
    enforce(entry, `collectible ${hit.entryId} has no Card Catalog entry`); // its id came from a catalog entry
    const key = `${hit.entryId}|${hit.layer}`;
    const now = performance.now();
    const last = this.ackAt.get(key);
    // Spam guard: a click on the same prop within the cooldown does nothing at all.
    if (last !== undefined && now - last < TOAST_COOLDOWN_MS) return true;
    this.ackAt.set(key, now);
    const res = this.stage.collect(hit.entryId, hit.layer);
    const fresh = res.isNewEntry || res.isNewLayer;
    // Already logged here: a red, wobbling "Already seen" (no name: the hover pill names it), in place of any toast of
    // this prop still on screen rather than one more on top.
    const repeat = !fresh;
    const msg = res.isNewEntry
      ? text('world.toast.new-entry', { name: entry.name })
      : res.isNewLayer
        ? text('world.toast.new-layer', { name: entry.name })
        : text('world.toast.already-seen');
    this.toasts = this.toasts.filter((t) => t.key !== key);
    // In a 3D room the moment plays in the room: shutter, beam and photo card, a blink, or a shake of the head (owner, 2026-12-22).
    const inRoom = reducedMotion() ? undefined : this.stage.world?.hit(pt.x, pt.y);
    if (inRoom) {
      this.stage.world!.cheer(inRoom, res.isNewEntry ? 'found' : res.isNewLayer ? 'new-layer' : 'again', entry.rarity, fresh ? () => this.stage.snapLanded(hit.entryId) : undefined);
      if (repeat) return true;
    } else if (fresh) this.snap(hit, now); // a first sighting takes a snapshot: the prop's pixels as they are now, framed like a photo
    this.toasts.push({
      key,
      x: hit.x + hit.w / 2,
      // Keep clear of the top HUD bar even at peak float lift (14 scene px).
      y: Math.max(36, hit.y - 4),
      text: msg,
      color: fresh ? rarityOnDark(entry.rarity) : repeat ? ALREADY_SEEN_RED : '#cfcbd8',
      at: now,
      repeat,
    });
    if (res.isNewEntry || res.isNewLayer) sound.game.suggest(hit.layer);
    return true;
  }

  /**
   * The Card Catalog's marks in a 3D room are part of the room (owner, 2026-12-22: "rework critter-related UI into more
   * diegetic components"): brackets, sheen and the hint's glint are the backdrop's. The one flat thing left is a known
   * thing's name, on a small see-through pill.
   */
  private roomMarks(hit: CatalogTarget | undefined, now: number, pill: (cx: number, y: number, text: string, border: string, ink: string, ground: string) => void) {
    const world = this.stage.world!;
    const logged = hit !== undefined && catalogStore.hasLayer(hit.entryId, hit.layer);
    world.point(hit && world.hit(this.hover!.x, this.hover!.y), logged);
    if (hit) {
      const entry = catalogEntryById(hit.entryId);
      enforce(entry, `${hit.entryId} has no Card Catalog entry`);
      if (catalogStore.isFound(entry.id) && !world.cheering && !this.toasts.some((t) => t.key === `${entry.id}|${hit.layer}`)) {
        pill(hit.x + hit.w / 2, hit.y > 18 ? hit.y - 15 : hit.y + hit.h + 5, entry.name, 'rgba(235, 230, 214, 0.3)', CREAM, 'rgba(12, 11, 18, 0.55)');
      }
      return;
    }
    // Now and then a hint: a sheen and a glint on something not logged here yet, less often once the player knows.
    const slot = Math.floor(now / 7000);
    if (this.stage.covered || this.stage.away) this.hintFrom = now + 4000; // the room has its own ending to play first
    if (now < this.hintFrom || this.stage.banner || slot === this.hinted || now % 7000 < 1000) return;
    this.hinted = slot;
    if (hashInt(slot * 53 + 11) >= (catalogStore.foundCount() < 3 ? 0.55 : 0.22)) return;
    const fresh = world.seen().filter((s) => {
      const e = entryForCast(s.key, s.layer);
      return e && !catalogStore.hasLayer(e.id, s.layer) && s.y > 28 && s.y + s.h < this.stage.H - 46 && s.x > 16 && s.x + s.w < this.stage.W - 16;
    });
    const pick = fresh[Math.floor(hashInt(slot * 97 + 7) * fresh.length)];
    if (pick) world.cheer(pick, 'hint', 'common');
  }

  /** Copy a prop's pixels off the frame for its snapshot (see the catch-toast pass in drawOverlays). */
  private snap(hit: { entryId: string; x: number; y: number; w: number; h: number }, now: number) {
    const x = Math.max(0, Math.round(hit.x));
    const y = Math.max(0, Math.round(hit.y));
    const w = Math.max(1, Math.min(this.stage.W - x, Math.round(hit.w)));
    const h = Math.max(1, Math.min(this.stage.H - y, Math.round(hit.h)));
    const img = document.createElement('canvas');
    img.width = w;
    img.height = h;
    get2d(img).drawImage(this.stage.canvas, x, y, w, h, 0, 0, w, h);
    this.snaps = [...this.snaps.slice(-3), { entryId: hit.entryId, x, y, w, h, img, at: now }];
  }

  /**
   * Card Catalog in-world overlay (drawn post-quantization so rarity pills and hints stay crisp even in 1-bit Ring −3):
   * - What the pointer is on: the room's own marks (`roomMarks`), or under reduced motion a still reticle and pill.
   * - Short floating catch toasts after clicking a character.
   */
  draw(ctx: CanvasRenderingContext2D, now: number, reduced: boolean) {
    const { W, H } = this.stage;

    const drawPill = (cx: number, y: number, text: string, borderCol: string, textCol: string, ground = 'rgba(12, 10, 18, 0.94)') => {
      ctx.font = FONT;
      const tw = Math.ceil(ctx.measureText(text).width);
      const pw = tw + 8;
      const ph = 11;
      const px = Math.max(4, Math.min(W - pw - 4, Math.round(cx - pw / 2)));
      const py = Math.max(4, Math.min(H - ph - 4, Math.round(y)));
      ctx.fillStyle = ground;
      ctx.fillRect(px, py, pw, ph);
      ctx.fillStyle = borderCol;
      ctx.fillRect(px, py, pw, 1);
      ctx.fillRect(px, py + ph - 1, pw, 1);
      ctx.fillRect(px, py, 1, ph);
      ctx.fillRect(px + pw - 1, py, 1, ph);
      ctx.fillStyle = textCol;
      ctx.fillText(text, px + 4, py + 8);
    };
    /** A pill whose outline and every letter take their own colour from `color(i)` (the outline is i = 99). */
    const drawFlashPill = (cx: number, y: number, label: string, color: (i: number) => string) => {
      drawPill(cx, y, label, color(99), 'rgba(0,0,0,0)');
      ctx.font = FONT;
      const pw = Math.ceil(ctx.measureText(label).width) + 8;
      const px = Math.max(4, Math.min(W - pw - 4, Math.round(cx - pw / 2)));
      const py = Math.max(4, Math.min(H - 11 - 4, Math.round(y)));
      let x = px + 4;
      [...label].forEach((ch, i) => {
        ctx.fillStyle = color(i);
        ctx.fillText(ch, x, py + 8);
        x += ctx.measureText(ch).width;
      });
    };

    const hit = this.hover ? this.specimenAt(this.hover) : undefined;
    if (this.stage.world && !reduced) this.roomMarks(hit, now, drawPill);
    else if (hit) {
      const entry = catalogEntryById(hit.entryId);
      if (entry) {
        const found = catalogStore.isFound(entry.id);
        const hasLayer = catalogStore.hasLayer(entry.id, hit.layer);
        // Crisp 3px pixel corner brackets around the hovered specimen
        const bx = Math.round(hit.x) - 2;
        const by = Math.round(hit.y) - 2;
        const bw = Math.round(hit.w) + 4;
        const bh = Math.round(hit.h) + 4;
        const flash = unseenColors(hit.layer, now);
        ctx.fillStyle = hasLayer ? SEEN_GRAY_EDGE : flash(99);
        ctx.fillRect(bx, by, 4, 1);
        ctx.fillRect(bx, by, 1, 4);
        ctx.fillRect(bx + bw - 4, by, 4, 1);
        ctx.fillRect(bx + bw - 1, by, 1, 4);
        ctx.fillRect(bx, by + bh - 1, 4, 1);
        ctx.fillRect(bx, by + bh - 4, 1, 4);
        ctx.fillRect(bx + bw - 4, by + bh - 1, 4, 1);
        ctx.fillRect(bx + bw - 1, by + bh - 4, 1, 4);

        // Seen here: its name in a quiet gray (hidden while its "Already seen" is up, so they never stack). Not seen
        // here: "???" (or, for an entry found in another layer, its name) flashing in the layer's own colours, letter by
        // letter; no rarity, no "click". The measured rate lives in the Card Catalog (docs/card-catalog.md).
        const pillY = by > 18 ? by - 13 : by + bh + 3;
        const key = `${entry.id}|${hit.layer}`;
        if (hasLayer) {
          if (!this.toasts.some((t) => t.key === key)) drawPill(bx + bw / 2, pillY, entry.name, SEEN_GRAY_EDGE, SEEN_GRAY_TEXT);
        } else drawFlashPill(bx + bw / 2, pillY, found ? entry.name : '???', flash);
      }
    }

    // Snapshots of first sightings: a white flash inside closing shutter brackets, then the photo (white frame, dark
    // edge) lifts off toward the top-left Card Catalog book, shrinking as it lands. Reduced motion: brief photo fade.
    const snapDur = reduced ? 480 : SNAP_MS;
    const target = this.stage.snapTarget() ?? { x: 10, y: 10 };
    for (let i = this.snaps.length - 1; i >= 0; i--) {
      const s = this.snaps[i]!;
      const age = now - s.at;
      if (age > snapDur) {
        this.snaps.splice(i, 1);
        this.stage.snapLanded(s.entryId);
        continue;
      }
      ctx.save();
      if (!reduced && age < 160) {
        const k = age / 160;
        ctx.globalAlpha = 1 - k;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(s.x, s.y, s.w, s.h);
        ctx.globalAlpha = 1;
        const inset = Math.round(k * Math.min(s.w, s.h) * 0.3);
        ctx.fillStyle = '#ffffff';
        for (const [cx, cy, dx, dy] of [[s.x + inset, s.y + inset, 1, 1], [s.x + s.w - inset, s.y + inset, -1, 1], [s.x + inset, s.y + s.h - inset, 1, -1], [s.x + s.w - inset, s.y + s.h - inset, -1, -1]] as const) {
          ctx.fillRect(dx > 0 ? cx : cx - 5, dy > 0 ? cy : cy - 1, 5, 1);
          ctx.fillRect(dx > 0 ? cx : cx - 1, dy > 0 ? cy : cy - 5, 1, 5);
        }
      } else {
        const t = reduced ? 0 : Math.min(1, (age - 160) / (SNAP_MS - 160));
        const e = t * t;
        const scale = 1 - 0.7 * e;
        const w = Math.max(2, Math.round(s.w * scale));
        const h = Math.max(2, Math.round(s.h * scale));
        const destX = target.x - w / 2;
        const destY = target.y - h / 2;
        const x = Math.round(s.x + (destX - s.x) * e);
        const y = Math.round(s.y - 6 + (destY - (s.y - 6)) * e);
        ctx.globalAlpha = reduced ? Math.max(0, 1 - age / snapDur) : t > 0.8 ? (1 - t) / 0.2 : 1;
        ctx.fillStyle = '#0c0a12';
        ctx.fillRect(x - 3, y - 3, w + 6, h + 8);
        ctx.fillStyle = '#f4f1e8';
        ctx.fillRect(x - 2, y - 2, w + 4, h + 6);
        ctx.drawImage(s.img, 0, 0, s.img.width, s.img.height, x, y, w, h);
      }
      ctx.restore();
    }

    // Floating catch toasts
    for (let i = this.toasts.length - 1; i >= 0; i--) {
      const toast = this.toasts[i]!;
      const age = now - toast.at;
      if (age > 1600) {
        this.toasts.splice(i, 1);
        continue;
      }
      const lift = reduced ? 0 : Math.round((age / 1600) * 14);
      // "Already seen" shakes side to side for its first 360 ms, in whole scene pixels, settling.
      const wobble = toast.repeat && !reduced && age < 360 ? Math.round(Math.sin(age / 28) * 3 * (1 - age / 360)) : 0;
      ctx.save();
      ctx.globalAlpha = age > 1100 ? Math.max(0, 1 - (age - 1100) / 500) : 1;
      drawPill(toast.x + wobble, toast.y - lift, toast.text, toast.color, toast.repeat ? ALREADY_SEEN_RED : '#ffffff');
      ctx.restore();
    }
  }
}
