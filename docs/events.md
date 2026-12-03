# Event days: entities and screen effects (pilot built 2026-11-29: Cyber Monday)

The owner's idea: on an event day or month the world itself marks it. Application is a blue sky so planes can fly
banners there; deeper layers get the event's own entities; a few screen effects sell it. Cyber Monday is the pilot.

## Built (pilot)

- `src/render/v4/events.ts`: `setActiveEvents` (main.ts sets today's day events, or `?event=<key>` previews one in
  any build), `BANNERS`, `EVENT_PROPS` by layer, and `withEvents`, which composes with the Field Manual rarity gate:
  an event prop is absent unless its event is on, then required. Event props join their layer's library after
  borrowing (`LayerSpec.events`), so no layer copies them and an ordinary day's world is byte-identical (checked by
  fingerprinting 90 worlds before and after). `events.test.ts` checks absent/required at three widths.
- Application: `skyBanner` tows the event's banner across the sky, over the props.
- Cyber Monday props: Application gets an error-badge cart, a `503` window and a spinning wait cursor; OS userspace
  gets a server rack on fire (animated flames, a glow, smoke; frozen under reduced motion) and a dead rack with one
  red LED blinking.
- Not yet: screen effects (title glitch, fake toast, background hitch) and props for other events.

## Where the data comes from

`bank/themes.md` (one row per observance) gives each one a stable `event` key (`cyber-monday`, `ada-lovelace-day`,
`pride-month`). `eventsOn(parseThemes(text), date)` in `src/data/schedule.ts` returns the events on a local date, each
`kind: 'day' | 'period'`. It does not depend on the scheduler's `CURATION` flags: showing an event changes no saved state, so the render
side can use it as soon as it has art. Endless runs can use the real date the same way.

## Pieces (per event, all optional)

- **Sky banner (Application):** a pixel plane (or the existing hot-air balloon) towing a banner with short event text,
  crossing the sky at the start of the day's first prompt and now and then after. Text comes from the event, not the
  theme sentence: `CYBER MONDAY · 0% UPTIME`, `HAPPY ADA LOVELACE DAY`.
- **Event entities, deeper:** extra entity types added to a layer's library for the day, tagged with the event, drawn
  through the `Pen` like every other entity (palette-snapped). Cyber Monday: a dead server rack (red LEDs, one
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
- Deterministic per day, like the world seed: everyone sees the same event world.
- Event entities are additive and capped per screen, so a day still looks like its layers.
- Months get a light touch, days the full set: a month of burning servers would stop being funny.

## Open

- Which session builds it (render code is the UI session's area).
- Whether the event's prompt (Cyber Monday: famous IT outages) should also trigger its topic displays (`topics.ts`).
