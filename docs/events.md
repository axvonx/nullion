# Event days: how the world could mark them (spec; nothing built)

The owner's idea: on an event day or month the world itself marks it. Application is a sky, so planes can fly banners
there; deeper layers get the event's own things; a few screen effects sell it.

A Cyber Monday pilot (2026-11-29) did this in the 2D world: a plane towing a sky banner, an error-badge cart, a `503`
window, a spinning wait cursor, a server rack on fire and a dead rack. It never showed over the 3D rooms, and went with
the 2D world on 2026-12-28 (in git at 4eee20071).

## Where the data comes from

`bank/themes.md` (one row per observance) gives each one a stable `event` key (`cyber-monday`, `ada-lovelace-day`,
`pride-month`), read by `parseThemes` in `src/data/schedule.ts`. The schedule uses the rows for the day's prompts
(`themesOn`); nothing reads the keys yet. Showing an event should change no saved state, so it need not wait for the
scheduler. Endless runs can use the real date the same way.

## Pieces (per event, all optional)

- **Sky banner (Application):** a pixel plane (or the existing hot-air balloon) towing a banner with short event text,
  crossing the sky at the start of the day's first prompt and now and then after. Text comes from the event, not the
  theme sentence: `CYBER MONDAY · 0% UPTIME`, `HAPPY ADA LOVELACE DAY`.
- **Event things, deeper:** extra props in a layer's room for the day. Cyber Monday: a dead server rack (red LEDs, one
  blinking), a server on fire (the memorable one), a `503` sign, a shopping cart with an error badge, a queue sign
  (`you are #48,213 in line`), a spinning wait cursor. Ada Lovelace Day: an Ada (the language) logo at Runtime, a
  punched card, a Difference Engine gear. Pride and history months: a quieter touch (banner and colours on a few props),
  since they last a month.
- **Screen effects:** Cyber Monday: small fires on some props, a throbber on the console while it "thinks", the
  Application arrival title glitching into `CYBER MONDAY` (reusing the title glitch: effects from the game's own
  motifs), a fake `Service Unavailable` toast that slides off by itself.

## Rules

- **Never steal time.** It is a timed game: artificial lag is visual only (a hitch in the background art, a spinner),
  never delayed input, a frozen timer or a dropped keystroke.
- Reduced motion turns the moving parts off (banners hold still or are skipped; no fire flicker, no glitch).
- Deterministic per day, like the day's rooms: everyone sees the same event world.
- Event things are additive and capped per screen, so a day still looks like its layers.
- Months get a light touch, days the full set: a month of burning servers would stop being funny.
