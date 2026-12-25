// npm run writing:report: per writing/ file, how many strings are draft (agent-written) and how many are owner
// (hand-written); then the Field Manual's pages by status, and the preliminary ones (shipped, an agent's words) by folder.
// With --pages it names each of those, and what its writer was unsure of.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseWritingFile } from '../src/data/writing-format.ts';

const dir = join(import.meta.dirname, '..', 'writing');
const files = readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'README.md' && f !== 'VOICE.md').sort();
let draft = 0;
let owner = 0;
console.log('file'.padEnd(16), 'draft'.padStart(6), 'owner'.padStart(6));
for (const f of files) {
  const strings = parseWritingFile(`writing/${f}`, readFileSync(join(dir, f), 'utf8'));
  const d = strings.filter((s) => s.status === 'draft').length;
  const o = strings.length - d;
  draft += d;
  owner += o;
  console.log(f.padEnd(16), String(d).padStart(6), String(o).padStart(6));
}
console.log('total'.padEnd(16), String(draft).padStart(6), String(owner).padStart(6));

const manual = join(dir, 'manual');
const count = { approved: 0, preliminary: 0, draft: 0 };
console.log('\nmanual/ preliminary pages, waiting for the owner\'s words');
for (const layer of readdirSync(manual).sort()) {
  const waiting = [];
  for (const f of readdirSync(join(manual, layer)).sort()) {
    const page = readFileSync(join(manual, layer, f), 'utf8');
    const status = /^id: .* · status: (approved|preliminary|draft)\b/m.exec(page)?.[1];
    if (!status) throw new Error(`writing/manual/${layer}/${f}: no status in its header`);
    count[status]++;
    if (status === 'preliminary') waiting.push({ f, name: page.slice(2, page.indexOf('\n')), unsure: /^<!-- unsure: (.*) -->$/m.exec(page)?.[1] });
  }
  if (!waiting.length) continue;
  console.log(layer.padEnd(16), String(waiting.length).padStart(6));
  if (process.argv.includes('--pages')) for (const w of waiting) console.log(`  ${w.f.padEnd(40)} ${w.name}${w.unsure ? `  (unsure: ${w.unsure})` : ''}`);
}
console.log('manual/', Object.entries(count).map(([k, n]) => `${n} ${k}`).join(' · '));
