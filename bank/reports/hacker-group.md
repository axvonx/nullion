# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## hacker-group

199 candidates; 146 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Anonymous | 190 | 10505 | 5270 | 1.00 | off-by-one | counts | off-by-one | — |
| Play ⚠ counts said off-by-one | 256 | 12513 | 36517 | 1.00 | race | judge (override) | race | — |
| Sea Turtle ⚠ counts said off-by-one | 107 | 7529 | 1555 | 0.96 | heisenbug | judge (override) | heisenbug | — |
| The Unknowns ⚠ counts said npe | 8 | 418 | 3913 | 0.76 | heisenbug | judge (override) | heisenbug | — |
| Qilin ⚠ counts said npe | 2 | 2596 | 1471 | 0.75 | race | judge (override) | race | — |
| Patchwork ⚠ counts said npe | 97 | 154 | 63 | 0.62 | heisenbug | judge (override) | heisenbug | — |
| MuddyWater ⚠ counts said npe | 22 | 356 | 77 | 0.61 | race | judge (override) | race | — |
| Charcoal Typhoon ⚠ counts said npe | 56 | 110 | 81 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| Royal | 2 | 281 | 97 | 0.52 | leak | counts | race | — |
| PLATINUM | 8 | 181 | 50 | 0.52 | leak | counts | race | — |
| Hive | 0 | 314 | 159 | 0.50 | leak | counts | race | — |
| Berserk Bear | 0 | 420 | 76 | 0.48 | leak | counts | leak | — |
| Salmon Typhoon ⚠ counts said leak | 0 | 326 | 78 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| Charming Kitten | 0 | 210 | 24 | 0.40 | leak | counts | leak | — |
| SideWinder ⚠ counts said leak | 4 | 38 | 14 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Hafnium | 0 | 66 | 21 | 0.34 | leak | counts | race | — |
| Red Apollo | 1 | 37 | 13 | 0.32 | leak | counts | race | — |
| Evaluation Group | 0 | 23 | 34 | 0.31 | race | counts | heisenbug | — |
| Project Sauron | 0 | 61 | 12 | 0.31 | race | counts | race | — |
| Akira | 8 | 9 | 5 | 0.28 | race | judge | race | — |
| Cozy Bear ⚠ counts said race | 0 | 16 | 24 | 0.28 | npe | judge (override) | npe | — |
| APT31 | 0 | 36 | 11 | 0.28 | race | counts | race | — |
| Confucius | 0 | 39 | 9 | 0.28 | race | counts | heisenbug | — |
| Ghostwriter | 0 | 25 | 12 | 0.27 | race | counts | race | — |
| Conti | 0 | 12 | 17 | 0.25 | race | counts | leak | — |
| APT3 | 0 | 7 | 20 | 0.24 | race | counts | race | — |
| Fancy Bear ⚠ counts said race | 0 | 32 | 4 | 0.23 | off-by-one | judge (override) | off-by-one | — |
| Clop | 0 | 11 | 11 | 0.23 | race | counts | race | — |
| DarkSide | 1 | 9 | 5 | 0.22 | leak | judge | leak | — |
| APT18 | 0 | 13 | 7 | 0.22 | heisenbug | counts | heisenbug | — |
| Double Dragon ⚠ counts said heisenbug | 0 | 58 | 1 | 0.22 | leak | judge (override) | leak | — |
| Animal Farm | 0 | 11 | 7 | 0.21 | heisenbug | counts | heisenbug | — |
| LockBit | 0 | 8 | 5 | 0.19 | leak | judge | leak | — |
| Level Seven | 0 | 12 | 3 | 0.18 | heisenbug | counts | race | — |
| Gamaredon | 0 | 12 | 2 | 0.17 | heisenbug | counts | race | — |
| TESO | 0 | 6 | 4 | 0.17 | race | judge | race | — |
| Equation Group | 0 | 4 | 4 | 0.15 | leak | judge | leak | — |
| Derp | 0 | 4 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| Lapsus$ | 3 | 2 | 0 | 0.11 | leak | judge | leak | — |
| Chaos Computer Club | 0 | 2 | 2 | 0.10 | off-by-one | judge | off-by-one | — |
| Sandworm | 0 | 2 | 2 | 0.10 | npe | judge | npe | — |
| REvil | 0 | 1 | 3 | 0.10 | leak | judge | leak | — |
| Volt Typhoon | 0 | 0 | 5 | 0.09 | heisenbug | judge | heisenbug | — |
| Lazarus Group | 0 | 1 | 2 | 0.08 | off-by-one | judge | off-by-one | — |
| BlackCat | 0 | 1 | 2 | 0.08 | race | judge | race | — |
| Rhysida | 0 | 2 | 1 | 0.08 | race | judge | race | — |
| SandCat | 0 | 4 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Cult of the Dead Cow | 0 | 0 | 3 | 0.07 | leak | judge | leak | — |
| Salt Typhoon | 0 | 1 | 1 | 0.06 | race | judge | race | — |
| UXu | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| The Gentlemen | 0 | 2 | 0 | 0.05 | race | judge | race | — |
| LulzSec | 0 | 0 | 1 | 0.03 | off-by-one | judge | off-by-one | — |
| The 414s | 0 | 0 | 1 | 0.03 | npe | judge | npe | — |
| Noname057(16) | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Ghost Security | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Anonymous International | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Mustang Panda | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Team Jorge | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Syrian Electronic Army | 0 | 1 | 0 | 0.03 | npe | judge | npe | — |
| Anonymous Sudan | 0 | 1 | 0 | 0.03 | leak | judge | leak | — |
| Turla | 0 | 1 | 0 | 0.03 | leak | judge | leak | — |
| The Shadow Brokers | 0 | 1 | 0 | 0.03 | npe | judge | npe | — |
| L0pht | 0 | 1 | 0 | 0.03 | leak | judge | leak | — |
| Transparent Tribe | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Legion of Doom ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PLA Unit 61398 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Lizard Squad ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Masters of Deception ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Killnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FIN7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Carbanak ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wizard Spider ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vice Society ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Dark Overlord ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Predatory Sparrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cyber Partisans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CyberBerkut ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rocket Kitten ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ricochet Chollima ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Iranian Cyber Army ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yemen Cyber Army ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Honker Union ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Red Hacker Alliance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Milw0rm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UGNazi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Antisec Movement ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OurMine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RedHack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xbox Underground ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Goatse Security | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Ghost Squad Hackers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NullCrew ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MalSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SiegedSec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Void Manticore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dark Storm Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RagnarLocker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Scattered Lapsus$ Hunters ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Infraud Organization ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Phone Losers of America ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| W00w00 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| P.H.I.R.M. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hacktivismo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World of Hell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Insanity Zine Corp. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genocide2600 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GlobalHell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Global kOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hackweiser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hack Canada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AnonCoders ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anonplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bangladesh Black Hat Hackers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crime Boys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Croatian Revolution Hackers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyber Jihad Movement ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deface Peru ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GoldenJackal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Guacamaya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Islamic State Hacking Division ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Israeli Elite Force ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Legion Hacktivist Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lords of Dharmaraja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LulzRaft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LulzSecPeru ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Network Crack Program Hacker Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pakbugs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Powerful Greek Army ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prime Suspectz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sakura Samurai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Securax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stargazer Goblin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tapandegan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Team Xecuter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Teamp0ison ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeslaTeam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TurkHackTeam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ukrainian Cyber Alliance ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dark Basin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scattered Spider ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telecomix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elfin Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Numbered Panda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LightBasin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DarkHotel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DCLeaks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Binary Guardians ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CyberResistance ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ShadowCrew ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IT Army of Ukraine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NCPH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PampaLeaks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Piratas Unidos Argentinos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APT2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APT15 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APT17 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APT19 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APT20 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APT22 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APT26 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APT27 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APT30 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APT40 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tropic Trooper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flax Typhoon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liminal Panda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MirrorFace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNC3886 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phantom Taurus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNC2814 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gorgon Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SideCopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Helix Kitten ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pioneer Kitten ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Remix Kitten ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kimsuky ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StrongPity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OceanLotus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| APT-C-35 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bahamut ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hangover Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ModifiedElephant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ShinyHunters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gay Nigger Association of America ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Phantom Access ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pangu Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Helith ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jabaroot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plover-NET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jewish Internet Defense Force ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GnosticPlayers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Celeb Jihad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zeroday Emergency Response Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Voiceless Victims ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bureau 121 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spies for Peace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jabber Zeus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scybers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Urpage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Cozy Bear (counts said race, now npe), MuddyWater (counts said npe, now race), Qilin (counts said npe, now race), Play (counts said off-by-one, now race), The Unknowns (counts said npe, now heisenbug), Fancy Bear (counts said race, now off-by-one), Double Dragon (counts said heisenbug, now leak), Charcoal Typhoon (counts said npe, now heisenbug), Salmon Typhoon (counts said leak, now heisenbug), Sea Turtle (counts said off-by-one, now heisenbug), Patchwork (counts said npe, now heisenbug), SideWinder (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 19:50 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/hacker-group.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Goatse Security; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/hacker-group.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 311, pass B kept 299 of 1913 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 22/22 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 66/75 (88%); 0 Inbox-only, 9 added to the Inbox; misses: Electronic Disturbance Theater, CyberAv3ngers, Andariel, Cadet Blizzard, Magecart, Cobalt Group, FIN6, TA505, Black Basta (design/recall/hacker-group-probe.md) |
| link coverage | PASS | 142/186 answers have an article (142 found now) (76%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 186 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 24 | 24 |
| Race condition | 57 | 57 |
| Heisenbug | 90 | 90 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 23.

Source gaps (report only, adopting a source is the owner's call): 11 listed answers the bank lacks; 18 proposed sources exist (design/source-audit/hacker-group.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Goatse Security**: other: Goatse Security's 2010 disclosure of about 114,000 AT&T iPad users' email addresses led to Andrew Auernheimer's conviction, which the Third Circuit vacated in 2014 on venue grounds.
- **Works on my machine: none**: No candidate is typed on purpose and known as the clever answer: the in-joke names are either sincere answers any tech reader knows (Anonymous, LulzSec, Lizard Squad) or deep cuts without a field-wide signalling reputation.

Contenders:

- Bit Flip: Team Xecuter: other: Team Xecuter sold Nintendo Switch modchips, and member Gary Bowser was sentenced in 2022 to 40 months in prison and ordered to pay Nintendo $14.5 million.
- Bit Flip: The Shadow Brokers: cautionary: The Shadow Brokers leaked NSA-linked tools including the EternalBlue exploit in April 2017, which was then used in the WannaCry ransomware outbreak.
- Works on my machine: Cult of the Dead Cow: Players type it to show historical depth, since it coined 'hacktivism', released Back Orifice, and counted Beto O'Rourke as a member, but many tech readers know it, so it barely misses.
- Works on my machine: L0pht: Known as the Boston hackerspace whose members told the US Senate in 1998 they could take down the internet in 30 minutes, but it is more a textbook history answer than an in-joke.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## hacker-group
_Name a hacker group_

Works on my machine:
- [ ] Syrian Electronic Army
- [ ] Lizard Squad
- [ ] Cult of the Dead Cow
- [ ] The Shadow Brokers
- [ ] Killnet
- [ ] OurMine
- [ ] Equation Group
- [ ] L0pht
- [ ] other: 

Bit Flip:
- [ ] Goatse Security
- [ ] Phone Losers of America
- [ ] Level Seven
- [ ] w00w00
- [ ] Xbox Underground
- [ ] Insanity Zine Corp.
- [ ] Spies for Peace
- [ ] Lords of Dharmaraja
- [ ] World of Hell
- [ ] Telecomix
- [ ] P.H.I.R.M.
- [ ] Piratas Unidos Argentinos
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 0 |
| filter | done | 83 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 35 |
| aliases | done | 35 |
| recall | done | 84 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:05 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): Celeb Jihad, Bureau 121, Electronic Disturbance Theater, CyberAv3ngers, Andariel, Cadet Blizzard, Magecart, Cobalt Group, FIN6, TA505, Black Basta.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hacker-group.md: 0.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:45 UTC (Sonnet; its 6 unsure to Opus, which answered 5; precision check 9/10; flagged (rejected): Knights of Shadow (No source line, only model memory; not confident this group exists.))

- Accepted into their suggested tiers as (auto), no source names them (37): Helith, Jabaroot, Jewish Internet Defense Force, Team Jorge, GnosticPlayers, Urpage, 29A, 8Base, 8lgm, ADM, Agrius, Ashiyane Digital Security Team, BianLian, BlackTech, Cyber Army of Russia Reborn, FIN11, FIN8, Gallmaker, Hacking for Girlies, Hunters International, Inner Circle, Konni, Medusa, Moonstone Sleet, Moses Staff, NuKE, Phalcon/Skism, PoizonBox, RansomHub, Silence, Silver Lords, Star Blizzard, TeamTNT, Tortoiseshell, TraderTraitor, Winter Vivern, XakNet.
- Folded into an existing answer as an alias (3): GOLD SOUTHFIELD -> REvil, Legion of Hackers -> Legion of Doom, People's Cyber Army -> Cyber Army of Russia Reborn.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hacker-group.md: 6.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:14 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): fail0verflow.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hacker-group.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
