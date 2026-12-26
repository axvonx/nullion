# The first-run intro

About 24 seconds, live in the game, once per browser, before a new player's first title screen (built 2026-12-23 from
the owner's storyboard). It ends on "Ready to play?"; Ready starts the day's first prompt directly. Skip (Esc, or
the key in the corner) goes to the title screen instead, because starting a timed round on someone who pressed Esc would
be unfair.

## Who sees it

- A browser with nothing of the game's saved (`store.usage() === 'empty'`), so nobody who has played gets it.
  `intro.seen` is written once the day has loaded, just before it plays; where storage is blocked or full it doesn't play, rather than on every visit.
- Reduced motion gets one still page with the same words and the Ready button.
- Debug build: Run → First-run intro, or `?intro=1`; both restart the debug day. Any other query (`?depth=`, `?endcard=1`…) suppresses it, so deep
  links go where they point. A headless run with a fresh profile and no query does get it.

## The parts (`src/ui/intro/`)

| File | What it holds |
|---|---|
| `film.ts` | The shots, in order (`ORDER`, `SHOTS`): length, sound cues and drawing of each, as a function of time. The layout for any screen. |
| `cells.ts` | How things move: letters as pixel cells, the Beam style, the caret, the brackets, the light. |
| `intro.ts` | The live half: the clock, the player's keys, skipping, and what the real game does during each shot. |
| `../../audio/intro-sounds.ts` | One sound per cue, in C major. |
| `writing/intro.md` | The words. Both 7 lines must start with 7, what `strlen("nullion")` is. The code is only that call, on one line everywhere (owner, 2026-12-25: with the `printf` round it, people read `strlen` and nothing else). |

## Changing it when the world changes

**The intro draws none of the world.** Its canvas holds only black, words, light and brackets; where a shot shows the
world, the canvas is clear and the real game shows through, with the real prompt panel and a real dive. New layer art,
2D or 3D, appears in it by itself. All it asks of the world is `IntroWorld` in `intro.ts`, so a new renderer has to
provide only these:

- `markCss()`: the room kept for the cursor at rest (the two lines stand on it);
- `bracketsCss()`: the cursor's brackets exactly as drawn now (the light starts there, and the intro's own brackets leave
  from them and land on them; any difference shows as doubled corners);
- `sunk`: how far the world has slid up, so the two lines stay fixed to it as the cursor falls;
- `diveTo(depth, tier, frames)`, `diveLeft` and `returnToTop()`.

What is timed by hand against the world, and so worth looking at after a big change:

- `fall` in `film.ts`: the screen dims from 1.2 to 2.25 s after Enter, while the Heisenbug's dive passes Runtime into
  Libraries (its lead is `LEAD_MS`). The dive is as long as the ways down on it, about 4.7 s, so the film stands still just before it dims
  (`DIM_AT`) until only the dive's last stretch is left (`IntroWorld.diveLeft`): the shot takes about 6 s, or 2.3 s where the rooms aren't standing yet.
- The two lines sit above the cursor, with a black edge so any background works (`lineY`, `edged`).
- `WARM_FRAMES`: the world draws a few frames behind the opening black, so its slow first frame isn't seen. A 3D world
  that loads models may need to finish loading there.

The world is neither drawn nor heard while the black covers it (`worldShows`). Its 3D rooms are built only while the film waits for
the player (`letsBuild`: the caret before the first key, the Ready button), also when covered (`Backdrop.unseen`), never while the film runs (`Backdrop.held`).

To retime or restage it, storyboard in the animatic editor first (`art/animatic/README.md`).

## Picks (owner, 2026-12-22 and 23)

- **Style: Beam,** over Flaps (departure boards) and Grain (pouring pixels): letters are struck by light and cool, the
  code collapses to a line, the dark parts from a line of light. From a 1944 oscilloscope film and light painting. It
  stays readable at every moment, even on a phone.
- Morphs, not cuts: the printed 7 pours into the title face, the caret opens into the game's cursor, the last line's
  letters turn over into the question. Moves wind up, overshoot a little and settle.
- Little text at once; the player's own keys type the name. It waits, caret blinking, for the first key or tap (owner,
  2026-12-24: it used to start by itself, and browsers keep a page silent until the player does something); 0.8 s after
  their last one, the rest types itself.
- Ready goes straight to the first prompt; about 20 s is fine because it can be skipped.
- The feature trailer is separate (`pins/trailer.md`).
