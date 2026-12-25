# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: video game, game developer, game publisher, game studio.

## game-company

1417 candidates; 1334 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Success ⚠ counts said npe | 0 | 22 | 125 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Imagic ⚠ counts said npe | 0 | 16 | 190 | 0.79 | heisenbug | judge (override) | heisenbug | — |
| Key ⚠ counts said npe | 0 | 7 | 151 | 0.69 | heisenbug | judge (override) | heisenbug | — |
| Âge ⚠ counts said npe | 0 | 20 | 17 | 0.64 | heisenbug | judge (override) | heisenbug | — |
| Atari | 0 | 6 | 69 | 0.62 | npe | counts | off-by-one | — |
| Origin Systems ⚠ counts said npe | 0 | 5 | 49 | 0.57 | race | judge (override) | race | — |
| Scopely ⚠ counts said npe | 0 | 8 | 24 | 0.57 | race | judge (override) | race | — |
| Varie ⚠ counts said leak | 0 | 3 | 73 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| Ensemble Studios | 0 | 9 | 13 | 0.54 | leak | counts | race | — |
| Pandemic Studios | 0 | 17 | 4 | 0.53 | leak | counts | race | — |
| Acquire | 0 | 5 | 25 | 0.52 | leak | counts | race | — |
| US Games | 0 | 9 | 7 | 0.49 | heisenbug | judge | heisenbug | — |
| Frontier Developments | 0 | 4 | 18 | 0.47 | leak | counts | race | — |
| Nintendo ⚠ counts said leak | 1 | 3 | 10 | 0.39 | off-by-one | judge (override) | off-by-one | — |
| Centuri | 0 | 5 | 4 | 0.38 | heisenbug | judge | heisenbug | — |
| Imagineer ⚠ counts said leak | 0 | 2 | 14 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| Compile | 0 | 2 | 12 | 0.36 | leak | counts | race | — |
| Microsoft | 0 | 3 | 7 | 0.36 | off-by-one | judge | off-by-one | — |
| Access Games | 0 | 3 | 7 | 0.36 | heisenbug | judge | heisenbug | — |
| Future Games | 0 | 2 | 6 | 0.31 | heisenbug | judge | heisenbug | — |
| Criterion Games | 0 | 2 | 6 | 0.31 | race | judge | race | — |
| Eighting | 0 | 1 | 12 | 0.31 | race | counts | heisenbug | — |
| Paradox Interactive | 0 | 3 | 3 | 0.31 | race | judge | race | — |
| Square Enix ⚠ counts said race | 0 | 1 | 11 | 0.30 | npe | judge (override) | npe | — |
| Creatures Inc. | 0 | 2 | 5 | 0.30 | heisenbug | judge | heisenbug | — |
| King | 0 | 2 | 4 | 0.29 | leak | judge | leak | — |
| Ubisoft | 0 | 2 | 3 | 0.27 | npe | judge | npe | — |
| Interplay Entertainment | 0 | 2 | 3 | 0.27 | leak | judge | leak | — |
| Rare | 0 | 0 | 23 | 0.26 | race | counts | leak | — |
| Atari Games | 0 | 0 | 22 | 0.26 | race | counts | leak | — |
| Ultimate Play the Game | 0 | 0 | 20 | 0.25 | bitflip | pin | heisenbug | — |
| Gathering of Developers | 0 | 0 | 20 | 0.25 | race | counts | heisenbug | — |
| Software Projects | 0 | 3 | 1 | 0.25 | heisenbug | judge | heisenbug | — |
| Ancient | 0 | 1 | 4 | 0.23 | heisenbug | judge | heisenbug | — |
| Remedy Entertainment | 0 | 4 | 0 | 0.22 | race | judge | race | — |
| The Initiative | 0 | 0 | 12 | 0.21 | heisenbug | counts | heisenbug | — |
| Electronic Arts | 0 | 1 | 2 | 0.19 | npe | judge | npe | — |
| MileStone Inc. | 0 | 0 | 8 | 0.18 | race | judge | race | — |
| S-Game | 0 | 0 | 7 | 0.17 | heisenbug | judge | heisenbug | — |
| Treasure | 0 | 1 | 1 | 0.15 | race | judge | race | — |
| Game Arts | 0 | 2 | 0 | 0.15 | race | judge | race | — |
| Apogee Software | 0 | 2 | 0 | 0.15 | race | judge | race | — |
| Intelligent Systems | 0 | 0 | 5 | 0.15 | race | judge | race | — |
| Taito | 0 | 0 | 4 | 0.13 | leak | judge | leak | — |
| WARP | 0 | 0 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| Blizzard Entertainment | 0 | 0 | 3 | 0.11 | npe | judge | npe | — |
| Gravity | 0 | 0 | 3 | 0.11 | race | judge | race | — |
| Naughty Dog | 0 | 1 | 0 | 0.10 | leak | judge | leak | — |
| 11 Bit Studios | 0 | 1 | 0 | 0.10 | race | judge | race | — |
| Exidy | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Looking Glass Studios | 0 | 1 | 0 | 0.10 | race | judge | race | — |
| Voodoo | 0 | 1 | 0 | 0.10 | race | judge | race | — |
| Universal Interactive | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| CDC Games | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Ubisoft Montreal | 0 | 1 | 0 | 0.10 | race | judge | race | — |
| Frictional Games | 0 | 1 | 0 | 0.10 | race | judge | race | — |
| Bits Studios | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Rage Games | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Sega | 0 | 0 | 2 | 0.09 | off-by-one | judge | off-by-one | — |
| 2K | 0 | 0 | 2 | 0.09 | npe | judge | npe | — |
| NetEase | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| Destineer | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Elemental Games | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Engine Software | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Activision | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| Konami | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| Riot Games | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Acclaim Entertainment | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Codemasters | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Obsidian Entertainment | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Level-5 | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Infocom | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Psygnosis | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Elite Systems | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Monolith Productions | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Rocksteady Studios | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| CI Games | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Tencent Games | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| NCsoft | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Cave | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Niantic | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Matrix Games | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Visual Arts | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Addictive Games | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Bilibili | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| ESA | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| The Game Factory | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Mages | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Quality Software | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Massive Entertainment | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Krafton | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Monster Games | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Sony Interactive Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Capcom ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Take-Two Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bandai Namco Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Valve Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| id Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bethesda Softworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bethesda Game Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rockstar Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Mojang Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bungie ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Midway Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| THQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Namco ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sierra Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gameloft ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nexon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Epic Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CD Projekt Red ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FromSoftware ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bandai ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Enix ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Eidos Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Eidos-Montréal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Infinity Ward ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Treyarch ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sledgehammer Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Raven Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockstar North ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockstar San Diego ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockstar Leeds ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockstar Toronto ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockstar Vancouver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockstar London ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockstar New England ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gearbox Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Firaxis Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Irrational Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Visual Concepts ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hangar 13 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cloud Chamber ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bohemia Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Techland ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Larian Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InXile Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Double Fine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Devolver Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Deep Silver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Miniclip ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jagex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ArenaNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Funcom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MiHoYo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Netmarble ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pearl Abyss ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smilegate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pocketpair ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Embark Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sandfall Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Game Science ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kuro Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Perfect World ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Webzen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shift Up ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spike Chunsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Arc System Works ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Atlus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Game Freak ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HAL Laboratory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Irem ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jaleco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SNK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hudson Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Koei Tecmo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kojima Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nippon Ichi Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marvelous ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Idea Factory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Grasshopper Manufacture ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PlatinumGames ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Clover Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tango Gameworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Inti Creates ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kaneko ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Human Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gust ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Natsume Atari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Natsume Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Arika ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cavia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyberdreams ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genius Sonority ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dimps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gaelco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Banpresto ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Culture Brain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tengen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LucasArts ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Broderbund ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MicroProse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Team17 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Telltale Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vivendi Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Accolade ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Access Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Absolute Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Black Isle Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bizarre Creations ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Neversoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Luxoflux ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Budcat Creations ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shaba Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gray Matter Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Legend Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Volition ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cinematronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gremlin Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Core Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Free Radical Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| U.S. Gold ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bug-Byte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Acornsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Incentive Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data Age ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coleco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sir-Tech ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spectrum HoloByte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strategic Simulations ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cryo Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microids ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cavedog Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Capstone Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crystal Dynamics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Avalanche Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beenox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| High Moon Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digital Extremes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digital Eclipse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nightdive Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aspyr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Feral Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nacon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Plaion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Focus Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kalypso Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Majesco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crave Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Daedalic Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Deck13 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dotemu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Raw Fury ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Annapurna Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wadjet Eye Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yacht Club Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chucklefish ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Klei Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Facepunch Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Landfall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coffee Stain Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Starbreeze Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Playground Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Turn 10 Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ninja Theory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MachineGames ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Arkane Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZeniMax Online Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IO Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Traveller's Tales ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Splash Damage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tripwire Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Harebrained Schemes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Big Huge Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Big Ant Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iron Galaxy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NetherRealm Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unknown Worlds Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cryptic Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carbine Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Surreal Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radical Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3D Realms ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 505 Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amanita Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ambrosia Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pangea Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gaijin Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nival ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1C Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Buka Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Armor Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Artix Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NimbleBit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Glu Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Disney Interactive Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Warner Bros. Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fox Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stern Electronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kee Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atarisoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Camerica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Working Designs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Agetec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xseed Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aksys Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Limited Run Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rising Star Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Infogrames ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Crytek ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rovio Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Zynga ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Maxis ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wargaming ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Data East ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nihon Falcom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Epyx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cinemaware ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Virgin Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GT Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cloud Imperium Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PopCap Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Big Fish Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kongregate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Westwood Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Blue Tongue Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heavy Iron Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaos Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paradigm Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plain Vanilla Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Polyarc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rainbow Arts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rainbow Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Riot Forge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ripcord Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tapulous ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vigil Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZootFly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eastasiasoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enlight Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fatshark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FunPlus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grinding Gear Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Moonton ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| R2Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Runic Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shanda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tequila Works ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Turtle Rock Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Virtuos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yodo1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yoozoo Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yostar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 07th Expansion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 10tons ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AliceSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amplitude Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cosmi Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delphine Software International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Don't Nod ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dynamix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eushully ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Finji ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gargoyle Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gottlieb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hooded Horse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Humongous Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Imagine Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Impressions Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Introversion Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Llamasoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loki Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mastertronic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Melbourne House ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mindscape ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New Blood Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New World Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nitroplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NovaLogic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ocean Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Overflow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pathea Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Petroglyph Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Piranha Bytes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Psikyo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rage Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rainbird Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Storm Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Silmarils ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slitherine Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stardock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sunsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Team Shanghai Alice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Technōs Japan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Titus Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toaplan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trilobyte Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Type-Moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vic Tokai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Williams Electronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BioWare ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Supercell ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Insomniac Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Love-de-Lic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mistwalker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quintet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vanillaware ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Santa Monica Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Polyphony Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Media Molecule ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Guerrilla Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sucker Punch Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quantic Dream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lionhead Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ion Storm | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Bullfrog Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bitmap Brothers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Respawn Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Coktel Vision ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ice-Pick Lodge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyan Worlds ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hothead Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oddworld Inhabitants ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Relic Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Silicon Knights ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wemade Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kakao Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sacnoth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nichibutsu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NMK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Team Cherry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quicksilva ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Palace Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Martech ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Starpath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xonox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tradewest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SubLogic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loriciel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gearbox Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TinyBuild ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Colossal Order ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZeniMax Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snowblind Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Haemimont Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playtika ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mattel Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiger Electronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Time Warner Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyan Engineering ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Epoch Co. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Konami Cross Media NY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bergsala ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wisdom Tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Outright Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kemco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Halo Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockstar Lincoln ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockstar Dundee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockstar India ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockstar Vienna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2K Marin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2K Australia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2K Czech ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2K Los Angeles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2K China ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 31st Union ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frog City Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PopTop Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HB Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Global Star Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gotham Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TDK Mediactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TalonSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Venom Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NaturalMotion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nordeus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OMGPop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Page 44 Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peak Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Roll7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Small Giant Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Socialpoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Floodgate Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dhruva Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Underground Development ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Romantic Robot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strategy First ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telarium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thunderful Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Square Enix Collective ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Portkey Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pulltop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iRacing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Candy Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Circoloco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELF Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hipster Whale ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fun4All ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 37Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 704Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ADK Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AGD Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AGEod ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AQ Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASC Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASCII Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Action Button Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AdHoc Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adult Swim Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Adventure International ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Agatsuma Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aggro Crab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aicom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akupara Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alawar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| All in! Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ambrella ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Animoca Brands ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ariolasoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Artoon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Astragon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Audiogenic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Autumn Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Avalon Hill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aventurine SA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BAM! Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beamdog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Blizzard North ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bongfish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brace Yourself Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brash Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CBS Electronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CDV Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRL Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cellius ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CommaVid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Conspiracy Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Curve Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyanide ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CyberStep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| D3 Publisher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DeNA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dambuster Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Bros ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Leisure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dovetail Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DreamCatcher Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dreamhaven ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Drecom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Empire Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Firemonkeys Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fishlabs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FoxNext ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Freeverse Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FuRyu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GameTek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gamecock Media Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GungHo Online Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Headup Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hidden Path Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| High Voltage Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hinterland Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JoWooD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Krisalis Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kylotonn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luminous Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MangaGamer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Maximum Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nicalis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Romero Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCi Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SouthPeak Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WayForward ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zoo Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oculus Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Pokémon Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Céidot Game Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datam Polystar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Innerloop Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lighthouse Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Locomotive Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OGPlanet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paragon 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Suzy Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| THQ San Diego ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| THQ Studio Australia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Treco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tri Synergy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Universomo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Valcon Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vision Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Changyou.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cmune ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Duoyi Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HomDGCat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hoolai Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kongzhong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leyou ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LightSpeed Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mattel163 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NeoBards Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetDragon Websoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shengqu Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spicy Horse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Star Union ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TiMi Studio Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Typhoon Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Valhalla Game Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZQGame ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 20th Century Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The 3DO Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 7th Level ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aackosoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aardvark Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ABC Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Active Gaming Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Adventure Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adventure Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akabeisoft2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akella ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALcot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AlphaDream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alchemist ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alligata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alten8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alternative Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| American Game Cartridges ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| American Laser Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| American Video Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ANALOG Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Antic Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APF Electronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aquaplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arcadia Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arcen Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Argus Press ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aristocrat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arsys Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Artdink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Artic Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arush Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arxel Tribe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ascaron ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Asmik Corporation of America ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Astra Logical ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atlantis Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Artech Digital Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Attic Entertainment Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Auran Development ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aventuras AD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BBC Multimedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beach Bum Ltd. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beagle Bros ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bergsala Lightweight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Berkeley Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Big Five Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blue Byte ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Black Legend ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blue Ribbon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blumhouse Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Box Office, Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Broccoli ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bubble Bus Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BudgeCo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BulkyPix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bullet-Proof Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| C&E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| California Pacific Computer Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Canal+ Multimedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casady & Greene ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cases Computer Simulations ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CDS Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ChessBase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cinemax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Club Kidsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Color Dreams ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commercial Data Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compile Heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CM Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cronosoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Culture Brain Excel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crystal Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crytivo Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CTW Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cybersoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DarXabre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datamost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datasoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data Becker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Davidson & Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Davilex Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Davka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Daybreak Game Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dB-SOFT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delta 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Destination Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Chocolate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Fantasia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Integration ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Jesters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Pictures ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dinamic Multimedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dinamic Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dinosaur Polo Club ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Discis Knowledge Research ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DK'Tronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Domark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DreadXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DreamCatcher Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DreamWorks Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DROsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dtp entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dynamic Planning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edge Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Edu-Ware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eGames ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electric Dreams Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronic Arts Victor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Square Electronic Arts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electro Brain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Elektrik Keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| English Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enterbrain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Durell Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Emerald Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Encore, Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Entertainment Software Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| En Masse Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eolith ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eon Digital Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ERE Informatique ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Europress ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Examu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FASA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Family Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fantasy Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fathammer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Firebird Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| First Star Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fellow Traveller Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fill-in-Cafe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fishtank Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flair Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flight-Plan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flying Edge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Focus Multimedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FormGen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Fourth Dimension ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| French Bread ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Froggo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Front Wing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FTL Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fujisankei Communications International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Full on Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| G.rev ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| G5 Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Game Designers' Workshop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gaijinworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Games by Apollo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GameHouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game Park ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| General Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gebelli Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Giga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Global VR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GN Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GOG Ltd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gogii Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Good Shepherd Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Got Game Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grandslam Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Graphsim Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Great Wave Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gremlin Industries ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grolier Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Groove Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GSC World Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GTE Interactive Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hacker International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hamster Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HanbitSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HeR Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heureka-Klett ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hewson Consultants ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Home Entertainment Suppliers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HopeLab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Human Engineered Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HummingBirdSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iceberg Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICOM Simulations ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ignition Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Illusion Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Imageepoch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Image Works ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Incredible Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| indiePub Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Innerprise Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intellivision Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interactive Magic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interceptor Micros ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interchannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INTV Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ITE Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JAST USA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jester Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JumpStart Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| K2 Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kadokawa Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kalisto Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ketchapp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kepler Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kingsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Koch Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kogado Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KSS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kure Software Koubou ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lankhor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kwalee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Legacy Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Legendo Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lego Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Leland Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Level 9 Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Linux Game Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LJN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LK Avalon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lock 'n Load Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Logotron Ltd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lump of Sugar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MacPlay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MacSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magical Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magic Bytes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mr Chip Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| magnussoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mandarin Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mastiff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Max Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MC Lothlorien ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MECC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Med Systems Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Media Factory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Media Rings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mega Enterprise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Megatech Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meldac ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metro3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metropolis Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MGM Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microdeal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microforum International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroIllusions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsphere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microcabin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micro Genius ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micro Power ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Midway Manufacturing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mikro-Gen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Millennium Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mindcraft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minori ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mirrorsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mitchell Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mode 7 Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Modus Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| monochrom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monte Cristo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motown Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mountain King Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MTO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MTV Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mud Duck Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Muse Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MumboJumbo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mystique ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Navel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Naxat Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neko Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Netbabyworld ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New Generation Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NewKidCo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Novagen Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| No More Robots ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nordcurrent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NTDEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nutting Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ocean State Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Odin Computer Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ongakukan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Opera Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orion Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Out of the Park Developments ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OziSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pacific Novelty ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pack-In-Video ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Panesian Taiwan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panther Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paragon Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Penguin Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pentavision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Personal Software Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PF.Magic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phantagram ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Piranha Interactive Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Piranha Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PikPok ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PlayFirst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playlogic Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playmates Toys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plug in Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Polyhedra Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pony Canyon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Positech Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Presto Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PrincessSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prism Leisure Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Private Division ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Probe Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Programma International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Psytronik Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Purple Moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quantum Quality Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quest Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QuinRose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Q Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rabbit Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radica Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ravensburger Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Raw Thrills ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Ant Enterprises ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RedOctane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Red Orb Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Rat Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Shift ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Regista ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| reLINE Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Renegade Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Renovation Products ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Richard Shepherd Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Riverhillsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rock-Ola ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Romstar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Romtech ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Saga Planets ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sammy Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sanctuary Woods ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scavenger, Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCS Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Seibu Kaihatsu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Serenity Forge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SETA Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seven45 Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SFB Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sherston Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shoeisha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silicon Beach Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simon & Schuster Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SIMS Co., Ltd. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simulations Canada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sirius Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skybound Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SOFEL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Soft-World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Softape ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Softdisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SoftKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Softek International Ltd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SoftSide ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Softstar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Software 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Software Exchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sony Imagesoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sony Pictures Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spectral Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spil Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spinnaker Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Starwave ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StickyLock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sting Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Storm Impact ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Storm8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strategic Studies Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stormfront Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Studio e.go! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sunflowers Interactive Entertainment Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sunrise Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Superior Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Supersoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sydney Development Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super Fighter Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Synapse Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Synergistic Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SystemSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| System Sacom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Takara ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tamsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Taxan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Technical Group Laboratory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Technology and Entertainment Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Technosoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TecMagik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tectoy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telesys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telenet Japan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thalion Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Learning Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thin Chen Enterprise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thinking Rabbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thorn EMI Computer Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Three-Sixty Pacific ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiertex Design Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tilting Point ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Timeworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tokuma Shoten ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tommo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tonkin House ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Topologika ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Topo Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TopWare Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Towa Chiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Triangle Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tru Blu Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tsunami Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Twilight Frontier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tynesoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UEP Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UFO Interactive Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ultrasoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ultra Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Universal Entertainment Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UserJoy Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VEB Polytechnik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vectorbeam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Versus Evil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Victor Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virgin Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visco Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VisiCorp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Vision Factory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vivarium Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vortex Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wales Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walnut Creek CDROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Warashi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Webfoot Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wemade Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WildTangent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windham Classics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wired Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WizardWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wolf Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XS Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yogscast Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yuke's ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zaccaria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZAPiT Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zenobi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zeppelin Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zigurat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZiMAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zuxxez Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zushi Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gainax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sensible Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gizmondo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Namco Tales Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bandai Namco Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Team Ninja ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Retro Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monolith Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Next Level Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nintendo Software Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cygames ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chunsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tri-Ace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Camelot Software Planning ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alfa System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArtePiazza ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arzest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clap Hanz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Climax Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CyberConnect2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Felistella ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ganbarion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Good-Feel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Granzella ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grezzo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kairosoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Media.Vision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NanaOn-Sha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Omega Force ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Q-Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sandlot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shin'en Multimedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silicon Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| T&E Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vanpool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Westone Bit Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Syn Sophia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Too Kyo Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tokyo RPG Factory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Team Asobi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Minakuchi Engineering ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Matrix Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Millennium Kitchen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Now Production ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nude Maker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 0verflow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| indieszero ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aquria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crafts & Meister ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| feelplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| h.a.n.d. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hanaho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HexaDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sora Ltd. ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| skip Ltd. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SystemSoft Beta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neverland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Japan Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Guerrilla Cambridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bend Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bluepoint Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| London Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Studio Liverpool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Evolution Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zipper Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 989 Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ready at Dawn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Firesprite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Coalition ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Undead Labs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compulsion Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wahoo Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Casual Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ion Storm Austin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Black Rock Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Revolution Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Creative Assembly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rebellion Developments ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rebellion Warwick ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sumo Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hello Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mediatonic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kuju Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lift London ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Realtime Worlds ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pivotal Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slightly Mad Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stainless Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sports Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Swordfish Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eurocom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Climax Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cohort Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cauldron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Reality ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA DICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EA Black Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA Gothenburg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA Phenomic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA Salt Lake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA Tiburon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA Vancouver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motive Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Danger Close Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visceral Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vicarious Visions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Toys for Bob ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ubisoft Reflections ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ubisoft Leamington ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ankama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atelier 801 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eden Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Étranges Libellules ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motion Twin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shiro Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pendulo Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mercury Steam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eugen Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amazon Game Studios, Orange County ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Black Forest Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crytek UK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Egosoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yager Development ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reality Pump Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bauhaus Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Limbic Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spellbound Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Housemarque ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Supermassive Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RedLynx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frozenbyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Avalanche Studios Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tarsier Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hazelight Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Image & Form ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Might and Delight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Press Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arrowhead Game Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bulkhead ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mimimi Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Warhorse Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Croteam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GSC Game World ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 4A Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wargaming Chicago-Baltimore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wargaming Seattle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| People Can Fly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bloober Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Flying Wild Hog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Farm 51 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Teyon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ten Square Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rebel Wolves ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pixel Federation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zen Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moon Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bluehole Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PUBG Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Com2uS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NDOORS Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KOG Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eyedentity Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wizet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asobo Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Behaviour Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Behaviour Santiago ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Big Blue Bubble ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blitz Games Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blue Fang Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boss Fight Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boss Key Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bugbear Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Capcom Vancouver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Certain Affinity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyberlore Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deadline Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Demiurge Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Die Gute Fabrik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Don Bluth Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eagle Dynamics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eat Sleep Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Firefly Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flagship Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Foundation 9 Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frogwares ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fun Labs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goodgame Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Griptonite Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gunfire Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Halfbrick ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Harmonix Music Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| High Impact Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Human Head Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hyperion Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Idol Minds ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Incognito Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iron Lore Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ivory Tower ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jackbox Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jam City ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Javaground ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JV Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keen Software House ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kesmai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kiloo Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Krome Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kunos Simulazioni ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kush Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kuma Reality Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Left Field Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Legacy Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liquid Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Linden Lab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Midway Studios – Newcastle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mythic Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nadeo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nanobit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetDevil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Night School Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nimble Giant Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NuFX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| n-Space ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OtherSide Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Outfit7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Outrage Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Overkill Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Parallax Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pipeworks Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Piranha Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playdom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playfish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Psyonix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Realtime Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Thread Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robomodo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robot Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Running with Scissors ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Saber Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sanzaru Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Schell Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| San Diego Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SingleTrac ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simtex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SkyBox Labs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slant Six Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snapshot Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slipgate Ironworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMG Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smoking Gun Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sobee Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sproing Interactive Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Squad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stainless Steel Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stoic Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strawdog Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Straylight Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Streamline Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Supergiant Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SuperVillain Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Survios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Studio Wildcard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Swingin' Ape Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StormRegion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sunstorm Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tag Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TaleWorlds Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tantalus Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tate Multimedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Team Bondi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Team Soho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Terminal Reality ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thatgamecompany ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Chinese Room ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Three Rings Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tilted Mill Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TimeGate Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toca Boca ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ToeJam & Earl Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toolworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Torpex Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Torus Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trapdoor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Transmission Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trion Worlds ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Triumph Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Two Point Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Two Tribes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| United Front Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| United Game Artists ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Velan Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VG Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virtual Heroes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WB Games Boston ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wideload Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wolfire Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World Forge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XPEC Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zombie Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 38 Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 42 Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 5th Cell ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ACE Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Action Forms ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Animation Magic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anino ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Appy Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arcane Kids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arkedo Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arkadium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Artificial Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bandai Namco Forge Digitals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Best Way ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Big Finish Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BreakAway Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cattle Call ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crawfish Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Creat Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crea-Tech ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delphi Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Happiness ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dr. Panda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eko Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Epicenter Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fenris Creations ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fox Digital Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Headstrong Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ILCA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JOY Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jupiter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Little Green Men Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luma Arcade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magenta Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Masthead Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mean Hamster Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MegaZebra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NAPS team ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nibris ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nikita Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ninjabee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Novarama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oxygen Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Punch Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pyro Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RDI Video Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reflexive Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reto-Moto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robinson Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sherman3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spiders ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tetris Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tri-Crescendo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wicked Workshop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Team Ico ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Nintendo (counts said leak, now off-by-one), Square Enix (counts said race, now npe), Imagic (counts said npe, now heisenbug), Scopely (counts said npe, now race), Origin Systems (counts said npe, now race), Key (counts said npe, now heisenbug), Âge (counts said npe, now heisenbug), Varie (counts said leak, now heisenbug), Imagineer (counts said leak, now heisenbug), Success (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 08:09 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/game-company.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 2 aliases claimed by two candidates were kept on one only: Bethesda (of Bethesda Game Studios, kept by Bethesda Softworks); Apogee Software (of 3D Realms, kept by Apogee Software)
- Bit Flip / Works on my machine are PRELIMINARY (Ultimate Play the Game; Ion Storm): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/game-company.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 1876, pass B kept 747 of 3210 harvested lines |
| obvious coverage | PASS | 33/33 obvious answers accepted; skipped: Square Enix (its names match 2 different answers); Bandai Namco (its names match 3 different answers); Rockstar Games (its names match 3 different answers); Bethesda Softworks (its names match 2 different answers) |
| head recall | PASS | head 23/25 well-known probe answers playable (92%, bar 80% for claude-sonnet-5-5); all depths 73/78 (94%); 0 Inbox-only, 5 added to the Inbox; misses: Magnavox, Kabam, Troika Games, Zachtronics, Hopoo Games (design/recall/game-company-probe.md) |
| link coverage | PASS | 667/1316 answers have an article (667 found now) (51%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 1316 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 61 | 61 |
| Race condition | 364 | 364 |
| Heisenbug | 870 | 870 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 106.

Source gaps (report only, adopting a source is the owner's call): 5 listed answers the bank lacks; 19 proposed sources exist (design/source-audit/game-company.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Ultimate Play the Game**: other: Ultimate Play the Game was founded by Tim and Chris Stamper, who went on to found Rare, the developer of Donkey Kong Country and GoldenEye 007.
- **Works on my machine: Ion Storm** (joke): Known as the in-joke company: John Romero's Daikatana and its 'make you its bitch' ad are the field's standing cautionary meme, and players cite it with a wink.

Contenders:

- Bit Flip: Tengen: other: Tengen's NES version of Tetris was pulled from shelves in 1989 after a court ruled that Nintendo held the console rights, and Tengen also reverse-engineered Nintendo's 10NES lockout chip to sell unlicensed cartridges.
- Bit Flip: Thinking Rabbit: first: Thinking Rabbit published Sokoban in 1982, the original box-pushing puzzle game that spawned a whole genre.
- Works on my machine: Infocom: Text-adventure veterans bring up the Zork makers and their Activision takeover to show they know the genre, but it is also a textbook answer and may be too well known.
- Works on my machine: Psygnosis: Fans of the Amiga and early PlayStation cite the owl-logo studio behind Lemmings and Wipeout, which Sony bought, though many players would type it sincerely.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## game-company
_Name a video game company_

Works on my machine:
- [ ] Infocom
- [ ] LucasArts
- [ ] Westwood Studios
- [ ] Psygnosis
- [ ] Black Isle Studios
- [ ] Sierra Entertainment
- [ ] Bullfrog Productions
- [ ] Treasure
- [ ] Ion Storm
- [ ] other: 

Bit Flip:
- [ ] Ultimate Play the Game
- [ ] Cinematronics
- [ ] Bug-Byte
- [ ] Sir-Tech
- [ ] Cavedog Entertainment
- [ ] Ambrosia Software
- [ ] Mr Chip Software
- [ ] Team Shanghai Alice
- [ ] Llamasoft
- [ ] Love-de-Lic
- [ ] Ice-Pick Lodge
- [ ] Cing
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 0 |
| filter | done | 170 |
| compare | done | 0 |
| escalate | done | 590 |
| merge | done | 68 |
| aliases | done | 221 |
| recall | done | 77 |
| links | done | 1 |
| precision | done | 8 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:52 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (68): Cyan Engineering, Circoloco, Fun4All, Animoca Brands, Avalon Hill, Céidot Game Studios, Vision Software, Kongzhong, Star Union, Alchemist, Antic Software, Aristocrat, Astra Logical, Beach Bum Ltd., Black Legend, Blue Ribbon, C&E, Canal+ Multimedia, ChessBase, CM Games, CTW Inc., DarXabre, Data Becker, DROsoft, Emerald Software, ESA, FASA, Froggo, Giga, Home Entertainment Suppliers, Lock 'n Load Publishing, MediaWorks, Media Factory, Micro Genius, Panesian Taiwan, Pentavision, Piranha Software, Polyhedra Games, Programma International, Red Shift, StickyLock, Storm Impact, SystemSoft, Tokuma Shoten, Universal Entertainment Corporation, VEB Polytechnik, VisiCorp, Walnut Creek CDROM, Gainax, Gizmondo, Ancient, 989 Studios, Microsoft Casual Games, Moon Studios, Wizet, Behaviour Santiago, Don Bluth Entertainment, Linden Lab, Trapdoor, 42 Entertainment, Best Way, Jupiter, NAPS team, Magnavox, Kabam, Troika Games, Zachtronics, Hopoo Games.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/game-company.md: 1.
- Left for you in the Inbox: 37 (37 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:48 UTC (Sonnet; its 109 unsure to Opus, which answered 105; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (673): Bergsala, Peak Games, 20th Century Games, ABC Software, ANALOG Software, Bergsala Lightweight, Bilibili, Box Office, Inc., Cinemax, Commercial Data Systems, Davka, The Elektrik Keyboard, Fujisankei Communications International, Game Designers' Workshop, General Entertainment, GOG Ltd, Heureka-Klett, HopeLab, KSS, Netbabyworld, Playmates Toys, Prism Leisure Corporation, Rock-Ola, Sherston Software, Shoeisha, SoftKey, The Software Exchange, Sony Pictures Digital, Timeworks, Ultrasoft, VG Entertainment, World Forge, Robinson Technologies, Tetris Online, Bigpoint, Dream Games, Extremely OK Games, Frost Giant Studios, Ghost Ship Games, Innersloth, InnoGames, Iron Gate Studio, Kinetic Games, Mega Crit, Moon Active, Neko Works, Neowiz, Ninja Kiwi, Nintendo EPD, Nitrome, Nixxes Software, Owlcat Games, Panic Button, Playdead, Playrix, Re-Logic, Red Hook Studios, SayGames, Semiwork, Subset Games, The Behemoth, World's Edge, poncle, 1Up Studio, 1047 Games, 17-BIT, 21st Street Games, 22cans, 4J Studios, 4mm Games, 8Realms, ABA Games, Aardman Animations, Absurd Ventures, Actual Entertainment, AirG Inc., Airship Syndicate, Airtight Games, Alcachofa Soft, Aliasworlds Entertainment, Alice & Smith, Allods Team, AlphaSim, Alvion, AmnesiaGames, Anino Games, Apex Computer Productions, Archetype Entertainment, Argonaut Games, Armature Studio, Art Data Interactive, Asphere Innovations, Ateam Inc., Athena, Atod, Atomic Games, Auroch Digital, Avantgarden, Avatar Reality, Awem, B2B Games, Backbone Entertainment, Barking Lizards Technologies, Beachhead Studio, Beatshapers, Bemani, BetaDwarf, Big Red Software, BigBig Studios, Bignic, Bit Corporation, Bit Managers, Black Hole Entertainment, Black Ops Entertainment, Black Widow Games, Blackbird Interactive, Blackfish Publishing, Blendo Games, Blue Planet Software, Blue Sky Rangers, Blue Tea Games, Blue Wizard Digital, BlueSky Software, Boffo Games, Bonfire Studios, Boomzap Entertainment, Boss Game Studios, Bossa Studios, BottleRocket Entertainment, Brainwash Gang, Brainy Studio, Bright Star Technology, Broken Rules, Bulldog Interactive, CBE Software, Camouflaj, Campo Santo, Canalside Studios, Capybara Games, Career Soft, Celestial Games, Cellufun, Charles Games, Cheetah Mobile, Chibig, Chimera Entertainment, Choice Provisions, Choice of Games, Chromatic Games, Cine Bazar, Cipher Prime, Circle Studio, Climax Graphics, Cloudgine, Cluster Edge, Codeminion, Collavier Corporation, Control Vision, Cooking Mama Limited, Craneballs Studio, Crazy Monkey Studios, Creative Assembly Sofia, CreativeForge Games, Critical Gameplay, Crytek USA, CyberAgent, CyberFlix, Cyberlore, Cyclone Studios, DICE, DMM, DR Studios, DSI Games, Dark Energy Digital, Datcroft Games, Deca Games, Deck Nine, Deconstructeam, Delta Tao Software, Denki, Destination Games, DigiFX Interactive, Digital Anvil, Digital Cybercherries, Digital Illusions Canada, Digital Legends, Digital Praise, DigitalMania, DigixArt, Dimple Entertainment, Dingo Inc., Disk Original Group, Disney Games Group, Dlala Studios, Double Eleven, DoubleBear Productions, DreamForge Intertainment, DreamRift, Dreamatrix Game Studios, Dreamloop Games, Drinkbox Studios, Dynamo Games, EA Bright Light, EA Mobile, EA Montreal, EA Pacific, ENVER, Edge of Reality, Edmark, Eidos Hungary, Eipix Entertainment, Elephant Games, Elixir Studios, Elsinore Multimedia, Eutechnyx, Exient, Exis Interactive, FOG Inc., Factor 5, Failbetter Games, FarSight Studios, Feline Fuelled Games, FinBlade, Fire Maple Games, Firebrand Games, Fireproof Games, Flazm, Flix Interactive, Forgotten Empires, Fortyfive, Four Door Lemon, Fox Video Games, Free Fall Associates, Free Lives, Frima Studio, Full Fat, The Fullbright Company, G Mode, GDEV, Gabriel Entertainment, Gala Inc., Game Refuge, Game Republic, Game Technology Solutions, GameSim, Gameforge, Gamelab, Gameloft Barcelona, Gameloft Montreal, Gamenauts, Gamerizon, Games Distillery, Gamious, Gamsole, Gamtec, GarageGames, Gaslamp Games, General Computer Corporation, Genius Factor Games, Giant Sparrow, Giant Squid, Givro Corporation, Glitchers, GlyphX, GolemLabs, Good Smile Company, Gray Matter Interactive, Greenheart Games, Grey Alien Games, Grey Dog Software, Grip Digital, Groove Media, Grubby Hands Limited, Grumpyface Studios, Guild Software, H2O, Hangame, Hap Inc., Happinet, Hardlight, Headfirst Productions, Heart Machine, Heatwave Interactive, Hexage, Hi-Rez Studios, HipSoft, Hitcents, Holistic Design, Hothouse Creations, House House, House of Tales, Human Code, Hummer Team, HuneX, HyperDevbox Japan, Hypixel Studios, I.O. Entertainment, ICE Software, IEntertainment Network, iQue, ISOTX, Iceflake Studios, Ideaworks Game Studio, Iguana Entertainment, IllFonic, Illusion Labs, Illwinter Game Design, Image Space Incorporated, Incinerator Studios, Industrial Toys, Infamous Adventures, Infamous Quests, Infinite Dreams Inc., Infinity Plus Two, Information Global Service, Inkle, Inscape, InstantAction, Invoke Studios, Iron Realms Entertainment, Ironclad Games, Isotope 244, Jellyvision, Joymax, Junction Point Studios, Junebud, Jupiter Corporation, Just Add Water, K2, KID, KW Studios, Kadokawa, Kerberos Productions, Kheops Studio, Kinesoft, King Art Games, KingsIsle Entertainment, Kingsoft GmbH, Kiro'o Games, Kitfox Games, KIXEYE, Kobojo, Kolibri Games, Koramgame, Kronos Digital Entertainment, Kru Interactive, Kung Fu Factory, LAI Games, Laminar Research, Landka, Large Animal Games, Laughing Jackal, Lazy 8 Studios, Lazy Bear Games, League of Geeks, Lemon Sky Studios, Leti Arts, Light Brick Studio, Lightweight, Lillymo Games, Limbic Software, Liona Interactive, Lobotomy Software, Lolapps, Longbow Games, Loot Drop, Loot Interactive, Lotus Creative Entertainment, LucasLearning, Lucid Games, Lucky Chicken Games, Ludia, M2, Machine Zone, Madfinger Games, Magic Pixel Games, Magnet Interactive Studios, Mango Protocol, Manley & Associates, Marigul Management, Marvel Games, Mass Media, Massive Development, Meadows Games, Media Station, Mega Cat Studios, Mektek Studios, Melsoft Games, Mere Mortals, Metacore, Metropolis, Micro Forté, Microsoft Game Studios Japan, MidBoss, Midway Studios Austin, Midway Studios Los Angeles, Mikengreg, Mind Control Software, MindArk, Minovate, Mirage Technologies (Multimedia) Ltd., Mizuiro, Mobile21, Mohawk Games, Monkeystone Games, Motorsport Games, Movaya, Mr.Goodliving, Mucky Foot Productions, Muse Games, Muzzy Lane, Mystery Studio, Mythos Games, Mytopia, N3V Games, nDreams, NEC, NGDEV, NITRO CHiRAL, NStigate Games, Namco Networks, Nazca Corporation, NeocoreGames, Neon Giant, New Star Games, New World Interactive, Nex Entertainment, Ngmoco, Night Light Interactive, Nintendo Entertainment Planning & Development, Nintendo European Research & Development, Nintendo Research & Development 1, Nintendo Research & Development 2, Northway Games, Nosotek, Novel, Inc., nTreev Soft, Nucleosys, OUAT Entertainment, Openmaru, Other Ocean Interactive, Outerra, Oxide Games, Panache Digital Games, Paon DP, Papyrus Design Group, Particle Systems, Perfect Entertainment, Perpetual Entertainment, Persuasive Games, Phoenix Labs, Piko Interactive, Pistol Shrimp Games, Pitbull Studio, Pixel Press, PixelJAM Games, Planet Moon Studios, Platine Dispositif, PlayAround, PlaySide Studios, Playdek, Playnormous, Playtonic Games, Poisoft, Polygon Magic, Ponos Corporation, Portalarium, Possibility Space, Propaganda Games, Prope, Proper Games, Pseudo Interactive, Punchline, Puppet Combo, Puppy Games, Pyro Studios, Quicksilver Software, Qureate, RGG Studio, Radiant Entertainment, Ratbag Games, Ravn Studio, Razorback Developments, Red Candle Games, Redbana Corporation, Redboss, Redtribe, Rejet, Relentless Software, Renegade Kid, Riot Sydney, Ritual Entertainment, Roblox Corporation, RocketWerkz, Rogue Entertainment, Rogue Rocket Games, Ronimo Games, Room 8 Group, Rooster Teeth Games, Ruby Party, Runecraft, Runner Duck, S2 Games, SYBO, Saffire, Sakevisual, Sanritsu Denki, Santa Cruz Games, Sarbakan, Savage Entertainment, Sega AM1, Sega AM2, Sega AM3, Sega Racing Studio, Sega Sports R&D, Sega Studios San Francisco, Sega Technical Institute, SegaSoft, Sensory Sweep Studios, Serellan, Serious Games Interactive, Seven Lights, Shanghai Hippo Animation, Shiny Entertainment, Siactro, Sickhead Games, Sigil Games Online, Signal Studios, Silicon Dreams Studio, Silicon Sisters, Silver Style Entertainment, SilverBirch Studios, Silverball Studios, Simian Squared, Simogo, Simulmondo, Sixteen Tons Entertainment, Size Five Games, Ska Studios, Skygoblin, Slingshot Cartel, Small Rockets, Smule, SnapDragon Games, SockMonkey Studios, Sokpop Collective, Solid Clouds, Soma Games, Sonic Powered, Sonic Team, Southend Interactive, Spark Unlimited, Special FX Software, Spiderweb Software, Spry Fox, Squanch Games, Square Enix Montreal, Starship Group, Steel Wool Studios, Stepico Games, Sting, Stormling Studios, Storytaco, Straandlooper, Streum On Studio, Studio 33, Studio Alex, Studio FOW, Studio Oleomingus, Studio Roqovan, Studio Élan, Subatomic Studios, Sulake, Summer Eternal, Supermono Studios, Superscape, Supersonic Software, Suzak Inc., Sweet Baby Inc., Synergy Inc., Synthetic Dimensions, System Soft Alpha, Taito of Brazil, Takumi Corporation, Tale of Tales, Tamatem Games, Targem Games, Team Arcana, Team Hoi, Team Silent, Team6 Game Studios, Telecomsoft, Terraglyph Interactive Studios, The Astronauts, The Collective, The Game Bakers, The Logic Factory, The Odd Gentlemen, Theatrix Interactive, Thing Trunk, Think Garage, Third Wire, Thunder Lotus Games, Tiger Style, Tigon Studios, Tiltfactor Laboratory, Tinpo, TinyCo, Toei Animation, Toei Company, Tokyo Laboratory, Tomorrow Corporation, TOMY, Torn Banner Studios, Totally Games, Trauma Studios, Travian Games, Trecision, Tree Men Games, Triangle Studios, Tribute Games, Trickstar Games, Trickster Arts, Turbo Tape Games, Turbulenz, Twisted Pixel Games, Typhoon Studios, Uber Entertainment, Ubisoft Barcelona, Ubisoft Montpellier, Ubisoft Quebec, Ubisoft Singapore, Ubisoft Toronto, Uken Games, ustwo games, V.R.T.O., VD dev, VIS Entertainment, Vavel Games, VectorCell, Vektor Grafix, Viacom NEXT, Vicious Cycle Software, Victor Entertainment, Victor Interactive Software, Vid Kidz, Virtual Playground, Vlambeer, WB Games Montréal, WB Games New York, WMS Industries, Waver Velvet, WildWorks, Wildfire Games, WisdomTools Enterprises, Wizarbox, Wizard Video, Wooga, XGen Studios, XMG Studio, XOR Corporation, XS Software, Xona Games, YoYo Games, Young Horses, Yullaby, Zeebo Inc., ZeptoLab, Zimag, Zinkia Entertainment, Zoink, Zono, Zoonami.
- Folded into an existing answer as an alias (3): Blizzard Albany -> Vicarious Visions, CD Projekt Red Boston -> CD Projekt Red, Capcom Coin-Op -> Capcom.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/game-company.md: 80.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
