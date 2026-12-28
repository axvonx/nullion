# Sound: the language, then the engine

The sound language was set on 2026-12-02 (owner). The singularity finale's score is the strongest sound in the game,
so everything else points toward it. Read this before adding or changing any sound; what each
layer should sound like, and the sources behind it, is in `docs/sound-direction.md`.

Real recordings (sourcing, licences, prep) and the chip copies derived from them (NES, arpeggio, Game Boy, DPCM)
are in `docs/sound-derivation.md`.

## Tonal map: the game is in C

- **The game's sound effects are in C major, home note C5, the same on every layer** (owner, 2026-12-06, picked by
  ear in the SFX lab over per-layer C minor and E♭ major drafts). These are the player's sounds and the game's
  answers: countdown, round open, reject, suggest, watchdog, unwind, switches, the title dive and glitches, the tier
  reactions, dives, landings, the cursor morph, the end of day.
  - `sfxHz(d)` in `src/audio/tonal.ts` is scale degree `d` from C5 (`N(d)` in `sound.ts`; `N4(d)` an octave down).
  - Off-by-one slips down C major's own half step (F4 → E4). Race condition's second copy is 51 cents sharp on
    purpose. Bit Flip and WOMM keep their smooth climb (every step higher than the last, so the steps between its
    ends are not notes), from C4 to G5; Bit Flip's chord lands on C, WOMM freezes on G.
  - A voice that is deliberately not a note says why: `unkeyed: 'drum'` (a thud's drop) or `'climb'`.
- **The layers' beds and the finale's score are in C minor, and going deeper means falling in pitch.** Each layer
  has a home note, `sound.root` in its module.
  - Daily is a descending C minor arpeggio: Application C4 · Runtime G3 · Libraries Eb3 · OS userspace C3 ·
    Kernel G2 · Drivers Eb2 · Firmware C2 · Ring −1 G1 · Ring −2 (silent) · Ring −3 C1.
  - Endless runs down the C minor scale through its extra layers and holds a C1 pedal from Ring −3 to the Landauer
    limit. That C1 is the note the finale resolves to.
  - The deep layers differ by their upper "colour" voice, not their root.
  - The Endless kernel has six layers and only four scale notes between C3 and Eb2, so they pair up (owner,
    2026-12-06): System call entry Bb2 · Virtual file system Ab2 · Memory management G2 and Block layer G2 (the two
    "data" layers; colour D, then Bb) · Scheduler F2 and Interrupts F2 (the two "time" layers; colour C, then Ab).
    Microcode holds the C1 pedal with an Ab colour (a minor sixth, between the ME and Microarchitecture).
- **True Endless (the machine's dreams) is in C major,** the key of the finale's pop-out bloom: Slab Spa C4,
  Kthread Kabin G3.
- Notes and scales live in `src/audio/tonal.ts`. A bed voice is `interval` semitones above its layer's root.
- **New sounds:** a new game sound effect takes its notes from `N`/`N4`; a layer's bed voice from its root and key.
  Unpitched sounds (clicks, noise bursts) are exempt.

## What makes a sound: three kinds of trigger

1. **The player acts** (typing, submitting, rejecting, the suggestion prompt, UI clicks and switches): this always
   makes a sound, short and dry. It is feedback, so it never waits and never swells.
2. **The game answers** (a tier reveal, a dive, landing, crossing a layer boundary, the end of the day): these are
   the music moments. Their weight scales with the tier, from a tick for Off-by-one up to an event for Bit Flip.
3. **The world is alive** (critter calls and exits, ambient micro-foley, setpiece events): these come only from
   something visible on screen, are rate-limited (`playAmbientEvent`, 1.8 s), and never come from a timer.
   - Micro-foley needs its layer's ambient animation to call `pulse(x, y)` at a visible moment: the IRQ pulses
     crossing mid-screen (`irqPulse`), or a dust mote glinting every few seconds (`glint`, for layers whose dust
     barely moves). `src/layers/shared/ambient-kit.test.ts` fails if a layer has a foley recipe nothing triggers.
   - A setpiece with discrete events (a capsule arriving, a wagon coupling, a car passing) gives `setpiece.event(t)`,
     a count of them on the clock its drawing uses, and `sound.setpiece`; when the count ticks on the player's layer
     the scene plays it through the same rate limit (`playSetpieceEvent`). The two come together (`src/layers/index.ts`
     enforces it). First used by the Endless kernel split (owner, 2026-12-06).
- Anything else needs a reason written here. A sound with no visible cause reads as a bug, the same as a flicker.

## World sounds ring out; arriving has a flourish

- **World sounds ring out** on the finale's bus (`ringOut` in `src/audio/sound.ts`; `makeBus` in
  `singularity-score.ts`): lo-fi, a 0.26 s console echo and a 2.6 s reverb, so a critter's call or a machine's
  click hangs in the room for a moment (owner, 2026-12-06, SFX lab V1). The sends follow the layer's own reverb, so a
  dry layer (Ring −3) stays dry. Game sound effects stay dry.
- **Critter calls are on C major pentatonic** (C D E G A): each call keeps its random spread, moved to the nearest
  note (`pentatonicKit`; SFX lab E5).
- **Arriving in a new layer** plays its arrival flourish (`playArrival`; SFX lab R2): six of the layer's own sounds
  in turn (critter call, foley, setpiece, crossing), each falling further down the pentatonic and wider in stereo,
  on the bus, about 2–4 s with the tail. It is seen too: one cue per note fanning out from the cursor
  (`SoundCues.addArrival`).
  - **When:** the dive notes the new layer as it lands (`pendingArrival` in the scene), and the flourish plays when
    the player unwinds back to the world ("Unwind further", `Scene.arrive`), not at landing: there the reveal covers
    the world and the tier reaction has the sound. Not after the day's last round (the end card follows).
  - Once per dive, never at each boundary a deep dive passes. The next answer cuts it (its voices are tracked).

## The reveal's foley

The reveal's tier name acts out its bug (`src/ui/tier-name-fx.ts`), and each thing that happens in it makes a light,
dry sound (`playNameBeat` in `src/audio/sound.ts`; owner, 2026-12-06, SFX lab round 8: "full but no whooshing except
for bit flip"). The effect calls `beat` from the same timers as the picture, so the two can't drift.

- It is a "game answers" sound, but it sits under the in-world tier reaction, which keeps the music: notes are short,
  quiet and on C major from C5 (the key test plays every beat).
- **Per tier:** Off-by-one ticks as each letter drops into its cell, then C6 and D6, one step too far, as the last
  letter tips. Works on my machine dings a C major arpeggio, one note per checkmark, then sags G5 → G4 as it greys.
  Null pointer blips as each letter turns to 0, stamps a crushed C4 and a thud with SIGSEGV, and clatters as the
  letters land back. Memory leak plips each drop into the puddle. Race condition ticks left and right out of step,
  then plays G5 twice, 42 ms apart. Heisenbug's ghosts sound faint high notes, some of which never play. Bit Flip
  whooshes in as a comet and strikes C6 + G6, then its ten 0s (C6) and 1s (C7).
- Only Bit Flip's comet whooshes; the other tiers have no swishes or swells.
- **Silent** under reduced motion (the name doesn't move, so there is nothing to sync to) and in the still pose and
  its idle loop. Cancelling the name (the next reveal, unwinding) drops the beats not yet played; the voices are
  tracked, so the next reaction cuts them.

## The first-run intro

One short sound per moment of the film (`IntroBeat`, `src/audio/intro-sounds.ts`; the moments are listed per shot in
`src/ui/intro/film.ts`), in C major from C5. The dive in the middle and the first round make their own usual sounds.
The small ones are lifted by `LIFT` to sit with the game's, measured with `exportWav`. A browser stays silent until
the player's first key or tap, so an untouched intro plays without sound.

## Seeing sound: cues

Every world sound shows where it came from (owner, 2026-12-06, SFX lab round 7; `src/render/sound-cues.ts`): a small
pixel glyph pops out of the thing that made it and floats up for about a second.

- **By kind:** a note for a critter's call, a puff for a critter leaving, a spark for micro-foley, a burst for a
  setpiece event. Each has a dark 1 px outline so it reads on light layers too.
- **Reduced motion:** a still blink of corner brackets around the source instead.
- **World sounds only.** The player's sounds and the game's answers already have their own big visuals.
- **Always shown, sound on or off:** they are part of the world's animation, and captions for players who can't
  hear. The engine decides whether a world sound is due (`playCritter`, `playAmbientEvent`, `playSetpieceEvent`
  return it) whether or not it is audible, so muting changes what you hear, never what you see.
- **Where:** a critter reports its screen position with its call; an ambient pulse passes its own position to
  `pulse(x, y)`; a setpiece with events says where they happen each frame (`SetpieceEnv.eventAt`, required with
  `setpiece.event`; the scene fails loudly without it). An event whose spot is off screen makes no sound.

In the 3D rooms the marks are solid things in the room itself (`docs/world3d.md`, "Sound marks").

## What critters and props do: finished recordings

In the rooms named in `HEARD` (`src/render/world3d/acts.ts`; every room but Ring −2, where time has stopped: it stays silent, owner, 2026-12-26) an act has one recording on that act's own clock:
`src/audio/acts/<key>.flac`, listed in `acts.json`, read by `src/audio/acts.ts`, played by `playAct` in `src/audio/sound.ts`.

- **Who is heard:** `director`: at most `OFTEN.most` at once, each place given away about `gap` seconds after it falls quiet, whoever has waited longest first. An act that
  isn't chosen goes by silently, without a mark: a mark always means it is heard. Only the moment that sounds is taken, not the quiet before it.
- **Rests** (owner, 2026-12-26, on the only key playing back to back: "give backoff settings so they don't always play"): one that was heard stays
  silent for `rest` seconds, each further time `grow` times as long (at most `LONGEST`; new again after `FORGOTTEN`), and `chance` leaves some out.
  Rests go on through an answer. After `quiet` seconds of silence they are cut short, so a room never seems to have stopped.
- **Volume cap:** `stepBack`: the more sound at once, the further each steps back, so that together they are no louder than `LOUDEST` of them
  (owner, 2026-12-26). Nobody out of the picture is heard.
- **When:** only while the player stands in the room and no dive or reaction is on; those fade what sounds.
- **They follow the ambience switch** (`sfx` and `off` silence them); their marks show either way.
- **Phones** (a coarse pointer) get them `PHONE_ACTS` louder (`docs/sound-direction.md`, "Louder on phones").
- **Fetched** for the day's cast of a room, once it stands.

## The card catalog: finished recordings

The Field Manual's drawers, latch, dial, drum and paper (`src/audio/drawers.ts`, files in `public/catalog/sound/`, credits in `public/sound-credits.txt`, all CC0).
`sound.wantDrawers()` fetches them when the catalog is first opened; `playDrawer(name)` plays one. An opened drawer adds its rarity's few notes (`playRarity`), and an Error's
a glitch (`playDrawerError`). A drawer that will not open is timed to its motion (`src/ui/manual/stuck-sound.ts`): a scrape and a rattle at each of three heaves, knocks as it shakes, and the slam as it hits. They follow the sound-effects switch, and are louder on a phone. The owner found them right by ear in the prototype (2026-12-28).

## The ways down: finished recordings

Every way down between rooms, the daily's nine and Endless's 24 (`src/render/world3d/crossings.ts`), is a finished recording
(owner, 2026-12-25 and 26; the direction is in `docs/sound-direction.md`, "How loud"). Each is one mix, timed to its pictures and with its room's echo in it: `src/audio/ways/<id>.flac`, listed in `ways.json`, read by
`src/audio/ways.ts`, played by `playWay` in `src/audio/sound.ts`.

- **Lined up by the middle.** `Dive.plan` says when the way is half over and the recording's own middle (`mid`) is put
  there. Whatever a dive does before or after, every one passes the middle at the same speed: over every dive of every
  tier only the first and last moments drift, where the dive sets off and comes to rest.
- **It replaces** the plunge, the crossing sound, the cursor's shimmer and the landing sound of the room it leads into. A dive through several rooms has
  the recording of each way it takes, one after another (owner, 2026-12-26), each ringing out under the start of the next. A usual fall, or a way without a
  recording, keeps its plunge and crossing sound on the same dive. The tier's reaction always plays. `src/render/dive-sounds.ts` decides which sounds when.
- **Handed over one at a time,** half a second before its pictures: the page's sound stops while it is hidden and a dive doesn't, so ways
  that were passed meanwhile are left out instead of all sounding at once.
- **It bypasses the compressor** (it is already at the game's level) and follows mute and volume. The reveal lets it ring;
  "Unwind further" fades it.
- **Fetched per stack.** `wantWays` gets the ids of the stack on screen, first met first: a daily player never downloads
  Endless's.
- **When it can't be had** (offline, still pictures, reduced motion, sound off) the usual synthesised sounds play.
- **A crossing's length and its recording belong together:** `ways.test.ts` fails when `seconds` in `crossings.ts` is not
  what the recording was made for. The mixes and the tool that refits them to a new length (`retime.py`: hits move, ticks
  close up, swells are squeezed at pitch) are in `.lavish/sound3d/src/round3/` (local only; start at `HANDOFF.md`),
  Endless's in `round5/` and `more/`.
- **Credits:** `public/sound-credits.txt`, linked from the foot of Settings, names every recording used. CC0 and CC BY only.

## Music from the stage: the Audio Driver

One visitor plays music: the Audio Driver, in Drivers on about one day in sixteen (`visits` in `props3t/drivers.play.js`). It was the first track in the world
(owner, 2026-12-26: "so it comes and goes directionally in the player's head phones as the layers pass and transitions happen").
`Dive.hearStage` (`src/render/world3d/dive.ts`) says each frame where the stage is; `src/audio/stage-music.ts` plays it.

- **From where it stands.** Each speaker tower is a source of its own round the player's head (HRTF). A dive hears it from below, first only its kick
  through the floor, then in front where the stage stands, then overhead as it is left behind.
- **On the drop.** A dive that ends in or passes its room starts the track so that the drop falls as the room arrives.
- **Behind the prompt.** After an arrival it is let out for some seconds, then stands back, low and dull, while the player thinks. Pointing at the
  stage lets it out again. Under the reveal it stands back too.
- **A player at rest hears it only in its room,** where its cause can be seen.
- **The picture follows the sound:** the stage reads the place in the track (`SP_SONG`), so kick, lights and face stay on it. Under reduced motion no strobe.
- **It follows the ambience switch,** mute and volume, and stops while the world is frozen. It bypasses the compressor.
- **The file:** `src/audio/stage/audio-driver.m4a`, 154 BPM, 32 bars, A minor (the notes of C major). It holds a little of its end before its start and of its
  start after its end, so the codec's padding stays out of the loop (`audio-driver.json`). Fetched only on its day.

## Critters that play

On about 85 % of days one critter plays the day's tune (owner, 2026-12-27; design: `docs/superpowers/specs/2026-12-27-musical-critters-in-game-design.md`):
the squeezebox walker in Application or the barrel organ in Userspace.

- **Which tune** is the day's (`tuneOf`, `src/game/music.ts`): Daisy Bell and Idle loop take turns, Endless has the other one, the Audio Driver's days and
  about one day in eleven have none. **Who plays** is the room's: the organ if Userspace has it that day, else the squeezebox (`musician` in the workshop's
  `play.js`). The two draws together put exactly one of them there on every day with a tune.
- **The sound** is the Audio Driver's player with another track and other levels (`StageMusic`, `TUNE` in `stage-music.ts`): from below as a dive nears, in
  front in its room, overhead as it is left. It begins with the first prompt, not at the title.
- **A phrase of 19 to 24 s, then about 20 s of rest** (`REST`, `laidOut` in `src/audio/tracks.ts`). It is half as loud while the player types, until 2 s after the last
  key, and while an answer is shown, but goes on through it.
- **The others make room:** during a phrase one other critter is heard at a time, not three (`few` in `acts.ts`), and the player has no other sound. A mark
  comes out of it as each phrase begins.
- **The picture follows the sound** (`SP_MUSIC`, `SP_SONG`; `design/fidelity/props3t/music/`). Without sound it plays silently.
- **Debug:** World → "Who plays the day's tune" and "Rest between its phrases", or `?music=organ-daisy` (saved; `?music=day` ends it). The organ at once:
  `?depth=11&music=organ-daisy`.
- **The files:** `src/audio/music/*.m4a` and `tracks.json`, written by `design/musical/src/game.mjs`. Only the day's own is fetched.
- **Checks:** `src/render/world3d/music.test.ts`, `dive.test.ts`, `lost.test.ts`; in the running game `scripts/perf/tune.mjs`; the rooms over two years
  `design/musical/src/check-rooms.mjs`.

## Background noise: what is acceptable

- **No layer has a bed** (owner, 2026-12-06, SFX lab: "I don't want to make constant drones everywhere, even when it
  doesn't sound like anything"). Between events a layer is quiet; its world sounds come from what you see.
- **Things on screen can hum.** An entity with `hum` (`EntityDef.hum` in `src/render/v4/kit.ts`) plays its layer's
  bed voices (`sound.drones`, moved to the nearest note of C major) while it is on screen. First and so far only: the
  Kernel's furnace, breathing with its fire (`furnaceGlow`).
  - One hum at a time: the humming thing nearest the screen's centre (`nearestHum`). It pans to the thing, and fades
    and dulls as the thing nears the screen's edge (`HUM` in `src/audio/sound.ts`).
  - Its level is the layer's `ambienceLevel` times the thing's own visible pulse, so it never sits on a steady tone
    unless the thing is still (reduced motion).
  - Each voice has a twin 6 cents sharp, for a slow chorus. Keep at least one voice at or above about G2
    (`AUDIBLE_HZ`): laptop and phone speakers play nothing lower.
- **It ducks** under sound effects (`duckAmbience`), and it stops in frozen states, in SFX-only mode and while the
  page is in the background.
- **A new hum needs a reason** the same as any sound: something on screen that visibly pulses or works.

## Checked in code

- `src/audio/stage-music.test.ts` and `src/render/world3d/dive.test.ts` check the Audio Driver's music: its side, below before and above after, silent
  from the next rooms at rest, back behind the prompt, whole bars in the loop.
- `src/audio/sound-key.test.ts` plays every game sound effect into a recorder and fails if a note starts off C major
  (beyond a chorus detune of 10 cents, the Race copy aside).
- `src/audio/tonal.test.ts` checks four things:
  - every root and bed voice is a note of its stack's key;
  - roots never rise going down any stack;
  - the C endpoints: Application C4, Ring −3 C1, Landauer C1;
  - every layer except a frozen one has bed voices (what its humming things play), and they are audible.
- `src/ui/tier-name-fx.test.ts` checks which beats each tier's run plays and when, and that reduced motion and a
  cancelled name are silent.
- `src/audio/sound.test.ts` checks that no bed plays by itself, and that a hum plays its layer's voices (voice and
  twin) while something hums and stops when it leaves.

## Engine reference

## Sound & favicon

- **Procedural Web Audio (`src/audio/sound.ts`; each layer's timbre, drones and sound recipes are its `sound` profile in `src/layers/<layer-id>.ts`):** on by default (`prefs.sound = 'full'`, `prefs.volume = 3` / 75%), configured in the Settings modal (`src/ui/prefs-menu.ts`: Sound `MUTE / SFX / FULL`, 4-bar Volume `25–100%`, Typo correction `ASK / AUTO`, Motion `CALM / SYS / FULL`). Uses custom 25%/12.5% pulse waves, 2-op FM synthesis, `WaveShaperNode` bitcrushing, procedural stereo `ConvolverNode` reverb (wet mix adapts per layer, bone-dry in Ring −2/−3), `StereoPannerNode` + synchronized volume swells (Race condition, Memory leak, Heisenbug), a hum from one humming thing on screen (no layer has a bed: "Background noise" above) that ducks under active SFX, event-driven micro-foley, tactile UI key/switch clicks (`uiClick`, `uiSwitch`), quiet title-screen glitch micro-foley, synced dive/morph/tier/boundary SFX, plus an `exportWav()` helper. (Recorded `/sounds/<id>.wav` overrides existed but nothing ever loaded one: removed 2026-12-05; bring them back with a caller.)
- **Endless finale score (orbit look; `src/audio/singularity-score.ts`, owner-approved "Amber" mix, 2026-11-30):** designed in the sound lab (`.lavish/singularity-sound.html`, a local, gitignored review page with the finale video and per-cue tracks). The hole wakes on a chorused pad and sub swell whose tail stretches into a warm string ensemble; a cascade of descending C minor runs (entries C7, G7, C6, G6 …, each cycling faster with the pops) in glass bells with the ensemble growing under them, blurring into a choir that slides down into the gulp; pops faintly tuned along the C/G cyclic descent, swallows sinking along it, a fast run down the key for the cursor's fall; then a grand C major bloom at the pop-out (the one stark turn). Cue times come from the orbit timeline itself (`orbitScoreBed` for the fixed part, `OrbitPull.scoreCues` for the per-run joins, pops and swallows). The bed (wake, cascade, choir, Landauer hit, cursor run, gulp swell) is too dense to synthesize live (the cascade peaks at ~270 notes/s and the real-time audio thread stalls, so the sound cut out mid-finale): it is rendered offline once at 22.05 kHz (the bus already cuts above 12.5 kHz; several times faster than 48 kHz), in the background when an Endless run starts (`prepareSingularityScore`; the debug demo starts it as it dives, never waiting on it), building its nodes in chunks at offline suspend points, and played back as a buffer, joining late at the right offset if it isn't ready. Only the per-run cues are synthesized live, by a lookahead scheduler (0.7 s ahead). Verify with the audio clock (`ctx.currentTime` keeping pace with wall time), not frame times. The lens and sheet looks keep the older procedural pull/blackout/explode sounds.
- **Built asleep while the game loads** (`SoundEngine.prepare`, called in `main.ts`; why: `docs/performance.md`): the first touch wakes it (`unlock`). Until then nothing plays, as `ensureCtx` returns null: sounds would pile up on the stopped clock and burst out together.
- **Background silence (owner, 2026-11-28; fixed, not a setting):** while the tab is hidden or the window unfocused, the AudioContext is suspended and nothing plays (`SoundEngine.setBackground`, wired in `main.ts` to `visibilitychange`, `blur` and `focus`); everything resumes when the page is back.
- **`sounds/` directory:** kept locally and gitignored (`/sounds/` in `.gitignore`) for now while SFX are generated procedurally in JS; if custom recorded audio assets are added later, remove `/sounds/` from `.gitignore` to track them.
- **Animated favicon (`src/ui/favicon.ts`, `index.html`):** transparent hollow pixel-art `0` with 1px dark outline and periodic non-strobing glitch frames (static under reduced motion).
