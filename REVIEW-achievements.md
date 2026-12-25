# Achievements: the mechanics for the real list (draft, 2026-12-17)

This sheet holds the mechanics for about 30 achievements, drafted from the 2026-11-29 table in `USER-PROFILE-PLAN.md`
(design session 2, 2026-12-14: "Claude drafts the mechanics … names and descriptions stay blank for the owner"). Each
item gives a condition, a tier (an estimate, marked `est.` in play, checked later against `scripts/endless-sim.py` and
then measured), a shelf, and a reward where there is one. **Names and descriptions are yours**: write them in the
item's `owner:` line, or later in `writing/achievements.md`.

**Ranking.** "Needs you" comes first: items that need new saved data (a save-format change, so a minor bump) or a
definition only you can give. Then the shelves in the game's order (descent, answers, showing up, Endless, Field
Manual), most recommended first within each. Ticked means Claude recommends building it. Every ticked item outside
"Needs you" can be computed from records that exist today (`src/game/achievements.ts`: daily days with each round's
tier, the Endless run log, the Field Manual count).

**Tier spread** of the 25 ticked items: Off-by-one 4 · Null pointer 5 · Memory leak 4 · Race condition 3 · Heisenbug 2
· Bit Flip 1 · Error 1 · Works on my machine 5, roughly the pyramid the tally shelf draws.

**Hand it back:** tick or untick, put names in `owner:` lines if you have them, then tell Claude "build the ticked
achievements". Claude then replaces `src/debug/achievement-placeholders.ts` with the real definitions in `src/game/`,
keeps any name you haven't written as a visible `TODO` in `writing/achievements.md`, and leaves the debug-only gate
in place until you say the list ships.

## Needs you

- [ ] **1. Hold on to one heart: cross 1,000 frames in Endless with one heart left** · endless · Heisenbug
  - needs you: the run log keeps only the hearts at the end of a run, not each round, so this needs a new field
    (the lowest hearts held while passing 1,000 frames; a save-format change, minor bump). Say yes and it rides
    along with the run-log change design session 2 already decided (each round's prompt, answers and tiers).
  - why: the table's "Running on one heart"; the brink is the most dramatic state Endless has.
- [ ] **2. Reach the Kernel in an Endless run in under 5 minutes** · endless · Race condition
  - needs you: runs don't record how long they took. Needs a duration field (minor bump, same change as item 1).
  - risk: a speed goal rewards rushing, against the watchdog's calm pacing. Recommend leaving it out unless you want a
    speedrun thread.
- [ ] **3. Wake the machine from True Endless** · endless · Bit Flip · reward: a machine
  - needs you: it waits for the Nulland Void to define what waking means (`docs/void.md`). Keep the slot, build the
    condition when the Void does.
- [ ] **4. Heisenbug: earned only while nobody is watching** · secret · Heisenbug · hidden
  - needs you: the 11-29 idea is "only earned while the menu is closed". Every achievement is already granted with
    the menu closed (on the end card), so as written it is free. A definition that keeps the joke: earned on the
    first day you play with the achievements tab never opened before. Say yes to that, or give your own.
- [ ] **5. Keep the Santa hat (the easter egg that makes it permanent)** · secret · Race condition · hidden · reward: the hat, kept
  - needs you: needs the egg itself and its saved flag (both unbuilt), and the hat art is a placeholder.
- [ ] **6. Log every Field Manual entry for one layer** · field-manual · Memory leak
  - needs you: the records pass only the Field Manual's count, not which entries. Adding the entries is a change in
    how the records are built, not a save change (the Field Manual save already has them). Yes means Claude makes
    that change.
- [ ] **7. Log a rare critter (Bit Flip rarity in the Field Manual)** · field-manual · Heisenbug
  - needs you: same change as item 6, plus the Field Manual's own rarity (`src/game/rarity.ts`).

## Descent (daily)

- [x] **8. Cross the syscall boundary in a daily (Kernel, 15 frames)** · descent · Off-by-one
  - why: the intended typical day crosses it, so it's the first thing most players earn.
- [x] **9. Reach Firmware in a daily (31 frames)** · descent · Null pointer exception
- [x] **10. Reach Ring −1 in a daily (42 frames)** · descent · Memory leak
  - why: "a day of mostly deep cuts reaches Ring −1" (the layer design's intended feel).
- [x] **11. Reach Ring −2 in a daily (58 frames)** · descent · Heisenbug
  - why: by design it needs at least one Bit Flip.
- [x] **12. Reach Ring −3: a perfect day (91 frames)** · descent · Error · reward: a cosmetic (a bracket colour)
  - why: only 7 × 13 frames reaches it, the game's rarest daily result.
  - owner: Error, a rarity above Bit Flip, and the only achievement that has it (2026-12-25)

## Answers

- [x] **13. Type a Bit Flip** · answers · Heisenbug
  - why: the first time a player finds the one hand-picked answer of a prompt; rarer than Ring −1 per player.
- [x] **14. Seven Off-by-ones in one day** · answers · Works on my machine
  - why: the table's "Fencepost", an affectionate booby prize: every answer was the most common one.
- [x] **15. Ten Works on my machine answers in all** · answers · Works on my machine
  - why: the table's "Fooled": typing the cute pick ten times over.
- [x] **16. A whole day with no answer (still at Application)** · answers · Works on my machine
  - why: a booby prize that turns the worst day into something.
- [x] **17. Every round answered in one day (no misses)** · answers · Off-by-one
- [x] **18. Each answer as deep as the last or deeper, seven times in one day** · answers · Memory leak
  - why: a day that reads as a descent; computable from the order of each day's tiers.
- [x] **19. Fifty answers at Race condition or deeper, in all** · answers · Race condition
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

- [x] **27. Finish an Endless run** · endless · Off-by-one
- [x] **28. Reach System call entry in Endless (705 frames)** · endless · Null pointer exception
- [x] **29. Reach the Hypervisor in Endless (1,425 frames)** · endless · Race condition
  - why: the simulation puts the rings in 17% of runs.
- [x] **30. Reach the Landauer limit (2,500 frames)** · endless · Bit Flip · reward: the fast-dive to Landauer
  - why: the reward decided on 11-29; quick jump's first stop (pin quick-jump).
- [x] **31. End a run from the menu while hearts were left** · endless · Works on my machine
  - why: a clean shutdown; uses the run log's "ended early" flag.
- [x] **32. Ten Endless runs finished** · endless · Null pointer exception

## Field Manual

- [x] **33. Log 25 Field Manual entries** · field-manual · Null pointer exception
- [x] **34. Log 100 Field Manual entries** · field-manual · Memory leak
