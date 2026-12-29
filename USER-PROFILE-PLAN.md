# User profile plan: player icon, player menu, achievements

Written 2026-11-29 to pick up later. It covers what's built, what the owner has decided, and the open achievement design.

## Built so far (debug-only)

| Commit | What |
|---|---|
| `9dca28c` | Removed the first scaffold (badge, dossier, loadout). It's recoverable from `92577ff` but not worth recovering. |
| `b3965db` | **Player icon** (`src/ui/player/player-icon.ts`): a copy of the scene cursor in its amber corner brackets, in the top-left dock beside the book. It copies the live cursor form (via `Scene.cursorLook()`) and replays the morph (white flash, bump, 6 sparkles, 240 ms). |
| `e1739f8` | **Player menu** (`src/ui/player/player-menu.ts`), opened from the icon. It has six tabs: You, History, Achievements, Cursor, Consumables and Tapes. You and History read the real per-day stats (`readStats` in `src/game/stats.ts`) through a debug Real/Sample switch. The other four tabs show sample data from `src/debug/player-sample.ts`. Equipping a hat or a bracket colour updates the icon immediately (in memory only). Unseen achievements put a badge on the icon. |
| `b092ccd` | Menu words moved to `writing/player.md`. The You headline is now the deepest layer reached ("29 days down" was ambiguous). |

Mounted from `src/debug/menu.ts`. Production builds contain none of it.

The design review pages live in `.lavish/player-menu/` (gitignored).

## Decided (owner, 2026-11-29)

- **Icon:** the cursor. Outside play it shows the arrow on the title and, on the end card, the form the day finished in. It does **not** copy the low-time red. **Bracket colour is a cosmetic slot.**
- **Menu:** `/proc/self` is a *style*, not a mini OS. Labels are plain English and controls are real buttons. The Unix part is only a dim `$ cat` path per tab and the hex achievement counter.
- **Tabs:** You · History · Achievements · Cursor · Consumables · Tapes.
- **Content:** lifetime stats, depth-per-day history, achievements, consumables, Endless tapes, cursor cosmetics. Field Manual progress stays in the book. Export and sync stay in Settings.
- **Cosmetics are separate from achievements.** For example, a Santa hat is free for everyone for a limited time, and an easter egg can make it permanent ("kept"), which also earns an achievement.
- **Consumables:** Endless and True Endless only **for now**, to revisit after playtests (no permanent rule). The metaphor is still open: checkpoints, eFuses, or plain words (the menu uses plain words: Revive, Extra heart, Fast-dive).
- **Achievement rewards:** cosmetics, the Landauer fast-dive unlock, "and more". Kept flexible.
- **Words** go in `writing/`, the one place the owner indexes to keep prose consistent.

## Achievements: decided (owner, achievements design session, 2026-12-03)

The review page was `.lavish/achievements/achievements.html` (gitignored).

- **Rarity reuses the tier ladder**, a designed estimate now (marked `est.` in the pop-up) and measured later.
- **Works on my machine** sits off the ladder, as it does for answers: it is the tier for joke and booby-prize
  achievements.
- **Plates:** a stack of memory frames as tall as the tier (1 slice for Off-by-one, 7 for Bit Flip) under a face.
  **The face is the tier's rarity icon** (`src/ui/tier-icons.ts`), not a per-achievement object; the name under
  the plate and the pop-up tell achievements apart. The icon acts out its bug on hover.
- **Rarity icons everywhere:** the same R2 icons replaced the cursor-pose tier icons across the game, and the
  reveal's tier name acts out its bug (shipped in `1c0b9df4`).
- **Locked:** the dark silhouette under a dark padlock. **Earned, not yet opened:** lit behind a gold padlock that
  rattles; clicking springs it open and drops it off (or "Open all n"). No "sealed" label, no NEW tag, no tape.
- **Hidden:** a faceless plate at its tier's true height, so its rarity shows and its identity doesn't.
- **Tally:** a rarity stack, every tier top to bottom, rarest last, each a bar filled left to right with `n/m`.
- **Layout:** shelves per group, plates bottom-aligned; clicking a plate opens a left-aligned pop-up (name as the
  title, then the tier's icon and name, the description, then when it was earned, what it unlocks, or progress).
  No hex counter: just "n of m earned".
- **Words:** sentence case in the body font, never all caps (achievements only for now).
- **Earning one:** tier-scaled (E3): a toast for the common tiers, push and fly into the cursor icon from Memory
  leak up. Queued during prompts; played when the reveal or end card settles, rarest last; more than three
  collapse to "+n more".
- **Where:** a tab in the player menu, not a separate trophy key (`docs/ui-style.md` §10 updated).
- **The list:** none yet. Placeholders with lorem ipsum names test the system in the debug build
  (`src/debug/achievement-placeholders.ts`); the real list and its words are the owner's, later.

### Built (debug-only)

- `src/game/achievements.ts`: definitions, `computeAchievements` over the records (daily days, the Endless run
  log, the Field Manual count) with progress helpers that also say when a goal was first met, and the one piece
  of saved state: which earned achievements have been opened (`nullion.achievements.opened`).
- `src/ui/player/achievement-earned.ts` (+ `.css`): the earn animation, played by the debug build once the end card settles
  (records only change when a day or run ends, so "queued during prompts" holds by construction); Events →
  Achievement earned demos each tier and five at once.
- `src/ui/player/achievements-tab.ts` (+ `.css`): the tab. `src/ui/player/achievements-tab.test.ts` checks every plate's state
  and tier from fixture records.

## Achievement proposal (history: the 2026-11-29 draft)

### 1. Rarity: reuse the tier ladder

Each achievement gets one of the 7 tiers (Off-by-one → Bit Flip), which keeps the game's one meaning of rarity: harder to reproduce.

- **Now (a designed estimate):** set by hand, then checked against the player-profile simulation (`scripts/endless-sim.py`), which can roughly estimate rates like a perfect day or reaching the Landauer limit. Label these as estimates in the data.
- **Later (measured):** "% of players who have it" once the planned backend exists (`docs/decisions.md`, hosting). Recalibrate the tiers from that, the way the Field Manual measures its rarity (`src/game/rarity.ts`).

### 3. Achievements are computed from records, never stored as events

Like stats, which are recomputed from per-day records and never stored, achievements are pure functions over the records that already exist: stats days, the Endless run log, and the Field Manual save.

- **Retroactive:** existing players get credit on day one, and the count can never drift from their history.
- **Only easter eggs need new saved flags.**
- **Where things live:** conditions and tiers in code (`src/game/`, DOM-free and tested); names and descriptions in `writing/achievements.md`.

### 4. First-draft list (placeholder names, for the owner to rewrite)

| Group | Ideas |
|---|---|
| **Descent** | Syscall (first Kernel crossing) · VM exit (Ring −1) · SMI (Ring −2) · One in a Nullion (Ring −3, a perfect day) |
| **Answers** | First Bit Flip · Full trace (all 7 tiers in one day) · Fencepost (7 Off-by-ones in a day, an affectionate booby prize) · Fooled (fall for the Works-on-my-machine fake-out 10 times) |
| **Showing up** | Uptime 7 / 30 / 100 (based on **best** streak, not current) · Resumed from suspend (back after a two-week gap) · Power of two (play puzzle #64, #128, #256…) |
| **Endless** | Kernel in under 5 minutes · Running on one heart (cross 1,000 frames with 1 heart left) · Landauer (unlocks the fast-dive) · Lucid (wake the machine from True Endless) |
| **Field Manual** | Field notes 25 / 100 · Chapter complete (every entry in one layer) · A rare critter sighting |
| **Secret** | The table-check easter egg · the Santa hat's "kept" egg · **Heisenbug** (only earned while the menu is closed, so it can never be watched happening) |

### Concerns

- **Streaks:** achievements tied to the current streak punish a missed day (Wordle-style streak anxiety). Use the best streak.
- **Rewards:** don't make cosmetics depend only on long grinds ("play 365 days"). Easter eggs and limited-time items are the friendlier way to hand them out.
- **Estimated tiers are guesses until playtests.** Mark them as such.

## Decided (owner, design session 2, 2026-12-14, `.lavish/void-achievements/`)

- **The list:** Claude drafts the mechanics (condition, tier, group, reward) for about 30 achievements from the
  2026-11-29 table; names and descriptions stay blank for the owner to write.
- **Revives:** none until playtests show runs ending in frustration; then at most one per run, and a revived run is
  marked.
- **Run log keeps answers now:** `RunResult` gains each round's prompt, answers and tiers (a save-format change, minor
  bump), so past runs can become tapes later; the tapes UI waits. **Built 2026-12-25**, for days too, with the
  rejected guesses (`src/game/round-record.ts`).
- **Machine unlocks:** not this round; the list keeps a reward slot that says "a machine", and its conditions are
  decided when a second machine is being drawn.
- **Fast-dive:** one quick-jump mechanism with the Landauer limit as its first stop is the lead, not final until the
  owner has judged graphics prototypes.

## Open questions for the owner

1. **The list and its words:** to write later (owner, 2026-12-03: placeholders for now).
2. **Consumable metaphor:** checkpoints, eFuses, or plain words?

## Known gaps in the prototype

- Equipped cosmetics are in memory only (lost on reload), and the hat shows only on the dock icon, not on the scene cursor.
- The hat pixel art is a placeholder.
- The achievements are placeholders (`src/debug/achievement-placeholders.ts`) until the real list exists.
- Tapes are sample data. A finished Endless run isn't recorded as a tape yet; today only the best depth is kept (`nullion.endless.best`).
