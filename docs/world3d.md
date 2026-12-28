# The 3D world

The daily goes down through ten 3D rooms, one per layer, drawn live in game pixels, and Endless through 33 (owner, 2026-12-24: "push the
3D rework to nullion.io first … the endless versions later on"; 2026-12-25: "great, greenlit, bring them into the game"). How the
rooms are designed and approved: `design/fidelity/LAYERS.md`. True Endless, debug only, still uses the drawn 2D world (`docs/world.md`).

## The parts (`src/render/world3d/`)

| File | What it holds |
|---|---|
| `mount.ts` | Puts the world behind the game (`mountWorld`); whether this browser can draw 3D; when it is quiet enough to build. |
| `dive.ts` | `Dive`, a `Backdrop` (`scene.ts`): where the camera is, the fall, which rooms stand, falling back to stills, what is under the pointer. |
| `room.ts` | `Room`, one living room in its own hidden frame: building, warming up, drawing at a rate the machine can carry. `StillRoom`, its baked picture. |
| `files.ts`, `rooms.json` | Which packed files make a room. |
| `crossings.ts` | The one-off ways down, by the room they lead into. |
| `cast.json` | What each thing in a room is, for the Field Manual. After it changes: new stills and new models (`docs/field-manual.md`, "The 3D rooms' cast" and "Creatures you can turn"). |

`scene.ts` draws the game over it (cursor, trail, reactions); `collectibles` still serves the 2D world, `Dive.hit` the rooms.

## How it behaves

- **Living rooms and stills.** Every room has a still picture of its whole height. It shows until the room itself stands, and
  whenever a fall passes a room that isn't built. The 2D world never shows in the daily.
- **Which rooms stand:** the one you're in and those ahead: every room the rarest answer could pass from here (`reach`), at least 3 on wide
  screens and 2 on phones. At most 5 stand on wide screens and 4 on phones, on a computer 6 where an answer of Endless goes that far (`MOST_AHEAD`): a room draws with up to two graphics contexts, and a
  browser takes the oldest away past 16 of them, past 8 on Android. A closed room gives its own back at once. Built one at a time, and a long step waits until nobody types, no reaction or fall plays and the reveal has had 1.5 s to open (`quiet`, `LANDED_MS`; the finer steps inside the page ask it too,
  `SP_REST`; a room's file leaves its long sums in `SP_AHEAD`, as generators, and they are worked off 6 ms at a time before it is built; how the rest is cut up: next point). In a phone's fall the flat critters (`SP_HOLD`) and the shadows stand still (`heldIn`; the shadows not on a one-off way down). A dive into the next layer whose room is not there yet takes the usual fall, over its still; a longer one waits for it (below).
- **Building in steps:** a room is built while the player reads and thinks, so nothing in it may hold the page for long. Its long functions
  (`world` and what it calls, a way down's `build`) are packed as generators that stop between their statements (`scripts/world3d/steps.mjs`) and run
  4 ms at a time (`T3.inParts`, `STEP` in `page.js`); so do the props (one each), the painted textures (canvasTex in the kit, a row each), the shaders and the first drawing of
  everything (`T3.ready`, `T3.first`), and a new room's first pictures are drawn in one step and finished in a few more (`Room.unhurried`). Once a frame has taken 16 ms, of which building at least 8 (half of what the world's own picture took, if that is more: `buildingShare`), the next
  step waits for the frame after it (`Dive.quiet`), so on a slow phone a frame is the game's own work and a step or two, and a room takes longer to stand than it did in one go. (While a dive waits for the room, or the loading screen is up, the steps are long: `WAITED_FOR_MS`, below.) Before that (0.39.0) Userspace's way down
  held a phone for a third of a second in the first question.
- **Machines that can't:** no hardware WebGL 2, two rooms that fail, or a middle picture over 100 ms (of the room at rest; its way down takes longer and does not count): stills only. For a slow
  machine that is remembered for 7 days (`world.still`) or until the game's next version, then tried again.
- **Graphics taken away** (too many contexts, too little memory, or a phone that put the page away) are not a failure: the room is built again when it is next needed, and unless the page had
  been out of sight one room fewer stands from then on, down to two (`takenAway`). Until 2026-12-26 two such losses meant stills until the page was loaded again. The debug inspector's first line says
  how many rooms stand and how many were lost, or why there are only stills (`Dive.health`).
- **Sinking within a room (owner, 2026-12-25):** one arrives at the approved picture, and each frame of depth drops the
  camera eye toward the floor while tilting it up (`poseOf` in `dive.ts`, bounded to floor clearance in `three/kit.js`),
  so the layer's name sign and its floor both stay in view from a lower, upward-looking vantage instead of scrolling the
  sign out the top. Alongside the camera drop, the cursor itself sinks downward on screen (`CURSOR_SINK_FRAC` in
  `src/render/cursor-geom.ts`, driven by `Dive.sink()`) and eases back up across crossings into the next room. Whole
  depths always rest inside one room.
- **From a still to its living room:** the stills are only ever the approved, level view, so changing between the two with the camera sunk is a jump. A room that stands late starts at the
  still's view and goes down from there (`Place.taken`, `TAKE_OVER`), and a living picture of another size is stretched until the next one is there, since a worker takes a few frames (`Place.paint`).
- **The usual fall** (`blend`): both rooms slide up, their colours drift together, the new one comes through along a wide
  uneven front, its lit things last.
- **A dive plays the one-off into every room it passes** (owner, 2026-12-26: "I want dives that go through multiple layers to show the
  transition animations for every layer they pass through, not just the last, since those dives are accompanied by rare answers that would
  warrant a longer animation as a 'reward'"), if that room is warm. Until then only the last crossing had its own. **Nothing is hurried**
  ("let them play out at regular speed, same for the time spent in the layers"): a one-off takes the seconds it was made for whatever the
  dive, and a room or a usual fall on the way takes what it takes in a dive that ends in the next room (`pace` in `dive.ts`). A living room it goes down from the top, where it is
  seen level, takes 0.7 s at least, softly from end to end (`GO_DOWN`; owner, 2026-12-27: at the fall's own speed, 0.2 to 0.35 s, the drop and the tilt looked like a jump). So the daily's longest dive, a Bit Flip
  from depth 2 to Kernel, falls for 11.8 s through four one-offs, and Endless's longest for about 27 s.
- **A long dive waits for its rooms** (owner, 2026-12-26: "long dives don't work on mobile, allow them there"). A phone takes seconds to build a room and holds four, and until then
  whatever did not stand when the dive set off was passed by the usual fall: after a quick answer, everything. Now `Dive.plan` goes only as far as the rooms stand; the
  cursor rests at the top of the last one, rooms left behind are let go, the next is built although the reaction goes on (`waiting`), and the dive goes on, each stretch a passage with sounds of its own
  (`Scene.setOff`). While it waits it is the wait that counts, not the frame: the room is built in steps of up to 300 ms (`WAITED_FOR_MS`, `SP_TURN`) without waiting for frames, and the one it rests in
  is drawn less often on a machine that needs the time (`WAITED_SHARE`). It waits at most `ROOM_WAIT_MS` for a room, 14 s (owner, 2026-12-26: "up to 14 I'd say"; 8 s until 0.42.0), then takes the usual falls for what is left. A dive into the next layer alone never waits, nor does one while nothing may be built (the intro) or
  where there are only stills. `phone-dives.test.ts` plays it on phones and tablets with rooms that take 4 s each, and slower ones; how long a real phone takes is not measured.
- **Short building turns can make a waiting dive stand longer** than building rooms whole did: less is ready when the answer comes, and the dive waits for the rest. The owner accepts it for
  very long early dives on slow phones (2026-12-26). In the test's model of a slow phone, with rooms of 4 s, a Bit Flip as the first answer took 23.5 s in place of 23.1 when given at once,
  18.7 in place of 13.5 after 9 s, and 15.5 in place of 7.6 after 15 s. The falls themselves are as long as ever.
- `dive.test.ts` pins the ways and their lengths. A camera that only follows the cursor (scrolling, the debug menu) still takes a one-off only into the room it is going to.
- **One clock** (`Dive.plan`): when the cursor sets off, the camera works out its whole way and how long it takes; the cursor's
  depth, each layer's crossing sound, the landing and the reveal all follow it, so the reveal never opens before the room is
  there (owner, 2026-12-25). `dive.test.ts` pins this from every depth for every tier.
- **The camera never waits** for a stopped clock (Ring −2's, or a reaction's): a fall that stopped would leave two rooms
  half dissolved.
- **The finish** (grade, glow, outline) runs on the graphics chip (the workshop's `three/kit.js` and `page.js`). The JavaScript one stays as the reference and still finishes a room's first pictures, which is how the scene's
  colours are learned, and all of Ring −2, which paints its light shafts on the finished frame. After a change to either, run
  `dive/finishcheck.mjs`: it compares the two.
- **Every room stands in a worker of its own** (`apart.ts`), so that nothing it does holds the game up; in a frame where a browser can't, or once one broke there. `?rooms=frames` (debug) forces frames. `docs/performance.md`.
- **What stands still is drawn together** (`gather` in the workshop's `three/kit.js`, asked for by `room.ts` once a room is warm): one call to the graphics chip in place of hundreds. A thing that moves leaves its group for as long as it is away. Why, and how to check it: `docs/performance.md`.
- **Shadows** are drawn again only when something that casts one has moved, and at most twelve times a second.
- **Marks in the room** (`Backdrop.point`, `Backdrop.cheer`; the workshop's `props3t-fx.js`, settled by the owner 2026-12-22): what the
  pointer is on gets a sheen until it is logged, then brackets; a first sighting plays shutter, beam in its rarity's colour and photo
  card; a known thing new to the layer blinks; one logged already shakes its head; now and then a glint hints at something new. The one
  flat thing is a known thing's name. Reduced motion keeps the flat versions. Its sound rings and
  one-at-a-time sound icons are not in use; the sound marks below took their place.
- **How large a thing is** (`P3.boxOf` in the workshop's `props3t-kit.js`): what the pointer hits and what every mark is sized by. Hidden parts and parts shrunk to
  nothing do not count: drawings put a part away by shrinking it and parking it 90 units off, and the Bounce frog's brackets once covered Drivers in gray that way
  (2026-12-27). Each of a species with several out has a box of its own (`each`, `nth`), and the marks go round that one. `boxes.test.ts` pins the measurement; after a new critter or prop, `tools/props/slot.sh node dive/boxcheck.mjs <rooms>` looks at everybody on the roster.
- **Sound marks** (`FX.sound` in `props3t-fx.js`; owner, 2026-12-25: "build the little asterisk-like sound icons into the game as 3D
  elements that exist in the world"): whoever sounds lets a small solid thing out, in the colours of the flat cues: a note, a spark (the
  asterisk), a burst, a puff. It stands in the scene, so what is in front hides it; it sways as it rises for about a second, up to twelve at
  once, fanned out left and right. Marks have a list of their own (`FX.marks`), so the pointer's mark goes on beside them. Reduced motion: it
  stands still. Who is heard and when: `acts.ts`, in the rooms named in `HEARD`; so far Application.
- **A visitor with a stage** (`visits` and `own` in the workshop's `props3t/drivers.play.js`): on about one day in sixteen the Audio Driver
  sets up in Drivers, and whoever would walk through or stand on its stage stays home. Its movement follows the place in its track
  (`SP_SONG`). How it is heard: `docs/sound.md`, "Music from the stage". `?dj` makes today its day (debug builds).
- **A critter with the day's tune** (`musician` in `play.js`, `props3t/music/`): it is always there, never sent home, and moves to its notes.
  `docs/sound.md`, "Critters that play".
- **Reactions acted out by the room** (`props3t-react.js`; `Dive.act` says which, `roomReaction` in `reaction-fx.ts` when), in all ten
  daily rooms, with the room's own props. Off-by-one hops each prop into its neighbour's place and the last one past the end
  (`hop`, each kept as large in the picture as it was); Works on my machine starts Bit Flip's flip and sticks halfway (`tip`; the
  room draws on at one held moment while the world is frozen, `Room.through`); Null pointer opens a lit-edged black square under
  each prop that stands on something, and it falls in (`drop`); Memory leak stacks copies of everything on itself (`leak`); Race
  condition makes two of each, which dash for one place (`race`); Heisenbug dims the lamps and sweeps one across, and what it
  has just left has moved (`watch`; the lamp is one the room has, or a dark one put in when it is built, since a later one would
  rebuild every material); Bit Flip turns everything over (`flip`).
  **What was done stays 1.75 s after the reveal closes, then is undone** (`REST`; owner, 2026-12-25: players do not look closely before
  the reveal, "however, they do after UNWIND FURTHER is hit"). Put what is worth seeing in that latter half. While a room acts,
  the flat voids, copies and jiggle of that tier are left out, and pointing at a prop finds it where it is now (`P3.rebox`).
  Pictures: `dive/reactshot.mjs <out> <room> [day] [acts]`.
- **Clear of the edges:** a window narrower than the picture (16:10) cuts its sides, so rooms with their name near one lean that way
  (`LEAN`); places that stood behind the answer box are moved aside in the game's wide picture only (`ASIDE` in the workshop's
  `props3t-kit.js`). `dive/safecheck.mjs` lists what is still hidden.
- **The phone's lens** (owner, 2026-12-25: "less super duper wide angle so it's a flatter frame and look"; strength B of three): each daily room's `cam` in
  `phone.js` is about 1.6 times as long as the first shots, the eye further back, so the middle of the room keeps its size. `behind` mirrors the floor,
  walls and roof past where the room ends and hides what would now stand before the lens. A way down is still seen from the view it was built for (`cam.fall`)
  and draws back into the shot over its last stretch (`landing`; `fall.from` where a ceiling is in the way). Endless's own rooms have the same lens
  (`props3t/<id>.phone.js`), Internet, JIT, MINIX userspace and Band gap about 1.3 times; MINIX's kernel keeps its first lens (from further back its gallery hides the hall), and so do the rooms that were long already.
  A way that looks for parts of the room must skip `userData.copy`, the mirrored ones.
  To look: `phone/lens.mjs`, `phone/check.mjs`, `dive/wayphone.mjs`; then pack, and bake the stills.
- **Upright phones and tablets** (higher than 1.1 times their width) have their own shot of each room. The picture covers the whole screen; the approved shot is framed in its top 74 % (`SP_FRAMED`, `phone.js`) and the same lens sees more floor below, behind the answer box (`pictureFor` in `dive.ts`; it once ended there, a dark band in every fall). When the page gets lower at the same width (a keyboard, the browser's bars) the picture stays as it is and only its bottom is cut.
- **Reduced motion** cuts straight to the new depth.
- **The end of Endless** plays from the Landauer room's own hole. The page measures where it is with the camera that draws it (`SP_HOLE`), `Dive.hole`
  says so in scene pixels, and the view slides until it is centred (`shift`). The finale draws no disk of its own there: it wakes the room's (`SP_WAKE`:
  spin, heat, and everybody and the rock winding in, `scenes/landauer/z5-3t.js`). A still picture can't wake; its hole's place is `STILL_HOLE` in `dive.ts`.

## Changing a room

The workshop is `.lavish/fidelity/` (not in git; tracked copy in `design/fidelity/`). After rebuilding `layer-<id>.html`:

1. `node scripts/world3d/pack.mjs`: every page into `public/world/`, shared code once, names by content, and `rooms.json`.
2. `scripts/world3d/stills.mjs <id>` and `scripts/world3d/ending.mjs <id>` (their headers say how), if the room's look changed: the second takes its picture for Endless's last screen (`docs/modes.md`).
3. Commit `public/world/` and `rooms.json` together; `dive.test.ts` fails if a file is missing.

What a scene or a way must keep to for its steps: its long functions use neither `this` nor `arguments` (packing fails otherwise), and what a canvasTex painter
reads may not change after the call (it is painted later). While a room that stands is still getting its floor and way down ready, its pictures on the screen come between the turns: what one asks for is there whole (`K.inParts`), so what two half-built things share must be right after every step. A way's `build` finds the upright picture's camera (SP_PHONE) as it was when the way was asked for. A new long sum elsewhere: `K.inParts`.

`?world=3d&from=workshop` shows the pages as they are, before packing (`docs/debug.md`).

## Endless

- The same `Dive` with the Endless stack (`mode`): 33 rooms, ten of them the daily's, each come down into by its own way
  (`crossingInto`; a daily room is entered by the daily's way). Only True Endless is still the drawn 2D world.
- Its layers are 55 frames and more, and an answer pushes dozens, so the lens eases over a share of the layer (`EASE_SHARE`)
  instead of seven frames. `landauer` hardly slides: its hole must stay in the picture, because the end of a run plays there.
- Ways play at the length they were picked at (3.3 to 5.4 s). They were halved for a day; the owner, 2026-12-25: "I much prefer
  the longer falls that show the detail and soundwork".
- Until 2026-12-25 a sign, "Not finished", stood in its place (its scene is kept in `design/fidelity/wip`).
