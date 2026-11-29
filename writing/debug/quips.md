# Dynamic Reveal Quips (Debug)

Prose pools for the debug-only dynamic reveal quip engine (`src/debug/quip-engine.ts`).
Uses the strict `writing/` grammar (`src/data/writing-format.ts`), but lives under `writing/debug/` so production builds never bundle it.
All lines must stay `<= 60` characters even after `{layer}` is replaced with the longest Endless layer name (`Photolithography & Lattice`, 26 chars).

## quips.neutral.off-by-one
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on an Off-by-one answer (neutral fallback or Round 0)
max: 60
status: draft

- First thing on everyone’s mind.
- Counts, and almost everyone said it.
- Right at the top of the list.
- Hard to miss. Easy to guess.
- The default answer for a reason.

## quips.neutral.womm
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on a Works on my machine answer (neutral fallback or Round 0)
max: 60
status: draft

- Felt obscure. Half the room picked it.
- Everyone’s favorite “secret” answer.
- Clever, and somehow still crowded.
- A niche pick that isn’t niche anymore.
- Reproduced locally by almost everyone.

## quips.neutral.npe
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on a NullPointerException answer (neutral fallback or Round 0)
max: 60
status: draft

- A step past the obvious.
- Common enough, though not first to mind.
- Past the front row, still well known.
- A familiar name, just slightly buried.
- You skipped the headline and grabbed this.

## quips.neutral.leak
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on a Memory leak answer (neutral fallback or Round 0)
max: 60
status: draft

- Most players walked right past this one.
- Quietly sitting below the surface.
- Fewer people think to look here.
- Starting to thin out down here.
- Not many reached this far back.

## quips.neutral.race
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on a Race condition answer (neutral fallback or Round 0)
max: 60
status: draft

- Hard to reproduce. Few players landed here.
- Now you’re pulling from the back shelf.
- Rare timing. Almost nobody grabs this.
- Only a handful of players remember this.
- Blink and you’d have missed it.

## quips.neutral.heisenbug
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on a Heisenbug answer (neutral fallback or Round 0)
max: 60
status: draft

- Usually disappears the second you think of it.
- A deep cut. Almost everyone misses this.
- That one hides from nearly everyone.
- You weren’t supposed to spot that.
- Barely on the map, and you still found it.

## quips.neutral.bitflip
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on a Bit Flip answer (neutral fallback or Round 0)
max: 60
status: draft

- Cosmic ray territory. Almost nobody finds this.
- One stray particle in a million guesses.
- The rarest answer on the board. You found it.
- Statistically unlikely, yet here you are.
- Nobody expects anyone to type that.

## quips.neutral.timeout
where: the reveal line under the answer, when no dynamic pattern fires
when: the watchdog expires with no valid answer (neutral fallback or Round 0)
max: 60
status: draft

- No answer, so no frames this round.

## quips.dim.shallow
where: the reveal line under the answer
when: the player has been consistently landing shallow answers (Off-by-one / WOMM / NPE)
max: 60
vars: {layer}
status: draft

- Holding steady near the top frames.
- Holding steady in the shallow end.
- Staying comfortably close to {layer}.
- One frame at a time up here.

## quips.dim.deep
where: the reveal line under the answer
when: the player has been consistently landing deep answers (Race condition and deeper)
max: 60
vars: {layer}
status: draft

- Straight through {layer}. No stalls.
- Living down in the deep end of the stack.
- Consistently pulling from the bottom shelf.
- Another deep cut. Not slowing down.

## quips.dim.break-up
where: the reveal line under the answer
when: the player breaks sharply deeper than their established shallow baseline
max: 60
vars: {layer}
status: draft

- Flat baseline, then an abrupt spike.
- Out of nowhere, straight into {layer}.
- Broke off the surface in one jump.
- Sharp recovery. Straight down the stack.

## quips.dim.break-down
where: the reveal line under the answer
when: the player drops sharply shallower than their established deep baseline (or fades late in Endless)
max: 60
status: draft

- Early peak frame, steady decay since.
- Back toward the surface after all that digging.
- Losing depth after a strong stretch.
- Taking a breather after the deep end.

## quips.dim.fuzzer
where: the reveal line under the answer
when: the player has been submitting multiple rejected guesses before landing an answer
max: 60
status: draft

- Threw inputs at the parser until one stuck.
- Brute-forcing the prompt one guess at a time.
- Noisy input stream. Something finally matched.

## quips.dim.womm-habit
where: the reveal line under the answer
when: the player repeatedly lands on Works on my machine answers
max: 60
status: draft

- Works on your machine. Nowhere else.
- Committed to the cliché picks this run.
- Collected another WOMM. Testing the glitch shader.

## quips.dim.cleaned-up
where: the reveal line under the answer
when: a previously noisy fuzzer lands a clean first-try answer
max: 60
status: draft

- Stopped fuzzing. Found a clean symbol.
- Noise cleared. First-try match.

## quips.dim.reflexive
where: the reveal line under the answer
when: the player consistently submits answers very early in the clock
max: 60
status: draft

- Muscle memory beat the parser.
- Zero-latency keyboard response.
- Snap-locking prompts before the clock moves.

## quips.dim.clock-rider
where: the reveal line under the answer
when: the player consistently deliberates deep into the watchdog timer
max: 60
status: draft

- Milking every last tick on the watchdog.
- Consistently cutting it close on the clock.
- No rush. The watchdog can wait.

## quips.dim.idle-skipper
where: the reveal line under the answer
when: the player repeatedly lets rounds time out with zero keystrokes
max: 60
status: draft

- Skipped that branch. Zero keystrokes.
- Hands off the keyboard on that one.

## quips.dim.oscillating
where: the reveal line under the answer
when: the player alternates between shallow and deep extremes across rounds
max: 60
status: draft

- No stable depth. Just alternating extremes.
- Feast or famine across this stack.
- Swinging from surface to basement and back.

## quips.pair.fuzzer-deep
where: the reveal line under the answer
when: both fuzzer and deep habits are active on the same round
max: 60
status: draft

- High input rate. Still unwinding deep.
- Flooded the parser, still landed deep.

## quips.pair.fuzzer-shallow
where: the reveal line under the answer
when: both fuzzer and shallow habits are active on the same round
max: 60
status: draft

- High input rate. Still dropping one frame.
- Threw guesses at it. Still took the default.

## quips.pair.clock-rider-shallow
where: the reveal line under the answer
when: both clock-rider and shallow habits are active on the same round
max: 60
status: draft

- Full clock spent. Returned a surface frame.
- Still hugging the clock. Still dropping one frame.

## quips.pair.clock-rider-deep
where: the reveal line under the answer
when: both clock-rider and deep habits are active on the same round
max: 60
vars: {layer}
status: draft

- Took every second. Found the deep symbol.
- Burned the clock, yet landed in {layer}.

## quips.pair.reflexive-shallow
where: the reveal line under the answer
when: both reflexive and shallow habits are active on the same round
max: 60
status: draft

- Still locking fast. Still hugging the surface.
- Instant submit. One frame down.

## quips.pair.reflexive-deep
where: the reveal line under the answer
when: both reflexive and deep habits are active on the same round
max: 60
vars: {layer}
status: draft

- Zero-latency submit into {layer}.
- Still twitch-locking. Still unwinding deep.

## quips.pair.womm-habit-break-up
where: the reveal line under the answer
when: a chronic WOMM player suddenly breaks up into a rare tier
max: 60
status: draft

- Leaned on WOMM all stack, then pulled a real cut.

## quips.stakes.brink
where: the reveal line under the answer in Endless mode
when: the player drops down to their final heart
max: 60
status: draft

- One heart left. Still refusing to segfault.
- Down to the last heart. Watch the clock.

## quips.stakes.healed
where: the reveal line under the answer in Endless mode
when: a Bit Flip restores a lost heart
max: 60
status: draft

- Bit Flip patched a heart back in.
- Cosmic ray bought you another heart.

## quips.stakes.new-best
where: the reveal line under the answer in Endless mode
when: the player passes their personal best Endless depth
max: 60
status: draft

- Deeper than you’ve ever been.
- New personal depth record on this run.

## quips.stakes.milestone-ring-2
where: the reveal line under the answer in Endless mode
when: the player crosses into Ring -2 (SMM) for the first time in the run
max: 60
status: draft

- Below the hypervisor. Time stops down here.
- Entered Ring -2. The OS is frozen above you.

## quips.stakes.milestone-uarch
where: the reveal line under the answer in Endless mode
when: the player crosses into Microarchitecture for the first time in the run
max: 60
status: draft

- Past the firmware, into branch predictors.
- Inside microarchitecture. Bare metal ahead.

## quips.stakes.milestone-landauer
where: the reveal line under the answer in Endless mode
when: the player crosses into Landauer Limit for the first time in the run
max: 60
status: draft

- Thermodynamic floor. One bit at a time.
- Landauer’s limit. Nowhere deeper to go.

## quips.one-off.deleted-better
where: the reveal line under the answer
when: the player typed a valid deeper answer, backspaced out of it, and submitted a shallower one
max: 60
status: draft

- Had a deeper symbol. Backspaced out of it.
- Typed a rarer answer, then talked yourself out.

## quips.one-off.hint-baiter
where: the reveal line under the answer
when: the player fires two quick short probes to trigger the hint
max: 60
status: draft

- Paid the two-guess toll for the hint.
- Two probe inputs to unlock the hint. Clean.

## quips.one-off.autocorrect-rescue
where: the reveal line under the answer
when: significant fuzzy matching saves a rare answer (or saves the player repeatedly)
max: 60
status: draft

- Saved by fuzzy matching. Barely.
- The parser is doing heavy lifting today.

## quips.one-off.duplicate-freeze
where: the reveal line under the answer
when: the player repeatedly tries to submit an answer already locked on the stack
max: 60
status: draft

- Still on the stack from earlier.
- Tried to push a frame that’s already there.

## quips.one-off.sub-2s-sniper
where: the reveal line under the answer
when: the player lands a rare answer cleanly in under two seconds
max: 60
status: draft

- Sub-two-second submit. Either genius or cached.
- Under two seconds for a rare cut.

## quips.one-off.watchdog-commit
where: the reveal line under the answer
when: the watchdog timer expires and auto-submits a valid answer sitting in the input
max: 60
status: draft

- Watchdog flushed the buffer. It compiled.
- Committed by timeout. Still valid.
- The watchdog hit Enter for you.

## quips.one-off.dead-air-huddle
where: the reveal line under the answer
when: the player stays silent for 14+ seconds, then types and lands a clean rare answer quickly
max: 60
status: draft

- Long silence, then straight to the answer.
- Quiet for most of the clock, then a clean hit.

## quips.one-off.clutch-mode
where: the reveal line under the answer in Endless mode
when: the player pulls markedly rarer answers while down to one heart
max: 60
status: draft

- Coasts on three hearts. Hunts Bit Flips on one.
- One heart left seems to sharpen your aim.

## quips.one-off.priorities
where: the reveal line under the answer
when: the player clicks Field Manual props during the reveal right after a timeout or heart loss
max: 60
status: draft

- Lost a heart, cataloged a prop. Priorities.
- Ignoring the stack trace to poke the scenery.

## quips.one-off.curtain-peeker
where: the reveal line under the answer
when: the player toggles the reveal curtain hide/show repeatedly
max: 60
status: draft

- The stack does not change when you blink.
- Toggled the veil repeatedly. Still the same stack.

## quips.one-off.phoning-a-friend
where: the reveal line under the answer
when: tab-away or paste telemetry correlates with unusually rare answers
max: 60
status: draft

- Context switch detected. Convenient timing.
- External lookup returned a rare symbol.
- Left the tab. Came back with a rare pick.
