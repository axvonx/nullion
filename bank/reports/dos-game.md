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
