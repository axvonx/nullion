# Musical critters pilot: implementation plan

**Goal:** one phone-friendly page with two critters that each play two tunes, for the owner to keep, change or drop.
**Spec:** `docs/superpowers/specs/2026-12-26-musical-critters-pilot-design.md` (approved 2026-12-27; the owner's yes covered plan and build)
**How:** built in the main session, all in `.lavish/musical/` (ignored by git, throwaway). No game code changes, nothing installed.

## Constraints
- A phrase lasts 15 to 25 s, then the critter visibly rests. C major. Notes keep the song format `{ s, l, p, v }`.
- The shipped drawings (`squeezebox-internet--fix`, `barrel-organ-me-minix-user--rev`): shapes as they are, timing changed.
- 390 px wide without sideways scrolling; no storage in Lavish's frame, so picks go to a file; no log text on the page.
- Critter level is -43 LUFS (loudest 400 ms), a wrong answer -34.

## Files
| File | Does |
|---|---|
| `design/musical/src/tunes.mjs` | both tunes as notes and chords, two phrases each, 3/4 and 4/4 |
| `design/musical/src/synth.mjs` | the reed and the wooden pipe, sample by sample |
| `design/musical/src/render.mjs` | notes to a player's 4 recordings (rest, phrase 1, rest, phrase 2) and `score.json`, the times the picture follows |
| `design/musical/src/squeeze.js`, `design/musical/src/organ.js` | the two drawings, moved by the score |
| `design/musical/src/app.js`, `design/musical/src/page.src.html`, `design/musical/src/build.mjs` | the page |
| `design/musical/src/save-server.mjs` | keeps picks and notes in `saves/`, this Mac and the owner's Tailscale only |
| `design/musical/src/check-sound.mjs`, `design/musical/src/check-page.mjs` | the checks below |

## Tasks
- [x] 1. Tunes and instruments. Check: every bar is full, every phrase 15 to 25 s, every rendered note within 10 cents of the
  score, no clipping, silence at both ends of the file so that the loop joins, loudness set on one meter.
- [x] 2. Critters. Check: a contact sheet over the whole loop of each player, looked at; the snap falls after the last note; the
  crank stops when the card is gone.
- [x] 3. Page and saving. Check, in a sandboxed frame at 390 px and 1360 px: plays, picture follows the sound's clock, only one
  plays at once, the loudness switch works, picks survive a reload, queueing sends one prompt.
- [x] 4. Open it for the owner and note the time and the round.

## Likely to bite
- The sound starts only after a tap (phones): every player starts from its own button.
- The page is hidden or the phone locks: the picture must still agree with the sound afterwards, so it reads the audio clock.
- The save server is not running: the page says so and still queues the picks.
