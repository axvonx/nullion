// Asks every outside page that the Card Catalog links to (writing/catalog) whether it still answers. By hand, for it needs the
// network: npm run catalog:links. Exits 1 when any does not.
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..', 'writing', 'catalog'), AT_ONCE = 4, PATIENCE = 20_000;
/** address → the files that link to it */
const links = new Map();
for (const f of fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.md')))
  for (const line of fs.readFileSync(path.join(root, f), 'utf8').split('\n')) {
    const url = (/^\[[^[\]]+\]\((\S+)\)$/.exec(line) ?? /^<(https?:\S+)>$/.exec(line))?.[1]; // as src/data/catalog-format.ts has them
    if (url) links.set(url, [...(links.get(url) ?? []), f]);
  }
if (!links.size) throw new Error(`no links under ${root}: has the format changed?`);

async function ask(url) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(PATIENCE), headers: { 'user-agent': 'Mozilla/5.0 (link check)' } });
    await r.body?.cancel();
    return r.ok ? null : `HTTP ${r.status}`;
  } catch (e) {
    return String(e.cause?.message ?? e.message);
  }
}

const queue = [...links], bad = [];
await Promise.all(Array.from({ length: AT_ONCE }, async () => {
  for (let next; (next = queue.shift()); ) {
    const [url, files] = next, wrong = (await ask(url)) && (await new Promise((r) => setTimeout(r, 2000)), await ask(url)); // once more, for a hiccup
    if (wrong) bad.push(`${wrong}  ${url}\n    ${files.join(', ')}`);
  }
}));
console.log(`${links.size - bad.length} of ${links.size} links answer.`);
if (bad.length) {
  console.error(bad.sort().join('\n'));
  process.exitCode = 1;
}
