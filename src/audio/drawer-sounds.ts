import type { Rarity } from '#src/game/catalog';
import { DRAWER_SOUNDS, drawerUrl, RARITY_TUNE, type DrawerPlay, type DrawerSound } from './drawers';
import type { Rig } from './output';
import { makeReader, onPhone, PHONE_ACTS, Recordings } from './recordings';
import { sfxHz } from './tonal';
import type { Voices } from './voices';

/** The Card Catalog's (drawers.ts). They belong to the player's hand, not the world: they follow the sound effects switch. */
export class DrawerSounds {
  private readonly recordings = new Recordings<DrawerSound>();
  private asked = false;
  private level: AudioNode | null = null;
  /** When each last played. */
  private readonly last = new Map<DrawerSound, number>();

  constructor(private readonly v: Voices) {}

  /** The catalog is opening: fetch its recordings. */
  async want() {
    if (this.asked || !this.v.out.on) return;
    const reader = makeReader();
    if (!reader) return;
    this.asked = true;
    const names = Object.keys(DRAWER_SOUNDS) as DrawerSound[];
    const got = await Promise.all(names.map((name) => this.recordings.load(reader, name, drawerUrl(name), `of the drawers' '${name}'`)));
    if (got.includes(false)) this.asked = false; // offline: silent now, and asked for again when it is next opened
  }

  /** Everything of theirs ends in one soft limiter, so that a wall landing all at once is no louder than one drawer. */
  private bus(rig: Rig): AudioNode {
    if (!this.level) {
      const { ctx } = rig, level = ctx.createGain(), limit = ctx.createDynamicsCompressor();
      level.gain.value = onPhone() ? PHONE_ACTS : 1;
      limit.threshold.value = -16;
      limit.ratio.value = 8;
      limit.attack.value = 0.002;
      limit.release.value = 0.12;
      level.connect(limit).connect(rig.recordings());
      this.level = level;
    }
    return this.level;
  }

  play(name: DrawerSound, { gain = 1, rate = 1, pan = 0, wait = 0, from = 0, dur, gap = 0.018, steps }: DrawerPlay = {}) {
    const rig = this.v.out.wake(), buffer = this.recordings.get(name);
    if (!rig || !buffer) return;
    const { ctx } = rig;
    if (ctx.currentTime - (this.last.get(name) ?? -1) < gap) return;
    this.last.set(name, ctx.currentTime);
    const src = ctx.createBufferSource(), level = ctx.createGain(), side = ctx.createStereoPanner(), about = (by: number) => 1 + (Math.random() * 2 - 1) * by;
    src.buffer = buffer;
    src.playbackRate.value = rate * about(0.05);
    level.gain.value = DRAWER_SOUNDS[name] * gain * about(0.12);
    side.pan.value = Math.max(-0.7, Math.min(0.7, pan));
    if (steps) {
      const crush = ctx.createWaveShaper(), curve = new Float32Array(1025);
      for (let i = 0; i < curve.length; i++) curve[i] = Math.round((i / 512 - 1) * steps) / steps;
      crush.curve = curve;
      src.connect(crush).connect(level);
    } else src.connect(level);
    level.connect(side).connect(this.bus(rig));
    src.start(ctx.currentTime + wait, from, dur);
  }

  /** A drawer has opened on something of this rarity. */
  rarity(rarity: Rarity) {
    const t = this.v.now(), tune = RARITY_TUNE[rarity];
    if (t === null) return;
    tune.forEach((d, i) => {
      const at = t + i * 0.085, dur = i === tune.length - 1 ? 1.3 : 0.7;
      this.v.voice({ freq: sfxHz(d), at, dur, wave: 'sine', gain: 0.075 * (1 - i * 0.07), attack: 0.003 });
      this.v.voice({ freq: sfxHz(d, 1), at, dur: dur * 0.25, wave: 'sine', gain: 0.016, attack: 0.003 });
    });
  }

  /** An Error's drawer: the same slide, stuck and crushed, with notes that landed in the wrong place. `small`: it only flinches. */
  error(small = false) {
    const t = this.v.now();
    if (t === null) return;
    if (!small)
      for (let i = 0; i < 6; i++) this.play(i % 3 === 2 ? 'wood' : 'open', { wait: i * 0.055, from: i % 3 === 2 ? 0 : 0.26, dur: 0.05, steps: 5, gain: 0.8, rate: [1, 1, 1.5, 0.75, 1, 2][i]!, pan: i % 2 ? 0.4 : -0.4, gap: 0 });
    [7, 1, 9, 4].slice(0, small ? 2 : 4).forEach((d, i) => {
      const hz = sfxHz(d + (small ? Math.floor(Math.random() * 5) : 0));
      this.v.voice({ freq: hz, at: t + i * 0.047, dur: 0.05, wave: 'square', gain: small ? 0.011 : 0.027, attack: 0.003, pan: i % 2 ? 0.5 : -0.5 });
    });
  }
}
