// node game.mjs <folder of render.mjs's recordings> <the game's src/audio/music>: the game's own copies. Each is one round (two turns) with a little
// of its end before it and of its start after it, so the codec's padding stays out of the loop, and tracks.json says when everything falls.
// `hold` is a silent moment in each rest: the game puts more silence in there (src/audio/tracks.ts).
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [from, to] = process.argv.slice(2), SR = 44100, PAD = 0.3, HOLD = 2.6, score = JSON.parse(fs.readFileSync(`${from}/score.json`)), made = {}, r3 = (v) => Math.round(v * 1000) / 1000;
for (const [id, s] of Object.entries(score)) {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', `${from}/${id}.flac`, '-f', 'f32le', '-ac', '2', '-ar', SR, '-'], { maxBuffer: 1e9 }), N = raw.length / 8, pad = Math.round(PAD * SR);
  const x = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)), quiet = (t) => { let p = 0; for (let i = Math.round((t - 0.02) * SR); i < (t + 0.02) * SR; i++) p = Math.max(p, Math.abs(x[i * 2]), Math.abs(x[i * 2 + 1])); return 20 * Math.log10(p || 1e-9); };
  const turns = s.turns.map((t) => { const hold = t.b + HOLD, db = quiet(hold); if (db > -66) throw new Error(`${id}: not silent at ${hold.toFixed(2)} s (${db.toFixed(0)} dB)`);
    return { from: r3(t.from), a: r3(t.a), b: r3(t.b), hold: r3(hold), to: r3(t.to), bars: t.bars, beats: t.beats.map(r3), melody: t.melody.map((n) => [r3(n.t), r3(n.d), n.p]), back: t.back.map((n) => [r3(n.t), r3(n.d), n.p]) }; });
  const pcm = Buffer.concat([raw.subarray((N - pad) * 8), raw, raw.subarray(0, pad * 8)]);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'f32le', '-ar', SR, '-ac', '2', '-i', '-', '-c:a', 'aac', '-b:a', '64k', '-map_metadata', '-1', '-fflags', '+bitexact', `${to}/${id}.m4a`], { input: pcm });
  made[id] = { lead: PAD, secs: r3(N / SR), turns }; console.log(id, (fs.statSync(`${to}/${id}.m4a`).size / 1e3).toFixed(0) + ' KB', 'silent at', turns.map((t) => quiet(t.hold).toFixed(0) + ' dB').join(', '));
}
fs.writeFileSync(`${to}/tracks.json`, '{\n' + Object.entries(made).map(([k, v]) => `  "${k}": ${JSON.stringify(v)}`).join(',\n') + '\n}\n');
