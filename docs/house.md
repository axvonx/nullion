# The house: back up the stack of a finished run

Once a day or an Endless run is over, a little house hangs from the round panel (owner, 2026-12-27/28). Pressing it steps out of the room
into the big house: every room the run came through, cut open, two columns down one stair. Pressing a room goes in. It is a place to
wander ("maybe someone just likes the music in a certain layer"), not a hunt: nothing counts critters or marks those you missed. How it
was designed, round by round, with its references: `design/way-back/README.md`.

## What it does

- **When:** `Hud.syncHouse`. The game's phase is `done`, `ModeRules.house` is not null, and the run got past its first layer. Not in
  scroll mode, a demo, How to play or the intro. A reload of a finished run has it too.
- **At the bottom of Endless** the lowest room is the last screen (`docs/modes.md`), "Goodbye, world!": the house zooms out of it, its
  picture goes on in its room (`HouseHost.view`), and going back in shows it again, at its words. Any other room is the world
  (`SingularityFinale.aside`).
- **Where it hangs:** under the round panel, as near the middle of the screen as the panel reaches, and it goes along when the panel
  grows or moves (`makeRoomForIt`; on phones Endless's panel is a row of its own).
- **Folded at rest** (owner, 2026-12-28): so that it does not keep its room for good, only its roof and its rock hang there, the storeys gone
  up into the roof, and the card's title is right under it. **Scrolling up past the top of the card** (wheel, finger, ArrowUp, Page Up, Home, or
  dragging the house itself) lets it down, as fast as the card goes down; left half way it goes on the way it was going. Reading on, or
  scrolling down, folds it. In a room with the card put away it is folded too. Out in the big house it is always whole, on phones as well
  (it used to go up behind the panel there, without its roof), and the big one's ridge can be scrolled clear of it.
- **On Endless's last screen** the page does it: the house comes in whole with the bar and folds over the last of the way, so the card ends right
  under it (`EndCardHost.ending`'s `above`, `House.cardAbove`; `--card-rest` is where the card starts below the folded house, `--card-top` below
  the house as it hangs now).
- **The daily's little house** ('day') has a window for each room, lit where you are.
  **Endless's** ('run', "One window") shows the room you are in and `18/33`, folded only the number; pointed at, or tapped once, it grows into a small house whose
  floors scroll, and pressing a room there shows that room in the big one.
- **The big house** goes down to the deepest layer reached. The room you are in goes on living: it is the scene's own canvas, drawn in
  its place. The others are their stills (`StillRoom`).
- **Going in:** `Scene.visit(depth)` stands there at once, without a dive, crossing or sound, while the zoom covers it. The last room is
  entered where the run ended, the others at their top. The game, its save, score, stats and share are never touched, and
  `Hud.update` goes on telling the run's own depth. The world builds the room as ever, so its still shows for a few seconds first.
- **The panel's answers** are ways to the room each landed in while the house is open; the ones that landed in the room in view are
  underlined.
- **Keys:** the little house is a button. Out in the house, arrows, Page Up and Down, Home and End go from room to room (each is a
  visually hidden button), Enter goes in, Esc goes back where you were. Reduced motion cuts instead of zooming.
- **Music** plays again once you have been out in the house (`Hud.wandering` in main.ts's `playing`).
- **The end card** starts below the little house (`--card-top`), and is put away when the house opens; its show key brings it back.

## How it is made (`src/ui/house/`)

- `house.ts`: the hanging part and the overlay canvas, their motion and input. It asks the HUD for everything else (`HouseHost`).
- `layout.ts`: sizes in art pixels for any screen, the zoom, where rooms are. Pure, tested.
- `paint.ts`: the big house, painted pixel by pixel like the 3D rooms are finished (form, light, texture, grain, the woven dither). Pure;
  `painter.ts` runs it in `worker.ts`, once per run and per change of the screen's shape. Pressed before it is done, the house opens when it is.
- `little.ts`, `window.ts`: the two little houses. `plume.ts`: the smoke. `pictures.ts`: the rooms' pictures, cut from their stills.
- Words: `writing/house.md`.

To look at it: the debug menu's Events → **Finish this run** really ends the run that is up with real answers (`?finish=usual`, `shallow` or
`perfect`; with `&endless=1` an Endless run, and then also `bottom`, the finale and last screen). On a dev server this writes that day's save, like playing it would.
