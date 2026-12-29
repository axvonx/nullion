import { readFileSync } from 'node:fs';
import { enforce } from '#src/core/enforce';

/** The stylesheets that are there from the start, as one text, in the order the browser reads them (src/style.css). */
export function gameCss(): string {
  const files = [...readFileSync('src/style.css', 'utf8').matchAll(/^@import '\.\/(.+?)';/gm)].map((m) => m[1]!);
  enforce(files.length > 0, 'src/style.css imports nothing');
  return files.map((f) => readFileSync(`src/${f}`, 'utf8')).join('\n');
}
