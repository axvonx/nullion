# Musical critters: the pilot

Status: approved by the owner, 2026-12-27. Built and accepted the same day.

**Result (owner, 2026-12-27):** all four kept in the first round, without changes: "all good, greenlit for this". The question
whether a tune feels like a repeat on the second critter was left blank. The page came back about 20 minutes after it was
opened; how much of that was listening was not measured. Sources: `design/musical`.

## Why

The owner wants "diegetic, more pleasant looping sounds that change between days and plays", with common critters more
melodic and ambient and rarer ones more rhythmic. A tune per critter means about 75 to review, and the one finished track
(the Audio Driver's) took about four hours and ten rounds. The pilot asks whether **one tune can serve several critters**.

## Settled (owner, 2026-12-26)

- Tunes are shared between critters. Only epic and rarer critters get a track of their own.
- The songbook mixes public-domain melodies with originals, about half and half.
- The day's main player is usually in the top five rooms, with music there on about 85% of days.
- Pilot: two tunes on two existing critters, the squeezebox walker and the barrel organ.
- The public-domain half of the first six tunes: Daisy Bell, Baa Baa Black Sheep and Colonel Bogey, which computers played
  early on; Over the Waves is the spare (2026-12-27).

## What the owner gets

One page that fits a phone, with four players: each critter playing each tune. Each shows the critter moving to the music.

- Each phrase lasts 15 to 25 seconds, then the critter visibly rests before it plays again.
- A switch plays each one as loud as critters are in the game now, or louder. A wrong answer's sound is there to compare.
- Each has keep, change or drop, and a note. Picks are saved to disk.

## The two tunes

1. **"Daisy Bell"** (Harry Dacre, 1892), the chorus: a waltz, and the song a Bell Labs computer sang in the early 1960s.
2. **An original**: slow, sparse, in four, on C D E G A. It has to sound good with long gaps, since that is what common
   critters would mostly play.

One known melody and one original test both halves of the songbook. Both are in C major, like the game's sound effects.

## The two players

| | Squeezebox walker | Barrel organ |
|---|---|---|
| Rooms | Application, Internet | OS userspace, ME (user) |
| Now | draws itself out, snaps to half its length, loses a button; does not play | refuses a plain card, takes a sealed one, plays briefly |
| Sound | one soft reed, melody only | small wooden pipes, melody with a simple bass and chord |
| Music and picture | a long note as it draws out, a breath as it folds; the snap ends the phrase | the crank turns for the whole phrase, the pipes bounce on the beat; it stops when the card runs out |

Both are uncommon in the game. In the pilot the squeezebox stands in for a common critter (melody alone) and the organ for an
uncommon one (melody with accompaniment), so the page shows both.

Their computing jokes (congestion control, signed code) stay as they are. The drawings are kept; only their timing
changes, so that the picture follows the music.

## Approaches

| | For | Against |
|---|---|---|
| **A. A review page with finished recordings (recommended)** | the quickest way to hear the idea; the game is untouched; the game plays finished recordings too | does not show how it feels between prompts |
| B. Straight into the game | the real feel | needs new rules for who may sound, before we know whether the idea works |
| C. The game plays the notes live | small files, endless variation | the Audio Driver's track cost about a third of a Mac core live |

With A, notes stay in the Audio Driver song's format and the two instruments are new. Its engine counts bars in four, so
the waltz needs a change in the pilot's copy. The owner's own track and editor are not touched.

## Not in the pilot

Choosing the day's player, the other tunes, new critters, the 3D rooms, the game's code, a skill.

For later: in the game a phrase would be much longer than a critter's sound is now, so the rule that shares out who is
heard needs a place for music. Music drops back while the player types, as the Audio Driver's does, and on the Audio
Driver's days it is the day's music.

## How we judge it

- **It works** if the owner keeps at least three of the four, and the same tune on both critters does not feel like a repeat.
- **We also note** the rounds and the owner's time per kept phrase. That decides how many tunes and players to plan.
- **If sharing fails** after two rounds of changes, stop and return to fewer musical critters, each with its own phrase.

An agent cannot hear the result. It checks pitch, timing, loudness and the loop's join by measuring; whether it is
pleasant is for the owner alone.

## Songbook shortlist: public domain

Dates were looked up on 2026-12-26. The rights follow from the dates (published before 1931 for the US; composer dead over
70 years for the UK and EU) and are not legal advice. We write our own arrangements and use nobody's recording.

| Tune | Dates | Why it fits | Watch for |
|---|---|---|---|
| Daisy Bell | 1892; Dacre died 1922 | sung by a Bell Labs computer | sources differ on the year (1961 or 1962) and the machine |
| Baa Baa Black Sheep | melody printed 1761, anonymous | on the 1951 recording of the Ferranti Mark 1 in Manchester | same melody as "Twinkle, Twinkle", so it may sound childish |
| Colonel Bogey | 1914; Ricketts ("Alford") died 1945 | played in public by Australia's CSIRAC in August 1951 | known for rude wartime words; leave out the later film's added march |
| Over the Waves | 1888; Rosas died 1894 | the fairground organ waltz | no computing link |

Left out: "In the Mood", also on the 1951 recording (from 1939, so too recent), and "Korobeiniki", the Tetris tune (an old
folk song, but tied to the Tetris brand). Both reasons are from memory.

Sources: [Harry Dacre](https://en.wikipedia.org/wiki/Harry_Dacre), [Daisy Bell on the IBM 7090](https://historyofinformation.com/detail.php?entryid=4445),
[Ah! vous dirai-je, maman](https://en.wikipedia.org/wiki/Ah!_vous_dirai-je,_maman), [the 1951 Manchester recording](https://www.manchester.ac.uk/about/news/first-digital-music-made-in-manchester/),
[Colonel Bogey March](https://en.wikipedia.org/wiki/Colonel_Bogey_March), [music played by CSIRAC](https://cis.unimelb.edu.au/about/csirac/music/music-played),
[Sobre las olas](https://imslp.org/wiki/Sobre_las_olas_(Rosas%2C_Juventino)), [Juventino Rosas](https://www.wikipedia.org/wiki/Juventino_Rosas).
