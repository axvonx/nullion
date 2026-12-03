# Debug inspector

Debug builds only (`npm run dev`, `npm run build:debug`; `npm run build` drops `src/debug/` entirely). It replaced the
🐞 panel, the icon rail, the quip drawer and the header Endless select on 2026-11-29. The design brainstorm, with
screenshots of the old surfaces and the B × D hybrid prototypes, is in `.lavish/debug-overhaul/`.

## Shape

- **`src/debug/registry.ts`** (DOM-free, `registry.test.ts`): every control is an `Entry`, declared once: `toggle`,
  `select`, `date` (valued: they have a `default` and can be marked `restarts`), `range`, `action` (with explicit
  `args`: a picker each, never a hidden cycle counter), `readout`, and `panel` (renders itself: the quip inspector).
  It owns search, pins, the remembered args of each action, and `diffs()` (every valued control that differs from its
  default). Duplicate ids, a default that isn't an option and bad args all throw.
- **`src/debug/entries.ts`**: the entries themselves, grouped Run · World · Looks · Events · Quips · Data, plus the
  status line and `stateLink()`. Settings entries are all ↻: any settings change restarts the day (`settings.subscribe`
  in `main.ts`), and the UI says so instead of surprising you.
- **`src/debug/demos.ts`**: the demos (tier dives, sink, sample day, end card, watchdog, glitch lines, table check),
  playing real answers from the live game's prompts.
- **`src/debug/scroll-finale.ts`**: scrolling to the bottom of Endless in scroll-only mode plays the Singularity finale
  the way the Events button does (`playFinale` in `entries.ts`: a simulated run of real bank answers, so the end card
  has frames and answers). Toggle: Events → "Scrolling to the end of Endless plays the finale" (on by default; stored
  in `nullion.debug.scrollFinale`). Needed because the scroll stops at 2,560 frames, short of the hole's centre
  (2,562), and scroll-only mode never runs the answering loop that starts the finale in play.
- **`src/debug/inspector.ts` + `.css`**: the view. Status line, pins, one search, tabs. **Now** shows every change
  from the defaults as chips (✕ reverts one), Revert all, ⧉ Link, then your pins as full rows.
- **`src/debug/menu.ts`**: mounts it all (and the debug-only player icon and menu). `DebugHooks` is what `main.ts`
  hands over, including `stackMode()` / `setStackMode()` for Daily / Endless / True Endless.

## Use

- **Open:** the 🐞 (bottom-right) or the `` ` `` key. **Search:** `/`; Enter runs (or flips) the first result; Esc
  clears, then closes. ← / → step the glitch demo while its reveal is open.
- **Pins (◆ on a row):** one tap flips a toggle, steps a select, or reruns an action with its last args. They show
  in the inspector's pin row and on the Now tab; on desktop, closed, also as chips above the 🐞. Phones keep only
  the 🐞 when closed (chips would cover the console). Stored in `nullion.debug.registry`; first-run pins are
  `DEFAULT_PINS` in `entries.ts`.
- **Link** copies `?endless`, `?seed`, `?look.*` and (scroll mode) `?depth` for the current state; settings that a
  link can't carry yet are named in the notice. Clipboard writes fail on plain-http LAN addresses (a phone on the dev
  server): a prompt shows the text instead.
- **Phones** (≤ 720 px, or coarse pointer ≤ 1024 px): a bottom sheet above the keyboard, half or full height (▴/▾).
  Desktop: a dock on the right.

## Adding something

Add an entry to `debugEntries()` in `entries.ts` with a stable id (pins and remembered args are stored by it; a
renamed id drops its pin with a console warning). A demo's logic goes in `demos.ts`. Nothing else needs wiring: tabs,
search, pins and the Now diff all come from the registry.

## Next (pass 2)

Scenes: named starting states (a set of entry values plus where the game is, e.g. "Endless · 1 ♥ · Ring −1"),
saved from the Now diff and loadable as links. They need small game entry points (start at round N, set hearts).
