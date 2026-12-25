# Set-piece fidelity review: snapshot

A copy of the set-piece fidelity sandbox (`.lavish/fidelity/`, gitignored; the working copy). It holds the
accepted and current picks after round 13 (2026-12-22), the three.js kit, props, grades, the page builder and the checker,
refreshed after the titles (round 17) and the props pilot (round 18: props and critters in 3D for Runtime, Kernel and
Ring −1, their visibility and in-world indicators). The owner's picks are `SETTLED` in `grade.js`; the titles in
`titles-settled.json`; the props' visibility and indicators at the end of `SETTLED.md`.

Not included: the reference images (third-party, mixed licences; each version's `refs.json` keeps title, author,
licence and source URL), built pages (`index.html`, `out/`, `assets/`) and superseded versions (`archive/`). So
`build.py` cannot run from here without those images.

Refreshed 2026-12-22 (critters, second pass): `full.js` (the fullscreen prototype: each layer redrawn at a finer pixel
size), the size-independent critter fixes, and `ideas/` with `critter-ideas.html`: 80 proposed creatures in 124 forms, three to five per layer, sketches only,
nothing in the game. `ideas/a0` to `a10` each hold `sketches.js` (the drawings) and `final.json` (texts, rarities, duplicate
checks, reference credits); `ideas/lib/shoot.mjs` renders the sprites, `ideas/lib/build.py` checks the set and writes the
page, `ideas/lib/pagecheck.mjs` tests the page. `BRIEF-IDEAS.md` is the brief they were drawn from. Every sketch was then read blind by agents who had not seen it (`ideas/BRIEF-READERS.md`; `ideas/lib/cards.py` makes the cards) and the misread ones reworked by an agent who had not drawn them (`BRIEF-REWORK.md`), twice; `ideas/misread.json` lists the 24 at least one of two readers still got wrong. Sprites and reference
pictures are not stored here.

Refreshed 2026-12-22 (critters, evening): the owner found the proposals "too literally animals". `BRIEF-ABSTRACT.md` is the brief for
this round. `ideas/b0` to `b9` hold 106 new beings that are not animals; 72 of the first round's sketches were redrawn with
bodies no animal has (`ideas/revise/`), 42 left the page (`ideas/replaced.json`, still in `ideas/a*`), 10 stayed as they were.
The page now shows 167 creatures in 188 forms, four to seven per layer. New and redrawn sketches were each read by two agents who had not
seen them; `ideas/rework-b.json` and `rework-c.json` are the notes for those redrawn after that, and `ideas/misread.json` lists
the 25 whose point was still missed.

Refreshed 2026-12-23 (critters, simple ones): the owner found many proposals too complex, each one "explicitly trying to be a metaphor",
and some needlessly made abstract. `BRIEF-SIMPLE.md` is the brief for this round. `ideas/c0` to `c9` hold 70 new simple beings and 92
simpler redraws of earlier ones (`<sketch>--simple`, listed in `simple.json`), four or five per layer. The page now shows every version
a critter has had (`ideas/versions/`, pictures, so not stored here). Reviewers who drew none of them compared the versions blind
(`BRIEF-REVIEW.md`; `ideas/lib/revcards.py` deals the cards, `merge.py` counts), two for each critter and a third where they split;
`ideas/reviews/final.json` holds the favourite and the comment on each version. `ideas/lib/build.py` refuses a layer without three to
five simple ones, a version without a comment, or a critter without a favourite. `critter-rundown.html` (`ideas/lib/rundown.py`, sorted in
`taxa.py`) shows what each recommended critter is modelled on, where the real animal lives, and how the versions differ.

Refreshed 2026-12-23 (critters, the owner's own ideas): `BRIEF-NEXT.md`, `ideas/c10` to `c12`. Eight more creatures in ten sketches, chosen by the
owner from a researched list: blobfish in three forms, silicon crystal, glass sponge, siphonophore, barreleye, slime mould, Hallucigenia, iron
snail. Added first; the owner trims later. The owner's correction on the blobfish: it loses its colour with depth like the layers do (pink in the
runtime, dusty in the linker, silver grey in microcode) and trails code keywords, section names, then instructions; the all-pink one stays as version 1.
The grey is the game's idea: sources disagree on a living blobfish's colour. Two pairs of agents read them (`ideas/reviews/next.json`,
`next-readings.json`); the readers had seen the owner's blobfish note, so those three comparisons were not blind.
`ideas/reviews/owner.json` holds versions the owner chose, which beat the reviewers' favourite (the star stays on theirs).

Same day, touching bodies: the parts check never saw two separate animals passing through each other, so every recommended sketch was measured
over its whole loop (`ideas/lib/touch-m.sh <set> [id,id]`, run from the fidelity folder) and what really overlapped was redrawn in timing or path only. Six
fixes are to earlier versions, whose code is in `ideas/touch/`. The measure looked for overlaps of about two pixels or more; parts that touch nearly
all the time were judged by eye.

Refreshed 2026-12-23 (critters, with a sign): the owner found some motions too abstract to read without an icon beside them. `BRIEF-SIGNS.md`
is the brief, `ideas/d0` to `d16` hold 156 redraws (`<sketch>--sign`, listed in `signs.json`), and `judged.json` the critters whose agent found that
they already read by themselves. Shared symbols are in `ideas/lib/signs.js`. Fresh readers said what they saw and ranked the versions
without being told which was new (`ideas/lib/deal_read_signs.py`, `merge_signs.py`; result in `ideas/reviews/signs.json`). 22 were redrawn from
their words, mostly by taking something away (`BRIEF-SIGNS-2.md`), two more for overlapping bodies, and new readers read those 24. A third reviewer
voted where the first two differed. The new version is the reviewers' favourite for 110 of 156; where an older one won, the
usual reason was that the plain one already says it. `ideas/reviews/asked.json` lists redraws the owner asked for: they show first whatever the
reviewers starred. `critter-rundown.html` is from before this round.

Refreshed 2026-12-23 (critters, verdicts): the owner made 63 picks in the first seven layers (`ideas/reviews/picks.json`, readable in
`ideas/verdicts/owner-picks.md`) and asked for reviewers' own keep or drop on every critter, a plain "What it means", revisions in the other layers from the same
through-lines (too abstract, wrong layer), and removals marked. Nine reviewers judged 267 critters (`BRIEF-VERDICTS.md`, `ideas/verdicts/j*`); `verdicts/first.json` holds
their verdicts with the coordinator's rulings, `moves.json` the ten that changed layer. `ideas/e0` to `e17` hold what came of it (`BRIEF-REVISE.md`): redraws in
`revised.json` (`<sketch>--rev`), new creatures in `final.json`, what was left alone in `left.json`. Three of the new ones are the owner's ideas (pointer dog, caged rodent, two
generals); `e18` is a fourth, the leshy (`BRIEF-LESHY.md`). Readers who drew none of them said what they saw, others judged the drawing against its meaning
(`ideas/BRIEF-READERS-VERDICTS.md`, `lib/deal_read_rev.py`); 19 were mended (`BRIEF-MEND.md`) and read again. The result is `verdicts/final.json` and `readings-rev.json`.
On the page the owner's picks stay theirs and the reviewers' fill in the rest as outlines; a critter is under "Removed" only if nobody wants to keep it.
Limits: readers are agents who saw stills, not motion; some had the owner's own ideas in their background, so those readings were not blind.

Refreshed 2026-12-23 (critters, glance or quick): the owner made 102 picks (`ideas/reviews/picks.json`; the earlier ones in `picks-1.json`) and set the rule for all
critters: clear at once, or quick to the point; slow and unclear gets compressed or dropped. Refined by the owner: recognising the creature and getting the
computing meaning are two questions, and the second may wait for the name; the wait is counted from any moment, not the loop's start; rarity buys time only;
charm can be enough. `ideas/lib/read_glance.py` measures it with readers who know the layer but not the critter (two one-second glimpses, two loops without the
name, two with it, then a judge). Before use it was tried on 16 settled critters: it passed 7 of the 8 the owner had kept and none of the 8 dropped.
`ideas/readable/round1.json` holds the first reading of all 237 in play; 72 failed and were redrawn (`BRIEF-QUICK.md`, `ideas/f0` to `f12`, most loops now 2.5 to 4 s) and
read again; 59 pass now. `lib/settle_quick.py` picks the better version, with two last rulings in `readable/rulings.json` (flip-flop and glass balls dropped); `readable/final.json` is what
the page shows as each critter's readability. The owner's kept versions stay shown, with the quicker one beside them. Limits: the readers are one model looking at stills
at half-second steps; they are told the layer, which a player may not know so well; the seconds allowed (3 common, 4 uncommon, 6 rare) are a guess until seen in the game.

Refreshed 2026-12-24 (critters, rarities): the owner settled 243 picks (`ideas/reviews/picks.json`; the round before in `picks-2.json`), left the rest as the reviewers had filled in, and set six rarities with odds: common 55%, uncommon 25%, rare 10%,
epic 6%, legendary 3%, mythic 1%, "but that's your pick", with rarer ones having more lore and richer animation, and perhaps an "Error" rarity. `BRIEF-RARITY.md` is the brief; `ideas/g0` to `g10` hold 27 drawings: ten changes the owner asked for and the overheating pair (`--fix` in `redo.json`), ten
richer ones (`--grand`), and six new (`final.json`): hahakigami (the owner's idea), golem, gremlin, and three Error ones. `ideas/lib/fx.js` adds effects on the finished picture (see-through, teleport, torn bands, rainbow); `sketch()`'s last argument lists jumps that are meant. New rarities for all critters: `ideas/rarities.json`
(what is not in it keeps its old one). The section at the top of the page is `ideas/lib/rarity_.py`, the ideas still in words `rarity_ideas.py`. Readers read all 27 blind; `lib/settle_rarity.py` merges that into `readable/final.json`. The label "clear from the whole loop, not from one glimpse" is new this round: everybody
got the meaning without the name, but one half-second look at a bad moment was not enough.
The odds are read as "each time a spot is filled"; that is the coordinator's reading, not yet confirmed. The game today works differently: `src/game/rarity.ts` gives each entry its own share of days, with four rarities, and core critters are always there. Error at 1 in 256 is the coordinator's proposal.
To remember when the critters go into the game: the wren with a speaker may replace the POST beeper on days when it shows up (owner); the hahakigami is the mythic form of the blue sweeper; Fever's flame also lives on the Mostly-dark tower; the owner said yes to all five sharing ideas on the page.

Refreshed 2026-12-24 (rarities, second round): the owner kept all 27 drawings of the round before (`ideas/reviews/picks.json`; earlier ones in `picks-3.json`) and asked for the twelve ideas they ticked, for other ways to handle rarities and odds, and for critters shared across layers, because 3 to 5 critters per layer are too few for a good
spread of percentages. `BRIEF-RARITY-2.md` is the brief; `ideas/h0` to `h8` hold six mythic ones (domovoi, Cerberus, one of the Fates, will-o'-the-wisp, baku, kitsune) and six Error ones (woodpecker, yak, goose, chameleon, question-mark fish, not-a-number moth). All were read blind; the goose and the chameleon were redrawn after it.
The section at the top (`ideas/lib/rarity_.py`) lets the owner choose among four ways of drawing a day's critters: every spot rolls; neighbours drop in; one guest a day (the coordinator's pick); any critter with rarer looks. `ideas/lib/roll.js` is the rule, used both by the page's "Another day" button and by `ideas/lib/rollstats.mjs`, which plays the
Daily for 60 players over 200 days. Assumed there: 3 to 5 spots per place, and how many days get past the Kernel is a guess written in the script (40 in 100 reach Drivers, 12 Firmware, 3 Ring −1); how far real players get is not measured. "Neighbours" are the Endless places filed under the same Daily place. The figures come from `rollstats.mjs` at build time.
`ideas/shares.json` lists critters that would be true in other places too, `ideas/occasions.json` those with a day of their own. Nothing here is decided until the owner's picks come back.

Refreshed 2026-12-24 (rarities, third round): the owner accepted all twelve critters, all shared homes (`ideas/shares.json`) and all special days (`ideas/occasions.json`), with no rarity changed. "One guest a day" works for them but must not keep epics and legendaries out, so the draw is now theirs: one to three guests a day, leaning to one or two; a guest is
"typically epic at least, but can sink to a rare floor with three"; ordinary spots can bring anything, the grand ones seldom; 3 to 6 critters per place. `ideas/lib/roll.js` holds it (`GUESTS`, `HOWMANY`, `QUIET`). A guest rolls its step first and then goes where somebody of that step lives. The share of commons was nudged up after the owner saw too few.
Not final: they are still trying it on the page. `BRIEF-RARITY-3.md` and `ideas/h9` to `h14` are a dozen new epic and legendary critters from true computing stories, for places that had nothing above rare. All were read blind; the doll, the imp and the ring were redrawn after it. The page has a slot for the owner's own ideas (prompt tag `own-critters`).
Check the page with both `ideas/lib/pagecheck.mjs` (opened by itself) and `ideas/lib/framecheck.mjs` (as Lavish shows it: a sandboxed frame without storage, real mouse and keys). Only the second one catches a script that stops in Lavish.

Refreshed 2026-12-24 (fourth round, the last for now): `ideas/h15` to `h18` fill the holes (Ring −2, Libraries, two Error ones); `h19` to `h23` are the owner's own six (turnstile, tower, network cowboy, drone, satellite, billboard). All read blind; the turnstile and the drone were redrawn after it. The billboard must be drawn bigger than the others in the game, one ad at a time.
Props and critters (owner, same day: "yes to the prop wakes up idea, and hold new critters"): a prop stays in its place and has no face; a critter has a face or limbs and does something. Where they are the same thing, it is one thing that usually is the prop and wakes up on days the critter is drawn. No new critters until the owner says so; 3D props come next, ideas that no critter covers first.
`ideas/lib/overlap_props.py` compared all 308 critters with the 2D props of their layers from their descriptions (a model's reading, roughly: 22 look alike, 68 share the idea only); `ideas/lib/pairs.py` makes `props-critters.html`, where the owner confirms the 22 pairs and nine critters without a face or limbs. The coordinator added a second kind there: the critter comes to the prop and uses it. The owner accepted every choice on it the same day (`ideas/props-critters.json`); `PROPS-PLAN.md` is the draft plan for the 3D props, not started.

Refreshed 2026-12-24 (finished layers, Application): the owner asked for four finished layers "with props, critters, re-rolls, select one by one", Application first. `build.py --props3t --only application --play --out layers.html`
makes the page (`play.js`, `play.css`). The accepted critter drawings run unchanged inside the scene: `props3t/critters/manifest.py` lists who can turn up, `build.mjs` bundles their code, `compare.py` checks each against its
accepted picture, and `props3t-critters.js` stands them on the floor, turned against the lens so they look as on their card. Drawings with a picture effect stand as cut-outs. `props3t/application.play.js` holds the six places,
the billboard's own place and the three pairs (one drawing, prop at one end, critter at the other). Checks, all through `tools/props/slot.sh`: `dealcheck.mjs` (everybody turns up, the cursor's lane stays free), `hidecheck.mjs`
(no critter hides more than half a prop), `playframe.mjs` (used as Lavish shows it), `playfull.mjs`, and `read-in-scene.sh` (blind readers; results in `ideas/readable/in-scene-application.json`). `read_glance.py` used to take
every recording as 60 pictures a second; it now reads the real length. The bellows puffer, the request-merging hedgehog and the trap spider are back, paired with their props.
The owner then asked for the page's previews "at the same resolution/appearance/pixelation as fullscreen": the picture and every card are drawn by fullscreen's own renderer at its pixel-size setting (`play.js`, "the look"; `playlook.mjs` checks it).

Refreshed 2026-12-24 (finished layers, the other three): Runtime, Firmware and Ring −1 as Application ("let's do the other three now, with the same process"). `layers.html` is now a page of tabs (`play-shell.html`) that opens one `layer-<layer>.html` at a time, each built with `build.py --props3t --only <layer> --play --out layer-<layer>.html`. The owner then asked to space things out, make some critters and props smaller and "color everything accordingly": the places stand further back, each critter has a natural size (`size`), and a layer's `tone` puts its critters on the scene's own ramp, keeping a share of their hues. `cutcheck.mjs` and `blinkcheck.mjs` look for critters cut by scenery or blinking out; `shellcheck.mjs` tries the tabs.

Refreshed 2026-12-24 (critters stand in the world): the owner asked whether critters are laid over the world "or do they physically live in it?" and wanted the latter. They had been pulled toward the camera and tilted; now `stand()` in `props3t-critters.js` puts each one upright and rigid on a real surface, at true depth and size. A place is `px` (a point on open floor) or `at` with a `room` (a surface and the space above it). `roomcheck.mjs` checks each place has a floor and is in view; `dealcheck.mjs` also checks nobody reaches into the cursor's path. `nearfit.mjs` and `reach.mjs` belong to the old way and are no longer used. Critters whose effect works on the finished picture (24, such as the leshy and the Error ones) have two forms, a flat picture standing in the scene and their bare 3D model without the effect; the page's switch ("add a toggle so things like the leshy and glitch have a 3D model form i can try out too") sets `P3C.model`, and `MODEL=1` runs the checks on the models.

Refreshed 2026-12-24 (the layers page made fast): the owner found the page "immensely slow and laggy". What each critter takes up over its loop is now measured when the page is built, not when it opens: `build.py` runs `tools/props/measure.mjs` by itself when a drawing, a pair or the measuring changed, and keeps the numbers in `props3t/critters/measured/`. The colour lookups, the glow and the reads back from the graphics chip do the same work in less time. After speeding anything up, compare the pictures of the old and new builds with `samecheck.mjs`. `blinkcheck.mjs` sets `SP_MASK_ONLY`, which skips all colouring because it only asks where things are.

Refreshed 2026-12-24 (what walks goes somewhere): the owner asked "why doesn't the possum walk though? it just stays in place. make animals that should move, do so across the screen". Eleven critters only ever walked on the spot, over ground that slid past under them on their card. A layer's `walk` (in `props3t/<layer>.play.js`, read by `walkOn()` in `props3t-critters.js`) now says who walks, how far each moment of the loop takes them (as far as their feet push, so the feet hold the floor and they stop when their act stops) and which rows they walk on. Application: the possum, the private fox, the squeezebox, the windsock, the frozen snail, the ant and the hoop snake go across the square between the near and the far places, leave over the picture's edge and come in at the other; they pass behind the cursor on the way. Ring −1: the slippers, the chalk tin, the tile hopper and the centipede walk rounds on the open floor; the tiles they lay stay where they were laid. Firmware and Runtime have nobody whose feet walk on the spot, except the yak, whose picture already crosses its own card (its joke is running over the edge of a number). To make room, Application's far places moved a little back and three of Ring −1's places moved. Checks: `gripcheck.mjs` (do the feet hold the floor) and `floormap.mjs` (where a scene's floor is free) are new, and `blinkcheck`, `dealcheck` and `cutcheck` know what walks.

Approved 2026-12-24: Application, Runtime, Firmware and Ring −1 ("everything else looks good though, greenlit and closing out for these layers"). One change with it: the billboard plays its three ads in order, over and over, not one at random ("it should be a sequence of the three, lined up and repeating"). These four are what the other layers follow.

Added 2026-12-24 (six models, and the kit for the next layers): Cerberus, kitsune, hahakigami, golem, gremlin and baku, which mainly glow, are 3D models in their scenes with the glow rebuilt there (`light()` and `lights()` in `props3t-critters.js`: a dithered rim round every part, or a round of light behind one spot; what a drawing paints on its picture is asked for with `SP_PROBE`); the other effect critters stay flat, and the switch between the two is gone. `LAYERS.md` is the page for adding a layer: `start.py` begins one, `placefind.mjs` finds where critters can stand and walk, `check.py` runs every check, `readers.py` shows the critters in their scenes to blind readers. Tried on five of the six layers left; Libraries cannot start, its scene is not three.js. The draw now deals all ten daily layers, so the preview's day numbers show other critters than before; the odds are the same.

Added 2026-12-24 (Userspace on the layers page, approved the same day): the fifth layer, eight props (`props3t/userspace.js`) and the shipping container that wakes up as its crab (a shutter runs up, eyes, legs, claws). The echo hare and the pipe inchworm, the two that only walked on the spot, go across the avenue in rounds that run out past the right edge; the horned daemon keeps its patrol. The places were chosen by eye: the finder's far ones would have made a possum as tall as a shop. A brighter outline round the critters was tried; the owner found it slightly too much and wanted "a slider to configure" instead: Userspace's page has one (`rim` in its play.js, drawn in `page.js`), starting at the settled dark line; a pair that is still its prop keeps the dark line. Blind readers, two readings each of 21 critters seen for a second: with it 7 and 6 recognised, without it 8 and 9, so it did not help them. `readers.py` with `RIM=1` reads with it; `check.py` now names feet findings one by one, so that accepting one does not hide another. The four approved layers draw as before (`samecheck.mjs`; Ring −1's Sentinel Drone comes out in one of two ways from run to run, in the old build too).

Added 2026-12-24 (Kernel, Drivers, Ring −2 and Ring −3 on the layers page; the owner looked at the last three: "all looks good", and Kernel the same evening: "looks splendid"): one agent each. New props for Drivers (8), Ring −2 (9, all still: time has stopped there) and Ring −3 (8, in greys). Kernel's sweeper cart wakes up as the sweeper or the hahakigami, and its hedgehog comes to a pallet of crates; Ring −2's padlock wakes up; Ring −3's phantom wall is visited by the slipper or the wisp. Drivers and Kernel keep a floor of its own for whoever walks. `play.js`: only one of two critters that share a prop comes on a day. `check.py` looks again only at what changed (`changed.mjs`) and has an `overlap` line (`overlapcheck.mjs`): every true outline against every other on 1500 days. It finds what the older check found on Ring −2, Drivers and Application, and overlaps between two that stand in Application, Userspace, Firmware, Ring −1 and Ring −3, not yet dealt with.

Added 2026-12-24 (evening; no overlaps, and Libraries as a 3D scene): the layers page deals its days so that no two that stand still cover more than a quarter of the smaller (owner: "yes"): `tools/props/clash.mjs` measures who may not stand beside whom, `play.js` deals the places again until nobody clashes, or sends another critter on the few days when no arrangement fits. No scene, critter or place changed. `scenes/libraries/y-3t.js` is the approved long room (`libraries/y`) as geometry, its look worked out per pixel by y's own rules in a shader (`exact` in `three/kit.js`: a room that has matched its own colours); at the game's size nearly every pixel is the approved one, and it can be drawn finer. Its shading is worked out for the approved place of the eye, and the hall is open behind it, so a camera that travels needs both looked at. The owner approved the room the same evening ("yep, looks good to me, all OK, go right on ahead").

Added 2026-12-24 (night; Libraries as a layer): the last of the daily ten. Eight props (`props3t/libraries.js`), a reading table for critters to stand on, the ant walking across the hall, and the card catalogue that wakes up as the card bot. No layer is drawn by `engine.js` on this page any more, and `props3t-bridge.js` is gone. The owner approved it ("libraries look great, closing out"). Blind readers, after that: 6 of 26 recognised at a glance in the scene, 10 partly.
