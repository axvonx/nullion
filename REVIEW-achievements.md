# Achievements: the mechanics for the real list (draft, 2026-12-17; revised 2026-12-25)

This sheet holds the mechanics for 49 achievements, drafted from the 2026-11-29 table in `USER-PROFILE-PLAN.md`
(design session 2, 2026-12-14: "Claude drafts the mechanics … names and descriptions stay blank for the owner"). Each
item gives a condition, a tier (an estimate, marked `est.` in play, checked later against `scripts/endless-sim.py` and
then measured), a shelf, and a reward where there is one. **Names and descriptions are yours**: write them in the
item's `owner:` line, or later in `writing/achievements.md`.

**Ranking.** "Needs you" comes first: items that need new saved data (a save-format change, so a minor bump) or a
definition only you can give. Then the shelves in the game's order (descent, answers, showing up, Endless, Field
Manual), most recommended first within each. Ticked means Claude recommends building it. Every ticked item outside
"Needs you" can be computed from records that exist today (`src/game/achievements.ts`: daily days with each round's
tier, the Endless run log, the Field Manual count).

**Revised 2026-12-25.** Sixteen new items (35 to 50) and a new definition for item 4, mostly about *how* you played;
their `handle` is only a label for you to replace. Tiers of the daily and depth items now come from a simulation:
off the days or runs a good player needs, roughly a week is Off-by-one, three weeks Null pointer, two months Memory
leak, a year Race condition, longer Heisenbug, and out of reach for most Bit Flip. The simulated players are guesses
(`scripts/endless-sim.py`'s profiles), so all tiers stay `est.`. Works on my machine marks jokes, whatever their rate.

**First release (owner, 2026-12-28): every ticked item, Endless included.** Endless is open again, so its seven ticked items (27 to
32, and 49) join the daily and Field Manual ones; none needs new saved data. **In every Endless item:** a run that jumped by fast travel earns no
depth achievement, and a run ended early from the menu doesn't count as finished.

**Tier spread** of the 39 ticked items: Off-by-one 5 · Null pointer exception 6 · Memory leak 10 · Race condition 5 · Heisenbug 4 · Bit Flip 1 · Error 1 · Works on my machine 7.

**Hand it back:** tick or untick, put names in `owner:` lines if you have them, then tell Claude "build the ticked
achievements". Claude then replaces `src/debug/achievement-placeholders.ts` with the real definitions in `src/game/`,
keeps any name you haven't written as a visible `TODO` in `writing/achievements.md`, and leaves the debug-only gate
in place until you say the list ships.

## Needs you

- [ ] **1. Hold on to one heart: cross 1,000 frames in Endless with one heart left** · endless · Heisenbug
  - needs you: the run log keeps only the hearts at the end of a run, not each round, so this needs a new field
    (the lowest hearts held while passing 1,000 frames; a save-format change, minor bump). The rounds' prompts, answers
    and rejected guesses are kept since 2026-12-25; the hearts are not.
  - why: the table's "Running on one heart"; the brink is the most dramatic state Endless has.
- [ ] **2. Reach the Kernel in an Endless run in under 5 minutes** · endless · Race condition
  - needs you: runs don't record how long they took. Needs a duration field (minor bump, same change as item 1).
  - risk: a speed goal rewards rushing, against the watchdog's calm pacing. Recommend leaving it out unless you want a
    speedrun thread.
- [ ] **3. Wake the machine from True Endless** · endless · Bit Flip · reward: a machine
  - needs you: it waits for the Nulland Void to define what waking means (`docs/void.md`). Keep the slot, build the
    condition when the Void does.
- [ ] **5. Keep the Santa hat (the easter egg that makes it permanent)** · secret · Race condition · hidden · reward: the hat, kept
  - needs you: needs the egg itself and its saved flag (both unbuilt), and the hat art is a placeholder.
- [ ] **6. Log every Field Manual entry for one layer** · field-manual · Memory leak
  - needs you: the records pass only the Field Manual's count, not which entries. Adding the entries is a change in
    how the records are built, not a save change (the Field Manual save already has them). Yes means Claude makes
    that change.
- [ ] **7. Log a rare critter (Bit Flip rarity in the Field Manual)** · field-manual · Heisenbug
  - needs you: same change as item 6, plus the Field Manual's own rarity (`src/game/rarity.ts`).

## How you played (new, 2026-12-25)

- [x] **41. All seven answers at Null pointer or deeper in one day** · answers · Race condition
  - handle: No common answers
  - why: the best pure skill goal here: no luck with a Bit Flip needed, only never settling for the obvious.
  - rate: 1 day in 137 for a good player, 1 in 19 for a strong one
- [x] **4. Two Heisenbugs in one day** · secret · Memory leak · hidden
  - handle: Heisenbug
  - why: once earned, its plate looks locked whenever you point at it and earned when you look away. Replaces the old
    condition (earned only while the menu is closed), which every achievement already met.
  - rate: 1 day in 53
  - build: the plate's trick is new work in the achievements tab, and must hold for touch and keyboard too
- [x] **44. The same answer accepted under two different prompts** · answers · Memory leak
  - handle: Polymorphism
  - why: the bank stores a term once with many tags, and this is the player discovering that. About 8,900 names sit in
    two or more approved categories ("set" is in 11).
  - needs: days played since 2026-12-25, when answers began to be kept
- [x] **35. The same final depth two days running** · descent · Null pointer exception
  - handle: Reproducible build
  - why: nobody aims for it, and it makes a middling day worth something.
  - rate: 1 day in 16
- [x] **36. Finish a day on exactly 15 frames, the syscall boundary** · descent · Null pointer exception
  - handle: Return address
  - why: an exact landing makes the last answer a choice: deeper is not better.
  - rate: 1 day in 14
- [x] **40. Reach the Kernel with nothing rarer than a Memory leak** · descent · Memory leak
  - handle: Unprivileged
  - why: steadiness instead of one lucky deep cut.
  - rate: 1 day in 59
- [x] **38. Two Race conditions back to back** · answers · Memory leak
  - handle: Data race
  - rate: 1 day in 34
- [x] **37. Cross into the Kernel on the seventh answer** · descent · Off-by-one
  - handle: Last-minute syscall
  - rate: 15% of days
- [x] **43. Miss the first two prompts and still reach the Kernel** · descent · Heisenbug
  - handle: Fault tolerant
  - why: a reason to keep going after a bad start.
  - rate: 1 day in 760, for a player who misses a tenth of prompts; more often for one who misses more
- [x] **42. Seven answers whose tiers read the same both ways, three or more tiers among them** · answers · Race condition
  - handle: Palindrome
  - why: it shows in the share row, so other players can spot it.
  - rate: 1 day in 338
- [x] **39. A Memory leak every day for seven days** · answers · Memory leak
  - handle: Never freed
  - risk: needs seven days in a row, so it carries a little of the streak anxiety the best-streak rule avoids.
  - rate: 1 week in 24
- [x] **45. A guess rejected here that is a right answer to another prompt** · answers · Works on my machine
  - handle: Type error
  - risk: many wrong guesses will match something among about 107,000 names, so it may come too early to be funny.
- [x] **47. Type `:q!` as an answer** · secret · Works on my machine · hidden
  - handle: Can't exit
  - why: TIS-100's hidden "crash the machine" opcode is its model.
  - build: matching ignores punctuation, so in some prompts `:q!` is offered as an answer called Q. It has to be caught
    before matching.
- [x] **48. Catch the Ring −3 periscope looking at the camera** · secret · Heisenbug · hidden
  - handle: It saw you
  - needs: the periscope's blink to report itself and a new saved flag; it goes with the pin `fourth-wall-breaks`.
- [x] **49. Run out of hearts inside the kernel layers (705 to 1,034 frames)** · endless · Works on my machine
  - handle: Actual kernel panic
  - why: every run that runs out ends on a KERNEL PANIC card; this one is true.
- [ ] **46. Answer "Name a type of bug" with the name of one of our tiers** · answers · Works on my machine
  - handle: Self-reference
  - why not ticked: one prompt, asked rarely, and the joke is ours rather than the player's.
- [ ] **50. End a run within 5 frames of the next layer** · endless · Works on my machine
  - handle: So close
  - why not ticked: it rubs in a loss, and the layer isn't visible as a near miss at that moment.

## Descent (daily)

- [x] **8. Cross the syscall boundary in a daily (Kernel, 15 frames)** · descent · Off-by-one
  - why: the intended typical day crosses it, so it's the first thing most players earn.
- [x] **9. Reach Firmware in a daily (31 frames)** · descent · Race condition
  - rate: 1 day in 239 for a good player, 1 in 22 for a strong one (was Null pointer exception)
- [x] **10. Reach Ring −1 in a daily (42 frames)** · descent · Heisenbug
  - rate: 1 day in 667 for a strong player, 1 in 16,667 for a good one (was Memory leak)
  - why: "a day of mostly deep cuts reaches Ring −1" (the layer design's intended feel).
- [x] **11. Reach Ring −2 in a daily (58 frames)** · descent · Bit Flip
  - rate: about 1 day in 200,000 even for a strong player (was Heisenbug)
  - why: by design it needs at least one Bit Flip.
- [x] **12. Reach Ring −3: a perfect day (91 frames)** · descent · Error · reward: a cosmetic (a bracket colour)
  - why: only 7 × 13 frames reaches it, the game's rarest daily result.
  - owner: Error, a rarity above Bit Flip, and the only achievement that has it (2026-12-25)

## Answers

- [x] **13. Type a Bit Flip** · answers · Memory leak
  - rate: 1 day in 32 (was Heisenbug)
  - why: the first time a player finds the one hand-picked answer of a prompt.
- [x] **14. Seven Off-by-ones in one day** · answers · Works on my machine
  - why: the table's "Fencepost", an affectionate booby prize: every answer was the most common one.
- [x] **15. Ten Works on my machine answers in all** · answers · Works on my machine
  - why: the table's "Fooled": typing the cute pick ten times over.
- [x] **17. Every round answered in one day (no misses)** · answers · Off-by-one
- [x] **18. Each answer as deep as the last or deeper, seven times in one day** · answers · Race condition
  - rate: 1 day in 108 (was Memory leak)
  - why: a day that reads as a descent; computable from the order of each day's tiers.
- [x] **19. Fifty answers at Race condition or deeper, in all** · answers · Memory leak
  - rate: about 66 days (was Race condition)
- [ ] **20. All seven tiers in one day, Works on my machine included** · answers · Bit Flip
  - why not ticked: it needs a Bit Flip and a Works on my machine on the same day, which makes it near-impossible
    rather than rare. Keep it if you want one achievement nobody gets.

## Showing up

- [x] **21. A best streak of 7 days** · showing-up · Off-by-one
  - why: best streak, never current, so a missed day costs nothing earned (the 11-29 concern about streak anxiety).
- [x] **22. A best streak of 30 days** · showing-up · Memory leak
- [x] **23. Play on puzzle #64, #128, #256 …** · showing-up · Null pointer exception
  - why: the table's "Power of two". #64 falls on 2027-01-28, so the first chance comes soon after launch.
- [x] **24. Come back after 14 days or more away** · showing-up · Works on my machine
  - why: the table's "Resumed from suspend"; it welcomes a returning player instead of shaming the gap.
- [x] **25. 100 dailies played in all** · showing-up · Race condition
- [ ] **26. A best streak of 100 days** · showing-up · Heisenbug · reward: a cosmetic
  - why not ticked: rewarding only a long grind is what the 11-29 concerns warned against. Without a reward it's
    fine; tick it if so.

## Endless

- [x] **27. Finish an Endless run (ended early from the menu doesn't count)** · endless · Off-by-one
- [x] **28. Reach System call entry in Endless (705 frames)** · endless · Null pointer exception
- [x] **29. Reach the Hypervisor in Endless (1,425 frames)** · endless · Memory leak
  - rate: a good player reaches the rings (1,325) in 39% of runs, a casual one in 3% (was Race condition)
- [x] **30. Reach the Landauer limit (2,500 frames)** · endless · Heisenbug · reward: the fast-dive to Landauer
  - rate: 11% of a good player's runs, none of a casual one's (was Bit Flip)
  - why: the reward decided on 11-29; quick jump's first stop (pin quick-jump).
- [x] **31. End a run from the menu while hearts were left** · endless · Works on my machine
  - why: a clean shutdown; uses the run log's "ended early" flag.
- [x] **32. Ten Endless runs finished (ended early doesn't count)** · endless · Null pointer exception

## Field Manual

- [x] **33. Log 25 Field Manual entries** · field-manual · Null pointer exception
- [x] **34. Log 100 Field Manual entries** · field-manual · Memory leak

## Rejected before

- **16. A whole day with no answer** (cut 2026-12-25, owner agreed): it rewards walking away from the game.
