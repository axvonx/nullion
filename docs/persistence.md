# Persistence

Moved verbatim from CLAUDE.md on 2026-11-29 (it loads every session; feature reference lives here).

## Persistence

- **Daily save (`src/game/daily-save.ts`, `Game.snapshot/restore`):** today's game lives in localStorage under `nullion.daily.<puzzle>`: every round's accepted answer, extras, rejected guesses, timeout/skip flags, the phase and its deadlines. Reopening the same local day restores it exactly; a finished day reopens on the end card; the next puzzle number starts fresh and old saves are pruned.
- **Anti-cheese:** deadlines are wall-clock (`Date.now`, injected into `Game` as `now`; `src/game` never reads a clock). The reading start and the answer deadline are stored, answer deadlines chain from the end of reading, and a tick after being away replays reading, answering and the timeout. Closing, reloading or hiding the page never pauses or resets the watchdog.
- **Not saved:** Endless and every debug mode (unlimited, chosen date, no timer, scroll-only, `?depth`) never read or write the save (`canPersistDaily`). No storage is an expected condition: the game just doesn't persist. A corrupt or mismatched save is never silently reset: it is removed, a visible notice says why, and the day starts fresh.
- **Field Manual save (`src/game/manual-save.ts`, `ManualStore` in `src/game/manual.ts`):** version 2 under `nullion.manual.v2` (debug: `nullion.debug.manual.v2`). For each `(entry, layer)` appearance it keeps the first-sighting stamp `{ at, puzzle, prompt? }`, plus the set of "wet" stamps not yet viewed (unread). `main.ts` supplies the sighting context (puzzle, current prompt). Production migrates the old shared `nullion.manual.v1` key once (undated stamps); debug builds never touch it. A corrupt save is removed with a visible notice. Sightings of entries or layers that no longer exist are dropped with a notice naming them, and the cleaned save is written back. The debug inspector's `Unlock all` toggle is an in-memory overlay that never changes saved discoveries.
- **End card:** counts down to local midnight, links into the Field Manual with any unread count, and offers a reload once the next puzzle opens.
