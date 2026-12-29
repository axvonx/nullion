import type { LayerId, StackMode } from '#src/core/layers';
import type { Rarity } from '#src/game/catalog';
import type { Box } from '#src/math/box';
import type { HoleSpot, HoleWake } from './black-hole';
import type { RoomReaction } from './reaction-fx';

/** Somebody or something of a backdrop's, in scene pixels: `key` names it in its room (src/render/world/cast.json). */
export interface BackdropHit {
  key: string;
  /** Which one it is, of a species with several out. */
  nth?: number;
  layer: LayerId;
  x: number;
  y: number;
  w: number;
  h: number;
}

/** A first sighting, a known thing new to this layer, one logged here before, and the now-and-then hint at one that isn't. */
export type Cheer = 'found' | 'new-layer' | 'again' | 'hint';
/** One change of rooms in a dive: when it begins, is half over (the next layer is entered) and ends, in ms from the dive's start. */
export interface PassageCrossing {
  readonly into: LayerId;
  /** The way down made for that room; undefined for the usual fall. */
  readonly id: string | undefined;
  readonly begins: number;
  readonly mid: number;
  readonly ends: number;
}
/** A dive as the backdrop's camera takes it, worked out before it starts: the one clock of the cursor, the room, the landing and the reveal. */
export interface Passage {
  /** How long it takes. */
  readonly ms: number;
  /** The depth it ends at: short of the one asked for where the dive must wait for a room. */
  readonly to: number;
  /** Every change of rooms on the way, in order. */
  readonly crossings: readonly PassageCrossing[];
  /** The depth the camera is at, `p` of the way through (0 to 1): a layer's first frame once its room is the one in view. */
  depth(p: number): number;
}

/** Draws the whole world: the 3D rooms of the daily and Endless (src/render/world/). */
export interface Backdrop {
  /** It is playing an entrance of its own. */
  readonly entering: boolean;
  /** At rest, with a picture of where it stands (not one from the way there). */
  readonly arrived: boolean;
  /** Work out a dive to a depth, `least` ms long or longer unless a way down sets its length. */
  plan(to: number, least: number): Passage;
  /** The same for a dive that can wait: only as far as every room on the way stands, or nothing if not even the next one does. */
  plan(to: number, least: number, patient: boolean): Passage | undefined;
  /** Where its props and critters stand in the picture, in scene pixels: what a tier reaction acts on. */
  things(): readonly Box[];
  /** What is at a point of the canvas, if anything. */
  hit(sx: number, sy: number): BackdropHit | undefined;
  /** Everybody and everything in view. */
  seen(): readonly BackdropHit[];
  /** What the pointer is on, marked in the room itself: brackets round it, or a sheen over it while it isn't logged here. */
  point(at: BackdropHit | undefined, logged: boolean): void;
  /** A moment of one of its things, played in the room itself; `done` once it is over (or another took its place). */
  cheer(at: BackdropHit, what: Cheer, rarity: Rarity, done?: () => void): void;
  /** Such a moment is playing. */
  readonly cheering: boolean;
  /** Whether the room in view acts this reaction out itself, so the flat version stays off. */
  acts(what: RoomReaction | undefined): boolean;
  /** Where the black hole of the room in view is, in scene pixels; undefined where there is none. */
  hole(): HoleSpot | undefined;
  /** How far the camera has sunk into the current room (0 at top, 1 at floor; eases back to 0 across a crossing). */
  sink?(): number;
  /** Endless's finale has the room's hole (undefined: no longer). */
  wake(w: HoleWake | undefined): void;
  /** How its rooms are doing, in a line, for the debug build. */
  readonly health?: string;
  /** Called with what each picture of its took, for one that says so (debug: the pace meter). */
  onPicture?: ((way: boolean, spent: { draw: number; chip: number; back: number }) => void) | undefined;
  /** Stand where the cursor is, at once. */
  park(): void;
  /** No long steps now, whatever the world itself thinks of the moment (the intro is playing over it). */
  held: boolean;
  /** A frame in which it is covered and not drawn: it may still get its rooms ready. */
  unseen(heard?: boolean): void;
  /** Paint the world for this frame over the whole canvas. False: it is another stack's world, so there is nothing to show yet. `busy`: a reaction or a dive is playing, so a long step would show. `waiting`: a dive stands still until the next room is there. `shift`: the view slid down by so many pixels (setViewShift). */
  draw(ctx: CanvasRenderingContext2D, f: { W: number; H: number; depth: number; dt: number; frozen: boolean; reduced: boolean; mode: StackMode; react?: RoomReaction | undefined; dive?: { way: Passage; p: number } | undefined; busy?: boolean; waiting?: boolean; covered?: boolean; shift?: number }): boolean;
}
