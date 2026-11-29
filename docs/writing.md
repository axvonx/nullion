# Writing (the game's words)

Moved verbatim from CLAUDE.md on 2026-11-29 (it loads every session; feature reference lives here).

## Writing

- The game's words live in `writing/<surface>.md` (`reveal`, `title`, `end-card`, `layers`, `notices`, `console`, `world`), one `## <dotted.key>` per string with `where:`, `when:`, optional `max:` and `vars:`, `status: draft | owner` (owner = hand-written, an agent never overwrites it), then the text; `- ` lines are variants. Strict parser: `src/data/writing-format.ts`. `writing/README.md` has an example; `writing/VOICE.md` is the owner's to write.
- The `virtual:writing` plugin (`vite.config.ts`) compiles them; code reads `text('key', { vars })` / `variants('key')` from `src/text.ts` with a literal key, and never glues sentences together. Unknown key or var mismatch throws.
- `src/writing.test.ts` checks that every key used exists, every key is used, vars match, `max:` holds, and the text is plain (no emoji). `npm run writing:report` counts draft vs owner per file.
- Stays in code: aria-labels, tooltips, debug UI, bitmap watermark and stack labels, share text. The round score slots (`syncSlots` in `hud.ts`) are not extracted yet.
- The Field Manual's pages are under `writing/manual/` (grammar in `src/data/manual-format.ts`).
