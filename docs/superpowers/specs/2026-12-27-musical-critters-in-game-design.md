# Musical critters: the first two in the game

Status: approved by the owner, 2026-12-27. Follows the accepted pilot (`2026-12-26-musical-critters-pilot-design.md`).

## Why

The pilot page cannot show how music feels between prompts, while typing, or on the third day in a row. The owner said yes on
2026-12-27 to finding that out with two players and two tunes before more tunes are written.

## What the player meets

- On about 85% of days one critter plays: the squeezebox walker in Application or the barrel organ in OS userspace, about equally often.
- **The date decides** who plays and what. The tune changes from one music day to the next. Endless plays that day's other tune.
- **It begins as you arrive.** In Application, where the day starts, it begins with the first prompt.
- **Phrase, rest, phrase.** A phrase is 19 to 24 seconds and a prompt at most 28, so a phrase about fills one prompt. After the
  first comes a rest of about 20 seconds, then the second, and so on. The critter visibly rests too.
- **It drops back** to about half as loud while the player types and while an answer is shown, without stopping. It returns about two
  seconds after the last key.
- **A dive carries it away** overhead, and a dive towards it brings it up from below.
- **Other critters make room:** while a phrase plays, at most one other is heard at a time (now three). In the rests, as now.
- **The Audio Driver's days stay its own** (about one in sixteen). The remaining days, about one in eleven, have no music.

## What stays as it is

The level the owner accepted on the pilot page, the louder phone setting, the ambience switch, mute and volume. On days when they
are not the musician, both critters do and sound as they do now. So do they in Endless's Internet and ME (user) rooms.

## Who plays: found while preparing this

The game's own draw, run over 730 days, puts the organ in Userspace on 51% of days and the squeezebox in Application on 11%. Picking
the player by a coin toss would have the organ standing there on about seven days in ten. So the draw decides: **a music day with
the organ about is the organ's; any other is the squeezebox's**, which is then added to Application if the draw did not send it.

## Approaches

| | For | Against |
|---|---|---|
| **A. The Audio Driver's way, made to serve more than one player (recommended)** | picture follows sound, music comes and goes with dives, only the day's file is fetched; works with rooms in workers | touches code the Audio Driver uses, so its tests must stay green unchanged |
| B. A long recording in the critters' own sound rule | least new code | every answer cuts the phrase off, and picture and sound run on separate clocks |
| C. The game plays the notes live | endless variation | the Audio Driver's track cost about a third of a Mac core that way |

## How, briefly

- The four pilot recordings, re-rendered with separate phrases, as `.m4a` of under 0.5 MB each. A player fetches one a day, two with Endless.
- One pure function says who plays what on a day, in the game's rules and tested. The rooms are told; they do not work it out again.
- The place in the tune travels to the room's worker as the Audio Driver's does (`SP_SONG`), and the pilot's drawings follow it.
- The two critters change in the workshop, then the rooms are packed again. The stills and Field Manual pictures only if they differ.
- Debug: a control and a link to choose player and tune, and one that shortens the rests.
- Built on a branch in a worktree of its own. `docs/sound.md` and one `CHANGELOG.md` line (minor) go with it.

## Not in this step

More tunes, more players, new critters, music in other rooms, a player setting for music alone.

## Done when

- Over 730 days: music on 83 to 87% of them, never two musicians, never beside the Audio Driver, and neither player below 35%.
- The picture stays within a tenth of a second of the sound, in workers and in frames.
- A phrase survives an answer that stays in the room, and nothing is heard once the player rests in another room.
- The Audio Driver's tests pass unchanged; the project's whole test run, typecheck and build pass.
- **For the owner alone:** whether it is pleasant, on their phone and with headphones.

## After it is built

The owner first gets a link to try both players and tunes. If they are happy we ask about releasing it, since playing it for a few
real days needs it in the live game. Their notes from those days set loudness, frequency and rests, then the other tunes are planned.

## As built

- Who plays is worked out in the rooms, not in the game's function: only they know who is there that day. The game's function gives the tune.
- The squeezebox steps half as far as on the pilot page, so that it stays in the picture.
