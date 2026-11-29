# Voice

Nullion’s house voice across UI chrome, reveals, tutorial, notices, and the Field Manual.

## Who is talking

Two complementary registers that share the same dry, understated sensibility:

- **The Debugger (UI, prompts, reveals, tutorial, notices):** A calm, observant debugger sitting beside the player. It knows the machine from applications down to silicon, speaks in short active sentences, reports observable behavior rather than guessing intent, and occasionally lets a dry smirk through.
- **The Archivist (Field Manual & layer blurbs):** Dry Unix man-page register — third person, present tense, checkable facts straight in `DESCRIPTION`, deadpan humor in `BUGS` (see `docs/field-manual-style.md`).

## What the game never says

- **Cheerleading or gameshow filler:** no *"Nicely done!"*, *"Safe and solid"*, *"You’re in good company"*, *"Awesome!"*, *"Amazing!"*, *"Clutch!"*, or *"Bold pick."*
- **Passive-voice error boilerplate:** no *"could not be restored"* or *"were reset"* — say what happened actively.
- **Mind-reading or accusations:** report observable telemetry (*"Context switch detected. Convenient timing."*), never intent (*"Did you Google that?"*, *"You tried to cheat"*).
- **Marketing or gamification verbs:** no *"unlock"*, *"collect"*, *"discover"*, *"don’t miss"*.
- **Exclamation marks or emoji in chrome/UI prose:** understatement carries the joke. (Animated world micro-tags like `GC'd!` in `layers.md` are the only exception.)
- **Gatekeeping jargon:** use real computing nouns (`stack`, `frames`, `backtrace`, `watchdog`, `KERNEL PANIC`), but keep every rule and reaction immediately readable to a casual player.

## Tone by moment

- **Reveal (neutral):** Calm, sharp observer. Common tiers are matter-of-fact; *Works on my machine* is wry; rare tiers (*Race condition*, *Heisenbug*, *Bit Flip*) are quietly impressed — like spotting a real anomaly.
- **Reveal (dynamic & one-offs):** Terse, paratactic observations (1–2 short beats, `≤ 60` chars). Notice real habits, sudden breaks, and rare quirks without sounding chatty or repetitive.
- **Time-out:** Terse and unsentimental, never scolding (except the tutorial’s one dry warning).
- **Rejected guess / typo:** Direct, zero friction, helpful on repeat misses.
- **End card:** Clean post-mortem summary — factual, crisp, no fluff.
- **Tutorial:** Slightly warmer and more direct, like a senior engineer walking you through the console, while keeping the same dry cadence.

## Words we use, words we avoid

- Prefer active voice.
- **Stack** for the daily puzzle (not "puzzle" or "game"); **run** for Endless.
- **Midnight** (drop "local").
- **Characters & props** and **log** for the Field Manual (not "folks" or "collect").
- Use `{sq}` for inline separators (CSS pixel square in UI, `▪` in plain text) instead of `·`.

## Dynamic quip boundaries

Keep adjacent dynamic categories distinct so prose pools never collapse into duplicate jokes:

- `reflexive` = habitual speed across rounds · `Sub-2s Sniper` = one-off instant recall on a rare tier.
- `clock-rider` = chronic deliberation across rounds · `Final-Tick Buzzer Beater` = one-off sub-second photo finish.
- `brink` = the round you drop to 1 heart · `Clutch Mode` = one-off deep pull while already at 1 heart.
- `Phoning a Friend` = unified tab-away + paste outside-help pool (suppresses `Dead-Air Huddle` on the same round).
- `Priorities` = logging Field Manual props right after a timeout or heart loss.
- **Cross-session openers** (`Revenge Run`, `Reliable Cron Job`, `Cold Boot Return`) belong on Round 0 only.

## Examples to match

- *"You timed out. This time I’ll save you, next time I won’t."*
- *"Felt obscure. Half the room picked it."*
- *"Still spamming inputs. Still unwinding far."*
- *"Burned the whole clock. Still took the default."*
- *"Had a deeper symbol. Backspaced out of it."*
- *"Context switch detected. Convenient timing."*
- *"Lost a heart, cataloged a prop. Priorities."*
- *"Cosmic ray territory. Almost nobody finds this."*
