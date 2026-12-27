// The track. 32 bars at 145 BPM = 52.97 s, in eight sections of four bars. Notes are counted from the key's root, so a key change moves everything.
// A note is { s: step (16ths, 0 to 64), l: length in steps, p: semitones from the track's own A, or the row of a drum track, v: loudness 0 to 1, g: 1 slides from the note before }.
import { complete } from './fx.js';
export const BARS = 32, SECTIONS = 8, STEPS = 64;
const n = (s, p, v = 0.8, l = 1, g = 0) => ({ s, l, p, v, ...(g ? { g: 1 } : {}) });
const bars = (f, from = 0, to = 4) => { const o = []; for (let b = from; b < to; b++) o.push(...f(b).map((x) => ({ ...x, s: x.s + b * 16 }))); return o; };
const beats = (f) => [0, 1, 2, 3].flatMap((b) => f(b).map((x) => ({ ...x, s: x.s + b * 4 })));

// ---- hits. Nothing is laid on top: the clap is a press, the hats are chain, steam and a grinder, the kick has a plate in it
const four = () => [n(0, 0, 1), n(4, 0, 1), n(8, 0, 1), n(12, 0, 1)];
const KICK = {
  A: bars(four),
  B: [...bars(four, 0, 3), n(48, 0, 1), n(52, 0, 1), n(56, 0, 1), n(59, 1, 0.8), n(60, 0, 1), n(62, 0, 0.85), n(63, 1, 0.8)],
  C: [...bars(four, 0, 3), n(48, 0, 1), n(52, 0, 1)],                                                                   // two beats missing: the hole
  D: [n(0, 0, 1), ...bars(() => [n(0, 1, 0.5), n(8, 1, 0.55)], 1, 3), ...[48, 51, 54, 56, 58, 60, 61, 62, 63].map((s, i) => n(s, 1, 0.5 + i * 0.05))],
  E: bars((b) => [...four(), ...(b % 2 ? [n(7, 1, 0.55), n(14, 1, 0.7)] : [n(10, 1, 0.5)])]),                           // short kicks between the long ones: it stumbles but never bounces
};
const CLAP = {
  A: bars((b) => [n(12, 0, 0.85), ...(b % 2 ? [n(7, 2, 0.5)] : []), ...(b === 3 ? [n(15, 1, 0.5)] : [])]),
  B: bars((b) => [n(4, 0, b % 2 ? 0.75 : 0.95), n(12, 0, 0.95), n(7, 2, 0.5), n(9, 2, 0.35), ...(b % 2 ? [n(14, 1, 0.6)] : []), ...(b === 3 ? [n(15, 1, 0.75)] : [])]),
  C: [...bars(() => [n(4, 0, 0.8), n(12, 0, 0.9)], 0, 2), ...Array.from({ length: 5 }, (_, i) => n(32 + i * 3, 1, 0.35 + i * 0.05)), ...Array.from({ length: 8 }, (_, i) => n(48 + i, i % 2 ? 2 : 1, 0.5 + i * 0.06))],
  D: [n(4, 0, 0.7), n(30, 1, 0.45), n(36, 0, 0.6), ...Array.from({ length: 8 }, (_, i) => n(48 + i * 2, i % 2 ? 2 : 1, 0.4 + i * 0.06))],
};
const run = [0.62, 0.3, 0.44, 0.74, 0.3, 0.46, 0.68, 0.32, 0.4, 0.78, 0.34, 0.42, 0.66, 0.3, 0.5, 0.72]; // sixteenths that lean in threes, not on the off-beat
const HATS = {
  A: bars(() => run.map((v, s) => n(s, 0, v * 0.8))),
  B: bars((b) => [...run.map((v, s) => n(s, 0, v)), n(6, 1, 0.55), n(b % 2 ? 11 : 14, 1, 0.7)]),
  C: bars((b) => [...run.map((v, s) => n(s, 0, v)), ...[0, 3, 6, 9, 12, 14].map((s, i) => n(s, 2, i % 2 ? 0.5 : 0.75)), n(b % 2 ? 11 : 6, 1, 0.8), ...(b === 3 ? [n(14.5, 0, 0.7), n(15.5, 0, 0.7)] : [])]),
  D: bars((b) => [n(3, 1, 0.4), n(9, 0, 0.5), n(12, 0, 0.35), ...(b % 2 ? [n(14, 2, 0.4)] : [])]),
};
// ---- tuned. One root, held down. What moves is a semitone (F leaning on E) or the whole-tone rub of A and B; no chords, no tune, nothing lands on C
const roll = (p, v = 1) => [n(1, p, 0.55 * v), n(2, p, 0.7 * v), n(3, p, 0.95 * v)];
const BASS = {
  A: bars((b) => beats((k) => roll(0, b % 2 && k === 3 ? 0.8 : 1))),
  B: bars((b) => beats((k) => (b === 3 && k > 1 ? roll(k === 2 ? -4 : -5) : roll(0)))),
  C: bars((b) => beats((k) => (b === 3 && k > 1 ? [] : b === 2 ? roll(-4) : roll(b === 3 ? -5 : 0)))),
};
const saw = (end) => [n(0, 0, 0.85, 1.4), n(3, 0, 0.6), n(6, 0, 0.9, 1.4), n(9, 0, 0.6), n(11, 0, 0.7), ...end];
const ACID = {
  A: bars((b) => saw(b === 3 ? [n(12, 8, 0.95, 1.6), n(13.5, 7, 0.9, 2.4, 1)] : [n(14, 0, 0.75)])),
  B: bars((b) => [n(0, 0, 0.9, 1.6), n(2, 0, 0.6), n(3, 12, 0.95, 1.4), n(5, 0, 0.6), n(6, 0, 0.9, 1.4), n(8, 0, 0.6), n(9, 12, 0.95, 1.4), n(11, 0, 0.65), ...(b % 2 ? [n(12, 8, 1, 2), n(14, 7, 0.95, 2, 1)] : [n(12, 2, 0.9, 2), n(14, 0, 0.9, 2, 1)])]),
  C: bars(() => [n(0, 0, 0.7, 2), n(6, 0, 0.55), n(11, 0, 0.6, 2)], 0, 3),
};
const two = (s, a, b, v, l = 1) => [n(s, a, v, l), n(s, b, v * 0.8, l)];
const STAB = {
  A: [...two(6, 0, 2, 0.8), ...two(22, 0, 2, 0.6), ...two(38, 0, 2, 0.8), ...two(57, 2, 8, 0.75, 2)],
  B: bars((b) => [...two(3, 0, 2, 0.85), ...two(b % 2 ? 9 : 11, 0, 2, 0.6), ...(b === 3 ? two(13, 2, 8, 0.95, 3) : [])]),
  C: [...two(8, 0, 2, 0.7, 4), ...two(40, 2, 8, 0.8, 4)],
};
const HOOK = {
  A: [n(0, 7, 0.95, 12), n(16, 7, 0.9, 8), n(24, 8, 0.95, 8), n(32, 7, 0.95, 12), n(48, 8, 1, 6), n(54, 7, 0.95, 8, 1)],    // a shift alarm: E, and the F that grinds against it
  B: bars((b) => [n(0, 7, 0.95, 1.6), n(3, 7, 0.8, 1.6), n(6, 7, 0.9, 1.6), n(10, b % 2 ? 8 : 7, 0.95, 4)]),               // the alarm stuck in its relay
  C: [n(16, 7, 0.6, 14), n(40, 8, 0.7, 14)],
};
const pulse = (p, v, from = 0, to = 4) => bars(() => [0, 3, 6, 8, 11, 14].map((q, i) => n(q, p, v * (i % 3 ? 0.8 : 1), [2.4, 2.4, 1.6, 2.4, 2.4, 1.6][i])), from, to); // struck again and again, as in "General Release", not held like a pad
const DRONE = {
  A: [n(0, 7, 0.5, 64), ...pulse(0, 0.85)],
  B: [n(0, 7, 0.55, 48), n(48, 8, 0.65, 16), ...pulse(0, 0.9)],
  C: [n(0, 2, 0.45, 32), n(32, 8, 0.6, 32), n(0, 7, 0.55, 64), ...pulse(0, 0.95)],
  D: [n(0, 0, 0.9, 64), n(0, 2, 0.5, 32), n(16, 7, 0.6, 48), n(32, 8, 0.6, 32)],
};
// the drops: long low notes that fall away under everything
const DROPS = {
  A: [n(0, 0, 1, 28)],
  B: [n(0, 0, 0.95, 20), n(32, -4, 0.8, 14), n(56, -5, 0.75, 8)],
  C: [n(48, 0, 0.9, 8)],                                        // into the hole before the drop
  D: [n(0, 0, 0.9, 30), n(36, 1, 0.75, 20)],
};
// the thumps: barrels struck between the kicks, never on them. They thicken all the way into the hole before the drop
const THUMP = {
  A: bars((b) => [n(3, 0, 0.6), n(6, 1, 0.42), n(11, 0, 0.65), ...(b % 2 ? [n(14, 1, 0.5)] : [])]),
  B: [n(2, 0, 0.6), n(6, 0, 0.62), n(10, 0, 0.64), n(14, 0, 0.66), ...[2, 3, 6, 7, 10, 11, 14, 15].map((s, i) => n(16 + s, i % 4 === 3 ? 1 : 0, 0.62 + i * 0.015)), ...[1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15].map((s, i) => n(32 + s, [0, 1, 0][i % 3], 0.6 + i * 0.02)), ...Array.from({ length: 8 }, (_, i) => n(48 + i, [0, 0, 1, 0, 1, 1, 2, 2][i], 0.76 + i * 0.03))],
  C: bars((b) => [n(2, 0, 0.9), n(3, 0, 0.7), n(6, 1, 0.65), n(10, 0, 0.9), n(11, 0, 0.7), n(14, 1, 0.75), ...(b % 2 ? [n(15, 2, 0.6)] : [])]),
  D: bars(() => [n(0, 0, 0.7), n(3, 0, 0.45)]),                      // the lights are out: a pulse
};
const PERC = {
  A: bars((b) => [n(4, 0, 0.6), n(7, 1, 0.5), n(9, 1, 0.38), n(12, 0, 0.65), ...(b % 2 ? [n(15, 2, 0.45)] : [])]),   // one asks, the other answers
  B: [...Array.from({ length: 13 }, (_, i) => n(i * 5 % 64, 0, 0.55)), ...Array.from({ length: 21 }, (_, i) => n(i * 3 + 1, 1, 0.3 + 0.12 * (i % 2)))], // fives against threes: it only comes round after a long while
  C: [n(12, 2, 0.5), n(15, 1, 0.35), n(44, 2, 0.45)],
};
const RIDE = {
  A: bars(() => [0, 2, 4, 6, 8, 10, 12, 14].map((s, i) => n(s, 0, [0.62, 0.4, 0.7, 0.45, 0.6, 0.38, 0.75, 0.5][i]))),
  B: bars(() => [0, 4, 8, 12].map((s) => n(s, 0, 0.35))),
};
const VOICE = {
  A: [n(28, 0, 0.9, 2), n(30, 0, 0.6, 1.5), n(60, 3, 0.95, 3)],
  B: [n(8, 0, 0.7, 7), n(40, -2, 0.6, 7)],
};
const AIR = { A: [n(0, 0, 0.7, 64)], B: [n(0, 0, 0.7, 32), n(32, 1, 0.95, 24)] };
const FX = {
  A: [n(0, 0, 0.75, 8)],
  B: [n(24, 7, 0.5, 6), n(56, 7, 0.4, 6)],
  C: [n(0, 2, 0.7, 56), n(56, 4, 1, 4), n(60, 5, 1, 4)],                       // the rise, then the buffer runs dry
  D: [n(0, 0, 1, 8), n(46, 8, 0.5, 2)],
  E: [n(0, 3, 0.7, 24), n(4, 6, 0.5, 22), n(32, 2, 0.75, 24), n(57, 9, 0.9, 4)],   // the fall, a modem on the line, the rise, the needle
  F: [n(0, 0, 1, 8), n(30, 8, 0.5, 2), n(44, 7, 0.5, 6), n(56, 10, 0.7, 8)],
};

// tone: how open each track is at every bar line (0 shut to 1 open), 33 values, straight lines between
const tone = (...pts) => { const o = []; for (let i = 0; i + 1 < pts.length; i++) { const [a, x] = pts[i], [b, y] = pts[i + 1]; for (let k = a; k < b; k++) o[k] = x + (y - x) * (k - a) / (b - a); } o[32] = pts[pts.length - 1][1]; if (o.length !== 33 || o.some((v) => !(v >= 0 && v <= 1))) throw new Error('tone needs 0 to 32: ' + JSON.stringify(pts)); return o; };
const track = (name, kind, level, patterns, arr, tn, more = {}) => ({ name, kind, level, mute: false, solo: false, patterns, arr: [...arr].map((c) => (c === '-' ? null : c)), tone: tn, ...more });
export const TITLES = ['The floor', 'Second shift', 'Machine room', 'The rise', 'The drop', 'Overload', 'Power cut', 'Last run'];
// dirt: how hard a track is overdriven, inside the track; inst: its instrument; hits: what each row of a drum track strikes (voices.js)
export const song = () => complete({
  bpm: 145, key: 0, swing: 0.5, titles: [...TITLES],
  tracks: {
    kick: track('Kick', 'drum', 0.72, KICK, 'ABACEBDE', tone([0, 1], [24, 1], [26, 0.62], [27, 0.4], [28, 1], [32, 1]), { rows: ['Long', 'Short'], hits: ['iron', 'boiler'], dirt: 0.25 }),
    thump: track('Thumps', 'drum', 0.66, THUMP, '--ABCCDA', tone([0, 0.3], [12, 0.25], [15, 0.6], [32, 0.4]), { rows: ['Low', 'Middle', 'High'], hits: ['barrelL', 'barrelM', 'barrelH'], dirt: 0.3 }),
    bass: track('Bass', 'note', 0.62, BASS, 'AABCBB-B', tone([0, 0.35], [12, 0.55], [16, 0.75], [24, 0.7], [32, 0.35]), { lo: -8, hi: 12, oct: 1, inst: 'grind', dirt: 0.35 }),
    drops: track('Bass drops', 'note', 0.74, DROPS, 'A-BCABDB', tone([0, 0.45], [32, 0.45]), { lo: -8, hi: 12, oct: 1, inst: 'dive', dirt: 0.2 }),
    clap: track('Clap', 'drum', 0.7, CLAP, '-AACBBDB', tone([0, 0.8], [32, 0.8]), { rows: ['Main', 'Second', 'Small'], hits: ['press', 'plate', 'ratchet'], dirt: 0.3 }),
    perc: track('Clanks', 'drum', 0.85, PERC, '-AABABCA', tone([0, 0.5], [32, 0.5]), { rows: ['Asks', 'Answers', 'Far'], hits: ['pipe', 'tube', 'gate'], dirt: 0.3 }),
    hats: track('Hats', 'drum', 0.62, HATS, 'ABBBCCDC', tone([0, 0.45], [8, 0.65], [16, 0.9], [24, 0.7], [28, 1], [32, 0.45]), { rows: ['Fast', 'Open', 'Heavy'], hits: ['chain', 'valve', 'grinder'], dirt: 0.2 }),
    ride: track('Ride', 'drum', 0.55, RIDE, '--B-AA-A', tone([0, 0.5], [32, 0.5]), { rows: ['Ride', 'Extra'], hits: ['ride', 'hatO'], dirt: 0.45 }),
    acid: track('Riff', 'note', 0.68, ACID, '-AAA-BCB', tone([0, 0.1], [4, 0.15], [12, 0.45], [16, 0.75], [20, 0.55], [24, 0.6], [26, 0.15], [28, 0.66], [31, 0.9], [32, 0.2]), { lo: -7, hi: 20, oct: 2, inst: 'screech', dirt: 0.4 }),
    stab: track('Strikes', 'note', 0.52, STAB, '-AABBBCB', tone([0, 0.3], [8, 0.35], [16, 0.75], [24, 0.6], [28, 0.8], [32, 0.3]), { lo: -7, hi: 14, oct: 3, inst: 'bar', dirt: 0.45 }),
    hook: track('Alarm', 'note', 0.62, HOOK, '----ABC-', tone([0, 0.5], [16, 0.5], [24, 0.75], [25, 0.15], [28, 0.6], [32, 0.5]), { lo: -7, hi: 15, oct: 3, inst: 'siren', dirt: 0.4 }),
    voice: track('Voice', 'note', 0.5, VOICE, '----AAB-', tone([0, 0.55], [32, 0.55]), { lo: -7, hi: 15, oct: 2, inst: 'tannoy', dirt: 0.3 }),
    drone: track('Drone', 'note', 0.74, DRONE, 'AABCA-DB', tone([0, 0.35], [4, 0.45], [12, 0.6], [16, 0.8], [24, 0.45], [27, 0.85], [28, 0.7], [31, 0.6], [32, 0.35]), { lo: -7, hi: 15, oct: 2, inst: 'hum', dirt: 0.5 }),
    air: track('Air', 'note', 0.68, AIR, 'AAAB-ABA', tone([0, 0.4], [12, 0.4], [15, 0.8], [16, 0.4], [32, 0.4]), { lo: -7, hi: 15, oct: 2, inst: 'vent', dirt: 0.1 }),
    fx: track('Machine noises', 'drum', 0.58, FX, 'ABBCDBEF', tone([0, 0.8], [32, 0.8]), { rows: ['Impact', 'Crash', 'Rise', 'Fall', 'Stuck buffer', 'Stuck shorter', 'Modem', 'Floppy', 'Zap', 'Scratch', 'Backwards crash'], dirt: 0.25 }),
  },
});
/** Every note of the whole track that starts in [from, to) steps of the 512. */
export const LEN = SECTIONS * STEPS;
export function notesIn(tr, from, to, f) { for (let c = Math.floor(from / STEPS); c < SECTIONS && c * STEPS < to; c++) { const p = tr.arr[c]; if (!p) continue; for (const x of tr.patterns[p]) { const at = c * STEPS + x.s; if (at >= from && at < to) f(x, at); } } }
export const toneAt = (tr, step) => { const b = Math.min(31.9999, Math.max(0, step / 16)), i = Math.floor(b); return tr.tone[i] + (tr.tone[i + 1] - tr.tone[i]) * (b - i); };
