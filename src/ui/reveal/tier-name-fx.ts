import type { NameBeat } from '#src/audio/answer-sounds';
import type { TierId } from '#src/core/tiers';
import './tier-name-fx.css';
import { CORAL, CYAN, VIOLET, YELLOW } from '#src/palette';

/**
 * The reveal's tier name acts out its bug, like its rarity icon (the achievements design session, 2026-12-03):
 * Off-by-one lands one cell too far right, Works on my machine puffs up under a sheen then sags grey, Null pointer
 * dereferences its letters to 0 and SIGSEGV stamps in, Memory leak drips into a spreading puddle, Race condition
 * splits into two copies that jitter out of step, Heisenbug's ghosts drift, and Bit Flip flies in like a comet and
 * inverts. Each effect runs once and settles into a still pose that keeps a trace of it, which then idles with a
 * light loop of the same bug (a sheen passing, a letter dereferencing to 0 and back, a drip, a twitch; owner,
 * 2026-12-06: a frozen mid-sweep sheen read as an artifact). Under reduced motion the still pose is all there is,
 * and it never parks an effect mid-motion.
 *
 * The name's text never changes (screen readers, tests and the reveal layout read it): letters are wrapped in
 * spans with plain spaces between them, extra copies come from `data-text` pseudo-elements, and everything thrown
 * around (chips, drops, SIGSEGV) lives in `layer`, an aria-hidden overlay.
 *
 * The run calls `beat` at each moment that makes a sound (the reveal's foley, `sound.answer.nameBeat`; SFX lab round 8,
 * owner 2026-12-06), from the same timers as the picture. The still pose and its idle loop are silent.
 */

/** Plays one beat of the run's foley: `i` of `n` places it in a run of beats (a letter, a checkmark, a drop). */
export type Beat = (b: NameBeat) => void;

/** The idle loop's clock: `fn` runs every `ms` until the name is cancelled or replayed. */
interface Idle {
  every(fn: () => void, ms: number): void;
}

interface Fx {
  /** How long the run takes before it settles. */
  dur: number;
  /** The settled pose; with `idle` (not under reduced motion) it also starts its light loop. */
  still(name: HTMLElement, layer: HTMLElement, idle?: Idle): void;
  run(name: HTMLElement, layer: HTMLElement, later: (fn: () => void, ms: number) => void, beat: Beat): void;
}

/**
 * Wrap each letter in a span, and each word's letters in an unbreakable span: a line may break only between words,
 * as the reveal layout assumes (letter boxes alone would let "EXCEPTION" break anywhere). Spaces stay text so the
 * name's textContent is unchanged.
 */
function letters(name: HTMLElement): HTMLSpanElement[] {
  const text = name.textContent ?? '';
  name.replaceChildren();
  const out: HTMLSpanElement[] = [];
  text.split(' ').forEach((word, i) => {
    if (i > 0) name.append(' ');
    if (!word) return;
    const w = document.createElement('span');
    w.className = 'nf-w';
    for (const ch of word) {
      const s = document.createElement('span');
      s.className = 'nf-l';
      s.textContent = ch;
      w.append(s);
      out.push(s);
    }
    name.append(w);
  });
  return out;
}

/** `el`'s box relative to `layer`. */
function at(el: Element, layer: Element) {
  const a = el.getBoundingClientRect();
  const h = layer.getBoundingClientRect();
  return { x: a.left - h.left, y: a.top - h.top, w: a.width, h: a.height };
}

function shake(el: HTMLElement, amp: number, dur: number) {
  el.animate(
    [0, 1, 2, 3, 4, 5].map((i) => ({ translate: `${(i % 2 ? 1 : -1) * amp}px ${((i % 3) - 1) * (amp / 2)}px` })).concat([{ translate: '0 0' }]),
    { duration: dur, easing: 'steps(7)' },
  );
}

/** A thrown particle: a square, or a glyph when `text` is given. */
function chip(layer: HTMLElement, x: number, y: number, o: { color: string; text?: string; dx?: number; dy?: number; dur?: number; delay?: number; size?: number }) {
  const { color, text, dx = 0, dy = -20, dur = 700, delay = 0, size = 4 } = o;
  const c = document.createElement('i');
  c.className = text ? 'nf-chip nf-chip-t' : 'nf-chip';
  c.style.left = `${x}px`;
  c.style.top = `${y}px`;
  c.style.color = color;
  if (text) c.textContent = text;
  else {
    c.style.width = `${size}px`;
    c.style.height = `${size}px`;
    c.style.background = color;
  }
  layer.append(c);
  c.animate(
    [
      { transform: 'translate(0,0)', opacity: 1 },
      { transform: `translate(${dx * 0.6}px,${dy}px)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${dx}px,${dy * 0.2 + 30}px)`, opacity: 0 },
    ],
    { duration: dur, delay, easing: 'steps(8)', fill: 'both' },
  ).onfinish = () => c.remove();
}

const FAULT = CORAL;

/** The RAM stick's drop: an outlined teardrop with a highlight. */
const TEAR = ['..k..', '.kck.', '.kck.', 'klcck', 'klcck', 'kccck', '.kkk.'];
const TEAR_INK: Record<string, string> = { k: '#000', c: CYAN, l: '#c8f4f8' };
function tear(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 5;
  c.height = 7;
  c.className = 'nf-tear';
  const x = c.getContext('2d');
  if (x)
    TEAR.forEach((r, j) =>
      [...r].forEach((q, i) => {
        if (q === '.') return;
        x.fillStyle = TEAR_INK[q]!;
        x.fillRect(i, j, 1, 1);
      }),
    );
  return c;
}

function drip(layer: HTMLElement, s: Element) {
  const p = at(s, layer);
  const cx = Math.round(p.x + p.w / 2);
  const y = Math.round(p.y + p.h - 4);
  const neck = document.createElement('i');
  neck.className = 'nf-neck';
  neck.style.left = `${cx - 2}px`;
  neck.style.top = `${y}px`;
  const d = tear();
  d.style.left = `${cx - 8}px`;
  d.style.top = `${y + 3}px`;
  layer.append(neck, d);
  return { neck, d, y };
}

function puddle(layer: HTMLElement, name: HTMLElement, frac: number) {
  const r = at(name, layer);
  const pud = document.createElement('i');
  pud.className = 'nf-puddle';
  pud.style.left = `${r.x + r.w / 2}px`;
  pud.style.top = `${r.y + r.h + 30}px`;
  pud.style.width = `${r.w * frac}px`;
  // Under the drops that fall into it.
  layer.prepend(pud);
  return { pud, r, floor: r.y + r.h + 29 };
}

const FX: Record<TierId, Fx> = {
  'off-by-one': {
    dur: 1600,
    still(name) {
      name.classList.add('nf-ob');
      const sp = letters(name);
      sp.at(-1)?.classList.add('is-tipped');
    },
    run(name, layer, later, beat) {
      name.classList.add('nf-ob');
      const sp = letters(name);
      // Each letter's drop lands at 70% of its 320 ms.
      sp.forEach((_, i) => later(() => beat({ beat: 'cell', i, n: sp.length }), i * 60 + 224));
      sp.forEach((s, i) =>
        s.animate([{ transform: 'translateY(-40px)', opacity: 0 }, { transform: 'translateY(4px)', opacity: 1, offset: 0.7 }, { transform: 'none' }], {
          duration: 320,
          delay: i * 60,
          easing: 'steps(5)',
          fill: 'backwards',
        }),
      );
      later(() => {
        beat({ beat: 'tip', i: 0, n: 1 });
        shake(name, 3, 260);
        const last = sp.at(-1);
        if (!last) return;
        last.classList.add('is-tipped');
        last.animate([{ rotate: '0deg' }, { rotate: '22deg' }, { rotate: '4deg' }, { rotate: '14deg' }], { duration: 600, easing: 'steps(4)' });
        const p = at(last, layer);
        chip(layer, p.x + 4, p.y - 6, { color: FAULT, text: '+1', dy: -14, dx: 6, dur: 900 });
      }, sp.length * 60 + 320);
    },
  },
  womm: {
    dur: 2900,
    still(name) {
      name.classList.add('nf-womm', 'is-still');
    },
    run(name, layer, later, beat) {
      name.classList.add('nf-womm');
      // It greys from 66% of its 2900 ms.
      later(() => beat({ beat: 'sag', i: 0, n: 1 }), 1914);
      name.animate(
        [
          { transform: 'scale(.92)' },
          { transform: 'scale(1.1)', offset: 0.1 },
          { transform: 'scale(1.06)', offset: 0.66, filter: 'none' },
          { transform: 'translateY(5px) skewX(-5deg)', filter: 'grayscale(1) brightness(.65)' },
          { transform: 'none', filter: 'none' },
        ],
        { duration: 2900, easing: 'steps(18)' },
      );
      name.animate(
        [{ '--nf-sheen': '140%' }, { '--nf-sheen': '-40%', offset: 0.3 }, { '--nf-sheen': '140%', offset: 0.31 }, { '--nf-sheen': '-40%', offset: 0.62 }, { '--nf-sheen': '50%' }],
        { duration: 2800, easing: 'steps(24)' },
      );
      const r = at(name, layer);
      for (let i = 0; i < 5; i++) {
        const c = document.createElement('i');
        c.className = 'nf-check';
        c.style.left = `${r.x + ((i + 0.5) * r.w) / 5}px`;
        c.style.top = `${r.y - 10}px`;
        layer.append(c);
        // Each checkmark peaks at 40% of its 800 ms.
        later(() => beat({ beat: 'check', i, n: 5 }), 200 + i * 260 + 320);
        c.animate(
          [{ transform: 'translateY(6px) scale(.5)', opacity: 0 }, { transform: 'translateY(-6px) scale(1)', opacity: 1, offset: 0.4 }, { transform: 'translateY(-14px)', opacity: 0 }],
          { duration: 800, delay: 200 + i * 260, easing: 'steps(6)', fill: 'both' },
        ).onfinish = () => c.remove();
      }
    },
  },
  npe: {
    dur: 3300,
    still(name, _layer, idle) {
      const sp = letters(name);
      const isO = (s: HTMLSpanElement) => s.textContent?.toUpperCase() === 'O';
      for (const s of sp) if (isO(s)) s.classList.add('is-null');
      // Idle: one other letter at a time dereferences to 0 for a beat, then comes back; every third beat rests.
      const others = sp.filter((s) => !isO(s));
      let cur: HTMLSpanElement | undefined;
      let beat = 0;
      idle?.every(() => {
        cur?.classList.remove('is-null');
        cur = beat++ % 3 === 2 ? undefined : others[Math.floor(Math.random() * others.length)];
        cur?.classList.add('is-null');
      }, 650);
    },
    run(name, layer, later, beat) {
      const sp = letters(name);
      sp.forEach((s, i) =>
        later(() => {
          beat({ beat: 'deref', i, n: sp.length });
          s.classList.add('is-null');
          s.animate([{ transform: 'translateY(-6px) scale(1.3)' }, { transform: 'none' }], { duration: 160, easing: 'steps(3)' });
        }, 80 + i * 45),
      );
      const t1 = 120 + sp.length * 45 + 250;
      later(() => {
        sp.forEach((s, i) =>
          s.animate([{ transform: 'none' }, { transform: `translateY(90px) rotate(${(i % 2 ? 1 : -1) * 25}deg)`, opacity: 0 }], {
            duration: 520,
            delay: i * 20,
            easing: 'cubic-bezier(.5,0,1,.6)',
            fill: 'forwards',
          }),
        );
      }, t1);
      later(() => {
        beat({ beat: 'stamp', i: 0, n: 1 });
        const r = at(name, layer);
        const seg = document.createElement('div');
        seg.className = 'nf-seg';
        seg.textContent = 'SIGSEGV';
        seg.style.left = `${r.x + r.w / 2}px`;
        seg.style.top = `${r.y + r.h / 2}px`;
        layer.append(seg);
        seg.animate(
          [
            { opacity: 0, transform: 'translate(-50%,-50%) scale(2.2)' },
            { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: 0.12 },
            { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: 0.6 },
            { opacity: 0, transform: 'translate(-50%,120px) rotate(8deg)' },
          ],
          { duration: 1500, easing: 'steps(14)', fill: 'forwards' },
        ).onfinish = () => seg.remove();
        later(() => shake(name.parentElement ?? name, 5, 320), 180);
      }, t1 + 500);
      // The name drops back in, its letters still dereferenced.
      later(() => {
        sp.forEach((s) => {
          s.classList.toggle('is-null', s.textContent?.toUpperCase() === 'O');
          // A later animation wins over the fall's held end state.
          s.animate([{ transform: 'translateY(-60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'steps(5)', fill: 'forwards' });
        });
      }, t1 + 1900);
      // ...and they land near the end of that 300 ms drop.
      later(() => beat({ beat: 'drop-back', i: 0, n: 1 }), t1 + 1900 + 240);
    },
  },
  leak: {
    dur: 5600,
    still(name, layer, idle) {
      const sp = letters(name);
      requestAnimationFrame(() => {
        [1, 4, 8].forEach((i, k) => {
          const s = sp[i];
          if (!s) return;
          const { neck, d } = drip(layer, s);
          neck.style.height = `${4 + k * 2}px`;
          d.style.top = `${parseFloat(d.style.top) + k * 2}px`;
          // Idle: each drop swells and stretches toward the puddle, out of step with the others.
          if (idle) {
            const o = { duration: 2600, delay: k * 900, iterations: Infinity, easing: 'steps(6)' };
            d.animate([{ transform: 'none' }, { transform: 'translateY(3px) scaleY(1.2)', offset: 0.6 }, { transform: 'translateY(5px) scaleY(1.3)', offset: 0.8 }, { transform: 'none' }], o);
            neck.animate([{ transform: 'none' }, { transform: 'scaleY(1.5)', offset: 0.7 }, { transform: 'none' }], o);
          }
        });
        puddle(layer, name, 0.45);
      });
    },
    run(name, layer, later, beat) {
      const sp = letters(name);
      const { pud, r, floor } = puddle(layer, name, 0.45);
      pud.animate([{ width: `${r.w * 0.45}px` }, { width: `${r.w * 0.95}px` }], { duration: 5200, easing: 'steps(16)', fill: 'forwards' });
      for (let n = 1; n <= 18; n++)
        later(() => {
          const s = sp[(n * 7) % sp.length];
          if (!s) return;
          const { neck, d, y } = drip(layer, s);
          const fall = floor - (y + 4);
          neck.animate([{ height: '0px' }, { height: '6px', offset: 0.35 }, { height: '6px', offset: 0.5 }, { height: '0px' }], { duration: 700, easing: 'steps(6)', fill: 'forwards' }).onfinish = () => neck.remove();
          s.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(1.16) translateY(2px)', offset: 0.4 }, { transform: 'scaleY(1)' }], { duration: 500, easing: 'steps(3)' });
          d.animate(
            [
              { transform: 'translateY(0) scale(.3)' },
              { transform: 'translateY(2px) scale(1)', offset: 0.3 },
              { transform: 'translateY(3px) scaleY(1.2)', offset: 0.42 },
              { transform: `translateY(${fall * 0.35}px)`, offset: 0.6 },
              { transform: `translateY(${fall}px) scaleY(1.25)`, offset: 0.82 },
              { transform: `translateY(${fall + 2}px) scale(1.6,.35)`, opacity: 0 },
            ],
            { duration: 1100, easing: 'steps(11)', fill: 'forwards' },
          ).onfinish = () => d.remove();
          later(() => {
            beat({ beat: 'drip', i: n, n: 18 });
            const sx = parseFloat(d.style.left) + 7;
            chip(layer, sx - 6, floor - 3, { color: '#9feaf2', dx: -10, dy: -8, dur: 420, size: 3 });
            chip(layer, sx + 4, floor - 3, { color: '#9feaf2', dx: 10, dy: -8, dur: 420, size: 3 });
          }, 900);
        }, n * 280);
    },
  },
  race: {
    dur: 1500,
    still(name) {
      name.classList.add('nf-race', 'is-still');
    },
    run(name, layer, later, beat) {
      name.classList.add('nf-race');
      const xs = [0, 6, -4, 8, -6, 3, -8, 5, -3, 0];
      // One beat per step of the 1100 ms jitter.
      xs.forEach((_, i) => later(() => beat({ beat: 'jitter', i, n: xs.length }), i * 110));
      name.animate(
        xs.map((x, i) => ({ '--nf-ax': `${x}px`, '--nf-ay': `${((i % 3) - 1) * 3}px`, '--nf-bx': `${-xs[9 - i]!}px`, '--nf-bo': i % 2 ? '0.2' : '0.85' })),
        { duration: 1100, easing: 'steps(10)' },
      );
      later(() => {
        beat({ beat: 'clash', i: 0, n: 1 });
        const r = at(name, layer);
        shake(name, 3, 200);
        for (let i = 0; i < 6; i++)
          chip(layer, r.x + r.w / 2 + (i - 2.5) * 14, r.y + r.h / 2, { color: i % 2 ? '#ffffff' : VIOLET, dx: (i - 2.5) * 14, dy: -18 - (i % 3) * 6, dur: 650 });
      }, 1100);
    },
  },
  heisenbug: {
    dur: 2600,
    still(name) {
      name.classList.add('nf-heis', 'is-still');
    },
    run(name, _layer, later, beat) {
      name.classList.add('nf-heis');
      // The ghosts' CSS drift: two 1.3 s cycles of 6 steps (tier-name-fx.css), a beat per step.
      for (let i = 0; i < 12; i++) later(() => beat({ beat: 'ghost', i, n: 12 }), Math.round((i * 1300) / 6));
    },
  },
  bitflip: {
    dur: 1700,
    still(name, _layer, idle) {
      name.classList.add('nf-bf', 'is-still');
      const sp = letters(name);
      let cur = sp[0];
      cur?.classList.add('is-flipped');
      // Idle: the flipped bit hops to another letter now and then.
      idle?.every(() => {
        cur?.classList.remove('is-flipped');
        cur = sp[Math.floor(Math.random() * sp.length)];
        cur?.classList.add('is-flipped');
      }, 1500);
    },
    run(name, layer, later, beat) {
      name.classList.add('nf-bf');
      beat({ beat: 'comet', i: 0, n: 1 });
      // The name's box spans the reveal: fly and invert a span that hugs the word instead. It flies in from just
      // up-left, inside the dark core, so it stays readable on bright layers.
      const word = document.createElement('span');
      word.className = 'nf-word';
      word.textContent = name.textContent;
      name.replaceChildren(word);
      const trail = '-8px -3px 0 rgba(255,226,90,.6), -16px -6px 0 rgba(255,226,90,.35), -24px -9px 0 rgba(255,226,90,.18)';
      word.animate(
        [
          { transform: 'translate(-60px,-20px)', textShadow: trail },
          { transform: 'translate(0,0)', textShadow: trail, offset: 0.45 },
          { transform: 'translate(0,0)', textShadow: 'none', backgroundColor: YELLOW, color: '#000', offset: 0.5 },
          { backgroundColor: YELLOW, color: '#000', offset: 0.62 },
          { backgroundColor: 'transparent', color: YELLOW },
        ],
        { duration: 1300, easing: 'steps(10)' },
      );
      later(() => {
        beat({ beat: 'strike', i: 0, n: 1 });
        const r = at(word, layer);
        shake(name, 3, 220);
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          chip(layer, r.x + r.w / 2, r.y + r.h / 2 - 6, { color: i % 3 ? YELLOW : '#ffffff', text: i % 2 ? '1' : '0', dx: Math.cos(a) * r.w * 0.55, dy: Math.sin(a) * 26 - 10, dur: 800, delay: i * 15 });
        }
      }, 600);
    },
  },
};

const FX_CLASSES = ['nf-ob', 'nf-womm', 'nf-race', 'nf-heis', 'nf-bf', 'is-still', 'is-idle'];

/** Put `name` back to plain text and empty the layer. Its own animations hold no end state, so they're left to finish. */
function reset(name: HTMLElement, layer: HTMLElement) {
  const text = name.textContent ?? '';
  name.classList.remove(...FX_CLASSES);
  name.replaceChildren(text);
  layer.replaceChildren();
}

/**
 * Act out `tier` on the reveal's name (whose text is already set), then settle into its still pose and idle there.
 * `reduced` skips straight to the still pose, without the idle loop and without foley. `beat` plays the run's foley.
 * Returns a cancel that puts the name back to plain text (and drops the beats not yet played).
 */
export function playTierName(name: HTMLElement, layer: HTMLElement, tier: TierId, reduced: boolean, beat: Beat): () => void {
  const fx = FX[tier];
  const timers: number[] = [];
  const intervals: number[] = [];
  const later = (fn: () => void, ms: number) => {
    timers.push(window.setTimeout(fn, ms));
  };
  const idle: Idle = {
    every: (fn, ms) => {
      intervals.push(window.setInterval(fn, ms));
    },
  };
  // The CSS half of the idle loops hangs off .is-idle (tier-name-fx.css).
  const settle = () => {
    reset(name, layer);
    fx.still(name, layer, idle);
    name.classList.add('is-idle');
  };
  reset(name, layer);
  if (reduced) fx.still(name, layer);
  else {
    fx.run(name, layer, later, beat);
    later(settle, fx.dur + 400);
  }
  return () => {
    timers.forEach((t) => clearTimeout(t));
    intervals.forEach((t) => clearInterval(t));
    reset(name, layer);
  };
}
