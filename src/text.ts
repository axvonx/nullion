import WRITING from 'virtual:writing';
import { textOf } from './text-of';

/**
 * The game's words. Everything the player reads that carries voice lives in writing/<surface>.md (grammar:
 * src/data/writing-format.ts); the plugin in vite.config.ts compiles those files into `virtual:writing`.
 *
 *   text('reveal.timeout.rejected', { guess })   one paragraph, with its {vars} filled
 *   variants('quips.neutral.leak')               a `- ` list, each with its {vars} filled
 *
 * Pass the key as a string literal (writing.test.ts finds uses by grepping for them) and put variables in `{vars}`,
 * never by gluing sentences together in code. An unknown key, a paragraph read as a list (or the reverse) or a
 * var mismatch throws: it is a bug in the code or the catalog, never a quiet fallback.
 */
export const { text, variants, writingCatalog } = textOf(WRITING);
export type { TextVars } from './text-of';
