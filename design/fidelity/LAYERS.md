# Adding a layer to the layers page

Application, Runtime, Firmware and Ring −1 are finished and approved (owner, 2026-12-24: "everything else looks good though, greenlit and closing out for these layers"). So is Userspace (owner, same day: "yes, looks good, slightly too outlined but otherwise no complaints"). So are Drivers, Ring −2 and Ring −3 (owner, same day: "I looked at lavish, all looks good") and Kernel ("looks splendid"). They are the baseline. So is Libraries (owner, same day: "libraries look great, closing out"): the daily ten are done.

Work in `/Users/axvon/nullion/.lavish/fidelity` (not in git); the tracked copy is `design/fidelity/`. Before the first layer read `design/fidelity/README.md` (the parts on the layers page), the heads of `props3t-critters.js` and `props3t/application.play.js`, and `docs/art-process/README.md`.

## What the owner asked for, in their words

- "render the previews here at the same resolution/appearance/pixelation as fullscreen"
- "just make sure nothing glitches out of view unintentionally, like the chicken (it vanishes, if it's intentional that's fine)"
- "certain layers look rather busy, largely due to everything being right up against the camera and thus quite big. space them out and also make some critters and props naturally smaller and make sure to color everything accordingly (I see a lot of color in ring -1 from these screenshots)"
- "are the critters being overlaid on top of the world or do they physically live in it? if it's the former, then it should be changed to the latter"
- "make animals that should move, do so across the screen"
- "props should never grow tiny, when too small, just make the model itself logically larger"; nothing "overlapping on top of things to create impossible geometry"; "no need for the dots and spikes"
- "yes to the prop wakes up idea, and hold new critters": no new critters, and nobody proposes any

A prop stays in its place and has no face. A critter has a face or limbs and does something. A settled pair (`ideas/props-critters.json`) is one thing made once.

## Decided 2026-12-24 (owner: "yes to all six")

- Userspace went first and is approved. Now Kernel, Drivers, Ring −2 and Ring −3 in parallel, one agent each.
- Libraries is its own job after those: its approved picture is rebuilt as a 3D scene and shown to the owner before any critter goes in.
- The approved layers stay as they are. The brighter outline tried on Userspace is dropped "in favor of a slider to configure" (owner): Userspace's page has it (`rim: true`), starting at the settled dark line. It had not helped the blind readers (13 of 42 recognised with it, 17 of 42 without). Other layers do not get it.
- The six 3D models are final.
- Commits up to `4657814b8` were pushed on the owner's yes. That yes covers no later push.

## Steps

| | What | How | About |
|---|---|---|---|
| 1 | Start it | `python3 tools/props/start.py <layer>`: refuses a layer that cannot start, writes `props3t/<layer>.play.js` with places from the finder, builds the page, lists the pairs to make and whether there are 3D props | 10 s |
| 2 | Props | one agent with `BRIEF-PROPS.md`, side by side with steps 3 to 5. Only Kernel has props already | 12 to 18 min |
| 3 | Places | the finder's far places are often too far: a critter big enough to see there is as tall as a house. Work out its height in metres (`room`), and choose nearer places by eye when it is out of scale with the scene. Then look: `tools/props/slot.sh node tools/props/days.mjs <layer> <out.png> 1,2,3,4,5,6`. Fewer than six places: give the scene something to stand on (`dress`, see `runtime.play.js` and `firmware.play.js`) and run `placefind.mjs <layer>` again | 3 to 8 min |
| 4 | Sizes and colour | `size` for small animals and hand-held things; `tone` so that they take on the scene's colours (`ring-1.play.js`, `firmware.play.js` for scenes of one colour, `runtime.play.js` for a brown one) | 5 min |
| 5 | Pairs and walkers | the settled pairs' `pose`; who walks: `walk` (`application.play.js`), its rows from the finder's list | 5 to 10 min |
| 6 | Check while working | `python3 tools/props/check.py <layer>` | 10 to 20 s |
| 6b | Props' seats | `props3t/<layer>.critters.js` must take in `P3.PROP_SEATS` (Userspace, Drivers, Ring −2 and Ring −3 do now; Kernel's props call `P3.seat` themselves). Without it every prop alone fails with "no floor seat with room". Seats a critter's place covers go into that place's `clears`; `hidecheck.mjs` says how much is hidden | |
| 7 | Check before anybody looks | `python3 tools/props/check.py <layer>` while working: it looks again only at what changed. `--full --fresh` for the last run. Its `overlap` line holds every critter's true outline against everybody else's and every prop's, on 1500 days (owner: "is there no programmatic way to lay out props and critters that checks that none overlap"): two that stand still may not cover more than a quarter of the smaller. The page deals its days so that this cannot happen (owner, 2026-12-24): `check.py` measures who may not stand beside whom (`clash.mjs`, `props3t/critters/clash/<layer>.json`) whenever a place, a size or a prop changed, and `play.js` deals the places again until nobody clashes, or sends another critter. Who walks past others is listed, not failed (`slot.sh node tools/props/overlapcheck.mjs layer-<layer>.html`): give walkers a floor of their own, as Drivers and Kernel do, so that nothing reads as one heap. The blind readers (`python3 tools/props/readers.py <layer>`) run once, after the owner has approved the layer (owner, 2026-12-24). Then `slot.sh node tools/props/playframe.mjs layer-<layer>.html <outdir> <pair,critter,prop>` uses the page as Lavish shows it (it needs a pair) | 1 to 2 min each |
| 8 | Show it | `layers.html` has a tab for every layer that has a `play.js`. The owner ended the last Lavish session of that page: open it again only when a new layer is there to be seen | |

The finder proposes; a person or agent looks. On the four finished layers its places did as well as those made by hand, except one of Ring −1's, half behind a beam.

## Done when

- `check.py <layer> --full` finds nothing, or what it finds is an intended act, written into `tools/props/accepted.json` with its reason. An agent writes there only what it has looked at, and names it in its report.
- Every settled pair wakes and goes back; everything that should walk crosses the scene.
- The pictures of days 1 to 8 have been looked at against the owner's words above.
- `readers.py` has been run and its result reported, good or bad. For comparison, seen at one second's glance: Application 18 of 44, Runtime 5 of 31, Firmware 0 of 12, Ring −1 1 of 23, Userspace 8 and 9 of 21, Libraries 6 of 26. Most were still understood after a whole loop and the name.
- No browser is left running: `pgrep -fl 'user-data-dir=/private/tmp/nslot'` prints nothing.

## Several layers at once

- An agent writes only its own layer's files: `props3t/<layer>.play.js`, `props3t/<layer>.js`, `layer-<layer>.html`, its own part of `tools/props/accepted.json`, pictures under `tools/props/work/<layer>/`. A change to a shared file (`props3t-critters.js`, `props3t-kit.js`, `play.js`, the tools) goes through the coordinator, who then checks every finished layer again.
- The Mac has 16 GB and four browser slots (`slot.sh`). Five layers' full checks take turns, so use the short one while working. Never run Blender. Always through `slot.sh`.
- The coordinator copies files to `design/fidelity/`, commits explicit paths, and asks the owner before any push: a push to master puts the site online.

## Known about the six

- **Libraries:** its scene is `scenes/libraries/y-3t.js`: the approved long room as geometry, with the old picture's rules for materials and light in its shader (owner on the 3D room, 2026-12-24: "yep, looks good to me, all OK, go right on ahead"). Nothing on the layers page is drawn by `engine.js` any more, and `props3t-bridge.js` is gone. The shot has books at the left and nothing to stand on, so `dress` puts a reading table there. One of the game's own walkers may name prop seats it needs free (`mine: { ..., clears: [...] }`): the bookworm hops about where the catalogue stands.
- **How long they took (2026-12-24):** Userspace alone 17 minutes; Libraries, once its room was 3D, 13; four side by side: Ring −2 21, Ring −3 57, Drivers 60, Kernel 90. The long ones waited for the four browser slots and for the readers, and Drivers and Kernel went back once for things that overlapped (20 to 25 minutes each), which `check.py` now finds by itself. Two agents at a time would wait less.
- **A prop with two critters** (Kernel's sweeper cart, Ring −3's phantom wall): `play.js` lets only one of them come on a day.
- **A pair's `pose`** must set back every size it multiplies: some drawings set only one axis each moment (the padlock woke without eyes).
- **Kernel's hedgehog** is the owner's v2, with the disk arm and yellow strap (`ideas/a5/sketches.js`); the manifest named v1 until this day.
- **Effect critters:** six are 3D models with their glow in the scene (`SOLID` in `props3t-critters.js`): Cerberus, kitsune, hahakigami, golem, gremlin, baku. The rest stay flat pictures.
