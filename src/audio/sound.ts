import { ActSounds } from './act-sounds';
import { AnswerSounds } from './answer-sounds';
import { DrawerSounds } from './drawer-sounds';
import { FinaleSounds } from './finale-sounds';
import { GameSounds } from './game-sounds';
import { Output, type LegacyVolumeLevel, type SoundMode, type VolumeLevel } from './output';
import { Voices } from './voices';
import { encodeWav } from './wav';
import { WaySounds } from './way-sounds';
import { WorldMusic } from './world-music';

/**
 * Rich, layered procedural Web Audio API sound engine for Nullion.
 *
 * Features:
 * - Procedural stereo ConvolverNode reverb whose wet mix adapts to the current layer
 * - 2-operator FM synthesis (glassy, metallic, bell-like textures) + WaveShaperNode bitcrushing
 * - Custom NES/C64 pulse-width periodic waves (25%, 12.5%), detuned unison, sub-bass thuds, LFSR noise
 * - StereoPannerNode + synchronized volume swells for Race condition, Memory leak, and Heisenbug
 * - Quiet title-screen glitch micro-foley
 * - OfflineAudioContext WAV export helper
 *
 * The engine itself only holds its parts together and carries the player's settings to them. `Output` is the way out and whether
 * anything may sound; `Voices` are what is played on it; the rest are the sounds, by what they belong to.
 */
export class SoundEngine {
  readonly voices: Voices;
  readonly game: GameSounds;
  readonly answer: AnswerSounds;
  readonly finale: FinaleSounds;
  readonly drawers: DrawerSounds;
  readonly ways: WaySounds;
  readonly acts: ActSounds;
  readonly music: WorldMusic;

  constructor(readonly out = new Output()) {
    this.voices = new Voices(out);
    this.game = new GameSounds(this.voices);
    this.answer = new AnswerSounds(this.voices);
    this.finale = new FinaleSounds(this.voices);
    this.drawers = new DrawerSounds(this.voices);
    this.ways = new WaySounds(this.voices);
    this.acts = new ActSounds(out);
    this.music = new WorldMusic(out);
  }

  /** Set sound mode: 'full' (SFX + ambience), 'sfx' (SFX only, quiet between prompts), or 'off' (muted). */
  setMode(mode: SoundMode) {
    if (mode === 'off') this.voices.stopReactions();
    if (mode !== 'full') {
      this.acts.hush();
      this.music.stop();
    }
    this.out.mode = mode;
    this.music.fetch();
    void this.ways.fetch();
    void this.acts.fetch();
  }

  setVolume(level: VolumeLevel | LegacyVolumeLevel) {
    this.out.setVolume(level);
  }

  /** Cancel any in-flight scheduled tier reaction tones (e.g. on early unwind or restart). */
  stopReactions() {
    this.voices.stopReactions();
  }

  /**
   * Render any procedural sound offline to a 16-bit WAV Blob (for dumping into `sounds/` to inspect/edit in a DAW).
   */
  async exportWav(play: (engine: SoundEngine) => void, durationSec = 2.5, sampleRate = 44100): Promise<Blob | null> {
    const Offline =
      typeof window !== 'undefined'
        ? (window.OfflineAudioContext ?? (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext }).webkitOfflineAudioContext)
        : undefined;
    if (!Offline) return null;
    const off = new Offline(2, Math.ceil(durationSec * sampleRate), sampleRate);
    const temp = new SoundEngine(this.out.likeThis());
    temp.out.attach(off);
    play(temp);
    const rendered = await off.startRendering();
    return encodeWav(rendered);
  }
}

export const sound = new SoundEngine();
