# Sound direction: what each place sounds like, and why

Read this before designing any sound. It says what a layer should sound like and where that comes from, so sounds
are chosen for a place and not one by one. The rules every sound obeys (C major, visible causes, no beds) are in
[sound.md](sound.md); how a recording is sourced, copied to chip and checked for harshness is in
[sound-derivation.md](sound-derivation.md). The loop is the [art process](art-process/README.md).

**Status (2026-12-21):** sound waits for the visuals. The world is being redrawn in 3D (`.lavish/fidelity/`, local),
and most of the sound lab's round 11 was designed for the old places. A layer's sound starts when its new visuals are
accepted **and** in the game (owner, 2026-12-21; `pins/layer-sound.md`). Firmware goes first. Until then this file
collects direction only: no new sounds.

## Pillars

Drafted by Claude from the owner's decisions; each names the one it comes from.

1. **You can see what you hear.** Every world sound has a visible cause at the moment it sounds (sound.md).
2. **The place decides.** Materials, size and room come from the layer's scene, not from a list of nice noises. "ICU
   monitor in a large open chamber", not "just a real object that makes noise" (owner, 2026-12-19).
3. **One place, one voice.** Critters, props, glints and the crossing sound belong together: "clashing sound profiles
   are worse than a bad one" (owner, 2026-12-18). Neighbouring layers differ in material and room.
4. **Real at the root, chip on the surface.** Start from how the real thing rings and fades, then rebuild it in the
   game's own voices; a plain recording is "too realistic to be played alongside the pixel artwork" (owner,
   2026-12-18).
5. **Quiet until something happens.** No drones, nothing jarring. Steady sources (water, wind, fire, motors) sound
   only at their separate moments: a gust, a pour, a flare.

**Steady motion is not a moment.** Most accepted scenes move without pausing. A steady thing is silent, or sounds on
some of its turning points. New scenes, and accepted ones reopened for another reason, get one clear start-and-stop
moment where it suits the place; accepted layers are not reopened just for this (owner, 2026-12-21).

## How loud: three classes (owner, 2026-12-25, rounds 1 and 2 of `.lavish/sound3d/`)

Round 1 levelled every sound alone, "like they're main front-and-center setpieces when they're tiny details, which would
accumulate to make the whole room massively loud". Levels are now set against the game's own sounds, rendered through its
engine at the default volume and measured on one meter (loudest 400 ms, LUFS): a wrong answer -34, a layer's arrival -26,
an answer's tier reaction -20.

| Class | What | Level | State |
|---|---|---|---|
| Detail | critters, props, minor things in a room | critter -43, prop or place -46 | approved ("works well for critters, props, and minor elements") |
| Set piece | the room's one big thing (vault door, rings, furnace) | trying -32 | owner: "louder, more profound and sweeping" |
| Transition | the ways down | -20, all nine greenlit | owner: "that sound becomes the only thing on the screen ... lurching, industrial, almost 'mechanically alive'" |

- **Details:** one or two clean recordings per event, rounded attacks, little above 3 kHz, most small movements silent, and
  the event the eye follows loudest. All of a room's details at once must stay under a wrong answer.
- **One machine, not a row of hits** (owner, 2026-12-25, on the shaft): "instead of the manual steel clanks, do a gear turning effect, like hidden gears
  are winding and turning open the doors ... more cohesion and less editing". One long gesture runs through a way down, its inner timing passing through
  the picture's moments, quick at first and slowing. They then cut the ticking that went on after the landing.
- **One motif, many voices** (owner, 2026-12-25): "I like that repeated motif of a similar arpeggio and final note that is echoed across transitions but in
  different timbres and SFX". A way down steps down C major pentatonic with whatever passes (stair E D C A, floors E D C A G, clocks G E D C A, rings
  C A G D C) and lands on C, most of them low, each in its own material; the ring or note after the landing is the only thing left sounding. Not a strict rule:
  "it doesn't necessarily have to end on a strict C for some". On Endless's first five: "make the last notes C"; so new ways end on C, and what
  differs is the material and the run before it, which keeps off C until then (loom C A G E D A, books A G E D C A, pipes E D A, plates
  A G E D C A G E, blocks E D C A G E D). On the next five: "yes to all five, no edits". Each last C is that way's own object (a crate set down,
  a frame springing open, a clay pot, a drop into a vessel, a struck root): asked for a clean C, five makers made nearly the same sine.
- **Louder on phones** (owner, 2026-12-25: "yes"): at the approved level critters and props peak about 25 dB under an answer, too quiet for a
  phone's speaker. When they go into the 3D game, phones get them somewhat louder: less than the +18 dB of the Application review page, still under
  an answer, the amount approved by the owner's ear on their phone before it goes online. A web page can't tell reliably whether headphones are in, so
  the boost has to be bearable on them too.
- **Timing:** read event times off the film by decoding it straight through; `ffmpeg -ss` can land a frame late.

## How a layer gets its sound

1. **Card:** complete it from the scene as it runs in the game, not from its description.
2. **Two directions at most,** both for this place, each covering the layer's whole cast (props, critters, glint,
   crossing, room). Round 11 offered 37 directions with several options per prop, on buttons, and no layer was picked.
3. **Derive:** measure the reference (partials, how fast each fades, noise), rebuild it in the engine, then vary
   size and force so repeats differ.
4. **Check:** the key test and the harsh gate. Then a blind listen: someone given only the sound says what it is. An
   audio model may filter first; it does not judge feel (Research, below).
5. **Hear it in place:** the owner judges a recording of the real game, one layer at a time.

**Done when:** each sound names its source and the visible moment that triggers it, and the owner has approved the
layer by ear in the game.

## Layer cards

The 23 layers accepted by the end of 2026-12-21. What moves was checked against the accepted scenes' code by the visuals session
(2026-12-21); nobody has yet judged it running in the game. Materials and rooms are a
first reading. References are named in the last section (`lab:` = round 11, `fs:` = Freesound). They were chosen by title,
measurement and, for `fs:`, spectrogram; nobody has listened to the `fs:` ones yet.

### Internet: a relay hut on a snow ridge above the clouds
- **Materials and room:** snow, slate, painted iron, taut cable. Open air: no reverb, only distance.
- **Moves → sounds:** the anemometer cups (a light tick on some turns; they spin steadily, about 0.8 turns a
  second); the pennants (a soft flutter, now and then). Packets cross the cables without stopping: a ping needs a
  pylon that reacts.
- **Sources:** `fs:wind` for how a gust swells near one whistling pitch; `fs:flag`; `fs:cable`.
- **Avoid:** a wind bed; modem and radio clichés.

### Browser: a mountain town on market day
- **Materials and room:** plaster, timber, canvas, cobbles. A small square: short, bright reflections.
- **Moves → sounds:** the bunting (a soft flutter, now and then); a prop or critter at the stalls. The accepted shot
  shows no funicular.
- **Sources:** `fs:flag`; `lab:chime-garden` for loose, uneven spacing.
- **Avoid:** the fountain, which stands still in this scene; a clock-tower bell (Userspace has the bell).

### Application: the cable-car plaza in summer
- **Materials and room:** timber, enamel, brass, marble, iron cable, cloth awnings. Open air, softened by grass: no
  reverb.
- **Moves → sounds:** a cabin swinging round the bullwheel at the end of its line (a soft clunk as it takes the turn; a
  lap is 21–27 s); the dock cabin's sway (a rare hanger creak). The flags ripple all the time: silent, or a rare flutter.
- **Sources:** `fs:cable` for the pitch of the line; `lab:wii-press` for a round, friendly tone in the critters;
  `fs:flag`.
- **Avoid:** the old desktop pops and notification noises (owner, 2026-12-17: "kind of strange", with no visible
  source); a motor bed.

### Bytecode: the Jacquard mill
- **Materials and room:** timber loom, brick, iron, plank, glass, punched card. A tall daylit hall, open to the river.
- **Moves → sounds:** the card chain stepping every 1.8 s, a half-second move and a rest (a wooden clack, the layer's
  pulse). The water wheel turns steadily and stays silent.
- **Sources:** `lab:loom-beat`; `lab:power-loom`.
- **Avoid:** the full weaving-shed roar (`lab:weave-shed`): hundreds of looms blur into noise.

### JIT compiler: the foundry
- **Materials and room:** sand, brick, iron, molten metal. A big hall with an open door.
- **Moves → sounds:** every 10 s the crucible travels to the next flask, tips and pours for about 5 s (a pour with a
  short sizzle at its start). The furnace flickers all the time, so it may hum. The floor tokens never arrive: silent.
- **Sources:** `fs:sizzle`; `fs:furnace` (nearly all below 120 Hz, so it needs a higher voice to be heard on a
  laptop); `lab:stove-pop`.
- **Avoid:** hiss at the start of every pour: this is the layer most likely to turn harsh.

### Runtime: the sorting house
- **Materials and room:** timber, zinc, riveted iron, ore. A long hall open on one side: some echo, never boomy.
- **Moves → sounds:** a lump of waste dropping into the bright hole (a stone knock that falls away). One falls every
  1.1 s, so only some sound. The belt, the ore riding it and the river never pause: silent.
- **Sources:** `lab:marble` for uneven knocks on timber; `fs:rocks` for the weight.
- **Avoid:** a knock for every lump; the Scheduler's heavy rockfall, which is a deeper layer's sound.

### Libraries: the long room
- **Materials and room:** leather, paper, old boards, brass. Long and plastered, hushed by books.
- **Moves → sounds:** the set piece moves only dust, so it is silent. Sound comes from props and critters: a page, a
  stamp, a board under the ladder.
- **Sources:** `lab:ink-stamp`; `lab:nave` for the tail, much shorter; `fs:floor-creak`.
- **Avoid:** church echo; filling the hush.

### OS userspace: the avenue at night, under the elevated train
- **Materials and room:** brick, plate glass, riveted steel. A street canyon with a slap off the far wall.
- **Moves → sounds:** the train passing (wheels over joints, on its 30 s loop). The beacon and the fading windows are
  silent: a light has no sound.
- **Sources:** `fs:train-pass`; `lab:metro-chime`; `lab:city-hall` for one far strike, if something visible strikes.
- **Avoid:** traffic and crowd beds; neon buzz as a drone.

### System call entry: the shaft collar and cage
- **Materials and room:** rusted iron, brick, chain. A closed headframe house over a deep shaft: close walls, and a
  long dark tail from below.
- **Moves → sounds:** the 6 s loop: gate shuts, cage falls, lands below, returns, gate opens. The gate is the hook;
  the landing is heard from the shaft.
- **Sources:** `fs:mine-gate` (real mine lift doors at Wieliczka); `lab:lever-frame`; `fs:freight-lift`.
- **Avoid:** sounding every part of a 6 s loop: choose the gate and the landing.

### Virtual file system: the station with three drifts
- **Materials and room:** brick, sandstone, riveted steel, plate floor. A hall with three tunnels off it.
- **Moves → sounds:** a request token passing into a drift (a small tap, its room changing with the drift it takes).
  Runs last 20 s, staggered. The cage's bob and the lamps' swing may creak, rarely.
- **Sources:** `lab:strowger` for a call finding its line; `lab:nave` for how a small sound opens into a big space.
- **Avoid:** train or points noises: nothing rolls on the rails and the points do not move.

### Memory management: the ballast hold
- **Materials and room:** wet plate, timber, water. A low steel hold: a short metallic ring.
- **Moves → sounds:** the pump beam at each end of its rock (a stroke, on a 7 s period). The tank levels move slowly over
  24 s and the inlet runs all the time: both silent. The hull is still, so it does not creak.
- **Sources:** `fs:hand-pump`; `fs:pour` for the wet end of the stroke.
- **Avoid:** sonar pings; a constant stream.

### Block layer: the loading pocket
- **Materials and room:** stone, steel, concrete, copper. A concrete hall, with a tighter ring inside the hopper.
- **Moves → sounds:** an 18 s loop: three chutes, 4 s apart, each drop three rocks into the skip (a short tumble,
  higher as the pile grows); then the skip leaves full (one heavy haul and a clank). Queue, then batch, heard.
- **Sources:** `fs:rocks`; `fs:wagon` for the skip taking the load; `lab:lever-frame` for a gate.
- **Avoid:** sounding like the Scheduler below it: this one gathers and leaves, that one repeats evenly.

### Scheduler: the rotary tipple
- **Materials and room:** heavy steel, stone, chute. A concrete hall: hard and medium-long.
- **Moves → sounds:** a 4 s step: the lowest car tips and rocks fall for about 3 s (rocks down the chute), then the wheel
  turns a sixth in the last second (a coupling clank). This is the layer's clock. The belt runs on, silent.
- **Sources:** `fs:wagon`; `fs:rocks`; `lab:strowger` for an exact mechanical step.
- **Avoid:** full weight every 4 s: repetition is what the harsh gate is strictest about.

### PCI Express: the switch wall
- **Materials and room:** plated steel, pipe, a wet gutter. A narrow gallery, sounds close to the wall.
- **Moves → sounds:** a float passing into the valve or out to a hatch (a soft thump, panned to its pipe); there is no
  pause to mark it, so only some sound. The handwheel turns steadily, about 35 s a turn: silent.
- **Sources:** `lab:tube-post` (rush, dead stop, thump).
- **Avoid:** the air rush as a bed.

### Firmware: the vault door (the pilot)
- **Materials and room:** brushed steel, plate, deposit boxes. A long, hard aisle, caged lamp overhead.
- **Moves → sounds:** the handwheel turning a third of a turn in about 5 s, resting, then turning back, in a 16 s
  loop (a low ratchet, then a seated clunk); the lamp swinging on its rod (a rare small creak). The main moment is
  the 24 bolts sliding together, a beat behind the wheel, and seating (added 2026-12-21; the owner sees it in visuals
  round 12). In the 16 s loop the wheel turns 0–4.8 s and back 8–12.8 s; the bolts slide out 1.28–5.76 s and home
  9.28–13.76 s. They ease in and out, so the slide is soft and the seat is a settled clunk, not a slam.
- **Two directions:** *close steel* (dry, at the door) and *the aisle* (the same parts answered by the boxes).
- **Sources:** `lab:vault-door` (clank under 3 kHz, rings about 1 s, latch follows); `lab:relay-click` for the small
  parts; round 11's "Bank vault" direction.
- **Avoid:** the POST beep as the layer's voice; the slam as a routine sound (nothing slams).

### Virtual devices: the puppet stage in the hold
- **Materials and room:** plank, painted wood, cloth, string, a little brass. A small wooden hold: close and dry.
- **Moves → sounds:** the trolleys' four 1.1 s moves in each 12 s loop (a wooden slide and stop), then the puppets' limbs
  settling after it (a loose, light clatter). Each fake device answers in wood, not in its real voice.
- **Sources:** `lab:marble` for hollow wood; `lab:windup` for the small mechanism; `lab:loom-beat` for a loose cluster.
- **Avoid:** real disk and network noises: the joke is that these devices are puppets.

### Ring −1: the guest hall under the crane
- **Materials and room:** concrete, tile, water, cable. The largest built hall: a long, cool tail.
- **Moves → sounds:** the model train (tiny clicks, on an 18 s lap); the mirrored pair of wisps, one call answered by its
  twin. The crane drifts and never stops or starts, so it is silent, as are the dish, lamps and packets.
- **Sources:** `lab:mirror-flutter` for the answer; `lab:pinball-chime` for something small and bright in a big room.
- **Avoid:** a running motor bed; every guest sounding at once.

### Ring −2: the stopped clock
- **Silence, on purpose.** Time has stopped: only the dust drifts and the two niche lanterns breathe. The
  engine already keeps this layer silent.
- **Sources:** the locked rule in sound.md; the scene's own rule that time has stopped.
- **Avoid:** adding a tick because there is a clock. The silence is the effect.

### SMRAM: the ship buried in the mountain
- **Materials and room:** oak, wet rock, iron, treasure boxes. A small sealed chamber: very short, very close.
- **Moves → sounds:** the vein lights pulse (about 4 s and 5 s), so the ore may hum, very low in level. The lamp sways on
  about 7 s (a tiny squeak of its hook, rarely). The hull is still, so the timbers do not creak.
- **Sources:** `lab:jar-vacuum` for sound shut behind something; `fs:tap-squeak`, lowered; `fs:cave-drip` for the room only.
- **Avoid:** the hanging ship's bell and the chained door, which do not move; drips with no visible water.

### Logic gates: the sluice floor
- **Materials and room:** stone, water, quartz. Seen from above: dry, small and exact.
- **Moves → sounds:** the clock wheel's quarter turn, once in a 40 s round and 1.4 s long (the layer's one big moment:
  pawl, stone, then water); a float coming to rest at a gate (a stone tap, for some).
- **Sources:** `lab:strowger-step`; `fs:stone-slide`; `fs:quartz-ping`.
- **Avoid:** running water; a sound for every float.

### CMOS: the inverter in the quarry face
- **Materials and room:** cut stone, copper, quartz. An open bench under rock: a hard single echo.
- **Moves → sounds:** every 4 s the input flips over half a second: one side charges (a rising glassy ping), glints cross
  the channel, and the other side fades (a dull thunk, soft because it fades and does not snap).
- **Sources:** `fs:contactor`; `fs:quartz-ping`.
- **Avoid:** electric zaps; the same weight as the Scheduler, which also moves every 4 s.

### Band gap: through the stone
- **Materials and room:** light, dark stone, void. No room at all: nothing returns.
- **Moves → sounds:** rings leave the bright particle every 2.4 s (one soft tone, on some of them); the same tone past the
  stone, much weaker and duller. The barrier is heard as what it removes.
- **Sources:** `lab:jar-bell` then `lab:jar-vacuum` (the same bell with the air gone, 22 dB quieter); `fs:bowl`.
- **Avoid:** sci-fi sweeps; reverb.

### Landauer: the black hole
- **Materials and room:** chain, silt, glowing plasma. No room: a dry sound that nothing answers.
- **Moves → sounds:** the digit landing on the disk every 3.6 s (one tiny warm tick: the heat of a forgotten bit); the
  chain paying out (a single link, rarely).
- **Sources:** `lab:stove-pop` for a small hot pop; `lab:jar-vacuum` for a sound with its air gone.
- **Avoid:** a rumble or whoosh for the hole. The finale's score happens here and must not be spent early.

## Layers still waiting for a card

Not accepted on 2026-12-21: Linker, Kernel, Interrupts, Drivers, Extended page tables, Ring −3, MINIX user, MINIX
kernel, Microcode, Microarchitecture, Lithography. Each gets a card once accepted. Known already: Ring −3 is an underground sea with a lighthouse in
the current draft, while the engine gives that layer no reverb at all, so its room has to change with it.

## Research: agents and sound (2026-12-21)

- **An agent can't be the ear.** On SonicBench the best audio model scored 72 % against people's 91 %; about half the
  models were near chance, and none passed 60 % on loudness of playing, direction or distance. They also gained nothing from
  comparing two sounds side by side, as people do. (Read: arxiv.org/abs/2601.11039. Newer models may do better.)
- **So use a model for "what is this?", not "is it good?".** Untried here.
- **Searching beats guessing.** CTAG tunes a 78-parameter synth towards a text description by repeated scoring; ten
  listeners identified its sounds about as often as AudioGen's. It suits short, abstract, single sounds like ours.
  (Read: arxiv.org/abs/2406.00294.)
- **Direction before assets.** Zachary Quarles's guide sets 3–5 pillars, then an audio target, such as a "beautiful
  corner": one slice finished to show the whole. Firmware is ours. (Read: asoundeffect.com/game-audio-design-document.)
- **Model from a recording, then vary it.** Microsoft Research builds an impact sound's model from one recording and
  synthesises variations live. (Search summary only: microsoft.com/en-us/research/?p=186041.)
- **Generators:** Sony's open Woosh model is non-commercial (read). Licences of others were not confirmed.

## References

`lab:` references, with links, times and measurements, are in
[`art/sound/lab-round-11.md`](../art/sound/lab-round-11.md), with round 11's rules, directions and recording credits.
YouTube clips are reference only and never ship.

| `fs:` | Recording | By | Licence | Measured |
|---|---|---|---|---|
| wind | [Wind_Arctic_Storm_Breeze-013.wav](https://freesound.org/s/407024/) | EricsSoundschmiede | CC0 | swells around one pitch near 1.4 kHz |
| flag | [flag_flap_1.wav](https://freesound.org/s/386794/) | RichieMcMullen | CC0 | separate snaps, 40–150 ms apart |
| cable | [SF cablecar cable.wav](https://freesound.org/s/136628/) | mgalloway | CC BY 3.0 | steady hum near 350 Hz: take the pitch, not the length |
| furnace | [Furnace noise in action](https://freesound.org/s/500715/) | simoneyoh3998 | CC BY 3.0 | almost all below 120 Hz |
| sizzle | [Sizzle 2](https://freesound.org/s/711622/) | josh.stovall | CC0 | bright hiss that fades over about 4 s |
| floor-creak | [Creaking Wooden Floor [7]](https://freesound.org/s/646691/) | SoundDesignForYou | CC0 | low creak in two short bursts |
| train-pass | [Subway driveby](https://freesound.org/s/592358/) | cribbler | CC0 | swells in, energy mostly under 1 kHz |
| mine-gate | [wieliczka_mine_lift_doors.wav](https://freesound.org/s/868295/) | Mihacappy | CC0 | separate noisy clatters, under 0.25 s each |
| freight-lift | [Old Freight Elevator.wav](https://freesound.org/s/74411/) | Ishpike | CC BY 4.0 | tonal groan near 400 Hz, about 1 s |
| hand-pump | [Old hand pump 2](https://freesound.org/s/815125/) | AudioPapkin | CC0 | squeak and rush per stroke |
| pour | [Water, Pouring, A.wav](https://freesound.org/s/421184/) | InspectorJ | CC BY 4.0 | bright splash that settles in 0.8 s |
| wagon | [Rail Cars Slam Hard and Couple Together Air Released](https://freesound.org/s/750751/) | WeenyBeany | CC BY 4.0 | heavy slam near 100 Hz, about 1.2 s |
| rocks | [rock_falling_impact_sound_02_01082026](https://freesound.org/s/841523/) | Artninja | CC BY 4.0 | three falls, each under 1.5 s |
| tap-squeak | [Squeaky Outdoor Tap](https://freesound.org/s/641598/) | iainmccurdy | CC BY 4.0 | gliding squeaks near 5 kHz: lower them |
| cave-drip | [Water dripping in cave](https://freesound.org/s/240607/) | lebaston100 | CC BY 4.0 | single drops near 1.1 kHz with a room tail |
| stone-slide | [Stone Sliding](https://freesound.org/s/743262/) | qubodup | CC0 | gritty, 0.4 s |
| contactor | [kontaktorok.wav](https://freesound.org/s/644035/) | Szntndr | CC0 | repeated double clacks |
| quartz-ping | [Glass Ping Notification](https://freesound.org/s/879786/) | Qvantor | CC0 | near-pure C7 with upper partials, fades in 0.6 s |
| bowl | [singing bowl - single strike 5](https://freesound.org/s/415136/) | s-light | CC0 | C5-ish strike that rings over 4 s |
