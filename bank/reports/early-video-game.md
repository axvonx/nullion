# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: video game, arcade, game.

## early-video-game

135 candidates; 94 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Empire ⚠ counts said npe | 0 | 425 | 1875 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Pursuit ⚠ counts said npe | 0 | 439 | 249 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Colossal Cave Adventure | 0 | 215 | 141 | 0.78 | npe | counts | npe | — |
| Avatar ⚠ counts said npe | 0 | 154 | 158 | 0.77 | heisenbug | judge (override) | heisenbug | — |
| Football (Atari) ⚠ counts said npe | 0 | 101 | 146 | 0.73 | race | judge (override) | race | — |
| Basketball ⚠ counts said npe | 0 | 77 | 93 | 0.68 | race | judge (override) | race | — |
| Chase ⚠ counts said npe | 0 | 27 | 175 | 0.65 | race | judge (override) | race | — |
| Pong | 0 | 32 | 76 | 0.60 | npe | counts | off-by-one | — |
| Hi-way ⚠ counts said leak | 0 | 20 | 64 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| Dungeon ⚠ counts said leak | 0 | 24 | 52 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| Hangman | 0 | 27 | 23 | 0.49 | leak | counts | race | — |
| Tank | 0 | 13 | 14 | 0.41 | leak | counts | race | — |
| Breakout | 0 | 4 | 34 | 0.39 | leak | counts | npe | — |
| Dominos ⚠ counts said leak | 0 | 15 | 9 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| Bowling | 0 | 8 | 13 | 0.37 | leak | counts | race | — |
| Backgammon | 0 | 6 | 13 | 0.35 | leak | counts | race | — |
| Frogs ⚠ counts said leak | 0 | 10 | 6 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Blackjack | 0 | 2 | 17 | 0.31 | race | counts | race | — |
| Space Invaders ⚠ counts said race | 0 | 2 | 14 | 0.29 | off-by-one | judge (override) | off-by-one | — |
| Lunar Lander | 0 | 2 | 13 | 0.29 | race | counts | race | — |
| Wander | 0 | 4 | 7 | 0.28 | heisenbug | judge | heisenbug | — |
| Darwin | 0 | 8 | 2 | 0.25 | heisenbug | judge | heisenbug | — |
| F-1 | 0 | 0 | 22 | 0.24 | race | counts | heisenbug | — |
| Slot Machine | 0 | 7 | 2 | 0.24 | heisenbug | judge | heisenbug | — |
| Codebreaker | 0 | 1 | 10 | 0.24 | race | counts | heisenbug | — |
| Asteroids | 0 | 3 | 4 | 0.23 | off-by-one | judge | off-by-one | — |
| OXO | 0 | 2 | 4 | 0.21 | leak | judge | leak | — |
| LeMans | 0 | 0 | 13 | 0.20 | heisenbug | counts | heisenbug | — |
| Blockade | 0 | 2 | 3 | 0.19 | race | judge | race | — |
| HAUNT | 0 | 3 | 2 | 0.19 | heisenbug | judge | heisenbug | — |
| Zork | 0 | 1 | 4 | 0.18 | race | judge | race | — |
| Avalanche | 0 | 1 | 4 | 0.18 | heisenbug | judge | heisenbug | — |
| Brain Games | 0 | 9 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Lemonade Stand | 0 | 2 | 2 | 0.17 | leak | judge | leak | — |
| Quiz Show | 0 | 2 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| Rebound | 0 | 1 | 3 | 0.16 | heisenbug | judge | heisenbug | — |
| Basic Math | 0 | 1 | 3 | 0.16 | heisenbug | judge | heisenbug | — |
| Star Ship | 0 | 3 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| Computer Space | 0 | 2 | 1 | 0.14 | npe | judge | npe | — |
| dnd | 0 | 1 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| FreeCell | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| Hunt & Score | 0 | 3 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Outlaw | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Head On | 0 | 0 | 2 | 0.08 | race | judge | race | — |
| Flag Capture | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Space Travel | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Hunt the Wumpus | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Star Trek | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Bouncing Ball | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| The Sumerian Game | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Superman | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Spacewar! ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Bertie the Brain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tennis for Two ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| The Oregon Trail ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Maze War | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Spasim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Decwar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hamurabi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MUD1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marienbad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mission Thunderbolt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mugwump ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tanktics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trek73 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Cottage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Airfight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Galaxy Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oubliette ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panther ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pedit5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cathode-ray tube amusement device ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Galaxian ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gran Trak 10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Space Race ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Night Driver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gun Fight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Santa Paravia en Fiumaccio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Star Trader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dukedom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anti-Aircraft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crash 'N Score ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Destruction Derby ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Doctor Pong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gotcha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Indy 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Indy 800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jet Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monaco GP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qwak! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Steeplechase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stunt Cycle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Canyon Bomber ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fire Truck ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sky Diver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sprint 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Starship 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super Bug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Touch Me ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tournament Table ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Triple Hunt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super Breakout ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Shark Jaws ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gee Bee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bomb Bee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cutie Q ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 280 ZZZAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boot Hill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Depthcharge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Galaxy Wars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lunar Rescue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Space Invaders Part II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Speed Race ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heavyweight Champ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Heiankyo Alien ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Air-Sea Battle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Slot Racers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Video Chess ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Video Pinball ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Human Cannonball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Indy 500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Maze Craze ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miniature Golf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Street Racer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Star Raiders ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Star Fire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Star Traders ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blast Off ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deep Scan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Home Run ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math Gran Prix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sea Wolf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Video Olympics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3-D Tic-Tac-Toe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Empire (counts said npe, now heisenbug), Avatar (counts said npe, now heisenbug), Chase (counts said npe, now race), Dungeon (counts said leak, now heisenbug), Space Invaders (counts said race, now off-by-one), Hi-way (counts said leak, now heisenbug), Pursuit (counts said npe, now heisenbug), Football (Atari) (counts said npe, now race), Dominos (counts said leak, now heisenbug), Frogs (counts said leak, now heisenbug), Basketball (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: Star Raiders (Atari 8-bit Star Raiders released 1979 (Atari 400/800) is pre-1980, but the evidence is the Atari 2600 list, whose port came in 1982; the 1979 original counts, so actually in scope.).

## Pipeline report

Generated 2026-12-06 08:30 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/early-video-game.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip is TRICKY: Maze War passes and is the confirmed pick. Space Travel's story (the game whose PDP-7 port led to Unix) is arguably a stronger computing-trivia reveal and is equally rare. The owner should decide whether to keep Maze War or switch to Space Travel.
- Bit Flip / Works on my machine are PRELIMINARY (Maze War; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/early-video-game.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 156, pass B kept 151 of 2938 harvested lines |
| obvious coverage | PASS | 18/18 obvious answers accepted |
| head recall | PASS | head 16/18 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 63/83 (76%); 2 Inbox-only, 18 added to the Inbox; misses: Football, Blackjack, Nimrod, Space Wars, Circus, Tail Gunner, Warrior, Starhawk, Sky Raider, Orbit, Astro Fighter, Table Tennis ... (design/recall/early-video-game-probe.md) |
| link coverage | PASS | 58/130 answers have an article (58 found now) (45%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 130 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 22/130 (17%) already score there, e.g. colossal cave adventure, pong, combat, star trek, tank |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 11 | 11 |
| Race condition | 25 | 25 |
| Heisenbug | 81 | 81 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 26.

Source gaps (report only, adopting a source is the owner's call): 20 listed answers the bank lacks; 10 proposed sources exist (design/source-audit/early-video-game.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Maze War**: first: Maze War (1973-74, NASA Ames) is widely credited as the first first-person shooter and one of the first networked multiplayer video games.
- **Works on my machine: none**: Every famous early title (Pong, Spacewar!, Zork, Tennis for Two) is a sincere textbook answer, and no pre-1980 game has a joke or shibboleth reputation that players use to show off.

Contenders:

- Bit Flip: Space Travel: first: Ken Thompson wrote Space Travel in 1969, and porting it to a spare PDP-7 at Bell Labs led directly to the work that became Unix.
- Bit Flip: Galaxy Game: first: Galaxy Game, installed by Bill Pitts and Hugh Tuck at Stanford's Tresidder Union in September 1971, was the first coin-operated video game, beating Computer Space by about two months.
- Works on my machine: Hunt the Wumpus: Gregory Yob's 1973 cave-hunting text game is an insider nod to early BASIC games, but many tech-literate players would type it sincerely, so it barely passes.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## early-video-game
_Name a video game made before 1980_

Works on my machine:
- [ ] Tennis for Two
- [ ] Hunt the Wumpus
- [ ] Zork
- [ ] OXO
- [ ] Computer Space
- [ ] Gun Fight
- [ ] Star Trek
- [ ] Night Driver
- [ ] Lunar Lander
- [ ] Gunfight
- [ ] Codebreaker
- [ ] Star Raiders
- [ ] other: 

Bit Flip:
- [ ] Darwin
- [ ] Marienbad
- [ ] Cathode-ray tube amusement device
- [ ] Spasim
- [ ] Mugwump
- [ ] Maze War
- [ ] Heiankyo Alien
- [ ] Qwak!
- [ ] Santa Paravia en Fiumaccio
- [ ] Shark Jaws
- [ ] Human Cannonball
- [ ] Codebreaker
- [ ] Star Fire
- [ ] 3-D Tic-Tac-Toe
- [ ] Hunt & Score
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 45 |
| harvest | done | 1 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 37 |
| aliases | done | 26 |
| recall | done | 97 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:05 UTC (Sonnet; precision check 6/10, second sample 10/10; flagged (stayed in the Inbox): Hangman (Hangman is a paper-and-pencil word game; the evidence is BSD games and a disambiguation page, not a pre-1980 video game. Alias 'Spelling' is a common word.); FreeCell (FreeCell (PLATO/Windows 1978 origin by Paul Alfille exists, but the Wikipedia 'Mainframe games' listing is for the 1978 PLATO version); however the commonly known game is the 1991 Windows version. Actually the PLATO FreeCell was 1978, so it is real and pre-1980; keep as member.); Bowling (Generic name; the evidence is Atari 2600 Bowling (1980), and the Atari VCS Bowling is a 1978 Atari Video Computer System game? Atari 2600 Bowling released 1979/80 is ambiguous, and the bare name is too generic to attribute.); Table Tennis (Generic name of a real sport; Wikipedia article is the sport, and no specific pre-1980 video game is identified (Odyssey's Table Tennis is a game on a console, not a distinct standalone title evidenced here).))

- Accepted into their suggested tiers as (auto), no source names them (17): Blackjack, Backgammon, Space Wars, Circus, Tail Gunner, Warrior, Starhawk, Sky Raider, Orbit, Astro Fighter, Shooting Gallery, Cat and Mouse, Adventureland, Pirate Adventure, Temple of Apshai, Akalabeth: World of Doom, Beneath Apple Manor.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/early-video-game.md: 2.
- Left for you in the Inbox: 7 (6 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:54 UTC (Sonnet; its 8 unsure to Opus, which answered 7; precision check 9/10; flagged (rejected): Moonwar (No source. The well-known Moon War is Stern's 1981 arcade game, and I am unsure enough of a PLATO namesake to reject it.))

- Accepted into their suggested tiers as (auto), no source names them (58): FreeCell, Star Traders, Bowling, Hangman, Table Tennis, Acey Ducey, Acheton, Analogic, Android Nim, Bagels, Bombardment, Chomp, Civil War, Computer Othello, Cosmic Conflict!, Cosmic Monsters, Desert Fox, Dodge It, Dog Star Adventure, Dogfight, Futurewar, Gunner, Hurkle, Interplanetary Voyage, Microchess, Monkey Magic, Mystery Mansion, Ozma Wars, Pinball Challenge, Safari Rally, Sargon, Sheriff, Showdown in 2100 A.D., Ski, Snark, Sonar Search, Space Fever, Speed Freak, Spitfire, Splat, Starfleet Orion, Stuga, Submarine, Take the Money and Run!, Video Whizball, Wipeout, 3 D Docking Mission, Air Raid, Alto Trek, Astro Battle 2009, Baseball, Clowns, Dungeon Campaign, Personk, Phasor Zap, Space Battle, Time Trek, Turnir.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/early-video-game.md: 2.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
