# User profile plan: player icon, player menu, achievements

Written 2026-11-29 to pick up later. It covers what's built, what the owner has decided, and the open achievement design.

## Built so far (debug-only)

| Commit | What |
|---|---|
| `9dca28c` | Removed the first scaffold (badge, dossier, loadout). It's recoverable from `92577ff` but not worth recovering. |
| `b3965db` | **Player icon** (`src/ui/player-icon.ts`): a copy of the scene cursor in its amber corner brackets, in the top-left dock beside the book. It copies the live cursor form (via `Scene.cursorLook()`) and replays the morph (white flash, bump, 6 sparkles, 240 ms). |
| `e1739f8` | **Player menu** (`src/ui/player-menu.ts`), opened from the icon. It has six tabs: You, History, Achievements, Cursor, Consumables and Tapes. You and History read the real per-day stats (`readStats` in `src/game/stats.ts`) through a debug Real/Sample switch. The other four tabs show sample data from `src/debug/player-sample.ts`. Equipping a hat or a bracket colour updates the icon immediately (in memory only). Unseen achievements put a badge on the icon. |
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

## Achievement proposal (not yet decided)

### 1. Rarity: reuse the tier ladder

Each achievement gets one of the 7 tiers (Off-by-one → Bit Flip), which keeps the game's one meaning of rarity: harder to reproduce.

- **Now (a designed estimate):** set by hand, then checked against the player-profile simulation (`scripts/endless-sim.py`), which can roughly estimate rates like a perfect day or reaching the Landauer limit. Label these as estimates in the data.
- **Later (measured):** "% of players who have it" once the planned backend exists (`docs/decisions.md`, hosting). Recalibrate the tiers from that, the way the Field Manual measures its rarity (`src/game/rarity.ts`).

### 2. Badges: height shows rarity, a real object on the face

The menu's badges are only colour swatches for now.

- **Height = rarity.** The plate gets more stacked memory-frame slices the rarer it is (the UI's elevation system, `docs/ui-style.md` §3): 1 slice for Off-by-one, up to a tall, glowing stack for Bit Flip.
- **The face is a thing, not a colour.** It shows a small physical object from the world (`docs/art-style.md`, "things, not symbols"). For example, Syscall could be a miniature of the Kernel gate setpiece. The tint can stay the layer's colour.
- **Unearned:** a flat, unlit plate with a dark silhouette of the object. **Hidden:** just the plate.

### 3. Achievements are computed from records, never stored as events

Like stats, which are recomputed from per-day records and never stored, achievements are pure functions over the records that already exist: stats days, the Endless best, and the Field Manual save.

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

## Open questions for the owner

1. **Rarity:** the tier ladder, with a designed estimate now and measured % later?
2. **Badges:** stacked-slice plates with a world object on the face, or another direction? (A Lavish mock of all 7 tiers, earned and unearned, would settle it.)
3. **The list:** does the owner write it, or does an agent draft about 20 in `writing/achievements.md` (`status: draft`) for the owner to rewrite?
4. **Consumable metaphor:** checkpoints, eFuses, or plain words?

## Known gaps in the prototype

- Equipped cosmetics are in memory only (lost on reload), and the hat shows only on the dock icon, not on the scene cursor.
- The hat pixel art is a placeholder.
- The sample achievement names are in code (`src/debug/player-sample.ts`) until the real list exists.
- Tapes are sample data. A finished Endless run isn't recorded as a tape yet; today only the best depth is kept (`nullion.endless.best`).
