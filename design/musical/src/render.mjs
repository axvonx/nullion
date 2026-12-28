// node render.mjs: ../out/<player>-<tune>.flac and ../out/score.json. A round is two turns: play a phrase, rest, play the other, rest.
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { TUNES, steps } from './tunes.mjs'; import { SR, reed, pipe, air, moment } from './synth.mjs';
const out = new URL('../out/', import.meta.url).pathname; fs.mkdirSync(out, { recursive: true });
export const FILE = -20, GAME = -43; // the files are louder than the game, to keep detail; the page turns them down by the difference
const old = (k) => { const b = execFileSync('sh', ['-c', `git -C /Users/axvon/nullion show origin/master:src/audio/acts/${k}.flac | ffmpeg -v error -i - -ac 1 -ar ${SR} -f f32le -`], { maxBuffer: 1e8 }); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const OLD = { squeeze: old('squeezebox-internet'), organ: old('barrel-organ-me-minix-user') };
export const PLAY = { squeeze: { lead: 0.5, rest: 6.2 }, organ: { lead: 1.75, rest: 5.6 } }; // seconds before the first note of a turn and after its last
const score = {};
for (const who of ['squeeze', 'organ']) for (const tune of Object.keys(TUNES)) {
  const T = TUNES[tune], beat = 60 / T.bpm[who], turns = []; let t0 = 0;
  for (const i of [0, 1]) { const S = steps(tune, i), beats = S.bars * T.beats, slow = i ? 0.16 : 0.07, from = beats - T.beats * 2; // the end of a phrase slows a little, of the second more
    const at = (b) => { const x = Math.max(0, b - from); return beat * (b + slow * x * x / (T.beats * 2) / 1); }, a = t0 + PLAY[who].lead, sec = (s) => a + at(s / 4);
    const notes = (l) => l.map((n) => ({ t: sec(n.s), d: sec(n.s + n.l) - sec(n.s), p: n.p, v: n.v })), melody = notes(S.melody), b = Math.max(...melody.map((n) => n.t + n.d));
    turns.push({ from: t0, a, b, to: b + PLAY[who].rest, bars: S.bars, beats: Array.from({ length: beats + 1 }, (_, k) => sec(k * 4)), melody, back: who === 'organ' ? notes(S.back) : [] }); t0 = b + PLAY[who].rest; }
  const N = Math.ceil(t0 * SR), dry = new Float32Array(N); let seed = 11;
  for (const tn of turns) { for (const n of tn.melody) (who === 'organ' ? pipe : reed)(dry, n.t, Math.max(0.09, n.d - (who === 'organ' ? 0.07 : 0.045)), n.p, n.v, seed += 7); for (const n of tn.back) pipe(dry, n.t, n.d * 0.92, n.p, n.v * 0.8, seed += 7, false); }
  const [wl, wr] = who === 'organ' ? air(dry, 0.9, 0.45, 0.018) : air(dry, 0.45, 0.6, 0.03), wet = who === 'organ' ? 0.2 : 0.1, L = new Float32Array(N), R = new Float32Array(N); for (let i = 0; i < N; i++) { L[i] = dry[i] + wl[i] * wet; R[i] = dry[i] + wr[i] * wet; }
  const g = 10 ** ((GAME - moment(L, R)) / 20); for (let i = 0; i < N; i++) { L[i] *= g; R[i] *= g; }
  // what each does besides playing keeps the sound it has in the game: the button that pops off, the card that is refused and the one that slides in
  const put = (x, from, to, t, g = 1) => { const n = Math.floor((to - from) * SR), i0 = Math.floor(from * SR), F = 0.03 * SR; for (let i = 0; i < n; i++) { const j = (Math.floor(t * SR) + i) % N, e = Math.min(1, i / F, (n - i) / F), v = (x[i0 + i] ?? 0) * e * g; L[j] += v; R[j] += v; } };
  for (const tn of turns) if (who === 'squeeze') put(OLD.squeeze, 3.42, 4.6, tn.b - 0.25 + 0.066 * 4.667 - (0.746 * 4.667 - 3.42), 0.5); else { put(OLD.organ, 1.3, 2.73, tn.to - 2.73 + 1.3); put(OLD.organ, 2.73, 4.5, tn.from); }
  const up = 10 ** ((FILE - GAME) / 20), pcm = Buffer.alloc(N * 8); let peak = 0; for (let i = 0; i < N; i++) { const l = L[i] * up, r = R[i] * up; peak = Math.max(peak, Math.abs(l), Math.abs(r)); pcm.writeFloatLE(l, i * 8); pcm.writeFloatLE(r, i * 8 + 4); } if (peak >= 1) throw new Error(`${who} ${tune} clips: ${peak}`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'f32le', '-ar', SR, '-ac', 2, '-i', '-', '-sample_fmt', 's16', `${out}${who}-${tune}.flac`], { input: pcm, maxBuffer: 1e9 });
  score[`${who}-${tune}`] = { secs: N / SR, turns }; console.log(who, tune, (N / SR).toFixed(1) + ' s', turns.map((x) => (x.b - x.a).toFixed(1)).join(' + '), 'peak', peak.toFixed(2), (fs.statSync(`${out}${who}-${tune}.flac`).size / 1e6).toFixed(1) + ' MB');
}
fs.writeFileSync(out + 'score.json', JSON.stringify(score, (k, v) => (typeof v === 'number' ? +v.toFixed(4) : v)));
