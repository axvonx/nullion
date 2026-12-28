# Musical critters in the game: plan

> Built in one session by the agent that wrote it, on branch `musical-critters` (worktree `~/nullion-wt-music`), then reviewed once by a fresh agent.

**Goal:** on about 85% of days the squeezebox walker or the barrel organ plays one of two tunes, as the design says.
**Spec:** `docs/superpowers/specs/2026-12-27-musical-critters-in-game-design.md`

**Shape:** the game decides whether a day has music and which tune (`src/game/music.ts`). The room decides which of the two plays, since
only the workshop's draw knows whether the organ is about; the rule is one function in `play.js`. The room hands the player's place to
the game as the Audio Driver's room does; `StageMusic` plays the track; its place goes back to the room as `SP_SONG`.

## Constraints

- The Audio Driver's tests (`stage-music.test.ts`, "the Audio Driver's music" in `dive.test.ts`) stay green **unchanged**.
- The shared workshop `/Users/axvon/nullion/.lavish/fidelity` is not touched: rooms are built from a clone in the worktree. Every
  source change goes to `design/fidelity/` too.
- Only Application's and Userspace's packed rooms, and the shared `play.js` part of the others, may change.
- One heavy job at a time beside headless Chrome (`slot.sh`), Chrome muted.

## Review focus (each has a test in the task named)

1. The organ is dealt but sent home for lack of a place: a music day must never lose its player (3).
2. Phones have fewer places: the player always gets one (3, 5).
3. Sound off, offline or not yet loaded: the picture goes on by itself and nothing throws (2, 4).
4. The room is built again in mid-phrase (graphics taken away, window resized): the picture joins where the sound is (4).
5. The title is up, or the day is over: no music before the first prompt (4).

## Tasks

- [x] **1. The day** `src/game/music.ts` + test. `musicOf(day, mode): Tune | undefined` with `type Tune = 'daisy' | 'idle'`; the Audio
  Driver's day (`rng(day * 6151 + 17)() < 1 / 16`, as in `play.js`) and about one other day in eleven have none; tunes alternate from one
  music day to the next; Endless gets the other. Tests: 83 to 87% of 730 days, never on the Audio Driver's, alternation, and that the
  packed `play.js` still holds the same constants.
- [x] **2. The recordings** `design/musical/src/game.mjs` writes `src/audio/music/{squeeze,organ}-{daisy,idle}.m4a` and `tracks.json`
  (turns, `hold`: the moment in each rest where silence may be put in, padding for the codec). `src/audio/tracks.ts`: `trackOf(player, tune,
  rest)` gives `{ url, turns, secs, start }` laid out with rests of `rest` seconds (default 20); `layOut(buffer)` builds the loop. Tests:
  no turn overlaps, every note inside its turn, files under 0.5 MB, loop length.
- [x] **3. The rooms** `props3t/music.js` (both drawings, worn only by the day's player), `play.js` (`musician(n)`, its place kept),
  `props3t-critters.js` (a walk by the music), `build.py`. Check over 730 days in node: who plays, never two, never none.
- [x] **4. The game** `RoomHooks.music`, `Room.stage` with the player's key, `Dive.hearStage` (typing, reveal, first prompt), `StageMusic` for
  any track, `director` with one other voice during a phrase, `mount.ts`, `sound.ts`. Tests beside the Audio Driver's.
- [x] **5. Debug and docs** settings for player, tune and rest, `?music=<player>-<tune>`; `docs/sound.md`, `docs/world3d.md`, `docs/debug.md`,
  `CHANGELOG.md` (minor).
- [x] **6. Checks** level against the pilot's in an offline render; picture against sound in workers and frames; pictures of both critters in
  both shapes; whole test run, typecheck, both builds; fresh review; then a link for the owner.
