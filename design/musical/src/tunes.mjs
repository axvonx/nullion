// The two tunes, two phrases each. A melody is [note, beats] in order ('-' rests); a chord is one per bar. steps() turns them into the
// Audio Driver song's notes: { s: step (16ths), l: length in steps, p: semitones from C4, v: loudness }. Bars here may have three beats.
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const semis = (n) => { const m = /^([A-G])(#?)(\d)$/.exec(n); if (!m) throw new Error('note ' + n); return PC[m[1]] + (m[2] ? 1 : 0) + (+m[3] - 4) * 12; };
const line = (t) => t.trim().split(/\s+/).filter((x) => x !== '|').map((x) => { const [n, b] = x.split(':'); return [n, +b]; });
export const TUNES = {
  // Harry Dacre, 1892: the chorus, 32 bars in two halves. Checked against two published scores (Chambers' tune collection, in G and in D)
  daisy: { name: 'Daisy Bell', beats: 3, bpm: { squeeze: 138, organ: 150 }, phrases: [
    { melody: line('G5:3 | E5:3 | C5:3 | G4:3 | A4:1 B4:1 C5:1 | A4:2 C5:1 | G4:5 -:1 | D5:3 | G5:3 | E5:3 | C5:3 | A4:1 B4:1 C5:1 | D5:2 E5:1 | D5:5 -:1'),
      chords: 'C C C C F F C C G7 G7 C Am D7 D7 G7 G7'.split(' ') },
    { melody: line('F5:1 E5:1 D5:1 | G5:2 E5:1 | D5:1 C5:3 -:1 D5:1 | E5:2 C5:1 | A4:2 C5:1 | A4:1 G4:3 -:1 G4:1 | C5:2 E5:1 | D5:2 G4:1 | C5:2 E5:1 | D5:1 E5:1 F5:1 | G5:1 E5:1 C5:1 | D5:2 G4:1 | C5:5 -:1'),
      chords: 'G7 G7 C C C F C C C G7 C G7 C G7 C C'.split(' ') } ] },
  // ours: C D E G A only, one figure (long, short, long) asked and answered, with room between
  idle: { name: 'Idle loop', beats: 4, bpm: { squeeze: 80, organ: 88 }, phrases: [
    { melody: line('E4:1.5 G4:.5 A4:2 | G4:2.5 -:1.5 | E4:1.5 D4:.5 C4:2 | D4:2.5 -:1.5 | E4:1.5 G4:.5 C5:2 | A4:3 -:1 | G4:1 E4:1 D4:1.5 E4:.5 | D4:3 -:1'),
      chords: 'Am C Am G C F C G'.split(' ') },
    { melody: line('A4:1.5 G4:.5 E4:2 | G4:2.5 -:1.5 | D4:1.5 E4:.5 G4:2 | E4:2.5 -:1.5 | E4:1.5 G4:.5 A4:2 | C5:1 A4:1 G4:2 | E4:1 D4:3 | C4:3 -:1'),
      chords: 'Am C G Am C F G C'.split(' ') } ] },
};
const CHORD = { C: [0, 4, 7], F: [5, 9, 0], G: [7, 11, 2], G7: [7, 11, 5], Am: [9, 0, 4], D7: [2, 6, 0] };
const near = (pc, low) => { let p = pc; while (p < low) p += 12; while (p >= low + 12) p -= 12; return p; };
/** phrase -> { bars, melody, back }: back is the accompaniment, for the organ only */
export function steps(tune, i) {
  const { beats, phrases } = TUNES[tune], ph = phrases[i], out = [], back = []; let s = 0;
  for (const [n, b] of ph.melody) { if (n !== '-') out.push({ s, l: b * 4, p: semis(n), v: s % (beats * 4) === 0 ? 0.95 : b >= 2 ? 0.85 : 0.75 }); s += b * 4; }
  const bars = s / (beats * 4); if (bars !== ph.chords.length) throw new Error(`${tune} ${i}: ${bars} bars, ${ph.chords.length} chords`);
  ph.chords.forEach((c, b) => { const [r, t, f] = CHORD[c], at = b * beats * 4, last = b === bars - 1;
    if (beats === 3) { back.push({ s: at, l: last ? 10 : 4, p: near(r, -12), v: 0.6 }); if (!last) for (const k of [1, 2]) for (const q of [t, f]) back.push({ s: at + k * 4, l: 2.4, p: near(q, -5), v: k === 1 ? 0.3 : 0.24 }); }
    else { back.push({ s: at, l: 14, p: near(r, -12), v: 0.5 }); if (!last) [near(f, -5), near(t, -5), near(f, -5)].forEach((q, k) => back.push({ s: at + 4 + k * 4, l: 4, p: q, v: 0.26 - k * 0.03 })); } });
  return { bars, melody: out, back };
}
