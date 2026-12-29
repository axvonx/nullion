import { sound } from '#src/audio/sound';
import { unreachable } from '#src/core/enforce';
import type { LayerId } from '#src/core/layers';
import type { TierId } from '#src/core/tiers';
import { LAYER_ART } from '#src/layers/index';
import { look } from '#src/looks';
import { hashInt } from '#src/math/hash';
import { AMBER, CORAL, TIER_INK } from '#src/palette';
import { SPRITES, drawSprite, type Sprite } from '#src/pixel/sprites';
import { FONT } from './art-common';
import { MARK_RX, MARK_RY, cursorNudge, markCenter, type CursorForm } from './cursor-geom';
import { snapColor } from './palettes';
import { REACTION_MS, WOMM, type ReactionFrame } from './reaction-fx';

export const FORM_STYLE: Record<CursorForm, { fill: string; outline: string; alpha: number; blink: boolean }> = {
  arrow: { fill: '#ffffff', outline: '#000000', alpha: 1, blink: false },
  ibeam: { fill: '#ffffff', outline: '#ffffff', alpha: 1, blink: false },
  block: { fill: '#e8e4d8', outline: '#000000', alpha: 1, blink: true },
  underscore: { fill: '#ffffff', outline: '#000000', alpha: 1, blink: true },
  bioscell: { fill: '#ffffff', outline: '#0000aa', alpha: 1, blink: true },
  bit: { fill: '#ffffff', outline: '#000000', alpha: 1, blink: false },
};

/** The cursor form shown in a layer (the look can pin one form everywhere). */
export function formFor(layerId: LayerId): CursorForm {
  const override = look('cursor');
  return override === 'evolving' ? LAYER_ART[layerId].cursor : override;
}

/** Bit value at art time t: re-rolled every 150 ms, so it holds for a varying 150–600 ms between flips. */
function bitAt(t: number): 0 | 1 {
  return hashInt(Math.floor(t / 0.15) * 7 + 3) > 0.5 ? 1 : 0;
}

function invert(hex: string): string {
  const n = parseInt(hex.slice(1), 16) ^ 0xffffff;
  return `#${n.toString(16).padStart(6, '0')}`;
}

/** Where and when the cursor is drawn, in scene px. */
export interface CursorFrame {
  now: number;
  dt: number;
  /** The world's clock, which stands still while `frozen`. */
  artTime: number;
  frozen: boolean;
  reduced: boolean;
  W: number;
  layerId: LayerId;
  /** The row it rests on. */
  y: number;
  /** How far it is below that while the camera catches up. */
  lead: number;
  /** How far the whole view is slid down. */
  shift: number;
  /** The way into this layer had a recording of its own, so changing form makes no sound. */
  heard: boolean;
}

/** The tier the cursor is acting out: `el` ms into it, `look` from its timeline, `revealed` how far the reveal is up over it (0 to 1). */
export interface CursorReaction {
  active: TierId | undefined;
  el: number;
  look: ReactionFrame['cursor'];
  revealed: number;
}

/** The player's cursor: its shape, sway and lean, its brackets, the bubbles it sheds and the frames that pop off it. */
export class CursorPaint {
  private trail: { x: number; y: number }[] = [];
  private swayAmp = 0;
  private swayPhase = 0;
  private bubbles: { x: number; y: number; age: number }[] = [];
  private pops: { text: string; tier: TierId; start: number }[] = [];
  /** Its lean toward the real mouse (eased; see cursorNudge). */
  private nudge = { x: 0, y: 0 };
  /** Its brackets as last drawn. */
  mark: { cx: number; cy: number; rx: number; ry: number } | undefined;
  /** The form it last had, and when it last changed into another (crossing into a layer flashes it). */
  private lastForm: CursorForm | undefined;
  private morphStart = -Infinity;
  /** Brief vertical landing thud after a big dive (>= 5 frames). */
  private thud = { at: -Infinity, by: 0 };
  /** Rejected-guess fault flash + nudge. */
  private rejectStart = -Infinity;
  /** Watchdog low-time state: tightens the brackets and shifts them to fault-red. */
  lowTime = false;

  /** What it looks like now; undefined until it was drawn once. */
  shape(artTime: number, reduced: boolean): { form: CursorForm; morphStart: number; bit: 0 | 1 } | undefined {
    if (this.lastForm === undefined) return undefined;
    return { form: this.lastForm, morphStart: this.morphStart, bit: reduced ? 1 : bitAt(artTime) };
  }

  /** Another stack, or the top again: the next form is its first, no change of form. */
  forgetForm() {
    this.lastForm = undefined;
  }
  reject() {
    this.rejectStart = performance.now();
  }
  /** At rest: nothing is floating or shaking any more. */
  settle() {
    this.pops = [];
    this.thud.at = -Infinity;
    this.mark = undefined;
  }
  /** It landed `frames` further down. */
  landed(frames: number, now: number) {
    if (frames >= 5) this.thud = { at: now, by: frames >= 10 ? 3 : 2 };
  }
  pop(label: { text: string; tier: TierId }, now: number) {
    this.pops.push({ ...label, start: now });
  }
  /** Something rocks it: at least this much. */
  rock(amp: number) {
    this.swayAmp = Math.max(this.swayAmp, amp);
  }
  /** The title's plunge: a sway and a few rising bubbles. */
  dip(W: number, y: number) {
    this.swayAmp = 0.9;
    const cx = Math.round(W / 2);
    for (let i = 0; i < 5; i++) {
      this.bubbles.push({ x: cx + Math.round((hashInt(i * 17 + 3) - 0.5) * 14), y: y + Math.round(hashInt(i * 23 + 7) * 10), age: i * 0.08 });
    }
  }

  /** Its sway and lean, a frame on. `speed`: how fast it sinks; `pointer`: the real mouse. */
  step({ dt, frozen, reduced, W, y }: CursorFrame, speed: number, pointer: { x: number; y: number } | undefined) {
    const want = reduced || frozen ? 0 : Math.min(1, speed / 2);
    // Rises quickly, decays slowly, so arriving leaves a couple of fading swings; locks dead still while frozen.
    if (!frozen) {
      this.swayAmp += (want - this.swayAmp) * (1 - Math.exp(-dt * (want > this.swayAmp ? 5 : 1.1)));
      this.swayPhase += dt * 3.1;
    }
    if (reduced) this.swayAmp = 0;
    // Lean toward the real mouse: none under reduced motion, held still while time is frozen, eased so it drifts.
    const lean = reduced || !pointer ? { x: 0, y: 0 } : cursorNudge(pointer.x - W / 2, pointer.y - y, W / 2);
    if (reduced) this.nudge = { x: 0, y: 0 };
    else if (!frozen) {
      const e = 1 - Math.exp(-dt * 4);
      this.nudge = { x: this.nudge.x + (lean.x - this.nudge.x) * e, y: this.nudge.y + (lean.y - this.nudge.y) * e };
    }
  }

  /** The cursor itself, acting out its reaction. `coarse`: the picture under it is down to its layer's palette. */
  draw(ctx: CanvasRenderingContext2D, f: CursorFrame, r: CursorReaction, coarse: boolean) {
    const { now, layerId, reduced } = f;
    const form = formFor(layerId);
    if (form !== this.lastForm) {
      if (this.lastForm !== undefined) {
        if (!reduced) this.morphStart = now;
        if (!f.heard) sound.answer.morph(layerId);
      }
      this.lastForm = form;
    }
    const style = FORM_STYLE[form];
    // The bit is a 0/1 glyph that can't hold its value. It flickers on art time, so Ring −2's frozen time holds it too.
    let bit = reduced ? 1 : bitAt(f.artTime);
    const bitGlyph = form === 'bit';
    let spr: Sprite = bitGlyph ? (bit ? SPRITES.bit1 : SPRITES.bit0) : SPRITES[form];
    let fill = style.fill;
    let outline = style.outline;
    let alpha = style.alpha;
    let x = Math.round(f.W / 2 + this.swayAmp * 6 * Math.sin(this.swayPhase) + this.nudge.x);
    let y = Math.round(f.y + f.shift + f.lead + this.swayAmp * 2 * Math.sin(this.swayPhase * 2) + this.nudge.y);
    // Landing impact thud after a big dive (>= 5 frames).
    if (!reduced && now - this.thud.at < 180) {
      const tp = (now - this.thud.at) / 180;
      y += Math.round(Math.sin(tp * Math.PI) * this.thud.by * (1 - tp * 0.4));
    }
    // Rejected-guess feedback: brief fault-red flash + quick horizontal nudge in sync with the console shake.
    if (now - this.rejectStart < 220) {
      const rp = (now - this.rejectStart) / 220;
      if (!reduced) x += Math.round(Math.sin(rp * Math.PI * 5) * 3 * (1 - rp));
      fill = CORAL;
    }
    let visible = !(style.blink && !reduced && Math.floor((f.artTime * 1000) / 530) % 2 === 1);

    this.trail.push({ x, y });
    if (this.trail.length > 40) this.trail.shift();

    const { active, el } = r;
    // Past its first play-through and held by the reveal: loop calmly.
    const looping = active !== undefined && el > REACTION_MS[active];

    switch (active) {
      case 'off-by-one':
        // Lands one cell off, then snaps back. Held, it keeps stepping between its true spot and one cell off.
        // A steady two-step: one cell off, back to its true spot, one cell off… (one cell off and still, when reduced).
        x += reduced || Math.floor(el / 300) % 2 === 0 ? -8 : 0;
        visible = true;
        break;
      case 'npe':
        // Dereferenced null: jumps to (0,0) for a moment.
        if (el < 260) {
          x = 4;
          y = 4;
          ctx.fillStyle = CORAL;
          ctx.fillText('0x0', 12, 12);
        }
        visible = true;
        break;
      case 'leak':
        // Leaves copies of itself behind, the frozen-app cursor smear. It fades out as the reveal comes up (the
        // reveal's own drips tell the leak there; the copies would clutter the dark core between name and details).
        {
          const smear = 1 - r.revealed;
          for (let k = 0; k < 8 && smear > 0; k++) {
            const p = this.trail[Math.max(0, this.trail.length - 1 - k * 4)]!;
            // The smear trails off to the side (not upward, where the reveal puts the tier's name).
            drawSprite(ctx, spr, p.x - (k + 1) * 6, p.y + (k % 2), fill, outline, alpha * smear * (0.8 - k * 0.08));
          }
        }
        visible = true;
        break;
      case 'race': {
        // Two cursors fight over the same spot.
        const spread = looping
          ? reduced
            ? 4
            : 6 * Math.abs(Math.sin(el / 140))
          : (1 - el / REACTION_MS.race) * 14 * (reduced ? 0.5 : Math.abs(Math.sin(el / 40)));
        drawSprite(ctx, spr, x - spread, y, fill, outline, alpha);
        x += spread;
        visible = true;
        break;
      }
      case 'heisenbug':
        // Only half there: it fades slowly in and out (never a blink, for flash safety).
        alpha *= reduced ? 0.45 : 0.3 + 0.4 * (Math.sin(el / 380) * 0.5 + 0.5);
        visible = true;
        break;
      case 'womm':
        // The fake-out: for a moment it flips like a Bit Flip…
        if (r.look === 'flipped') {
          [fill, outline] = [invert(fill), invert(outline)];
          if (bitGlyph) {
            bit = bit ? 0 : 1;
            spr = bit ? SPRITES.bit1 : SPRITES.bit0;
          }
          visible = true;
          break;
        }
        // …then the comic letdown: it turns into the hourglass, thinks about it ("..."), and droops.
        const hel = el - WOMM.hourglass;
        spr = SPRITES.hourglass;
        fill = '#ffcf5a';
        outline = '#1b1b1b';
        alpha = 1;
        visible = true;
        if (hel > 500) {
          ctx.fillStyle = '#ffffff';
          ctx.font = FONT;
          ctx.fillText('.'.repeat(Math.min(3, 1 + Math.floor((hel - 500) / 250))), x + 9, y + 4);
        }
        if (hel > 600) y += 2;
        if (!reduced && Math.floor(hel / (hel > 1000 ? 600 : 220)) % 2 === 1) {
          // Spin by flipping vertically.
          this.drawMark(ctx, f, spr, x, y);
          ctx.save();
          ctx.translate(0, 2 * y);
          ctx.scale(1, -1);
          drawSprite(ctx, spr, x, y, fill, outline, alpha);
          ctx.restore();
          return;
        }
        break;
      case 'bitflip':
        // A hard flip: the glyph shows the other value, inverted, for the whole reaction.
        [fill, outline] = [invert(fill), invert(outline)];
        if (bitGlyph) {
          bit = bit ? 0 : 1;
          spr = bit ? SPRITES.bit1 : SPRITES.bit0;
        }
        visible = true;
        break;
      case undefined:
        break;
      default:
        unreachable(active, 'scene: a reaction');
    }

    // A blinking cursor's mark stays put while the glyph blinks, so it never vanishes into the art.
    this.drawMark(ctx, f, spr, x, y);
    if (visible) {
      if (coarse && look('palette') === 'per-layer') {
        const pal = LAYER_ART[layerId].palette;
        fill = snapColor(fill, pal);
        outline = snapColor(outline, pal);
      }
      drawSprite(ctx, spr, x, y, fill, outline, alpha);
    }
  }

  /**
   * The player's mark: a dark backing and four amber corner brackets with a black edge, snapped to the layer's
   * palette so they read on every layer, including 1-bit Ring −3. Tightens & turns fault-red on low time, and
   * flashes outward with pixel sparkles when the cursor morphs at a layer boundary.
   */
  private drawMark(ctx: CanvasRenderingContext2D, { now, layerId, reduced, artTime }: CursorFrame, spr: Sprite, x: number, y: number) {
    // Every cursor form shares one box: centred on the glyph, except a short glyph (the underscore) sits at the
    // bottom of the box, the way it sits at the bottom of a text cell.
    const { cx, cy } = markCenter(spr, x, y);
    const breathe = reduced ? 0 : Math.round((Math.sin((artTime * 1000) / 420) + 1) / 2);
    const morphRel = now - this.morphStart;
    const morphing = !reduced && morphRel >= 0 && morphRel < 240;
    const morphBump = morphing ? Math.round(Math.sin((morphRel / 240) * Math.PI) * 2) : 0;
    const tighten = this.lowTime ? -1 : 0;
    const rx = MARK_RX + breathe + morphBump + tighten;
    const ry = MARK_RY + breathe + morphBump + tighten;
    this.mark = { cx, cy, rx, ry };
    // Crisp blocked-out dark backing matching the square corner brackets (no round radial halo).
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(cx - rx - 2, cy - ry - 2, (rx + 2) * 2, (ry + 2) * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.72)';
    ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
    // Amber normally, fault-red on low time, bright white flash during cursor morph.
    const pal = LAYER_ART[layerId].palette;
    const perLayer = look('palette') === 'per-layer';
    const baseHex = morphing ? '#ffffff' : this.lowTime ? CORAL : AMBER;
    const accent = !perLayer
      ? baseHex
      : pal === 'green' || pal === 'ice' || pal === 'sodium' || pal === 'teal' || pal === 'sepia' || pal === 'gray' || pal === 'onebit'
        ? snapColor('#ffffff', pal)
        : snapColor(baseHex, pal);
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
      const bx = cx + sx * rx;
      const by = cy + sy * ry;
      // Black edge first, then a 2px bracket on top: arms run inward from the corner.
      const ax = sx > 0 ? bx - 4 : bx;
      const ay = sy > 0 ? by - 4 : by;
      const hx = sx > 0 ? bx - 1 : bx;
      const hy = sy > 0 ? by - 1 : by;
      ctx.fillStyle = '#000';
      ctx.fillRect(ax - 1, hy - 1, 7, 4);
      ctx.fillRect(hx - 1, ay - 1, 4, 7);
      ctx.fillStyle = accent;
      ctx.fillRect(ax, hy, 5, 2);
      ctx.fillRect(hx, ay, 2, 5);
    }
    // Cursor morph pixel sparkles radiating from the bracket box.
    if (morphing) {
      const mp = morphRel / 240;
      const reach = Math.round(4 + mp * 8);
      ctx.fillStyle = accent;
      for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2 + 0.35;
        const px = Math.round(cx + Math.cos(ang) * (rx + reach * 0.6));
        const py = Math.round(cy + Math.sin(ang) * (ry + reach * 0.6));
        ctx.fillRect(px, py, 1, 1);
      }
    }
  }

  /** Bubbles shed while sinking: they rise past the cursor and fade. None under reduced motion. */
  drawBubbles(ctx: CanvasRenderingContext2D, f: CursorFrame, speed: number) {
    const { reduced, layerId } = f, dt = f.frozen ? 0 : f.dt;
    if (reduced) {
      this.bubbles.length = 0;
      return;
    }
    const cx = f.W / 2 + this.swayAmp * 6 * Math.sin(this.swayPhase) + this.nudge.x;
    if (speed > 0.25 && this.bubbles.length < 24 && Math.random() < dt * (4 + speed * 2)) {
      this.bubbles.push({ x: cx + (Math.random() - 0.5) * 10, y: f.y + f.lead + 4, age: 0 });
    }
    const ink = look('palette') === 'per-layer' ? snapColor('#ffffff', LAYER_ART[layerId].palette) : '#ffffff';
    ctx.fillStyle = ink;
    // Bubbles rise relative to the world, and the world is scrolling up past the cursor: they stream upward.
    const rise = 14 + speed * 10;
    this.bubbles = this.bubbles.filter((b) => (b.age += dt) < 1.6);
    for (const b of this.bubbles) {
      b.y -= rise * dt;
      b.x += Math.sin(b.age * 6 + b.y) * dt * 6;
      const bx = Math.round(b.x);
      const by = Math.round(b.y);
      if (b.age < 0.8) {
        ctx.fillRect(bx - 1, by, 1, 1);
        ctx.fillRect(bx + 1, by, 1, 1);
        ctx.fillRect(bx, by - 1, 1, 1);
        ctx.fillRect(bx, by + 1, 1, 1);
      } else ctx.fillRect(bx, by, 1, 1);
    }
  }

  /** "+N frames" and replay labels: pop off the cursor, float up and fade (only fade under reduced motion). */
  drawPops(ctx: CanvasRenderingContext2D, { now, layerId, reduced, W, y: restY, lead }: CursorFrame) {
    if (!this.pops.length) return;
    const perLayer = look('palette') === 'per-layer';
    ctx.font = FONT;
    this.pops = this.pops.filter((p) => now - p.start < 1300);
    this.pops.forEach((p, i) => {
      const a = (now - p.start) / 1300;
      const tw = Math.ceil(ctx.measureText(p.text).width);
      const x = Math.round(W / 2 - tw / 2);
      const y = Math.round(restY + lead - 14 - i * 9 - (reduced ? 0 : a * 26));
      ctx.globalAlpha = a < 0.7 ? 1 : 1 - (a - 0.7) / 0.3;
      ctx.fillStyle = '#000';
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1]] as const) ctx.fillText(p.text, x + dx, y + dy);
      ctx.fillStyle = perLayer ? snapColor(TIER_INK[p.tier], LAYER_ART[layerId].palette) : TIER_INK[p.tier];
      ctx.fillText(p.text, x, y);
    });
    ctx.globalAlpha = 1;
  }
}
