# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## electronic-toy

130 candidates; 87 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Fly ⚠ counts said off-by-one | 53 | 5884 | 4702 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| Ball | 14 | 3996 | 3299 | 0.98 | off-by-one | counts | npe | — |
| Judge ⚠ counts said off-by-one | 10 | 1917 | 8624 | 0.96 | heisenbug | judge (override) | heisenbug | — |
| Simon | 19 | 584 | 297 | 0.82 | npe | counts | off-by-one | — |
| Egg ⚠ counts said npe | 1 | 522 | 234 | 0.65 | heisenbug | judge (override) | heisenbug | — |
| Helmet ⚠ counts said leak | 0 | 468 | 102 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| Tonies | 23 | 62 | 14 | 0.55 | leak | counts | leak | — |
| Merlin | 0 | 245 | 176 | 0.55 | leak | counts | leak | — |
| Octopus ⚠ counts said leak | 0 | 324 | 107 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| Chef ⚠ counts said leak | 0 | 114 | 50 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| Lights Out | 3 | 40 | 16 | 0.43 | leak | counts | race | — |
| Lego Mindstorms ⚠ counts said leak | 0 | 149 | 16 | 0.41 | off-by-one | judge (override) | off-by-one | — |
| Manhole ⚠ counts said leak | 0 | 71 | 17 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Parachute ⚠ counts said leak | 0 | 63 | 19 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Milton | 0 | 48 | 20 | 0.36 | leak | counts | race | — |
| AIBO | 0 | 62 | 7 | 0.32 | leak | counts | leak | — |
| Green House ⚠ counts said leak | 0 | 25 | 19 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| Sphero | 0 | 22 | 6 | 0.26 | race | counts | leak | — |
| Squish | 0 | 14 | 9 | 0.26 | race | counts | heisenbug | — |
| Video Challenger | 0 | 8 | 15 | 0.25 | race | counts | heisenbug | — |
| 2-XL | 0 | 3 | 35 | 0.25 | race | counts | race | — |
| Cozmo | 0 | 15 | 3 | 0.22 | heisenbug | counts | race | — |
| Playmation | 0 | 19 | 2 | 0.21 | heisenbug | counts | heisenbug | — |
| Vermin | 0 | 5 | 5 | 0.18 | heisenbug | judge | heisenbug | — |
| 20Q | 0 | 4 | 4 | 0.16 | race | judge | race | — |
| Game & Watch | 0 | 5 | 3 | 0.16 | npe | judge | npe | — |
| Tamagotchi ⚠ counts said heisenbug | 0 | 10 | 1 | 0.16 | off-by-one | judge (override) | off-by-one | — |
| Lifeboat | 0 | 14 | 0 | 0.14 | heisenbug | counts | heisenbug | — |
| Cubelets | 0 | 4 | 2 | 0.14 | race | judge | race | — |
| Fire Attack | 0 | 3 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| Toio | 1 | 0 | 4 | 0.13 | race | judge | race | — |
| Speak & Read | 0 | 2 | 2 | 0.11 | race | judge | race | — |
| Pleo | 0 | 7 | 0 | 0.11 | leak | judge | leak | — |
| Dataman | 0 | 3 | 1 | 0.11 | race | judge | race | — |
| Sifteo Cubes | 0 | 5 | 0 | 0.09 | race | judge | race | — |
| Speak & Math | 0 | 2 | 1 | 0.09 | leak | judge | leak | — |
| Tropical Fish | 0 | 4 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Furby | 1 | 1 | 0 | 0.08 | off-by-one | judge | off-by-one | — |
| Robosapien | 0 | 3 | 0 | 0.07 | race | judge | race | — |
| Speak & Spell | 0 | 1 | 1 | 0.07 | off-by-one | judge | off-by-one | — |
| Digimon | 0 | 2 | 0 | 0.06 | leak | judge | leak | — |
| Brain Warp | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Flagman | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Tiger Electronics | 0 | 0 | 2 | 0.05 | leak | judge | leak | — |
| Poo-Chi | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| Hexbug | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| Nabaztag | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| Lego Boost | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| Spykee | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Omnibot | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| iDog | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Pixel Chix | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Black Jack | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Big Trak ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Teddy Ruxpin ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Tickle Me Elmo ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bop It ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Giga Pet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Little Professor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Leapster ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LeapPad ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FurReal Friends ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZhuZhu Pets ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pokémon Pikachu ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Roboraptor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Roboquad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Roboboa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robopanda ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Roboreptile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FemiSapien ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yak Bak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Skannerz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mindflex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| My Friend Cayla ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HitClips ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pocket Rockers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sing-a-ma-jigs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Teen Talk Barbie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pixter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Electronic Quarterback ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alphie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LeapFrog Tag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LeapFrog Didj ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wappy Dog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| I-Cybie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Genibo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tekno the Robotic Puppy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Squawkers McCaw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Toby Terrier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kota the triceratops ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dungeons & Dragons Computer Fantasy Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mattel Auto Race ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Munchman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mini-Munchman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bemani Pocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Astro Wars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cindy Smart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hackaball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paper Jamz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Push the Talking Trash Can ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Talk 'n Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mugen Puchipuchi | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Tuttuki Bako ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubik's WOWCube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lego Smart Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RS Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeoSafari ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tandy-12 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turtle Bridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snoopy Tennis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oil Panic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Donkey Kong II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bomb Sweeper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Safebuster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gold Cliff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tetris Jr. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rain Shower ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mario the Juggler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mario's Bombs Away ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Donkey Kong Circus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spitball Sparky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crab Grab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Donkey Kong Hockey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Talkboy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| R.O.B. ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Watchimals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sony Rolly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Zone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kasey the Kinderbot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nintendo Mini Classics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Tamagotchi (counts said heisenbug, now off-by-one), Lego Mindstorms (counts said leak, now off-by-one), Fly (counts said off-by-one, now heisenbug), Judge (counts said off-by-one, now heisenbug), Manhole (counts said leak, now heisenbug), Helmet (counts said leak, now heisenbug), Parachute (counts said leak, now heisenbug), Octopus (counts said leak, now heisenbug), Chef (counts said leak, now heisenbug), Egg (counts said npe, now heisenbug), Green House (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## electronic-toy
_Name an electronic toy_

Works on my machine:
- [ ] Nabaztag
- [ ] Mindflex
- [ ] Sifteo Cubes
- [ ] Teddy Ruxpin
- [ ] Big Trak
- [ ] Merlin
- [ ] other: 

Bit Flip:
- [ ] Cindy Smart
- [ ] Mugen Puchipuchi
- [ ] Push the Talking Trash Can
- [ ] Tuttuki Bako
- [ ] Video Challenger
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 38 |
| aliases | done | 116 |
| recall | done | 109 |
| links | done | 0 |
| precision | failed | 22 |
| search | pending |  |
| report | pending |  |

## electronic-toy
_Name an electronic toy_

Works on my machine:
- [ ] Nabaztag
- [ ] Mindflex
- [ ] Sifteo Cubes
- [ ] Teddy Ruxpin
- [ ] Big Trak
- [ ] Merlin
- [ ] other: 

Bit Flip:
- [ ] Cindy Smart
- [ ] Mugen Puchipuchi
- [ ] Push the Talking Trash Can
- [ ] Tuttuki Bako
- [ ] Video Challenger
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 38 |
| aliases | done | 116 |
| recall | failed | 2 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 23:52 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/electronic-toy.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Mugen Puchipuchi; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 123, pass B kept 93 of 1250 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | head 13/16 well-known probe answers playable (81%, bar 80% for claude-sonnet-5-5); all depths 45/80 (56%); 35 Inbox-only, 0 added to the Inbox; misses: Nano Baby, Digivice, Tamagotchi Uni, Digimon Pendulum, Pokéwalker, Little Live Pets, Zoomer, Anki Vector, Teksta, Julie doll, Hello Barbie, Touch & Tell ... (design/recall/electronic-toy-probe.md) |
| link coverage | PASS | 91/126 answers have an article (0 found now) (72%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 126 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 21 | 21 |
| Race condition | 45 | 45 |
| Heisenbug | 43 | 43 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 45.

Source gaps (report only, adopting a source is the owner's call): 35 listed answers the bank lacks; 15 proposed sources exist (design/source-audit/electronic-toy.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Mugen Puchipuchi**: oddity: An electronic keychain that simulates endlessly popping bubble wrap, with a random sound effect every 100th pop; it sold over a million units in Japan.
- **Works on my machine: none**: the sceptic dropped every proposed pick (below)
- Works on my machine, dropped by the sceptic: Nabaztag: Strongest case against: it is a mid-depth, mostly obscure answer that few tech-literate players would type sincerely, and it fails test 2 as too obscure to signal anything; the 'early IoT icon' story is real but is a niche fact rather than a widely recognised in-joke or shibboleth, and the category's usual clever answers (Tamagotchi, Furby, Speak & Spell) are better known, so the case holds and it is dropped.

Contenders:

- Bit Flip: Teen Talk Barbie: other: In 1992 some Teen Talk Barbies said 'Math class is tough!', which drew protests that led Mattel to offer exchanges, and the Barbie Liberation Organization later swapped voice boxes between Teen Talk Barbies and talking G.I. Joes.
- Bit Flip: My Friend Cayla: cautionary: In 2017 Germany's Federal Network Agency classed My Friend Cayla as an illegal concealed surveillance device and urged parents to destroy it.
- Works on my machine: Mindflex: An EEG-controlled toy that hackers modded for brain-computer experiments, so some players would type it to show off, but its reputation is not widely established.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## electronic-toy
_Name an electronic toy_

Works on my machine:
- [ ] Nabaztag
- [ ] Mindflex
- [ ] Sifteo Cubes
- [ ] Teddy Ruxpin
- [ ] Big Trak
- [ ] Merlin
- [ ] other: 

Bit Flip:
- [ ] Cindy Smart
- [ ] Mugen Puchipuchi
- [ ] Push the Talking Trash Can
- [ ] Tuttuki Bako
- [ ] Video Challenger
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 38 |
| aliases | done | 116 |
| recall | done | 6 |
| links | done | 0 |
| precision | done | 18 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:56 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (34): Brain Warp, Ball, Manhole, R.O.B., Nano Baby, Pokéwalker, Little Live Pets, Zoomer, Anki Vector, Teksta, Hello Barbie, Touch & Tell, Texas Instruments Language Tutor, Spelling B, Fridge Phonics, Electronic Detective, Code Name: Sector, Coleco Head to Head, Game & Watch Donkey Kong, Game & Watch Octopus, Coleco Mini-Arcade, Meccanoid, Dash and Dot, WowWee MiP, Ozobot, Bee-Bot, Cubetto, Fisher-Price Code-a-pillar, Synsonics Drums, Digital Blue, Etch A Sketch Animator, Egg, Helmet, Octopus.
- Folded into an existing answer as an alias (4): Tamagotchi Uni -> Tamagotchi, Digimon Pendulum -> Digimon, Simon Swipe -> Simon, Furby Boom -> Furby.
- Rejected to design/inbox-rejected/electronic-toy.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name).
