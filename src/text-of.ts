import { enforce } from '#src/core/enforce';
import { fillVars, parseWriting, type WritingString } from '#src/data/writing-format';

export type TextVars = Record<string, string | number>;

/** The accessors over some of writing/'s files: all of them for the game (text.ts), one for the loading screen, which is there before the rest. */
export function textOf(files: Record<string, string>) {
  const catalog: ReadonlyMap<string, WritingString> = parseWriting(files);
  const entry = (key: string, list: boolean): WritingString => {
    const s = catalog.get(key);
    enforce(s, `no text '${key}' in writing/`);
    enforce(s.list === list, `text '${key}' is ${s.list ? 'a "- " list: use variants()' : 'a paragraph: use text()'}`);
    return s;
  };
  return {
    /** A paragraph string, its `{vars}` filled in. */
    text(key: string, vars?: TextVars): string {
      const s = entry(key, false);
      return fillVars(key, s.texts[0]!, s.vars, vars);
    },
    /** A list string: every variant, its `{vars}` filled in. */
    variants(key: string, vars?: TextVars): readonly string[] {
      const s = entry(key, true);
      return s.texts.map((t) => fillVars(key, t, s.vars, vars));
    },
    /** The whole catalog, for the checks and the report. */
    writingCatalog: () => catalog,
  };
}
