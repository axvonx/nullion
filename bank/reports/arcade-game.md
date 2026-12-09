# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: arcade.

## arcade-game

304 candidates; 292 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Pong | 0 | 0 | 4 | 0.40 | off-by-one | judge | off-by-one | — |
| Breakout | 0 | 0 | 2 | 0.40 | off-by-one | judge | off-by-one | — |
| Frogger | 0 | 0 | 2 | 0.40 | npe | judge | npe | — |
| Pac-Man | 0 | 0 | 1 | 0.25 | off-by-one | judge | off-by-one | — |
| Star Wars | 0 | 0 | 1 | 0.25 | leak | judge | leak | — |
| Street Fighter II | 0 | 0 | 1 | 0.25 | off-by-one | judge | off-by-one | — |
| Street Fighter II Turbo | 0 | 0 | 1 | 0.25 | npe | judge | npe | — |
| Pursuit | 0 | 0 | 1 | 0.25 | race | judge | race | — |
| Super Street Fighter II | 0 | 0 | 1 | 0.25 | npe | judge | npe | — |
| Super Street Fighter II Turbo | 0 | 0 | 1 | 0.25 | npe | judge | npe | — |
| Ms. Pac-Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Super Pac-Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pac-Land ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pac-Mania ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jr. Pac-Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Professor Pac-Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Galaga ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Galaxian ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Xevious ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Dig Dug ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Mappy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bosconian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Warp & Warp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radar Scope ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Computer Space | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| Super Breakout ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Asteroids ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Space Duel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Battlezone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gravitar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lunar Lander ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tempest ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Centipede ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Missile Command ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Zaxxon ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Marble Madness ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gauntlet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Paperboy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pole Position ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Hard Drivin' ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Daytona USA ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OutRun ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ridge Racer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Virtua Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Tekken ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Time Crisis ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Time Crisis II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The House of the Dead ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Virtua Cop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rampart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rolling Thunder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| After Burner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Golden Axe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Altered Beast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shinobi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dragon Spirit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tank Battalion ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Arkanoid ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Warlords ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windjammers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Asteroids Deluxe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Berzerk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Black Widow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Blasteroids ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mine Storm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robotron: 2084 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rip Off ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smash TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Star Castle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sinistar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Time Pilot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Time Pilot '84 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Total Carnage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vindicators ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zektor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crash 'N Score ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hi-way ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Indy 800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monaco GP ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Outlaw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Space Race ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stunt Cycle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Area 51 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Galaxy Force ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ghost Squad ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gunblade NY ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lethal Enforcers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lethal Enforcers 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mad Dog McCree ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Operation Thunderbolt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Operation Wolf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Silent Scope ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Silent Scope 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Space Harrier ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Starblade ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thunder Blade ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Time Crisis 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Time Crisis 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Virtua Cop 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Virtua Cop 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The House of the Dead 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Ocean Hunter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zombie Revenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Revolution X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crisis Zone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Terminator 2: Judgment Day ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beatmania ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Beatmania IIDX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beatmania III ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dance Dance Revolution ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dance Dance Revolution 2ndMix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dance Dance Revolution 4thMix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dance Dance Revolution SuperNova ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DDRMAX Dance Dance Revolution 6thMix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GuitarFreaks and DrumMania ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Keyboardmania ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jubeat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Para Para Paradise ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pop'n Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Reflec Beat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sound Voltex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Street Fighter II: Champion Edition ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Street Fighter III: 3rd Strike ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Street Fighter Alpha ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Street Fighter: The Movie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Street Smart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mortal Kombat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mortal Kombat II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mortal Kombat 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ultimate Mortal Kombat 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Killer Instinct ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Killer Instinct 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tekken 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tekken 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tekken Tag Tournament ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Virtua Fighter 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Soul Edge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dead or Alive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dead or Alive 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Darkstalkers ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Night Warriors: Darkstalkers' Revenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vampire Savior ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samurai Shodown ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Samurai Shodown II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fatal Fury ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Real Bout Fatal Fury ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Art of Fighting ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The King of Fighters '94 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The King of Fighters '95 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Garou: Mark of the Wolves ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Guilty Gear ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Guilty Gear X2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Power Stone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Primal Rage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pit-Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fighting Vipers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| World Heroes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rival Schools: United by Fate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SpikeOut ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mace: The Dark Age ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Warrior ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mutant Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marvel Super Heroes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marvel vs. Capcom: Clash of Super Heroes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| X-Men: Children of the Atom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Battle Arena Toshinden ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bloody Roar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Baby Pac-Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pac & Pal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Galaga '88 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gaplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Space Wars ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Red Baron ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Major Havoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Millipede ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pole Position II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sega Rally Championship ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dragon Buster ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ordyne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Splatterhouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wonder Boy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zero Wing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crazy Kong | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Virtua Racing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crazy Taxi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dance Dance Revolution A ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Golden Axe: The Duel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super Hang-On ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sega Rally 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Final Lap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spy Hunter II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super Sprint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Space Fury ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Speed Freak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tower of Druaga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Puyo Pop Fever ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samurai Shodown 64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The King of Fighters XI ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vendetta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Street Fighter II: Rainbow Edition ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sonic the Fighters ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Virtua Striker 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gotcha ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wrestle War ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mr. Driller ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pop'n Bounce ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Metal Slug 6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Aztarac ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cannon Spike ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Frenzy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mega Zone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Astron Belt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Buck Rogers: Planet of Zoom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lethal Enforcers II: Gun Fighters ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Silent Scope 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Space Harrier II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Solvalou ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Time Crisis 2nd Strike ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Touch the Dead ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beast Busters ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Big Buck Hunter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Point Blank ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Razing Storm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dance Dance Revolution Extreme ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dance Dance Revolution X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dancing Stage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Grobda ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gun Fight ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Circus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gee Bee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Anti-Aircraft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Destruction Derby (1975) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Indy 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jet Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qwak! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rebound ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Steeplechase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alien 3: The Gun ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alien Brigade ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Assault City ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CarnEvil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Deadstorm Pirates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Galaxian3: Project Dragoon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jurassic Park ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Maximum Force ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The House of the Dead III ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wild Gunman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Track & Field II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zaxxon 3-D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dance Dance Revolution Universe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hyper Street Fighter II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mortal Kombat 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Soulcalibur ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BlazBlue: Calamity Trigger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Power Stone 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ehrgeiz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yie Ar Kung-Fu ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rushing Beat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Last Blade ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fighter's History ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Power Instinct ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Urban Champion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyberbots: Fullmetal Madness ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super Gem Fighter Mini Mix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Outfoxies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Psychic Force ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Arcana Heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Street Fighter Alpha 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Street Fighter Alpha 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Street Fighter III ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Street Fighter III: 2nd Impact ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Final Fight ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tekken Tag Tournament 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Virtua Fighter 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Virtua Fighter 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Virtua Fighter 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Samurai Shodown III ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samurai Shodown IV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samurai Shodown V ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fatal Fury 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fatal Fury 3: Road to the Final Victory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fatal Fury Special ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Real Bout Fatal Fury 2: The Newcomers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Art of Fighting 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Art of Fighting 3: The Path of the Warrior ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| World Heroes 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| World Heroes Perfect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| One Must Fall: 2097 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Star Gladiator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Soulcalibur II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bloody Roar 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fighting Vipers 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marvel vs. Capcom 2: New Age of Heroes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marvel Super Heroes vs. Street Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X-Men vs. Street Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Capcom vs. SNK 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pokkén Tournament ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Time Killers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Saturday Night Slam Masters ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The King of Fighters '97 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| War Gods ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Black Belt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## arcade-game
_Name an arcade video game_

Works on my machine:
- [ ] Computer Space
- [ ] Radar Scope
- [ ] Gravitar
- [ ] Tempest
- [ ] Sinistar
- [ ] Robotron: 2084
- [ ] Warp Warp
- [ ] Darkstalkers
- [ ] Yie Ar Kung-Fu
- [ ] The Last Blade
- [ ] Virtua Fighter
- [ ] Mortal Kombat
- [ ] Killer Instinct
- [ ] other: 

Bit Flip:
- [ ] Warp & Warp
- [ ] Bosconian
- [ ] Crazy Kong
- [ ] Radar Scope
- [ ] Stunt Cycle
- [ ] Crash 'N Score
- [ ] Hi-way
- [ ] Mine Storm
- [ ] Star Castle
- [ ] Urban Champion
- [ ] Power Instinct
- [ ] Mutant Fighter
- [ ] Pit-Fighter
- [ ] Time Killers
- [ ] Warrior
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 0 |
| filter | done | 85 |
| compare | done | 0 |
| escalate | done | 133 |
| merge | done | 57 |
| aliases | done | 163 |
| recall | failed | 66 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## arcade-game
_Name an arcade video game_

Works on my machine:
- [ ] Computer Space
- [ ] Radar Scope
- [ ] Gravitar
- [ ] Tempest
- [ ] Sinistar
- [ ] Robotron: 2084
- [ ] Warp Warp
- [ ] Darkstalkers
- [ ] Yie Ar Kung-Fu
- [ ] The Last Blade
- [ ] Virtua Fighter
- [ ] Mortal Kombat
- [ ] Killer Instinct
- [ ] other: 

Bit Flip:
- [ ] Warp & Warp
- [ ] Bosconian
- [ ] Crazy Kong
- [ ] Radar Scope
- [ ] Stunt Cycle
- [ ] Crash 'N Score
- [ ] Hi-way
- [ ] Mine Storm
- [ ] Star Castle
- [ ] Urban Champion
- [ ] Power Instinct
- [ ] Mutant Fighter
- [ ] Pit-Fighter
- [ ] Time Killers
- [ ] Warrior
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 0 |
| filter | done | 85 |
| compare | done | 0 |
| escalate | done | 133 |
| merge | done | 57 |
| aliases | done | 163 |
| recall | failed | 57 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:21 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Soulcalibur II (Released for arcade (Namco System 246) in 2002 as well as home consoles, so it is arguably arcade-first; however evidence lists it only in fighting categories, and I recall the arcade version preceded home ports, making it a member. Correcting: member true is more accurate.))

- Accepted into their suggested tiers as (auto), no source names them (27): Golden Axe: The Duel, Final Lap, Solvalou, Bloody Roar 2, Lady Bug, Pengo, Rally-X, Gradius, R-Type, Teenage Mutant Ninja Turtles, Ikari Warriors, Captain Commando, Donkey Kong Jr., Joust, BurgerTime, Crazy Climber, Karate Champ, Night Driver, Gran Trak 10, Initial D Arcade Stage, Guitar Freaks, DrumMania, Speed Race, Punch-Out!!, Puzzle Bobble, Puyo Puyo, Space Ace.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/arcade-game.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 15:03 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (30): Soulcalibur II, 19XX: The War Against Destiny, A.D. 2083, APB, ATV Track, AV Hanafuda Hana no Ageman, AV Hanafuda Hana no Christmas Eve, AV2 Mahjong No.1 Bay Bridge no Seijo, AV2 Mahjong No.2 Rouge no Kaori, After Burner Climax, Aggressors of Dark Kombat, Akatsuki Blitzkampf Ausf. Achse, Alien vs. Predator, Avengers in Galactic Storm, Azumanga Daioh Puzzle Bobble, Bad Dudes Vs. DragonNinja, Baseball Stars Professional, Battle Arena Toshinden 2, Beatmania IIDX 10th Style, Beatmania IIDX 18 Resort Anthem, Beatmania IIDX 3rd Style, Beatmania IIDX 5th Style, Beatmania IIDX 6th Style, Beatmania IIDX 7th Style, Beatmania IIDX 8th Style, Beatmania IIDX 9th Style, Beatmania IIDX Club Version, Beatmania IIDX Substream, The Adventures of Robby Roto!, The Amazing Adventures of Mr. F. Lea.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/arcade-game.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

## arcade-game
_Name an arcade video game_

Works on my machine:
- [ ] Computer Space
- [ ] Radar Scope
- [ ] Gravitar
- [ ] Tempest
- [ ] Sinistar
- [ ] Robotron: 2084
- [ ] Warp Warp
- [ ] Darkstalkers
- [ ] Yie Ar Kung-Fu
- [ ] The Last Blade
- [ ] Virtua Fighter
- [ ] Mortal Kombat
- [ ] Killer Instinct
- [ ] other: 

Bit Flip:
- [ ] Warp & Warp
- [ ] Bosconian
- [ ] Crazy Kong
- [ ] Radar Scope
- [ ] Stunt Cycle
- [ ] Crash 'N Score
- [ ] Hi-way
- [ ] Mine Storm
- [ ] Star Castle
- [ ] Urban Champion
- [ ] Power Instinct
- [ ] Mutant Fighter
- [ ] Pit-Fighter
- [ ] Time Killers
- [ ] Warrior
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 0 |
| filter | done | 85 |
| compare | done | 0 |
| escalate | done | 133 |
| merge | done | 57 |
| aliases | done | 55 |
| recall | done | 20 |
| links | done | 0 |
| precision | done | 24 |
| search | done | 2 |
| report | running |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: GuitarFreaks and DrumMania (Names a joint series article rather than a specific arcade release, and the 'GuitarFreaks & DrumMania' alias is only a punctuation variant.).

## Pipeline report

Generated 2026-12-07 05:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/arcade-game.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Crazy Kong; Computer Space): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 245, pass B kept 289 of 3394 harvested lines |
| obvious coverage | PASS | 33/33 obvious answers accepted; skipped: Galaga (its names match 2 different answers); Street Fighter II (its names match 2 different answers); Mortal Kombat (its names match 2 different answers); Tekken (its names match 2 different answers) |
| head recall | PASS | head 52/52 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 84/84 (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/arcade-game-probe.md) |
| link coverage | PASS | 325/336 answers have an article (0 found now) (97%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 336 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 8 | 8 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 35 | 35 |
| Memory leak | 83 | 83 |
| Race condition | 181 | 181 |
| Heisenbug | 27 | 27 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

Source gaps (report only, adopting a source is the owner's call): 0 listed answers the bank lacks; 23 proposed sources exist (design/source-audit/arcade-game.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Crazy Kong**: other: Nintendo licensed Crazy Kong to Falcon for Japan only, and Nintendo took legal action when the cabinets were sold in the US.
- **Works on my machine: Computer Space** (insider): Players who name the first commercial coin-op video game, Nolan Bushnell's 1971 Computer Space, are signalling arcade-history knowledge, and hardly anyone else would reach for it.
- Works on my machine, dropped by the sceptic: Radar Scope: Though the Radar Scope-to-Donkey Kong conversion is a known Nintendo anecdote, it is a specialist trivia fact rather than a widely recognised in-joke or shibboleth, and few would type it as a signalling answer, so the reputation is too thin and it was dropped.

Contenders:

- Bit Flip: Gee Bee: first: Gee Bee was the first video game designed by Toru Iwatani, two years before he created Pac-Man.
- Works on my machine: Robotron: 2084: Insiders name it as a deep cut of early twin-stick design, but it is better known than a true insider pick.
- Works on my machine: Warp & Warp: A Namco maze game that insiders cite as a heisenbug-style deep cut, but its reputation is narrower than the main picks.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## arcade-game
_Name an arcade video game_

Works on my machine:
- [ ] Computer Space
- [ ] Radar Scope
- [ ] Gravitar
- [ ] Tempest
- [ ] Sinistar
- [ ] Robotron: 2084
- [ ] Warp Warp
- [ ] Darkstalkers
- [ ] Yie Ar Kung-Fu
- [ ] The Last Blade
- [ ] Virtua Fighter
- [ ] Mortal Kombat
- [ ] Killer Instinct
- [ ] other: 

Bit Flip:
- [ ] Warp & Warp
- [ ] Bosconian
- [ ] Crazy Kong
- [ ] Radar Scope
- [ ] Stunt Cycle
- [ ] Crash 'N Score
- [ ] Hi-way
- [ ] Mine Storm
- [ ] Star Castle
- [ ] Urban Champion
- [ ] Power Instinct
- [ ] Mutant Fighter
- [ ] Pit-Fighter
- [ ] Time Killers
- [ ] Warrior
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 0 |
| filter | done | 85 |
| compare | done | 0 |
| escalate | done | 133 |
| merge | done | 57 |
| aliases | done | 55 |
| recall | done | 30 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 15 |
| report | running |  |
