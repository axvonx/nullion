# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: MS-DOS, DOS, video game.

## dos-game

622 candidates; 525 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Wing Commander: Privateer ⚠ counts said off-by-one | 47 | 38 | 1125 | 0.98 | race | judge (override) | race | — |
| Populous ⚠ counts said off-by-one | 16 | 49 | 1332 | 0.95 | leak | judge (override) | leak | — |
| Normality ⚠ counts said off-by-one | 159 | 28 | 2063 | 0.95 | heisenbug | judge (override) | heisenbug | — |
| Corruption ⚠ counts said npe | 36 | 7 | 464 | 0.75 | heisenbug | judge (override) | heisenbug | — |
| Corporation ⚠ counts said npe | 2 | 48 | 147 | 0.74 | heisenbug | judge (override) | heisenbug | — |
| Capitalism ⚠ counts said npe | 0 | 51 | 197 | 0.70 | heisenbug | judge (override) | heisenbug | — |
| Abuse ⚠ counts said npe | 8 | 17 | 118 | 0.68 | race | judge (override) | race | — |
| Descent | 0 | 11 | 813 | 0.64 | npe | counts | leak | — |
| Stars! ⚠ counts said npe | 0 | 15 | 238 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| Pitfall! | 1 | 10 | 167 | 0.57 | npe | counts | leak | — |
| Civilization | 1 | 13 | 91 | 0.56 | npe | counts | npe | — |
| Platoon | 0 | 30 | 25 | 0.54 | leak | counts | race | — |
| Journey ⚠ counts said leak | 1 | 11 | 66 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| Deadline | 8 | 3 | 114 | 0.53 | leak | counts | race | — |
| Suspect ⚠ counts said leak | 6 | 4 | 85 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| Hacker ⚠ counts said leak | 3 | 9 | 38 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| Elite | 0 | 9 | 46 | 0.46 | leak | counts | npe | — |
| Colossal Cave Adventure | 0 | 13 | 23 | 0.45 | leak | counts | leak | — |
| Apache ⚠ counts said leak | 0 | 6 | 78 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| Fish! ⚠ counts said leak | 0 | 8 | 45 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| Blood | 0 | 5 | 89 | 0.44 | leak | counts | leak | — |
| Teenagent ⚠ counts said leak | 0 | 14 | 13 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| Suspended ⚠ counts said leak | 76 | 0 | 33 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Contra | 12 | 3 | 6 | 0.39 | leak | counts | leak | — |
| Monopoly | 0 | 5 | 23 | 0.37 | leak | counts | npe | — |
| Doom ⚠ counts said leak | 0 | 4 | 18 | 0.33 | off-by-one | judge (override) | off-by-one | — |
| Rogue | 1 | 2 | 17 | 0.31 | race | counts | race | — |
| Tetris ⚠ counts said race | 0 | 4 | 11 | 0.31 | off-by-one | judge (override) | off-by-one | — |
| Warcraft: Orcs & Humans | 0 | 7 | 4 | 0.31 | leak | judge | leak | — |
| Worms | 0 | 2 | 18 | 0.28 | race | counts | leak | — |
| Pac-Man | 0 | 6 | 3 | 0.28 | off-by-one | judge | off-by-one | — |
| Déjà Vu | 0 | 4 | 5 | 0.27 | heisenbug | judge | heisenbug | — |
| Sid Meier's Pirates! | 0 | 2 | 12 | 0.26 | race | counts | leak | — |
| Fallout | 0 | 3 | 6 | 0.25 | npe | judge | npe | — |
| Sid Meier's Colonization | 1 | 0 | 35 | 0.24 | race | counts | race | — |
| Dark Side | 0 | 3 | 4 | 0.23 | heisenbug | judge | heisenbug | — |
| Raptor: Call of the Shadows | 0 | 2 | 7 | 0.23 | race | judge | race | — |
| Syndicate | 0 | 2 | 6 | 0.22 | race | judge | race | — |
| Ms. Pac-Man | 0 | 5 | 1 | 0.22 | leak | judge | leak | — |
| Microsoft Flight Simulator | 0 | 3 | 3 | 0.22 | npe | judge | npe | — |
| Test Drive | 0 | 2 | 3 | 0.19 | race | judge | race | — |
| Quarantine | 0 | 0 | 28 | 0.19 | heisenbug | counts | heisenbug | — |
| NAM | 0 | 1 | 7 | 0.19 | heisenbug | judge | heisenbug | — |
| CyClones | 1 | 0 | 12 | 0.18 | heisenbug | counts | heisenbug | — |
| Sokoban ⚠ counts said heisenbug | 0 | 0 | 19 | 0.17 | leak | judge (override) | leak | — |
| The Witness | 0 | 0 | 17 | 0.16 | heisenbug | counts | race | — |
| Lemmings | 0 | 1 | 4 | 0.16 | leak | judge | leak | — |
| Zork | 0 | 1 | 3 | 0.15 | npe | judge | npe | — |
| X-COM: Apocalypse | 0 | 1 | 3 | 0.15 | race | judge | race | — |
| Eradicator | 0 | 0 | 12 | 0.15 | heisenbug | counts | heisenbug | — |
| Hoops | 0 | 3 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| World Games | 0 | 0 | 11 | 0.14 | heisenbug | counts | race | — |
| Tornado | 0 | 0 | 11 | 0.14 | heisenbug | counts | heisenbug | — |
| Quake | 1 | 0 | 5 | 0.14 | off-by-one | judge | off-by-one | — |
| Captive | 0 | 0 | 10 | 0.14 | heisenbug | counts | heisenbug | — |
| Nibbles | 2 | 0 | 3 | 0.14 | leak | judge | leak | — |
| Infidel | 0 | 1 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| Ultima ⚠ counts said heisenbug | 12 | 0 | 0 | 0.13 | leak | judge (override) | leak | — |
| Shanghai | 0 | 0 | 9 | 0.13 | race | judge | race | — |
| Jordan vs. Bird: One on One | 0 | 0 | 9 | 0.13 | race | judge | race | — |
| Castles | 0 | 0 | 8 | 0.13 | heisenbug | judge | heisenbug | — |
| Kick Off | 3 | 0 | 1 | 0.11 | race | judge | race | — |
| Out Run | 0 | 0 | 6 | 0.11 | leak | judge | leak | — |
| Gorillas | 0 | 1 | 1 | 0.11 | leak | judge | leak | — |
| DONKEY.BAS | 0 | 0 | 5 | 0.10 | race | judge | race | — |
| North & South | 0 | 0 | 5 | 0.10 | race | judge | race | — |
| Batman | 1 | 0 | 2 | 0.10 | leak | judge | leak | — |
| Prime Target | 0 | 0 | 4 | 0.09 | heisenbug | judge | heisenbug | — |
| Eye of the Beholder | 0 | 0 | 3 | 0.08 | heisenbug | judge | heisenbug | — |
| Space Empires | 0 | 0 | 3 | 0.08 | heisenbug | judge | heisenbug | — |
| Leader Board | 0 | 0 | 3 | 0.08 | race | judge | race | — |
| The Clue! | 0 | 0 | 3 | 0.08 | heisenbug | judge | heisenbug | — |
| SimCity | 0 | 1 | 0 | 0.07 | off-by-one | judge | off-by-one | — |
| The Bard's Tale | 0 | 1 | 0 | 0.07 | leak | judge | leak | — |
| Alter Ego | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Enchanter | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| John Madden Football | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Ghostbusters | 0 | 1 | 0 | 0.07 | leak | judge | leak | — |
| Dungeon Master | 0 | 0 | 2 | 0.06 | leak | judge | leak | — |
| Bureaucracy | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| Gauntlet | 0 | 0 | 2 | 0.06 | leak | judge | leak | — |
| Sorcerer | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| Trinity | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| Driller | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| Afterlife | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| Zorro | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| The Elder Scrolls | 0 | 0 | 2 | 0.06 | npe | judge | npe | — |
| Total Recall | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| Doom II | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| Prince of Persia | 0 | 0 | 1 | 0.04 | off-by-one | judge | off-by-one | — |
| ZZT | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| System Shock | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Terminal Velocity | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Theme Park | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| The Incredible Machine | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Rise of the Robots | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Strife | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Breathless | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Balance of Power | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Inherit the Earth | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Boulder Dash | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Gold Rush! | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Impossible Mission | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Lode Runner | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Pipe Mania | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Wasteland | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Moebius: The Orb of Celestial Harmony | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Street Fighter II | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| R-Type | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Barbarian | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Mega Man | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Toy Story | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Skynet | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Another World | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Puzznic | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Final Doom ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wolfenstein 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| SimCity 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| The Oregon Trail ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Alley Cat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Commander Keen ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Duke Nukem ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Duke Nukem II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Duke Nukem 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| King's Quest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Space Quest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Police Quest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Quest for Glory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Leisure Suit Larry ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ultima Underworld ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wizardry ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Might and Magic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| X-COM: UFO Defense ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X-COM: Terror from the Deep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dune II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jill of the Jungle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Number Munchers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arkanoid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mortal Kombat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Alone in the Dark ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Heretic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hexen: Beyond Heretic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rise of the Triad ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Shadow Warrior ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Redneck Rampage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Star Wars: Dark Forces ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Star Wars: X-Wing ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Star Wars: TIE Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Star Wars: Rebel Assault ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wing Commander ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wing Commander: Armada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strike Commander ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Blake Stone: Aliens of Gold ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Blake Stone: Planet Strike ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Catacomb 3-D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Catacomb Abyss ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hovertank One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dangerous Dave ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cosmo's Cosmic Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crystal Caves ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bio Menace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monster Bash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Secret Agent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math Rescue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Word Rescue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kroz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tyrian ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wacky Wheels ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Epic Pinball ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xargon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Scorched Earth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SkyRoads ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jazz Jackrabbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| One Must Fall: 2097 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stargunner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ken's Labyrinth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kiloblaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electro Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| God of Thunder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hugo's House of Horrors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Captain Comic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chex Quest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dr. Sbaitso ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rescue Rover ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paganitzu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pharaoh's Tomb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mystic Towers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alien Carnage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Major Stryker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monuments of Mars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arctic Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boppin' ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Death Rally ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Castle of the Winds ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Master of Orion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Master of Magic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sid Meier's Covert Action ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Theme Hospital ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Settlers II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Syndicate Wars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Magic Carpet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cannon Fodder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sensible World of Soccer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Earthworm Jim ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rayman ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tomb Raider ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Carmageddon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Screamer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pinball Dreams ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alien Breed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Little Big Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gobliiins ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beneath a Steel Sky ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Broken Sword: The Shadow of the Templars ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Simon the Sorcerer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lure of the Temptress ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gabriel Knight: Sins of the Fathers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Beast Within: A Gabriel Knight Mystery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phantasmagoria ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beyond Zork ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Softporn Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akalabeth: World of Doom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Betrayal at Krondor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Darklands ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dragon Wars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lands of Lore: The Throne of Chaos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Elder Scrolls: Arena ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Elder Scrolls II: Daggerfall ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| An Elder Scrolls Legend: Battlespire ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Elder Scrolls Adventures: Redguard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Champions of Krynn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dark Sun: Shattered Lands ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Al-Qadim: The Genie's Curse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Buck Rogers: Matrix Cubed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Realms of Arkania: Blade of Destiny ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ravenloft: Strahd's Possession ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Starflight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Star Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Star Trek: 25th Anniversary ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jagged Alliance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fantasy General ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heroes of Might and Magic: A Strategic Quest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lords of the Realm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Battle Chess ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Defender of the Crown ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rocket Ranger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Red Baron ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Silent Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Falcon 3.0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| F-117A Nighthawk Stealth Fighter 2.0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aces of the Pacific ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Test Drive III: The Passion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grand Prix 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IndyCar Racing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fatal Racing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MegaRace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Under a Killing Moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Last Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Adventures of Willy Beamish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| I Have No Mouth, and I Must Scream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rex Nebular and the Cosmic Gender Bender ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dragon Lore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyberia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shadow of the Comet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Prisoner of Ice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Torin's Passage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stonekeep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crusader: No Remorse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ishar: Legend of the Fortress ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Realms of the Haunting ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Corridor 7: Alien Invasion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ShadowCaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Witchaven ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| William Shatner's TekWar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spycraft: The Great Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BioForge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mean Streets ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Martian Memorandum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Superfrog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prehistorik ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Albion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BattleTech: The Crescent Hawk's Revenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metaltech: Earthsiege ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neverwinter Nights ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spellcasting 101: Sorcerers Get All the Girls ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ecstatica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commander Blood ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Lost Files of Sherlock Holmes: The Case of the Rose Tattoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spellcross ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Steel Panthers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Lost Vikings ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Alien Rampage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Realms of Chaos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ruff 'n' Tumble ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pitfall: The Mayan Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Redneck Rampage Rides Again ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PowerSlave ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CyberMage: Darklight Awakening ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chasm: The Rift ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nitemare 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Space Hulk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Terminator 2029 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Terminator: Future Shock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Terminator: Rampage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alien Trilogy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carrier Command ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Midwinter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stellar 7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Total Eclipse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| I.M. Meen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tunnel B1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Operation Body Count ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quarantine II: Road Warrior ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Terra Nova: Strike Force Centauri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snipes | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Catacomb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cytadela ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bloodwings: Pumpkinhead's Revenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Day of the Viper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Depth Dwellers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hands of Necromancy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| In Pursuit of Greed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Necrodome ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PO'ed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radix: Beyond the Void ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Space Hulk: Vengeance of the Blood Angels ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Buzz Aldrin's Race Into Space ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Days of Thunder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Double Dragon II: The Revenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Home Alone 2: Lost in New York ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ironseed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Space Ace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trust & Betrayal: The Legacy of Siboot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Buck Rogers: Countdown to Doomsday ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bloodwych ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Curse of the Azure Bonds ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chaos Strikes Back ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dungeon Master II: The Legend of Skullkeep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eye of the Beholder II: The Legend of Darkmoon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eye of the Beholder III: Assault on Myth Drannor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Forgotten Realms: Unlimited Adventures ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gateway to the Savage Frontier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Treasures of the Savage Frontier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pool of Radiance ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pools of Darkness ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Secret of the Silver Blades ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spelljammer: Pirates of Realmspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abandoned Places: A Time for Heroes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| A Mind Forever Voyaging ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ballyhoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BattleTech: The Crescent Hawk's Inception ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Castle Wolfenstein ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Blockout ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Border Zone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bubble Bobble ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| California Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Captain Blood ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chessmaster 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chuck Yeager's Advanced Flight Trainer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cutthroats ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Earl Weaver Baseball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F-15 Strike Eagle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HardBall! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Hitchhiker's Guide to the Galaxy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hollywood Hijinx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karateka ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| King's Bounty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Leather Goddesses of Phobos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Lurking Horror ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Maniac Mansion ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Manhunter: New York ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mean 18 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math Blaster! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math Rabbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mavis Beacon Teaches Typing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Reader Rabbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mixed-Up Mother Goose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moonmist ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Word Munchers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neuromancer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Planetfall ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Seastalker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spellbreaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Starcross ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stationfall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wishbringer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Plundered Hearts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shadowgate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Space Rogue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Summer Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Winter Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Skate or Die! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Temple of Apshai ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Duel: Test Drive II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Guild of Thieves ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Pawn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jinxter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Magic Candle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Where in the World Is Carmen Sandiego? ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Wings of Fury ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thexder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Silpheed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Who Framed Roger Rabbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Times of Lore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windwalker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nobunaga's Ambition ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RoboCop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Immortal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Links: The Challenge of Golf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MechWarrior ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Telengard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gauntlet II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Golden Axe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Double Dragon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Double Dragon 3: The Rosetta Stone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RoboCop 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Paperboy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Marble Madness ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Klax ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Welltris ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Turbo OutRun ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Altered Beast ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Airborne Ranger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Barbarian II: The Dungeon of Drax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Batman: The Caped Crusader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bionic Commando ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Budokan: The Martial Spirit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Castle Master ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dragon's Lair ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dragons of Flame ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Advanced Dungeons & Dragons: Heroes of the Lance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| F-16 Combat Pilot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gunship ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hard Drivin' ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HeroQuest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Impossible Mission II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Indiana Jones and the Last Crusade: The Action Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Iron Lord ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroProse Soccer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MiG-29: Soviet Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Michael Jackson's Moonwalker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pit-Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Project Stealth Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rick Dangerous ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rick Dangerous 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Space Crusade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stunt Car Racer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super Off Road ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Hunt for Red October ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Top Gun ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Operation Wolf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Simpsons: Bart vs. the Space Mutants ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Adventureland ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mindshadow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3D Construction Kit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| After Burner ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Archon: The Light and the Dark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| B.A.T. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Best of the Best: Championship Karate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boulder Dash Construction Kit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bubble Ghost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chase H.Q. ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chip's Challenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fighter Bomber ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hacker II: The Doomsday Papers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jack Nicklaus' Greatest 18 Holes of Major Championship Golf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mortville Manor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rampage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Ancient Art of War ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zone 66 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Battle Isle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F-15 Strike Eagle III ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Day of the Tentacle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Secret of Monkey Island ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Indiana Jones and the Fate of Atlantis ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sam & Max Hit the Road ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Full Throttle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dragonsphere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crystals of Arborea ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wizard Wars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hind ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shattered Steel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Time Commando ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ultimate Body Blows ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Litil Divil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lollypop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nitro Racers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slipstream 5000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robinson's Requiem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Subwar 2050 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zone Raiders ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tank: The M1A1 Abrams Battle Tank Simulation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ports of Call ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Patrician ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Seven Cities of Gold ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sword of the Samurai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Personal Nightmare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Waxworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mechanized Assault & Exploration ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Conquest of the New World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BloodNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Challenge of the Five Realms ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iron & Blood: Warriors of Ravenloft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Across the Rhine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World of Aden: Thunderscape ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chip 'n Dale Rescue Rangers: The Adventures in Nimnul's Castle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FX Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Total Pinball 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSN-21 Seawolf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gary Grigsby's War in Russia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Police Quest: SWAT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Worlds of Ultima ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wing Commander Academy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SimHealth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Legend of Kyrandia: Hand of Fate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JetFighter II: Advanced Tactical Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dark Ages ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Captain Comic II: Fractured Reality ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eric the Unready ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EcoQuest: The Search for Cetus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Island of Dr. Brain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shadow President ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hockey League Simulator 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Front Page Sports Football ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Madden Football II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Earl Weaver Baseball II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aliens: A Comic Book Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| An American Tail: The Computer Adventures of Fievel and His Friends ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Terramex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prehistorik Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zool ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The New Zealand Story ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radical Rex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super 3D Noah's Ark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stellar 7: Draxon's Revenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blam! Machinehead ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hopkins FBI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Command & Conquer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Command & Conquer: Red Alert ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Crobots ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Redneck Deer Huntin' ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3-D Body Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3-D Dinosaur Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Isle of the Dead ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alpha Waves ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beyond Castle Wolfenstein ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brány Skeldalu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Black Crypt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Swords and Serpents ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fate: Gates of Dawn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyberdillo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Triplane Turmoil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adventure Construction Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arkanoid: Revenge of Doh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arthur: The Quest for Excalibur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Autoduel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clue: Master Detective ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deja Vu II: Lost in Las Vegas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Black Cauldron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wizard's Crown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| War in Middle Earth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ikari Warriors ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mars Saga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Airball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spirit of Excalibur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sherlock: The Riddle of the Crown Jewels ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tass Times in Tonetown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fahrenheit 451 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nord and Bert Couldn't Make Head or Tail of It ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Championship Lode Runner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Writer Rabbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commando ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Starglider ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ballblazer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spy vs. Spy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lords of Conquest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Empire: Wargame of the Century ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Ancient Art of War at Sea ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bad Dudes Vs. DragonNinja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rastan Saga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Techno Cop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rocky's Boots ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robot Odyssey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gertrude's Puzzles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Odell Lake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phantasie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Uninvited ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sargon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RoboCop 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alien Syndrome ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Buggy Boy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shufflepuck Café ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Light Corridor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dick Tracy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pirate Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rampart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Space Harrier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super Hang-On ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Colossal Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Teenage Mutant Ninja Turtles ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Strider ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thunder Blade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Narc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spy Hunter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Blasteroids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skyfox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super Monaco GP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beach Head ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pac-Mania ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paperboy 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Street Sports Basketball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Titus the Fox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GBA Championship Basketball: Two-on-Two ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GFL Championship Football ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 10th Frame ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grand Prix Circuit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RoadBlasters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 4x4 Off-Road Racing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Blues Brothers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xybots ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chicago 90 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Doom (counts said leak, now off-by-one), Tetris (counts said race, now off-by-one), Ultima (counts said heisenbug, now leak), Wing Commander: Privateer (counts said off-by-one, now race), Abuse (counts said npe, now race), Stars! (counts said npe, now heisenbug), Populous (counts said off-by-one, now leak), Suspended (counts said leak, now heisenbug), Hacker (counts said leak, now heisenbug), Suspect (counts said leak, now heisenbug), Capitalism (counts said npe, now heisenbug), Apache (counts said leak, now heisenbug), Teenagent (counts said leak, now heisenbug), Normality (counts said off-by-one, now heisenbug), Corporation (counts said npe, now heisenbug), Journey (counts said leak, now heisenbug), Sokoban (counts said heisenbug, now leak), Corruption (counts said npe, now heisenbug), Fish! (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: Stellar 7: Draxon's Revenge (Alias/variant of Stellar 7 (full subtitle), duplicate entry.).

## Pipeline report

Generated 2026-12-06 02:37 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/dos-game.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Snipes; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/dos-game.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 993, pass B kept 906 of 7036 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted |
| head recall | PASS | head 58/72 well-known probe answers playable (81%, bar 80% for claude-sonnet-5-5); all depths 116/138 (84%); 0 Inbox-only, 22 added to the Inbox; misses: Jetpack, Spear of Destiny, Warcraft II, Railroad Tycoon, Transport Tycoon, Dungeon Keeper, The Settlers, Sensible Soccer, Stunts, The 7th Guest, Loom, Gizmos & Gadgets ... (design/recall/dos-game-probe.md) |
| link coverage | PASS | 565/590 answers have an article (565 found now) (96%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 590 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 7 | 7 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 17 | 17 |
| Memory leak | 84 | 84 |
| Race condition | 178 | 178 |
| Heisenbug | 303 | 303 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 54.

Source gaps (report only, adopting a source is the owner's call): 26 listed answers the bank lacks; 23 proposed sources exist (design/source-audit/dos-game.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Snipes**: first: SuperSet Software, the team behind Novell NetWare, wrote Snipes in 1982 to test their network, and its networked version is cited as one of the first PC network multiplayer games.
- **Works on my machine: none**: No candidate passes all three tests: the famous DOS names (Doom, Zork, Rogue, Gorillas, Nibbles, Commander Keen) are what ordinary tech-literate players type sincerely, and the real deep cuts have no reputation as a clever answer.

Contenders:

- Bit Flip: DONKEY.BAS: other: DONKEY.BAS shipped with PC DOS 1.0 in 1981 and was co-written by Bill Gates and Neil Konzen to show off BASIC on the IBM PC.
- Bit Flip: Chex Quest: first: Chex Quest was given away on CD-ROM in Chex cereal boxes in 1996 and is often called the first video game included in cereal boxes.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## dos-game
_Name an MS-DOS game_

Works on my machine:
- [ ] Jill of the Jungle
- [ ] Scorched Earth
- [ ] Kroz
- [ ] Commander Keen
- [ ] Zork
- [ ] Doom II
- [ ] Duke Nukem II
- [ ] Jazz Jackrabbit
- [ ] Cosmo's Cosmic Adventure
- [ ] Rise of the Triad
- [ ] Blake Stone: Aliens of Gold
- [ ] Catacomb 3-D
- [ ] Hovertank One
- [ ] Chex Quest
- [ ] Digger
- [ ] Dangerous Dave
- [ ] Gorillas
- [ ] Catacomb
- [ ] Nibbles
- [ ] Rogue
- [ ] Colossal Cave Adventure
- [ ] Pitfall!
- [ ] Rick Dangerous
- [ ] Impossible Mission
- [ ] Karateka
- [ ] Sokoban
- [ ] Lode Runner
- [ ] other: 

Bit Flip:
- [ ] Dr. Sbaitso
- [ ] Chex Quest
- [ ] Hovertank One
- [ ] ZZT
- [ ] Softporn Adventure
- [ ] Realms of Chaos
- [ ] Terramex
- [ ] Monster Bash
- [ ] Radical Rex
- [ ] Commander Keen in Keen Dreams
- [ ] Super 3D Noah's Ark
- [ ] Ken's Labyrinth
- [ ] I.M. Meen
- [ ] Snipes
- [ ] DONKEY.BAS
- [ ] Tass Times in Tonetown
- [ ] Moebius: The Orb of Celestial Harmony
- [ ] Robotfindskitten
- [ ] Robot Odyssey
- [ ] Donkey
- [ ] Microsoft Adventure
- [ ] Telengard
- [ ] Pipe Mania
- [ ] Shufflepuck Café
- [ ] Barbarian II: The Dungeon of Drax
- [ ] Bloodwych
- [ ] Budokan: The Martial Spirit
- [ ] Bad Street Brawler
- [ ] Mindshadow
- [ ] Mortville Manor
- [ ] GBA Championship Basketball: Two-on-Two
- [ ] Chicago 90
- [ ] The Light Corridor
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 0 |
| filter | done | 212 |
| compare | done | 0 |
| escalate | done | 214 |
| merge | done | 42 |
| aliases | done | 143 |
| recall | done | 99 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:55 UTC (Sonnet; precision check 7/10, second sample 10/10; flagged (stayed in the Inbox): Contra (Contra had NES/arcade versions and a DOS port of the Contra series is not established; evidence lines are only the side-scrolling and ZX Spectrum categories. Not reliably an MS-DOS release.); Crobots (Crobots is a programming game where users write robot code in C, a 1985 program for DOS/Unix. It is real and had a DOS version, but it is a programming game and the evidence is only the source-available category; unsure it qualifies, so reject.); Larn (Larn is a roguelike for Unix; a DOS port existed, but no source line confirms an official MS-DOS release, and I am unsure of it, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (29): Afterlife, Capitalism, Mega Man, Airball, Uninvited, RoboCop 2, Dick Tracy, Blasteroids, Paperboy 2, Jetpack, Spear of Destiny, Warcraft II: Tides of Darkness, Railroad Tycoon, Transport Tycoon, Dungeon Keeper, The Settlers, Sensible Soccer, Stunts, The 7th Guest, Loom, Gizmos & Gadgets!, Operation Neptune, Odell Down Under, NetHack, Liero, Angband, Moria, Sopwith, Tank Wars.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/dos-game.md: 0.
- Left for you in the Inbox: 25 (25 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:56 UTC (Sonnet; its 152 unsure to Opus, which answered 144; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (1676): Shattered Steel, Nitro Racers, Ports of Call, Crobots, Adventure Construction Set, Sargon, Alien Syndrome, Rampart, Space Harrier, Colossal Adventure, Strider, Thunder Blade, Contra, Frogger, Larn, 4D Sports Boxing, Ancient Domains of Mystery, Astonishia Story, Barren Realms Elite, Comanche: Maximum Overkill, FIFA International Soccer, Flame Dragon, Flashback, Frontier: Elite II, Gunship 2000, Hack, Heroes of Jin Yong, Indianapolis 500: The Simulation, Legend of the Red Dragon, Mario Teaches Typing, MechWarrior 2: 31st Century Combat, NBA Jam, NBA Live 95, Omega, Operation Overkill II, Richman, Solar Realms Elite, Super Solvers: Midnight Rescue!, The Legend of Kyrandia, The Need for Speed, TradeWars 2002, Treasure Mountain!, Usurper, Xuan-Yuan Sword, 1830: Railroads & Robber Barons, 1869, 1942: The Pacific Air War, 221B Baker Street, 2400 A.D., 3 Skulls of the Toltecs, 3 in 1 College & Pro Football, 3D Lemmings, 4 Soccer Simulators, 4D Sports Tennis, 4th & Inches, 50 Mission Crush, 500cc Grand Prix, 5th Fleet, 688 Attack Sub, 7 Colors, 7 dní a 7 nocí, A-10 Tank Killer, A Jax, A Line in the Sand, A Question of Sport, A-Train III, A View to a Kill, A320 Airbus, ABC Monday Night Football, ABC Wide World of Sports Boxing, ACE, ACE 2, AD&D Masterpiece Collection, AEGIS: Guardian of the Fleet, ALF: The First Adventure, APB, APBA Major League Players Baseball, AV-8B Harrier Assault, Aaargh!, Abenteuer Europa, Abrams Battle Tank, Absolute Pinball, Absolute Zero, Academy, Ace of Aces, Achtung, die Kurve!, Action Fighter, Action Soccer, Action Stations!, Action in the North Atlantic, Actua Soccer, Advanced Destroyer Simulator, Advantage Tennis, After the War, Air Bucks, Air Power, Air Traffic Controller, Air Warrior, Airlines, Alcatraz, Aldo's Adventure, Alex Higgins' World Snooker, Ali Baba and the Forty Thieves of Bagdad, Alien Breed: Tower Assault, Alien Incident, Alien Legacy, Alien Logic: A Skyrealms of Jorune Adventure, Alien Odyssey, Alien Olympics, Alien Virus, All New World of Lemmings, Altered Destiny, Alternate Reality, Alternate Reality: The City, Amarillo Slim Dealer's Choice, Amazing Learning Games with Rayman, Amazon, Amazon: Guardians of Eden, Ambush at Sorinor, American Challenge: A Sailing Simulation, American Dream: The Business Management Simulation, American Gladiators, Amulets & Armor, Anacreon: Reconstruction 4021, Anatema: Legenda o prekliati, Ancients 1: Death Watch, Andromeda Conquest, Angel Devoid: Face of the Enemy, Annals of Rome, Anvil of Dawn, Apache Strike, Apollo 18: Mission to the Moon, Arac, Arachnophobia, Arcade Pool, Arcade Volleyball, Archer Maclean's Pool, Archimedean Dynasty, Archipelagos, Archon Ultra, Arctic Moves, Arctic Fox, Are We There Yet?, Are You Afraid of the Dark? The Tale of Orpheo's Curse, Ark of Time, Armada 2525, Armor Alley, Armored Fist, Armored Fist 2, Armored Moon: The Next Eden, Armour-Geddon, Army Moves, Arnhem, Arnie 2, Arya Vaiv, Ascendancy, Ashes of Empire, Asmodeus: Tajemný kraj Ruthaniolu, Asterix & Obelix, Asterix and the Magic Carpet, AstroFire, At the Carnival, Atomino, Atomix, Attack of the Mutant Penguins, Austerlitz, Avalon Hill's Advanced Civilization, Azrael's Tear, B 1 Nuclear Bomber, B-17 Flying Fortress, B.A.T. II – The Koshan Conspiracy, BC Racers, BSS Jane Seymour, Baal, Back to Baghdad, Back to the Future Part II, Back to the Future Part III, Bad Blood, Bad Street Brawler, Balance of the Planet, Baldies, Ballistix, Bandit Kings of Ancient China, Barbie, Barbie: Super Model, Bargon Attack, Barney Bear, Baron: The Real Estate Simulation, Baseball Fanatic, Batman Forever, Batman Forever: The Arcade Game, Battle Beast, Battle Bugs, Battle Chess II: Chinese Chess, Battle Command, Battle Isle 2200, Battle Master, Battle for Normandy, Battle of Antietam, Battlecruiser 3000AD, Battlehawks 1942, Battles of Destiny, Battles of Napoleon, Battleship Bismarck: Operation Rhine May 1941, Beast, Beat the House, Bedlam, Beethoven: The Ultimate Canine Caper, Berserker Raids, Beverly Hills Cop, Beyond the Black Hole, Beyond the Tesseract, Bible Builder, Big Bang, Big Red Racing, Bill & Ted's Excellent Adventure, Bill Elliott's NASCAR Challenge, Birds of Prey, Birthright: The Gorgon's Alliance, Black Gold, BlackJack Academy, Blackthorne, Blade Warrior, Blitzkrieg at the Ardennes, Blood & Magic, Blood Bowl, Blood Money, Bloodie, Bloodstone: An Epic Dwarven Tale, Blue Angels: Formation Flight Simulation, Blue Force, Blue Ice, Blue Max: Aces of the Great War, Bo Jackson Baseball, Bobby Fischer Teaches Chess, Bodyworks Voyager: Missions in Anatomy, Bolo, Bomberman, Bombuzal, Boovie, Bot Soccer, Brain Dead 13, Bram Stoker's Dracula, Brandish, Breach, Breach 2, Breach 3, BreakThru!, Breakers, Brett Hull Hockey '95, Brian Clough's Football Fortunes, Brian Lara Cricket, Brix, Bruce Lee, Bruce Lee Lives, Brutal Sports Football, Bubble Dizzy, Bud Tucker in Double Trouble, Bug Adventure, Bumpy, Bureau 13, Burnout: Championship Drag Racing, Burntime, Buster Bros., C-Dogs, C.E.O., Cabal, Cadaver, Cadillacs and Dinosaurs: The Second Cataclysm, Caesar, Caesar II, Call to Arms, Callahan's Crosstime Saloon, Campaign, Campaign II, Campaign Promises, Captain Bible in Dome of Darkness, Captain Dynamo, Car and Driver, Carlos Sainz: World Rally Championship, Carrier Strike, Carriers at War, Carriers at War II, Cartels & Cutthroats, Casino Tournament of Champions, Castle Adventure, Castle of Dr. Brain, Castles II: Siege and Conquest, Caveman Ughlympics, Celtic Tales: Balor of the Evil Eye, Centerfold Squares, Centurion: Defender of Rome, Challenge of the Ancient Empires!, Champion of the Raj, Championship Baseball, Championship Blackjack, Championship Manager, Championship Manager 93/94, Chaos Control, Chess 7.0, Chess Champion 2175, Chess Player 2150, Chess Simulator, Chess Wars, The Chessmaster 3000, Chewy: Esc from F5, Chill Manor, Chronomaster, Chuckie Egg, Circuit's Edge, Cisco Heat, Clash, Clash of Steel, Clockwiser, Clyde's Adventure, Coaster, Cobra Mission: Panic in Cobra City, Codename: ICEMAN, Colony 28, Color Lines, Colorado, Colossus Chess, Columns, Comanche 3, Combat Air Patrol, Command HQ, Companions of Xanth, Complete Onside Soccer, Computer Baseball, Computer Facts in Five, Computer Stocks & Bonds, Computerized Coloring Books, Conan the Cimmerian, Conflict: Europe, Conflict: Korea – The First Year 1950–51, Conflict: Middle East, Conflict: Middle East Political Simulator, Conquered Kingdoms, Conqueror, Conqueror A.D. 1086, Conquest Earth, Conquests of Camelot: The Search for the Grail, Conquests of the Longbow: The Legend of Robin Hood, Constructor, Contraption Zack, Cool Croc Twins, Cool Spot, Cool World, Cosmic Soldier, Countdown, Countdown to Doom, Counter Action, Cover Girl Strip Poker, Crazy Drake, Crazy Sue, Create with Garfield, Creature Shock, Creepers, Cribbage King / Gin King, Cricket 97, Crime Patrol 2: Drug Wars, Crime Wave, Crime and Punishment, Crisis in the Kremlin, Crossbow, Crosscountry, Cruise for a Corpse, Crusade in Europe, Crush, Crumble and Chomp!, Curse of Enchantia, Cyber Empires, CyberJudas, CyberRace, CyberStrike, Cyberball, Cyberbykes: Shadow Racer VR, Cybergenic Ranger: Secret of the Seventh Planet, Cyberwar, Cyclemania, D-Day: America Invades, D.R.A.G.O.N. Force, D/Generation, Dalek Attack, Dangerous Dave in the Haunted Mansion, Dangerous Streets, Dark Castle, Dark Legions, Dark Seed, DarkSpyre, Darker, Darklight Conflict, Das Boot, Das Stundenglas, Daughter of Serpents, David Wolf: Secret Agent, Dawn Patrol, Dazzeloids, Death Gate, Deathbringer, Deathtrack, Decisive Battles of the American Civil War, Vol. 2, Decisive Battles of the American Civil War, Vol. 3, Deep Space: Operation Copernicus, Defcon 5, Delta V, Demon Stalkers, Demon's Winter, Derby Stallion, Descent to Undermountain, Desert Strike, Design Your Own Railroad, Designasaurus, Destroyer, Detroit, Deus, Deuteros, Die Hard, Die Kathedrale, Dino Dini's Goal, Dino Wars, Disciples of Steel, Discoveries of the Deep, Discovery: In the Steps of Columbus, Discworld, Discworld II: Missing Presumed...!?, Disney's Aladdin, Dive Bomber, Dizzy Down the Rapids, Dizzy: Prince of the Yolkfolk, Dnieper River Line, Dogfight, Dominus, Don't Go Alone, Donald Duck's Playground, Donald's Alphabet Chase, Double Dare, Down in the Dumps, Downhill Challenge, Dracula Unleashed, Drag Race Eliminator, Dragon Knight IV, Dragon Lord, Dragon Slayer: The Legend of Heroes II, Dragon Spirit, Dragon's Lair II: Time Warp, Dragon's Lair III: The Curse of Mordread, DragonStrike, Dragonflight, Dragonworld, Drakkhen, Dračí Historie, Dreadnoughts, Dream Zone, DreamWeb, Drug Wars, Druid: Daemons of the Mind, Dráscula: The Vampire Strikes Back, DuckTales: The Quest for Gold, Dune, Dungeon Hack, Dusk of the Gods, Dōkyūsei, Dōkyūsei 2, E-Motion, E.S.S. Mega, EF2000, ESPN Baseball Tonight, ESPN Extreme Games, ESPN National Hockey Night, Eagle Eye Mysteries, Eamon, Early Learning House, Earthrise, East vs. West: Berlin 1948, Echelon, Edward O. Thorp's Real Blackjack, Eight Ball Deluxe, El Fish, Elf, Elvira II: The Jaws of Cerberus, Elvira: Mistress of the Dark, Elvira: The Arcade Game, Emergency Room, Emmanuelle, Empire, Empire II: The Art of War, Empire of the Over Mind, Encyclopedia of War: Ancient Battles, Epic, Epidemic!, Escape from Hell, Escape from Singe's Castle, Escape from the Planet of the Robot Monsters, Eternam, European Championship 1992, European Superleague, Evidence: The Last Report, Exodus: Journey to the Promised Land, Exploration, Extase, Extractors, Extreme Assault, Extreme PaintBrawl, Eye of Horus, F-117A Nighthawk Stealth Fighter 2, F-15 Strike Eagle II, F-19 Stealth Fighter, F-22 Lightning II, F-29 Retaliator, FIFA 97, FIFA Soccer 96, Fable, Face Off!, Faces...tris III, Fade to Black, Faery Tale Adventure II: Halls of the Dead, Falcon, Fantastic Dizzy, Fantasy Empires, Fascination, Fast Break, Fast Food, Ferrari Formula One, Feud, Fiendish Freddy's Big Top o' Fun, Fight 'N' Jokes, Fighter Duel, Fighter Wing, Final Assault, Fire & Forget II, Fire Brigade: The Battle for Kiev 1943, Fire Hawk: Thexder - The Second Contact, Fire King, Fire Power, Fire and Ice, Firestorm: Thunderhawk 2, Fireteam 2200, Firezone, First Expedition, First Over Germany, First Samurai, Flame Dragon Plus: Marks of Wind, Flames of Freedom, Flash Traffic: City of Angels, Fleet Defender, Flight Assignment: A.T.P., Flight of the Amazon Queen, Flight of the Intruder, FlipOut!, FlixMix, Floor 13, Flying Corps, Flying Shark, Fooblitzky, Football Glory, Football Manager, Football Manager 2, Formula One Grand Prix, Fragile Allegiance, Frank Thomas Big Hurt Baseball, Franko: The Crazy Revenge, Freakin' Funky Fuzzballs, Freddy Pharkas: Frontier Pharmacist, Freddy's Rescue Roundup, Free D.C!, Frightmare, Front Lines, Front Page Sports: Baseball, Frontier: First Encounters, Fun House, Fun School, Fury of the Furries, Future Wars, GNU Chess, Galactic Empire, Galactic Warrior Rats, Galaxy, Galleons of Glory: The Secret Voyage of Magellan, Gambys, Gary Grigsby's Pacific War, Gateway, Gateway II: Homeworld, Gateworld, Gato, Gazza II, Geisha, Gemfire, Gender Wars, Genewars, Genghis Khan, Genghis Khan II: Clan of the Gray Wolf, Gertrude's Secrets, Gettysburg: The Turning Point, Ghostbusters II, Global Conquest, Global Domination, Global Effect, Gnome Ranger, Gods, Gold of the Americas: The Conquest of the New World, Golden Basket, Golden Oldies: Volume 1   Computer Software Classics, Golf's Best: St. Andrews   The Home of Golf, Gone Fishin', Goody, Graham Gooch World Class Cricket, Grand Fleet, Grand Monster Slam, Grand Prix Unlimited, Grand Slam Bridge, Grand Slam Bridge II, Grand Theft Auto, Grandmaster Chess, Gravity Force, Guilty, Gulf Strike, Gunboat, Gunmetal, Guy Spy and the Crystals of Armageddon, H.U.R.L., Halls of Montezuma: A Battle History of the U.S. Marine Corps, Hammer of the Gods, Hamurabi, Hannibal, Hanse: Die Expedition, Hard Nova, HardBall 5, HardBall II, HardBall III, HardBall IV, Hardline, Hare Raising Havoc, Harlem Globetrotters, Harley-Davidson: The Road to Sturgis, Harpoon, Harpoon II, Harrier Jump Jet, Harvester, Headline Harry and the Great Paper Race, Heart of China, Heartlight, Heaven & Earth, Heavy Barrel, Heavy Metal, Heimdall, Heimdall 2, Hell: A Cyberpunk Thriller, Heroes of Might and Magic II: The Price of Loyalty, Heroes of the 357th, Hexuma, Hi-Octane, Hidden Agenda, High Seas Trader, Highway Hunter, Highway Patrol 2, Hillsfar, Hired Guns, History Line: 1914–1918, Hollywood Mogul, Hollywood Squares, Home Alone, Homey D. Clown, Hong Kong Mahjong Pro, Hook, Horké léto, Horror Zombies from the Crypt, HotShot, Hoyle's Official Book of Games, Hugo II: Whodunit?, Hugo III: Jungle of Doom!, Hutsell Computer War Games, Hyper Dyne Side Arms, Hyperspeed, ICON: Quest for the Ring, If It Moves, Shoot It!, Ignition, Igor: Objective Uikokahonia, Ikari III: The Rescue, Imperium, In Search of Dr. Riptide, In Search of the Most Amazing Thing, Inca, Inca II: Wiracocha, Incidente em Varginha, Incunabula, Indiana Jones and the Last Crusade: The Graphic Adventure, Indiana Jones and the Temple of Doom, Indiana Jones in Revenge of the Ancients, Indoor Sports, IndyCar Racing II, Inferno, Infestation, Infiltrator, Infiltrator II, Ingrid's Back, Inindo: Way of the Ninja, Inner Worlds, Innocent Until Caught, Inside Trader: The Authentic Stock Trading Game, Inspector Gadget: Mission 1 – Global Terror!, International Karate, International Rugby League, International Soccer Challenge, International Tennis Open, Interphase, Into the Eagle's Nest, Into the Void, Iron Man and X O Manowar in Heavy Metal, Isaac Asimov's Science Adventure, Ishido: The Way of Stones, Island Peril, It Came from the Desert, Italy 1990, J.R.R. Tolkien's Riders of Rohan, J.B. Harold Murder Club, J.R.R. Tolkien's The Lord of the Rings, Vol. I, J.R.R. Tolkien's The Lord of the Rings, Vol. II: The Two Towers, Jabbertalky, Jack Nicklaus Golf & Course Design: Signature Edition, Jack Nicklaus' Unlimited Golf & Course Design, Jack Orlando, Jackal, James Clavell's Shōgun, James Pond 2, Jammit, Jane's ATF: Advanced Tactical Fighters, Jet, JetFighter: The Adventure, Jetfighter, Jetfighter III, Jetfighter: Full Burn, Jetstrike, Jewels of Darkness, Jim Power: The Lost Dimension in 3-D, Jimmy White's 'Whirlwind' Snooker, Joan of Arc: Siege & the Sword, Joe & Mac, Joe Montana Football, Johnny Bazookatone, Jones in the Fast Lane, Jonny Quest: Curse of the Mayan Warriors, Joshua & the Battle of Jericho, Judge Dredd, Jump 'n Bump, JumpStart Kindergarten, Jurassic Park, KGB, KZ Manager, Kajko i Kokosz, Kampfgruppe, Kasparov's Gambit, Katharsis, Keef the Thief, Kickoff '97, Kids on Keys, Kids on Site, Kiko World Football, Killerball, Kingdom II: Shadoan, Kingdom O' Magic, Kingdoms of England II: Vikings, Fields of Conquest, Kingmaker, Kings of the Beach, Klondike Moon, Knight Force, Knight Games, Knight Orc, Knights of Legend, Knights of Xentar, Knights of the Desert, Knights of the Sky, Krusty's Fun House, Krypton Egg, Kult: The Temple of Flying Saucers, Kwik Snax, L.A. Blaster, L.A. Law: The Computer Game, LHX Attack Chopper, La Abadía del Crimen, Lakers versus Celtics and the NBA Playoffs, Lamborghini American Challenge, Lancelot, Laser Squad, Last Action Hero, Last Half of Darkness, Last Ninja 2, Last Rites, Le Fétiche Maya, League of Pain, Leather Goddesses of Phobos 2, Legacy of the Ancients, Legend, Legend of Djel, Legend of Faerghail, Legend of the Sword, Legends of Valour, Leisure Suit Larry 5: Passionate Patti Does a Little Undercover Work, Leisure Suit Larry 6: Shape Up or Slip Out!, Leisure Suit Larry III: Passionate Patti in Pursuit of the Pulsating Pectorals, Lemmings 2: The Tribes, Lemonade Stand, Les Manley in: Lost in L.A., Les Manley in: Search for the King, Lethal Weapon, Lexi Cross, Liberty or Death, Licence to Kill, Life & Death, Life & Death II: The Brain, Lighthouse: The Dark Being, Lightning Warrior Raidy, Lightning Warrior Raidy II: Temple of Desire, Lightspeed, Links 386 Pro, Links LS 1997, Linus Spacehead's Cosmic Crusade, Lion, Liquid War, Liverpool, Livingstone II, Llamatron, Loadstar: The Legend of Tully Bodine, Locus, Lode Runner: The Legend Returns, Lombard RAC Rally, Loopz, Lord of the Rings: Game One, Lords of Midnight: The Citadel, Lords of Time, Lords of the Realm II, Lost Dutchman Mine, Lost Eden, Lost Patrol, Lost Secret of the Rainforest, Lost in Time, Lotus, Lotus III: The Ultimate Challenge, Lurid Land, Léto s Oskarem, M.C. Kids, M1 Tank Platoon, MTV: Club Dead, Maabus, MacArthur's War: Battles for Korea, Macadam Bumper, Mach 3, Mad Dog II: The Lost Gold, Mad TV, MadSpace, Madden NFL '96, Magic Boy, Magic Johnson's Fast Break, Magic Pockets, Magicland Dizzy, Make Your Own Murder Party, Malice, Malta Storm, Man Enough, Man of War, Manchester United Europe, Manhunter 2: San Francisco, Manic Karts, Mario Andretti's Racing Challenge, Mario Is Missing!, Mario's Early Years!, Mario's Game Gallery, Mario's Time Machine, Mass Destruction, Masterblazer, Math Blaster Episode I: In Search of Spot, Maupiti Island, Mavlin: Vesmírný únik, Mech Brigade, MechWarrior 2: Ghost Bear's Legacy, MechWarrior 2: Mercenaries, Medieval Lords: Soldier Kings of Europe, Medieval Warriors, Mega Lo Mania, MegaTraveller 1: The Zhodani Conspiracy, MegaTraveller 2: Quest for the Ancients, Megafortress, Menace, Menzoberranzan, Merchant Prince, Metal & Lace: The Battle of the Robo Babes, Metal Masters, Metal Mutant, MetalTech: Battledrome, MiG-29 Fulcrum, MiG-29M Super Fulcrum, Michael Jordan in Flight, Mickey's 123: The Big Surprise Party, Mickey's Space Adventure, Micro Machines, Micro Machines 2: Turbo Tournament, MicroLeague Baseball: The Manager's Challenge, MicroLeague Football: The Coach's Challenge, MicroLeague Wrestling, MicroProse Golf, Microcosm, Microsoft Flight Simulator 3, Microsoft Flight Simulator 4, Microsoft Flight Simulator 5, Microsoft Space Simulator, Midnight Rescue!, Midway Campaign, Midway: The Battle that Doomed Japan, Mike Ditka Ultimate Football, Military Madness, Millennia: Altered Destinies, Millionaire: The Stock Market Simulation, Mindfighter, Mines of Titan, Mini Putt, Mirage, Mise Quadam, Mission Critical, Mission: Impossible, Mixed Up Fairy Tales, Modem Wars, Monkey Island 2: LeChuck's Revenge, Moonbase, Moonstone: A Hard Day's Knight, Mortal Coil: Adrenalin Intelligence, Motor Mash, Multiplayer BattleTech: EGA, Mundial de Fútbol, Muppet Adventure: Chaos at the Carnival, Murder!, Murders in Space, Murders in Venice, Museum Madness, Mutation of J.B., Muzzle Velocity, Mysterious Song, Mystery House, Mystery at the Museums, Mystery of the Mummy, Méwilo, NASCAR Racing, NASCAR Racing 2, NBA Live 96, NCAA Basketball: Road to the Final Four, NCAA Basketball: Road to the Final Four 2, NFL Challenge, NFL Pro League Football, NFL Quarterback Club 97, NHL '94, NHL 95, NHL 96, NHL 97, NIRA Intense Import Drag Racing, Napoleon vs. The Evil Monarchies: The Battle of Austerlitz, Navy Strike, Nemesis: The Wizardry Adventure, NeoHunter, Nerves of Steel, NetWars, Netherworld, Network Q RAC Rally Championship, Netzone, Never Mind, Nick Faldo's Championship Golf, Nicky 2, Nicky Boom, Night Shift, Night Trap, Nine Princes in Amber, Ninja, Ninja Rabbits, Nippon Safes Inc., No Greater Glory: The American Civil War, Nobunaga's Ambition II, Noctis, Noctropolis, Nomad, Northern Fleet, Nova 9: The Return of Gir Draxon, Novastorm, Nuclear War, Obitus, Objection!, Obliterator, Ocean Ranger, Ocean Trader, Ogre, Oh No! More Lemmings, Oil Barons, Oil's Well, Old Time Baseball, Olympic Soccer, Omar Sharif on Bridge, Omni Play Basketball, Omni Play Horse Racing, The Omnicron Conspiracy, On the Ball, Onslaught, Oo-Topos, Operation Crusader, Operation Europe: Path to Victory, Operation Stealth, Orion Burger, OsWALD, Oscar, OutNumbered!, OverKill, Overdrive, Overlord, Oxyd, P 47: The Phantom Fighter, P.T.O. II, PC Fútbol 5, PGA Tour Golf, PGA Tour Golf 486, PHM Pegasus, PT 109, Pac In Time, Pacific Islands, Pacific Strike, Paladin, Paladin II, Panza Kick Boxing, Panzer Battles, Panzer General, Paragliding Simulation, Paranoia, Patriot, Patton Strikes Back, Patton Versus Rommel, Paul Whitehead Teaches Chess, Pepper's Adventures in Time, Perestroika, Perfect Assassin, Perry Mason: The Case of the Mandarin Murder, Pete Sampras Tennis '97, Phantasie III, Pharaoh's Revenge, Pick 'n Pile, Pickle Wars, Pinball Illusions, Pirates of the Barbary Coast, Pirates! Gold, Pizza Tycoon, Plan 9 from Outer Space, Planet of Lust, Planet's Edge, PlayMaker Football, Polanie, Pole Position, Pole Position II, Power Drift, Power Drive, Powerdrome, Powermonger, Predator 2, Premier Manager, Premier Manager 2, Premier Manager 3, President Elect: 1988 Edition, Presumed Guilty!, Primal Rage, Prince of Persia 2: The Shadow and the Flame, Princess Maker 2, Prisoner 2, Pro Manager, Pro Tennis Tour 2, Profezia, Project Space Station, Project X, Prokletí Eridenu, Promille, Prophecy of the Shadow, Prophecy: The Fall of Trinadon, Protostar: War on the Frontier, Psychic Detective, Psycho Pinball, Pure Stat Baseball, Purple Saturn Day, Pursue the Pennant, Push Over, Putt-Putt Goes to the Moon, Putt-Putt Joins the Parade, Putt-Putt and Pep's Balloon-O-Rama, Puzzle Bobble 2, Qix, Quadrax, Quadrel, Quarky & Quaysoo's Turbo Science, Quarterback Attack with Mike Ditka, Queen: The Eye, Questprobe featuring Spider-Man, Questprobe featuring The Hulk, Questprobe featuring the Human Torch and the Thing, Questron II, Quiver, Race Drivin', Rack 'Em, Radio Baseball, Ragnarok, Raiden, Rally Championships, Ralph Bosson's High Seas, Rama, Rambo III, Ramonovo Kouzlo, Re-Loaded, Reach for the Skies, Reach for the Stars, Reader Rabbit 2, Reader Rabbit 3, Reader Rabbit's Ready for Letters, Realms, Rebel Charge at Chickamauga, Red Lightning, Red Moon, Red Storm Rising, Rendezvous with Rama, Renegade, Renegade II: Return to Jacob's Star, Renegade Legion: Interceptor, Renegade: The Battle for Jacob's Star, Rescue: The Embassy Mission, Resolution 101, Retribution, Return of the Phantom, Reunion, Revenge of the Mutant Camels, Revolt of Don's Knights, Revolution '76, Richard Scarry's Busytown, Rings of Medusa, Ringworld: Revenge of the Patriarch, Ripley's Believe It or Not!: The Riddle of Master Lu, Ripper, Rise of the Dragon, Risk, Risky Woods, Road Runner, Roadwar 2000, Roadwar Europa, Robbo, Robot Rascals, Robotfindskitten, Rock 'n' Roll, Rock'n Wrestle, Rockford, Rocks'n'Diamonds, Roketz, Roller Coaster Rumbler, Rollerblade Racer, Rollin, Romance of the Three Kingdoms, Romance of the Three Kingdoms II, Romance of the Three Kingdoms III: Dragon of Destiny, Rome: Pathway to Power, Rommel: Battles for North Africa, Rorke's Drift, Rugby World Cup '95, Rules of Engagement, Run for the Money, Rush'n Attack, Rusty, Rytíři Grálu, S.D.I., S.T.U.N. Runner, SEAL Team, SODA Off-Road Racing, SWIV 3D, Saboteur II: Avenging Angel, Sabre Team, Sands of Fire, Sandstorm, Sandwarriors, Sango Fighter, Sangokushi V, Santa Fe Mysteries: Sacred Ground, Santa Fe Mysteries: The Elk Moon Murder, Santa Paravia en Fiumaccio, Sapiens, Sargon 4, Sargon III, Sargon V: World Class Chess, Savage, Savage Warriors, Scapeghost, Scavengers of the Mutant World, Scorched Planet, Scorcher, ScubaVenture: The Search for Pirate's Treasure, Sea Dragon, Sea Legends, Sea Rogue, Search for the Titanic, Season of the Sakura, Second Front: Germany Turns East, Secret Weapons of the Luftwaffe, Seek and Destroy, Sensible Golf, Sentient, Sentinel Worlds I: Future Magic, Sex Olympics, Sex Vixens from Space, Seymour Goes to Hollywood, Shadow Knights, Shadow Sorcerer, Shadowlands, Shadows of Cairn, Shanghai II: Dragon's Eye, Shannara, Shard of Spring, Shariki, Shellshock, Sherlock Holmes: Consulting Detective, Sherlock Holmes: Consulting Detective Vol. II, Sherlock Holmes: Consulting Detective Vol. III, Shiloh: Grant's Trial in the West, Shkarchi tank, Shuttle, Sid & Al's Incredible Toons, Siege, Sierra's 3-D Helicopter Simulator, Sign of the Sun, Silent Hunter, Silicon Dreams, Silverball, Silverload, SimAnt, SimEarth, SimFarm, SimIsle: Missions in the Rainforest, SimLife, Simulman, Sinbad and the Throne of the Falcon, Sink or Swim, Sito Pons 500cc Grand Prix, Skaut Kwatermaster, Ski or Die, Skull & Crossbones, Sky Runner, SkyChase, Skyfox II: The Cygnus Conflict, Slater & Charlie Go Camping, Sleepwalker, Sleuth, Slordax: The Unknown Enemy, Snood, Snooper Troops, Soccer Kid, Solar Winds, Soldier Boyz, Solid Ice, Solidarność, Solitaire Royale, Sons of Liberty, Sorcerer Lord, Sorcerian, Sołtys, Space Dude, Space Jam, Space Pirates, SpaceKids, Spaceward Ho!, Special Forces, Spectre, Speed Haste, Speed Racer in The Challenge of Racer X, Speedball, Spellbound!, Spellcraft: Aspects of Valor, Spirit of Adventure, Spot: The Video Game, Spy Snatcher, Spy vs. Spy III: Arctic Antics, Squire: The Financial Planning Simulation, Star Command, Star Crusader, Star Dust, Star Fighter, Star Fleet, Star Fleet I: The War Begins, Star Fleet II: Krellan Commander, Star General, Star Goose, Star Legions, Star Quest 1 in the 27th century, Star Rangers, Star Rank Boxing II, Star Reach, Star Saga, Star Saga One: Beyond the Boundary, Star Saga: Two - The Clathran Menace, Star Trek Pinball, Star Trek V: The Final Frontier, Star Trek: First Contact, Star Trek: The Kobayashi Alternative, Star Trek: The Next Generation – A Final Unity, Star Trek: The Promethean Prophecy, Star Trek: The Rebel Universe, Star Wars, Star Wars Chess, Starglider 2, Starlord, Starquake, Steel Thunder, Steg, Stellar Crusade, Storm Across Europe, Storm Master, Stormlord, Stormovik: SU-25 Soviet Attack Fighter, Stratego, Street Fighter, Street Racer, Street Rod, Street Rod 2, Street Sports Baseball, Street Sports Soccer, Strike Fleet, Strike Force Harrier, Striker, Striker '96, Stronghold, Stunt Driver, Stunt Island, Stíny noci, Sub Battle Simulator, Subtrade, Supaplex, Super Cars II, Super Cauldron, Super Fighter, Super Huey UH-IX, Super Stardust, SuperKarts, Superbike Challenge, Superhero League of Hoboken, Superman: The Man of Steel, Superstar Ice Hockey, Supremacy: Your Will Be Done, Suzuki's RM 250 Motocross, Swigridova kletba, Swing, Sword of Aragon, Sword of Honour, Synnergist, T MEK, TFX, TRACON, TRAZ, TV Sports: Basketball, TV Sports: Football, Tactical Manager, Tajemnica Statuetki, Tajemství Oslího ostrova, Tangled Tales: The Misadventures of a Wizard's Apprentice, Tank Commander, Targhan, Task Force 1942, Tau Ceti, Team Suzuki, Team Yankee, Teenage Mutant Ninja Turtles: Manhattan Missions, Tegel's Mercenaries, Tennis Cup, Terminator 2: Judgment Day, TerraFire, Thayer's Quest, The 11th Hour, The Adventures of Maddog Williams in the Dungeons of Duridian, The Adventures of Robin Hood, The Aethra Chronicles, The Amazing Spider-Man, The Amazon Trail, The Ancient Art of War in the Skies, The Atlas, The Backyard, The Beverly Hillbillies, The Big Red Adventure, The Blues Brothers: Jukebox Adventure, The Brainies, The Cardinal of the Kremlin, The Case of the Cautious Condor, The Chaos Engine, The City of Lost Children, The Civil War, The Colonel's Bequest, The Colony, The Computer Edition of Risk: The World Conquest Game, The Computer Edition of Scrabble, The Cottage, The Cycles: International Grand Prix Racing, The Daedalus Encounter, The Dagger of Amon Ra, The Dam Busters, The Dame Was Loaded, The Dark Half, The Dark Heart of Uukrul, The Dig, The Discoverers, The Eye of Typhoon, The Faery Tale Adventure, The Final Battle, The Fleet Street Phantom, The Fool's Errand, The Ford Simulator, The Forgotten Realms Archives, The Fortress of Dr. Radiaki, The Games '92: España, The Games: Winter Challenge, The Gene Machine, The Global Dilemma: Guns or Butter, The Godfather, The Gold of the Aztecs, The Grandest Fleet, The Great Escape, The Horde, The Hound of Shadow, The Humans, The Incredible Machine 2, The Keys to Maramon, The King of Chicago, The Kristal, The Labyrinth of Time, The Last Bounty Hunter, The Last Eichhof, The Last Ninja, The Lawnmower Man, The Legacy: Realm of Terror, The Legend of Kyrandia: Malcolm's Revenge, The Lion King, The Lost Treasures of Infocom, The Magic Candle II: The Four and Forty, The Magic Candle III, The Magnetic Scrolls Collection, The Orion Conspiracy, The Palace of Deceit, The Perfect General, The Prophecy, The Punisher, The Quest, The Quivering, The Railroad Works, The Raven Project, The Red Crystal: The Seven Secrets of Life, The Return of Medusa, The Sacred Armour of Antiriad, The Scoop, The Secret Island of Dr. Quandary, The Sentinel, The Seven Spirits of Ra, The Shadow of Yserbius, The Simpsons, The Simpsons: Bart's House of Weirdness, The Spy Who Loved Me, The Spy's Adventures in Europe, The Spy's Adventures in North America, The Stalingrad Campaign, The Summoning, The Terminator, The Third Courier, The Three Musketeers, The Three Stooges, The Town with No Name, The Train: Escape to Normandy, The Treehouse, The Universal Military Simulator, The Untouchables, The War College: Universal Military Simulator 3, The Warp Factor, The Wizard of Oz, Their Finest Hour: The Battle of Britain, Theme Park Mystery, Three Sisters' Story, Thud Ridge: American Aces in 'Nam, Thunderchopper, Thunderhawk, Thunderstrike, Tie Break, Tiger Road, Tigers in the Snow, Tigers on the Prowl, Tigers on the Prowl 2, Tiles of the Dragon, Time Bandit, Time Gate: Knight's Chase, Time Paradox, Time Riders in American History, Time and Magik, Timequest, Tintin on the Moon, Tiny Toon Adventures: Buster and the Beanstalk, Titan, Tomahawk, Tongue of the Fatman, Tony La Russa Baseball, Tony La Russa Baseball 3: 1996 Edition, Tony La Russa's Ultimate Baseball, Toobin', Top Gun: Danger Zone, Top Gun: Fire at Will, Total Carnage, Total Extreme Wrestling, Touché: The Adventures of the Fifth Musketeer, Tournament Golf, Tower of Souls, Towers: Lord Baniff's Deceit, Toxic Bunny, Toyota Celica GT Rally, Traders, Traffic Department 2192, Trans World, Transarctica, Transylvania, Trantor: The Last Stormtrooper, Trash It, Treasure Cove!, Treasure Galaxy!, Treasure Island, Treasure MathStorm!, Trek73, Triple Play 97, Troddlers, Trog, Troika, Trojan, Trolls, Trump Castle, Trump Castle II, Tuneland, Tunnels & Trolls: Crusaders of Khazan, Tunnels of Armageddon, Turrican II: The Final Fight, Twilight's Ransom, Twilight 2000, Tycoon: The Commodity Market Simulation, Typhoon of Steel, U.S. Navy Fighters, UEFA Euro 96 England, UMS II: Nations at War, Ugh!, Ultimate Domain, Ultimate NFL Coaches Club Football, Ultimate Pinball Quest, Ultimate Soccer Manager, Ultrabots, Uncharted Waters, Under Fire!, Under the Ice, Universe, Universe 3, Unlimited Warriors, Unnatural Selection, Unnecessary Roughness '95, Urban Runner, Uridium, Utopia: The Creation of a Nation, V for Victory: D-Day Utah Beach, V for Victory: Gold Juno Sword, V for Victory: Market Garden, V for Victory: Velikiye Luki, VGA Planets, Variable Geo, Vaxine, Ve stínu havrana, Vegas Jackpot, Veil of Darkness, Vengeance of Excalibur, Vette!, Video Trek 88, Vinyl Goddess from Mars, Virtua Chess, Virtual Karts, Virtual Pool, Virtual Snooker, Virtuoso, Visions of Aftermath: The Boomtown, Vixen, Viz: The Game, Volfied, Voyager, Voyeur, Voyeur II, Vroom, Vulcan: The Tunisian Campaign, WWF European Rampage Tour, WWF In Your House, WWF WrestleMania, WWF WrestleMania: The Arcade Game, WWII GI, Wall Street Raider, Wall Street Wizard, Wall$treet, Walls of Rome, War Diary, War Inc., War in the Gulf, War of the Lance, Wargame Construction Set, Warlords, Warlords II, Waterloo, Wayne Gretzky Hockey, Wayne Gretzky Hockey 2, Wayne Gretzky Hockey 3, Weird Dreams, Welcome to Pia Carrot!!, Welcome to the Future, Werewolf vs. Comanche, Western Front: The Liberation of Europe 1944–1945, Wetlands, Wheel of Fortune, When Two Worlds War, Where Time Stood Still, Where in America's Past Is Carmen Sandiego?, Where in Space Is Carmen Sandiego?, White Death, Whizz, Who Shot Johnny Rock?, Wicked, Widget Workshop, Wiggins in Storyland, Wild Wheels, Wilderness: A Survival Adventure, Wing Nuts: Battle in the Sky, Wings, Wings of Glory, Winnie the Pooh in the Hundred Acre Wood, Winter Olympics, Wizard Warz, Wizball, Wizkid: The Story of Wizball II, Wolf, Wolfpack, Wonderland, Wooden Ships and Iron Men, Word Attack!, Wordtris, World Championship Boxing Manager, World Championship Soccer, World Cup Golf: Hyatt Dorado Beach, World Cup Soccer: Italia '90, World Cup USA '94, World Empire, World Hockey 95, World Rally Fever, World Tour Golf, World at War: Stalingrad, Worlds at War, Worlds of Legend: Son of the Empire, Wrath of the Demon, X It, X-Men II: The Fall of the Mutants, X-Men: Madness in Murderworld, X-Men: The Ravages of Apocalypse, XCar: Experimental Racing, XF5700 Mantis Experimental Fighter, XS, Xatax, Xenocide, Xenomorph, Xenon, Xenophage: Alien Bloodsport, Ys I: Ancient Ys Vanished, Z, Zak McKracken and the Alien Mindbenders, Zany Golf, Zarch, Zeliard, Zeppelin, Zombi, Zool 2, Zoom!, Zoop, Zork Anthology, Zurk's Learning Safari, İstanbul Efsaneleri: Lale Savaşçıları.
- Folded into an existing answer as an alias (5): Elite Plus -> Elite, Railroad Tycoon Deluxe -> Railroad Tycoon, Syndicate: American Revolt -> Syndicate, Where in the U.S.A. Is Carmen Sandiego? Deluxe -> Where in the World Is Carmen Sandiego?, Where in the World Is Carmen Sandiego? Deluxe -> Where in the World Is Carmen Sandiego?.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dos-game.md: 18.
- Left for you in the Inbox: 10 (9 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
