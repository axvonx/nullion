/**
 * What the loading screen knows about a load: which files have arrived, how far the room is built, and from the pace of
 * both so far, how long is left. No DOM. The game reports to `progress`; with no loading screen up nobody asks it.
 */
export type Step = 'game' | 'words' | 'files' | 'build' | 'light';

/** Packed size (as sent) and unpacked size of every file under public/world, from the build (vite.config.ts). */
declare const __WORLD_SIZES__: Record<string, [sent: number, whole: number]>;
const SIZES = __WORLD_SIZES__;

/** What building and lighting a first room take on the machine these were measured on, in ms (M4 laptop), and running the game's code. */
const USUAL = { build: 215, light: 205, run: 55, order: 1500 };
/** Bytes as sent of the day's words, and of all of Endless's. */
const WORDS = { daily: 285e3, endless: 1500e3 };

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export class Progress {
  private room = '';
  private t0 = 0;
  private wordBytes = 0;
  /** When Endless's words had all arrived. */
  private half: number | undefined;
  private gameBytes = 0;
  private want: string[] = [];
  private readonly arrived = new Map<string, number>(); // share of each file that is here
  private readonly at: Partial<Record<Step, number>> = {};
  private readonly over = new Set<Step>();
  private share: Partial<Record<Step, number>> = {};
  /** How many times slower than the usual machine this one has shown itself to be. */
  private pace = 2;
  /** For looking at afterwards. */
  runMs = 0;
  /** The estimate shown, in ms: it runs down with the clock and is steered towards what is known, never jumping. */
  private shown: number | undefined;

  constructor(private readonly clock: () => number = () => performance.now()) {}

  /** A load begins: of the page itself (`game` bytes to come), or of Endless in a game that runs. */
  begin(room: string, game: number) {
    this.room = room;
    this.t0 = this.clock();
    this.gameBytes = game;
    this.wordBytes = game ? WORDS.daily : WORDS.endless;
    this.want = [];
    this.gone = 0;
    this.over.clear();
    this.share = {};
    this.shown = this.half = undefined;
    for (const k of Object.keys(this.at) as Step[]) delete this.at[k];
    if (!game) this.over.add('game');
  }

  part(step: 'game' | 'words', share: number) {
    this.at[step] ??= this.clock();
    this.share[step] = share;
    if (step === 'words' && share >= 0.5) this.half ??= this.clock();
    if (share >= 1) this.over.add(step);
  }

  /** The game's code ran in so many ms: how quick is this machine? */
  ran(ms: number) {
    this.runMs = ms;
    this.pace = clamp(ms / USUAL.run, 0.7, 12);
  }

  step(room: string, step: 'build' | 'light', share: 0 | 1) {
    if (room !== this.room) return;
    if (share === 0) this.at[step] = this.clock();
    else {
      this.over.add(step);
      if (this.at[step] !== undefined) this.pace = clamp((this.clock() - this.at[step]!) / USUAL[step], 0.7, 12);
    }
  }

  expect(room: string, files: string[]) {
    if (room === this.room) this.want = files;
  }

  got(file: string) {
    this.arrived.set(file, 1);
  }

  /** A response's text, told as it arrives. */
  async read(file: string, r: Response): Promise<string> {
    const whole = SIZES[file]?.[1];
    if (!r.body || !whole) return r.text();
    const reader = r.body.pipeThrough(new TextDecoderStream()).getReader();
    let s = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return s;
      s += value;
      this.arrived.set(file, Math.min(0.99, s.length / whole));
    }
  }

  private bytes(): { all: number; here: number } {
    const f = this.of('files');
    const files = this.want.length ? this.want.reduce((n, k) => n + (SIZES[k]?.[0] ?? 0), 0) : 1150e3;
    return { all: this.gameBytes + this.wordBytes + files, here: this.gameBytes * this.of('game') + this.wordBytes * this.of('words') + files * f };
  }

  /** How much of a step is done, 0 to 1. Building says only when it begins and ends: between, it goes by the clock. */
  of(step: Step): number {
    if (step === 'files') {
      if (!this.want.length) return 0;
      let all = 0;
      let here = 0;
      for (const k of this.want) {
        const n = SIZES[k]?.[0] ?? 1;
        all += n;
        here += n * (this.arrived.get(k) ?? 0);
      }
      return here / all;
    }
    if (this.over.has(step)) return 1;
    if (step === 'words' && this.gameBytes && this.at.words !== undefined && this.at.game !== undefined) {
      // one long file most of the way: it goes by the pace the game itself came at
      const pace = this.gameBytes / Math.max(1, this.at.words - this.at.game);
      return Math.max(this.share.words ?? 0, Math.min(0.9, ((this.clock() - this.at.words) * pace) / this.wordBytes));
    }
    if (step === 'game' || step === 'words') return this.share[step] ?? 0;
    const from = this.at[step];
    return from === undefined ? 0 : Math.min(0.95, (this.clock() - from) / (USUAL[step] * this.pace));
  }

  /** Milliseconds left, as far as this load itself has shown; undefined while it has shown too little. */
  left(): number | undefined {
    const { all, here } = this.bytes();
    const took = this.clock() - this.t0;
    const building = (1 - this.of('build')) * USUAL.build * this.pace + (1 - this.of('light')) * USUAL.light * this.pace;
    const words = this.of('words');
    if (!this.gameBytes && words < 1) {
      // Endless: hundreds of small files, which cost their number more than their size; the room's own come after them
      if (words < 0.04 || took < 300) return undefined;
      // first half: they arrive, at the pace of the line; second half: they are put in order, at the pace of the machine
      const order = this.half === undefined ? USUAL.order * this.pace : ((this.clock() - this.half) * (1 - words)) / Math.max(0.02, words - 0.5);
      const arrive = this.half === undefined ? (took * (0.5 - words)) / words : 0;
      const all4 = (this.half ?? this.clock()) - this.t0;
      return arrive + (words < 0.52 ? USUAL.order * this.pace : order) + (this.half === undefined ? (all4 * 0.08) / words : all4 * 0.16) + building;
    }
    if (took < 200 || here < 40e3) return undefined;
    const fetching = here < all * 0.999 ? ((all - here) * took) / here : 0;
    return fetching + building;
  }

  /** The share of the whole time that has gone by, never less than before. */
  private gone = 0;
  through(): number {
    const took = this.clock() - this.t0;
    if (this.shown !== undefined) this.gone = Math.max(this.gone, took / (took + this.shown + 1));
    return this.gone;
  }

  /** Called every frame: the estimate to show. */
  tick(dt: number): number | undefined {
    const left = this.left();
    if (left === undefined) return this.shown;
    if (this.shown === undefined) this.shown = left;
    else if (left > this.shown * 1.6 + 1500) this.shown = left; // far out: own up to it
    else if (left > this.shown) this.shown -= dt * 0.3;
    else this.shown = Math.min(this.shown - dt * 0.8, this.shown + (left - this.shown) * Math.min(1, dt / 500));
    return (this.shown = Math.max(0, this.shown));
  }
}

export const progress = new Progress();

/** The time left, in the characters the wordmark's face has. Nothing while the load has shown too little. */
export function timeLeft(ms: number | undefined): string {
  if (ms === undefined) return '';
  const s = ms / 1000;
  if (s > 75) return 'Over a minute';
  const n = s > 20 ? Math.round(s / 5) * 5 : Math.max(1, Math.round(s));
  return `About ${n} second${n === 1 ? '' : 's'}`;
}
