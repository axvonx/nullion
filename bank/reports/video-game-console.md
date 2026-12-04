# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## video-game-console

218 candidates; 170 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Chameleon ⚠ counts said off-by-one | 12 | 526 | 177 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| Merlin ⚠ counts said npe | 0 | 245 | 176 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Wii | 7 | 144 | 16 | 0.77 | npe | counts | off-by-one | — |
| Xbox | 24 | 80 | 20 | 0.76 | npe | counts | off-by-one | — |
| Jungle ⚠ counts said npe | 1 | 220 | 39 | 0.75 | heisenbug | judge (override) | heisenbug | — |
| Atari 2600 | 0 | 17 | 191 | 0.61 | npe | counts | off-by-one | — |
| PlayStation | 3 | 46 | 12 | 0.60 | npe | counts | off-by-one | — |
| HyperScan | 0 | 88 | 8 | 0.50 | leak | counts | race | — |
| Game Master | 0 | 36 | 17 | 0.49 | leak | counts | race | — |
| Mojo | 0 | 26 | 17 | 0.47 | leak | counts | race | — |
| Control-Vision ⚠ counts said leak | 0 | 19 | 18 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| Nintendo Entertainment System ⚠ counts said leak | 1 | 5 | 16 | 0.41 | off-by-one | judge (override) | off-by-one | — |
| Xbox One ⚠ counts said leak | 3 | 11 | 3 | 0.41 | off-by-one | judge (override) | off-by-one | — |
| Master System | 5 | 11 | 1 | 0.39 | leak | counts | npe | — |
| Xbox 360 ⚠ counts said leak | 2 | 24 | 1 | 0.39 | off-by-one | judge (override) | off-by-one | — |
| Video Challenger | 0 | 8 | 15 | 0.38 | leak | counts | race | — |
| CD-i | 3 | 8 | 2 | 0.37 | heisenbug | judge | heisenbug | — |
| PlayStation 3 ⚠ counts said leak | 1 | 15 | 2 | 0.35 | off-by-one | judge (override) | off-by-one | — |
| Game Boy ⚠ counts said leak | 0 | 15 | 4 | 0.33 | off-by-one | judge (override) | off-by-one | — |
| My Vision | 0 | 9 | 5 | 0.31 | heisenbug | judge | heisenbug | — |
| Nintendo Switch | 0 | 8 | 4 | 0.29 | off-by-one | judge | off-by-one | — |
| Halcyon | 0 | 7 | 4 | 0.28 | race | judge | race | — |
| Microvision | 0 | 10 | 2 | 0.26 | race | counts | race | — |
| Dreamcast | 9 | 1 | 0 | 0.25 | off-by-one | judge | off-by-one | — |
| Game & Watch | 0 | 5 | 3 | 0.24 | npe | judge | npe | — |
| Nintendo 3DS | 0 | 6 | 2 | 0.23 | off-by-one | judge | off-by-one | — |
| 3DO | 0 | 3 | 2 | 0.19 | leak | judge | leak | — |
| PlayStation Portable | 0 | 4 | 1 | 0.17 | off-by-one | judge | off-by-one | — |
| Nintendo DS | 0 | 9 | 0 | 0.17 | off-by-one | judge | off-by-one | — |
| Mi2 | 0 | 1 | 3 | 0.16 | heisenbug | judge | heisenbug | — |
| Sega Genesis | 2 | 0 | 1 | 0.15 | npe | judge | npe | — |
| Sega Saturn | 2 | 1 | 0 | 0.15 | npe | judge | npe | — |
| Game Gear | 0 | 2 | 1 | 0.13 | npe | judge | npe | — |
| N-Gage | 0 | 2 | 1 | 0.13 | race | judge | race | — |
| PlayStation 2 | 0 | 5 | 0 | 0.13 | off-by-one | judge | off-by-one | — |
| Amiga CD32 | 3 | 0 | 0 | 0.12 | race | judge | race | — |
| Super Nintendo Entertainment System | 1 | 0 | 1 | 0.11 | off-by-one | judge | off-by-one | — |
| Game Gadget | 0 | 0 | 3 | 0.11 | race | judge | race | — |
| PlayStation 5 | 0 | 1 | 1 | 0.10 | off-by-one | judge | off-by-one | — |
| Wii U | 0 | 1 | 1 | 0.10 | npe | judge | npe | — |
| Game Boy Advance | 0 | 3 | 0 | 0.10 | off-by-one | judge | off-by-one | — |
| Nintendo DSi | 0 | 3 | 0 | 0.10 | leak | judge | leak | — |
| PlayStation 4 | 0 | 3 | 0 | 0.10 | off-by-one | judge | off-by-one | — |
| Playdate | 0 | 3 | 0 | 0.10 | race | judge | race | — |
| Xbox Series X | 0 | 3 | 0 | 0.10 | off-by-one | judge | off-by-one | — |
| GameCube | 2 | 0 | 0 | 0.10 | off-by-one | judge | off-by-one | — |
| CDTV | 0 | 2 | 0 | 0.08 | leak | judge | leak | — |
| Nintendo 64 | 0 | 0 | 1 | 0.05 | off-by-one | judge | off-by-one | — |
| Intellivision | 0 | 1 | 0 | 0.05 | npe | judge | npe | — |
| Neo Geo | 0 | 1 | 0 | 0.05 | npe | judge | npe | — |
| TurboGrafx-16 | 0 | 1 | 0 | 0.05 | npe | judge | npe | — |
| PlayStation Vita | 0 | 1 | 0 | 0.05 | off-by-one | judge | off-by-one | — |
| V.Flash | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Virtual Boy | 0 | 1 | 0 | 0.05 | womm | pin | npe | — |
| Wonder Wizard | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Cybiko | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Atari 5200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Atari 7800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Atari Jaguar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Atari Lynx ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Atari XEGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Atari Cosmos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atari Flashback ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Atari VCS (2021 console) ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ameprod Television Game 10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bally Astrocade ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bandai Super Vision 8000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Barcode Battler | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Casio Loopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cassette Vision ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super Cassette Vision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coleco Telstar Arcade ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Coleco Telstar Marksman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ColecoVision ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| C64 Direct-to-TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Entex Adventure Vision ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Entex Select-A-Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Epoch Game Pocket Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Evercade ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Evercade VS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FM Towns Marty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fairchild Channel F ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GP2X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GP2X Wiz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GP32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GX4000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gakken Compact Vision TV Boy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gamate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Game Boy Advance SP ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Game Boy Color ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Game Boy Micro ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Game Wave Family Entertainment System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Game.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GameKing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GameStick ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gameroom Tele-Pong ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Genesis Nomad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gizmondo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IQue Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intellivision Amico ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Interton Video 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interton Video 2400 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interton Video 2501 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interton Video 2800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interton Video 3000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interton Video 3001 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interton Video Computer 4000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LeapFrog Didj ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Leapster ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Leapster Explorer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LeapTV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Leisure Vision ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Magnavox Odyssey ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Mega Duck ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mega Sg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NES Classic Edition ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super NES Classic Edition ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Neo Geo CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Neo Geo Pocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Neo Geo X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nex Playground ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nintendo 2DS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| New Nintendo 2DS XL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nintendo Switch 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nvidia Shield Portable ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PC Engine SuperGrafx ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TurboDuo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TurboExpress ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TurboGrafx-16 Mini ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PC-FX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PlayStation Classic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pokémon Mini ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Polymega ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PV-1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Palmtex Portable Videogame System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Philips Videopac+ G7400 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panasonic M2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ping-O-Tronic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| R-Zone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RCA Studio II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Romtec Colorvision ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SG-1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sega Genesis Mini ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sega Pico ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sega Zone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super A'Can ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SwanCrystal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WonderSwan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WonderSwan Color ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tapwave Zodiac ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tomytronic 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Telejogo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Telejogo II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Telescore 750 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Terebikko ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Turnir ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VideoSport MK2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| View-Master Interactive Vision ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VTech CreatiVision ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VTech Socrates ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| V.Smile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vectrex ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Watara Supervision ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xavix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZX Spectrum Vega ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zeebo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stunt Cycle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thumby ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Design Master Denshi Mangajuku ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Advanced Programmable Video System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Action Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Coleco Telstar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Color TV-Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Konix Multisystem ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LaserActive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Magnavox Odyssey 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ouya ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PlayStation TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Playdia ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Philips Tele-Game series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TV Tennis Electrotennis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple Pippin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Arcadia 2001 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New Nintendo 3DS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Atari 2700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atari Game Brain ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Children's Discovery System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dingoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digi Casse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fuze Tomahawk F1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game Axe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hasbro iON ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Palladium Tele-Cassetten Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pixter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pocket Dream Console ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Jade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHG Black Point FS 1003/FS 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ultravision Video Arcade System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arduboy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Logitech G Cloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Caanoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GCW Zero ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Swinxs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tele-Fever ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VG Pocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XGP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atari Joystick Controller TV Video Game System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anbernic RG351 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Anbernic RG35XXSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Anbernic RG552 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ayn Odin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GPD XD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JXD S5100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Retroid Pocket 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TRDR Pocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CT510 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Computer Mah-jong Yakuman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EVO Smart Console ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Game Boy (counts said leak, now off-by-one), Nintendo Entertainment System (counts said leak, now off-by-one), PlayStation 3 (counts said leak, now off-by-one), Xbox 360 (counts said leak, now off-by-one), Xbox One (counts said leak, now off-by-one), Chameleon (counts said off-by-one, now heisenbug), Jungle (counts said npe, now heisenbug), Merlin (counts said npe, now heisenbug), Control-Vision (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:13 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/video-game-console.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Barcode Battler; Virtual Boy): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/video-game-console.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 174, pass B kept 214 of 981 harvested lines |
| obvious coverage | PASS | 34/34 obvious answers accepted; skipped: Nintendo 3DS (its names match 2 different answers) |
| head recall | PASS | 72/77 real probe answers playable (94%); 0 Inbox-only, 5 added to the Inbox; misses: Videosmart, Benesse Pocket Challenge V2, Atari Home Pong, Mattel Intellivision II, Sears Tele-Games (design/recall/video-game-console-probe.md) |
| link coverage | PASS | 196/196 answers have an article (196 found now) (100%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 196 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 20 | 20 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 20 | 20 |
| Memory leak | 33 | 33 |
| Race condition | 102 | 102 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 27.

Source gaps (report only, adopting a source is the owner's call): 6 listed answers the bank lacks; 2 proposed sources exist (design/source-audit/video-game-console.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Barcode Battler**: Epoch's 1991 Japanese handheld read game data from barcodes printed on cards, so almost nobody would think to name it, yet it is a documented real console.
- **Works on my machine: Virtual Boy**: Nintendo's 1995 red-monochrome 3D headset is the famous flop that show-offs retell, and its sideways-stand design is a well-known in-joke.

Contenders:

- Bit Flip: Terebikko: A Japanese children's TV-linked console that is real and documented but almost unknown outside Japan.
- Bit Flip: Tomytronic 3D: Tomy's early-1980s handheld with a stereoscopic display is a real oddity that few would name.
- Bit Flip: Ultravision Video Arcade System: A little-documented 1980s home system that is real but would almost never come up in a quiz.
- Works on my machine: Vectrex: Its built-in vector monitor and cult following make it a clever pick, though it is less of a retold story than the Virtual Boy.
- Works on my machine: Atari Jaguar: The 'Do the math' ad and its failure are a famous story, but it is more widely known than a true show-off pick.
- Works on my machine: Fairchild Channel F: As the first cartridge-based home console it is a trivia-nerd favourite, though it is more of a fact than a cult story.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## video-game-console
_Name a video game console_

Works on my machine:
- [ ] Vectrex
- [ ] Fairchild Channel F
- [ ] Virtual Boy
- [ ] Atari Jaguar
- [ ] other: 

Bit Flip:
- [ ] Barcode Battler
- [ ] Terebikko
- [ ] Tomytronic 3D
- [ ] Super Cassette Vision
- [ ] Ultravision Video Arcade System
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 116 |
| compare | done | 0 |
| escalate | done | 56 |
| merge | done | 21 |
| aliases | done | 56 |
| recall | done | 66 |
| links | done | 0 |
| precision | done | 33 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:12 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): N-Gage, VG Pocket, Videosmart, Benesse Pocket Challenge V2, Atari Home Pong, Mattel Intellivision II.
- Folded into an existing answer as an alias (1): Sears Tele-Games -> Atari 2600.
- Rejected to design/inbox-rejected/video-game-console.md: 0.
- Left for you in the Inbox: 20 (20 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:20 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/video-game-console.md: 0.
- Left for you in the Inbox: 21 (21 unsure, 0 titles to name, 0 clash with a tiered name).
