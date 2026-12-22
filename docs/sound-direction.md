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
   only at their separate moments: a gust, a bucket, a flare.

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

The 17 layers accepted on 2026-12-21. Place and motion were read from the scene files' cards, motion notes and code,
not from watching them run; **the visuals session confirms them** before design starts. Materials and rooms are a
first reading. References are named in the last section (`lab:` = round 11, `fs:` = Freesound). They were chosen by title,
measurement and, for `fs:`, spectrogram; nobody has listened to the `fs:` ones yet.

### Internet: a relay hut on a snow ridge above the clouds
- **Materials and room:** snow, slate, painted iron, taut cable. Open air: no reverb, only distance.
- **Moves → sounds:** anemometer cups (a light tick per turn, in gusts); pennants (a cloth snap); packets reaching a
  pylon (a small ping in the cable).
- **Sources:** `fs:wind` for how a gust swells near one whistling pitch; `fs:flag`; `fs:cable`.
- **Avoid:** a wind bed; modem and radio clichés.

### Browser: a mountain town on market day
- **Materials and room:** plaster, timber, canvas, cobbles. A small square: short, bright reflections.
- **Moves → sounds:** the funicular arriving (a soft clunk); bunting (a flutter); a prop or critter at the stalls.
- **Sources:** `fs:flag`; `fs:funicular`; `lab:chime-garden` for loose, uneven spacing.
- **Avoid:** the fountain as constant water; a clock-tower bell (Userspace has the bell).

### Bytecode: the Jacquard mill
- **Materials and room:** timber loom, iron, cloth, punched card. A tall brick hall softened by cloth.
- **Moves → sounds:** the card chain stepping (a wooden clack, the layer's pulse); a water-wheel bucket spilling.
- **Sources:** `lab:loom-beat`; `lab:power-loom`; `fs:water-wheel`.
- **Avoid:** the full weaving-shed roar (`lab:weave-shed`): hundreds of looms blur into noise.

### JIT compiler: the foundry
- **Materials and room:** sand, brick, iron, molten metal. A big hall with an open door.
- **Moves → sounds:** the crucible tipping into each flask (a pour with a short sizzle); a token reaching a flask (a
  hot tick). The furnace may hum if it visibly flares.
- **Sources:** `fs:sizzle`; `fs:furnace` (nearly all below 120 Hz, so it needs a higher voice to be heard on a
  laptop); `lab:stove-pop`.
- **Avoid:** hiss at the start of every pour: this is the layer most likely to turn harsh.

### Libraries: the long room
- **Materials and room:** leather, paper, old boards, brass. Long and plastered, hushed by books.
- **Moves → sounds:** the set piece moves only dust, so it is silent. Sound comes from props and critters: a page, a
  stamp, a board under the ladder.
- **Sources:** `lab:ink-stamp`; `lab:nave` for the tail, much shorter; `fs:floor-creak`.
- **Avoid:** church echo; filling the hush.

### OS userspace: the avenue at night, under the elevated train
- **Materials and room:** brick, plate glass, riveted steel. A street canyon with a slap off the far wall.
- **Moves → sounds:** the train passing (wheels over joints, on its 30 s loop); the spire's aircraft light (silent: a
  blinking light has no sound).
- **Sources:** `fs:train-pass`; `lab:metro-chime`; `lab:city-hall` for one far strike, if something visible strikes.
- **Avoid:** traffic and crowd beds; neon buzz as a drone.

### System call entry: the shaft collar and cage
- **Materials and room:** rusted iron, brick, chain. A closed headframe house over a deep shaft: close walls, and a
  long dark tail from below.
- **Moves → sounds:** the 6 s loop: gate shuts, cage falls, lands below, returns, gate opens. The gate is the hook;
  the landing is heard from the shaft.
- **Sources:** `fs:mine-gate` (real mine lift doors at Wieliczka); `lab:lever-frame`; `fs:freight-lift`.
- **Avoid:** sounding every part of a 6 s loop: choose the gate and the landing.

### Memory management: the ballast hold
- **Materials and room:** wet plate, timber, water. A low steel hold: a short metallic ring.
- **Moves → sounds:** the pump beam's stroke (7 s period); the hull settling with the light; water landing in tank 1.
- **Sources:** `fs:hand-pump`; `fs:hull-creak`; `fs:pour`.
- **Avoid:** sonar pings; a constant stream.

### Scheduler: the rotary tipple
- **Materials and room:** heavy steel, stone, chute. A concrete hall: hard and medium-long.
- **Moves → sounds:** every 4 s the wheel turns a step (a coupling clank) and the lowest car tips (rocks down the
  chute). This is the layer's clock.
- **Sources:** `fs:wagon`; `fs:rocks`; `lab:strowger` for an exact mechanical step.
- **Avoid:** full weight every 4 s: repetition is what the harsh gate is strictest about.

### PCI Express: the switch wall
- **Materials and room:** plated steel, pipe, a wet gutter. A narrow gallery, sounds close to the wall.
- **Moves → sounds:** a float entering the valve and leaving by an outlet (a thump, then a softer one panned to its
  pipe); the handwheel (a rare squeak).
- **Sources:** `lab:tube-post` (rush, dead stop, thump); `fs:tap-squeak`.
- **Avoid:** the air rush as a bed.

### Firmware: the vault door (the pilot)
- **Materials and room:** brushed steel, plate, deposit boxes. A long, hard aisle, caged lamp overhead.
- **Moves → sounds:** the handwheel turning a third of a turn in about 5 s, resting, then turning back, in a 16 s loop (a low
  ratchet, then a seated clunk);
  the lamp swinging on its rod (a rare small creak). In the accepted version the bolts do not move, so a bolt throw
  has no visible cause until the scene moves them.
- **Two directions:** *close steel* (dry, at the door) and *the aisle* (the same parts answered by the boxes).
- **Sources:** `lab:vault-door` (clank under 3 kHz, rings about 1 s, latch follows); `lab:relay-click` for the small
  parts; round 11's "Bank vault" direction.
- **Avoid:** the POST beep as the layer's voice; the slam as a routine sound (nothing slams).

### Ring −1: the guest hall under the crane
- **Materials and room:** concrete, tile, water, cable. The largest built hall: a long, cool tail.
- **Moves → sounds:** the crane (a motor's start and stop, if it visibly pauses); the model train (tiny clicks); the
  mirrored pair of wisps, one call answered by its twin.
- **Sources:** `fs:crane-motor`; `lab:mirror-flutter` for the answer; `lab:pinball-chime` for something small and
  bright in a big room.
- **Avoid:** a running motor bed; every guest sounding at once.

### Ring −2: the stopped clock
- **Silence, on purpose.** Time has stopped and only dust moves; the engine already keeps this layer silent.
- **Sources:** the locked rule in sound.md; the scene's own rule, "nothing in the room moves but the dust".
- **Avoid:** adding a tick because there is a clock. The silence is the effect.

### SMRAM: the ship buried in the mountain
- **Materials and room:** oak, wet rock, iron, treasure boxes. A small sealed chamber: very short, very close.
- **Moves → sounds:** the lamp's sway (the hull timbers creak with it). The veins' slow pulse may hum.
- **Sources:** `fs:hull-creak`; `fs:cave-drip` for the room only; `lab:jar-vacuum` for sound shut behind something.
- **Avoid:** the hanging ship's bell and the chained door, which do not move; drips with no visible water.

### Logic gates: the sluice floor
- **Materials and room:** stone, water, quartz. Seen from above: dry, small and exact.
- **Moves → sounds:** floats reaching a gate (a stone tap); the clock wheel's quarter turn, once in a 40 s round (the
  layer's one big moment: pawl, stone, then water).
- **Sources:** `lab:strowger-step`; `fs:stone-slide`; `fs:quartz-ping`.
- **Avoid:** running water; a sound for every float.

### CMOS: the inverter in the quarry face
- **Materials and room:** cut stone, copper, quartz. An open bench under rock: a hard single echo.
- **Moves → sounds:** every 4 s the input flips: one side charges (a rising glassy ping), the other goes dark (a dull
  thunk).
- **Sources:** `fs:contactor`; `fs:quartz-ping`.
- **Avoid:** electric zaps; the same weight as the Scheduler, which also moves every 4 s.

### Band gap: through the stone
- **Materials and room:** light, dark stone, void. No room at all: nothing returns.
- **Moves → sounds:** a ring leaving the bright particle (one soft tone); the same tone past the stone, much weaker
  and duller. The barrier is heard as what it removes.
- **Sources:** `lab:jar-bell` then `lab:jar-vacuum` (the same bell with the air gone, 22 dB quieter); `fs:bowl`.
- **Avoid:** sci-fi sweeps; reverb.

## Layers still waiting for a card

Not accepted on 2026-12-21: Application, Runtime, Linker, Kernel, Virtual file system, Block layer, Interrupts,
Drivers, Virtual devices, Extended page tables, Ring −3, MINIX user, MINIX kernel, Microcode, Microarchitecture,
Lithography, Landauer. Each gets a card once accepted. Known already: Ring −3 is an underground sea with a lighthouse in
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
| funicular | [21_08_08-12_02-Fonicular Montjuic.mp3](https://freesound.org/s/66605/) | susoooo | CC BY 4.0 | steady rolling rumble |
| water-wheel | [Water Wheel](https://freesound.org/s/202764/) | morturn | CC BY 3.0 | steady rush: one spill at a time |
| furnace | [Furnace noise in action](https://freesound.org/s/500715/) | simoneyoh3998 | CC BY 3.0 | almost all below 120 Hz |
| sizzle | [Sizzle 2](https://freesound.org/s/711622/) | josh.stovall | CC0 | bright hiss that fades over about 4 s |
| floor-creak | [Creaking Wooden Floor [7]](https://freesound.org/s/646691/) | SoundDesignForYou | CC0 | low creak in two short bursts |
| train-pass | [Subway driveby](https://freesound.org/s/592358/) | cribbler | CC0 | swells in, energy mostly under 1 kHz |
| mine-gate | [wieliczka_mine_lift_doors.wav](https://freesound.org/s/868295/) | Mihacappy | CC0 | separate noisy clatters, under 0.25 s each |
| freight-lift | [Old Freight Elevator.wav](https://freesound.org/s/74411/) | Ishpike | CC BY 4.0 | tonal groan near 400 Hz, about 1 s |
| hand-pump | [Old hand pump 2](https://freesound.org/s/815125/) | AudioPapkin | CC0 | squeak and rush per stroke |
| hull-creak | [shipcreaks1.wav](https://freesound.org/s/113361/) | deleted_user_1371021 | CC0 | low groan near 320 Hz, about 1 s |
| pour | [Water, Pouring, A.wav](https://freesound.org/s/421184/) | InspectorJ | CC BY 4.0 | bright splash that settles in 0.8 s |
| wagon | [Rail Cars Slam Hard and Couple Together Air Released](https://freesound.org/s/750751/) | WeenyBeany | CC BY 4.0 | heavy slam near 100 Hz, about 1.2 s |
| rocks | [rock_falling_impact_sound_02_01082026](https://freesound.org/s/841523/) | Artninja | CC BY 4.0 | three falls, each under 1.5 s |
| tap-squeak | [Squeaky Outdoor Tap](https://freesound.org/s/641598/) | iainmccurdy | CC BY 4.0 | gliding squeaks near 5 kHz: lower them |
| crane-motor | [SFX Electric Actuator 2.mp3](https://freesound.org/s/683807/) | mpuffenbarger | CC0 | constant whine: use its start and stop |
| cave-drip | [Water dripping in cave](https://freesound.org/s/240607/) | lebaston100 | CC BY 4.0 | single drops near 1.1 kHz with a room tail |
| stone-slide | [Stone Sliding](https://freesound.org/s/743262/) | qubodup | CC0 | gritty, 0.4 s |
| contactor | [kontaktorok.wav](https://freesound.org/s/644035/) | Szntndr | CC0 | repeated double clacks |
| quartz-ping | [Glass Ping Notification](https://freesound.org/s/879786/) | Qvantor | CC0 | near-pure C7 with upper partials, fades in 0.6 s |
| bowl | [singing bowl - single strike 5](https://freesound.org/s/415136/) | s-light | CC0 | C5-ish strike that rings over 4 s |
