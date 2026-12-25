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
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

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

### 2026-12-07 05:17 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (250): Cybiko, Red Jade, SHG Black Point FS 1003/FS 2000, Swinxs, Tele-Fever, XGP, Atari Joystick Controller TV Video Game System, APF TV Fun, Adman Sportsvision TV Game Model 1000, Adman TVG-2600 MK II, Advanced Pico Beena, Amstrad GX4000, VTech ClickStart, Color TV Game Block Breaker, Color TV-Game 15, Color TV-Game 6, Color TV-Game Racing 112, Commodore TV Game 2000K, Commodore TV Game 3000H, Compu-Vision, Computer TV Game, CreatiVision, Dendy, Dingoo A320, Videoton TV Game, Game Pocket Computer, Grandstand, Hobby-Kit Video-Sport, Home Pong, Interton VC 4000, Mentor Colour TV Game, Neo Geo Pocket Color, Nintendo Game & Watch, Occitel 003 Jeu Vidéo Modulaire, Magnavox Odyssey 100, Magnavox Odyssey 200, Magnavox Odyssey 2000, Magnavox Odyssey 2001, Magnavox Odyssey 2100, Magnavox Odyssey 300, Magnavox Odyssey 3000, Magnavox Odyssey 400, Magnavox Odyssey 4000, Magnavox Odyssey 500, Palmtex Super Micro, Parat TV Sport, Pegasus, Philips Tele-Game ES 2201, RDI Halcyon, Razer Forge TV, Sega Nomad, TV Fun Color Model 501, TV Fun Color Model 601, TV Fun Color Model 602, TV Fun Color Model 701, TV Fun Color Model 902, TV Fun Match 405, TV Fun Sportsarama 402, TV Multi-Spiel, TV Scoreboard, TV Scoreboard 888G, TV Spel AU-807, TV Spel T-338, TV Spiel Color SD-050, TV Sport, TV Sport 1004, TV Sport 2002, TV Sport 2004, TV Sport 3006, TV Sport 4010, TV Sport 5010, Nintendo Color TV-Game 6, Talent TV Pong, Tank Battle TV Game H-7, Tele-Match 4, Tele-Pong, Tele-Pong IV, Tele-Spiel 1, Tele-Jeu 6000, Tele-Action mini GMT513, Tele-Ball, Tele-Ball II, Tele-Ball III, Tele-Ball IV, Tele-Games Gunslinger II, Tele-Games Hockey-Jokari, Tele-Games Hockey-Pong, Tele-Games Hockey-Tennis, Tele-Games Hockey-Tennis II, Tele-Games Hockey-Tennis III, Tele-Games Pinball Breakaway, Tele-Games Pong, Tele-Games Pong IV, Tele-Games Pong Sports II, Tele-Games Pong Sports IV, Tele-Games Speedway, Tele-Games Speedway IV, Tele-Games Super Pong, Tele-Games Super Pong IV, Tele-Juego, Tele-Juego Color-10, Tele-Juego Color-4, Tele-Match, Tele-Match 4000, Tele-Match 6000, Tele-Spiel ES 2201, Tele-Spiel ES 2203 Las Vegas, Tele-Spiel ES 2204, Tele-Spiel ES 2207 Travemünde, Tele-Spiel ES 2208 Las Vegas Super Color, Tele-Spiel ES 2218 Las Vegas, Teleball Cassetten System II, Telegioco, Telegioco Color, Telejeu 6 jeux SD 017F, Telejeu SD-043, Telejogo Super Motocross, Telematch Junior, Telematch Nuclear, Telematch TV Sports Color, Telespiel TVS-6, Telesport, Telesport 10, Telesport 5 juegos, Telstar, Telstar Alpha, Telstar Arcade, Telstar Classic, Telstar Colormatic, Telstar Colortron, Telstar Deluxe, Telstar Galaxy, Telstar Gemini, Telstar Marksman, Telstar Ranger, Telstar Regent, Telstar Sportsman, Télélude, Ultra Pong Doubles, V.Smile Pocket, Sears Tele-Games Video Sport, Videopac+ G7400, Videoton TVG, XEGS, Apollo 2001 Color Home Video Game, Apollo 2004 Color Home Video Game, Asaflex 6, Gamatic 7706, Gamatic 8600 Programmable Video Game, Geti-3220, Giocattolo TV Colour Game T-106C, Giochi TV 402, Giochi TV4 401, Giochi TV6 403, Hammerstein TV Games, Hanimex 666, Hobby Kit Video-Sport Super Master, Home T.V. Video Game TG-101, Home TV Game MK2, Home TV Game MK3, Mec TV Games TVG 1000, Micro Genius, NovoKit 2015, OC4, Odyssey 4305, Odyssey 5000, Parat XY-4, Paris Video Couleur CB-812, Paris Video Sport FY 707, Pistol TV Game-1160, Play-O-Tronic, Richin Pong, Robot 4302, Select-A-Game, TV Game 2001, TV Game AU-807, TV Game Adman 2000, TV Game C-2200, TV Game C-3000, TV Game Centre, TV Game EP 460, TV Game EP500, TV Game EP800, TV Game H-915, TV Game H-925, TV Game HVG-220, TV Game PP-150 Giocattolo, TV Game R-1800, TV Game System 10, Tournament 100, Tournament 1000, Tournament 102, Tournament 150, Tournament 200, Tournament 2000, Tournament 2501, Tournament 6 Colour TV Game, Tournament Colour Programmable 5000, Tournament Colour Programmable TV Game 2000, Tournament II De Luxe, Tournament III, Tournament IV, Tournament Mini, Video Action IV Indy 500, Video Action TV Game 1000, Video Action TVG-9000 Grand Prix 77, Video Action VA-II, Video Action VA-III, Video Attack 7, Video Attack TG-7800, Video Game D-5614, Video Game HI-1012, Video Game TVG 204-4, Video Game TVG-202, Video Game TVG-203, Video Game TVG-204, Video Game TVG-5000, Video Game TVG-610, Video Game TVG-8000 Champion 77, Video Game VG-104, Video Games V.G.2, Video Juego Color, Video Match, Video Olympiad, Video Olympiad Colorama, Video Play, Video Raceway, Video SD-050, Video Secam System 4-303, Video Spiel TG-621, Video Sport 104, Video Sport 600, Video Sport 7701, Video Sport 7705, Video Sport 7801, Video Sporter, Video Sporter CTX-4 Color, Video Sporter GXL-4, Video Sporter XTL-4, Video Sports 2000, Video Sports 76, Video Sports 76c, Video Sports 84-6072, Video Sports VS-1, Video Sports VS-5, Video Sports VS-7, Video System FD-3000W, Video Volley, Video game SD-01, tele-sports III.
- Folded into an existing answer as an alias (14): Game Boy Pocket -> Game Boy, Nokia N-Gage QD -> N-Gage, Mega Drive/Genesis -> Sega Genesis, N-Gage QD -> N-Gage, NES-101 -> Nintendo Entertainment System, New-Style NES -> Nintendo Entertainment System, Nintendo 3DS XL -> Nintendo 3DS, Nintendo DSi XL -> Nintendo DSi, PC Engine/TurboGrafx-16 -> TurboGrafx-16, PlayStation 5 Digital Edition -> PlayStation 5, Videopac G7000 -> Magnavox Odyssey 2, Wii Mini -> Wii, Xbox One S -> Xbox One, Xbox One S All-Digital Edition -> Xbox One.
- Rejected to design/inbox-rejected/video-game-console.md: 2.
- Left for you in the Inbox: 134 (134 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:00 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): PSP Go (PSP Go is a model of the PlayStation Portable, so it counts as a variant of that entry rather than a separate console. If kept, the tier would be higher than Memory leak.))

- Accepted into their suggested tiers as (auto), no source names them (30): APF-M1000, PC Engine LT, Nintendo Switch Lite, Panasonic Q, PlayStation 4 Pro, PlayStation 5 Pro, TV Scoreboard 60-3051, Tandy Memorex VIS, CX.306 Super 10 Color, Colour Match XK-500C, Colour Pistol TV Game, Colour Programagame, Colour T.V. Games TV 01, Colour TV Game 4 plus 2, Colour TV Game 8881, Colour TV Game C-2300, Colour TV Game H-906, Colour TV Game MK 10, Colour TV Game MK 6, Colour Video Game 9012, Colour Video Sports Centre 4600, Colour Video Sports Game TV 9006, Colourscore, Colourshot, Coloursports, D-5996 Programmable TV Game Console, FS-Spiel TVG-204, FS4 Fernsehspiel, Fernseh Spiel TVG 2006, BSS 01.
- Folded into an existing answer as an alias (2): Xbox Series X/S -> Xbox Series X, NEC PC-FX -> PC-FX.
- Rejected to design/inbox-rejected/video-game-console.md: 1.
- Left for you in the Inbox: 116 (116 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:29 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (26): Chameleon, Anbernic RG351, Anbernic RG35XXSP, Anbernic RG552, Ayn Odin, GPD XD, JXD S5100, Retroid Pocket 2, TRDR Pocket, Computer Mah-jong Yakuman, EVO Smart Console, PSP Go, Pong, TV Scoreboard 60-9005, Convoy 7706, Federal 7620, Gamatic 7704, Coleco Gemini, Mega Kid MK-1000, MoMA Eve, OMNI Entertainment System, Power Player Super Joy III, Retro Duo, TeraDrive, ZX Touch, Zemmix.
- Folded into an existing answer as an alias (1): Twin Famicom -> Nintendo Entertainment System.
- Rejected to design/inbox-rejected/video-game-console.md: 2.
- Left for you in the Inbox: 102 (102 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:49 UTC (Sonnet; its 89 unsure to Opus, which answered 86; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (81): CT510, Mega Drive/Genesis Mini, Most Exciting Home Video Game, Nvidia Shield, Nvidia Shield TV, OnLive Game System, P/ECE, Pandora, Pong & Tank, Pong Doubles, TV Master Mk 8, TV Master Mark II, TV Master Mk IV, TV Scoreboard 60-3052, TV Scoreboard 60-3055, TV Scoreboard 60-3056, TV Scoreboard 60-3057, TV Scoreboard 60-3060, TV Scoreboard 60-3061, TV Scoreboard 60-9001, Tele-Match Cassette, Tele-Match Cassette 1, Tele-Match Cassette 2, Tele-Match Cassette 3, Tele-Match Cassette 4, Tele-Match Cassette B, Tele-Match Cassette C, Teleplay, 106C Colour Video Sport, 406-6 Color TV Sports Video Game, 41N, 4A Video Game, 4A-8, 6IN, 7N TV game, BN/CL-1010, BTVG-JM888, C-2600 Colour, C-4010, C-4016, C4002, C4003, CTX-2000 programmable video computer, CX-303, CX-336 Game Cassette System, CX.302, CX.340, Colour Cartridge, Colour Programmable SD070, Colour Video Sport, Colourscore II, Computerized Ping Pong kit, Convoy 7600, D-5614, FS-404, Gamatic 7600, Game Brain, GamePop, Giochi TV ART.0400/0412, Hide-Away TV Game, Hockey Pong, OC 7000 Bataille de Tanks, Select-A-Game Machine, Tank II, Video Action, Video Ball Game Kit, Video World Of Sports, 4200n, HK 1350, JV 1002, OC 5000, OC 6000, SD 90, TELE-SET GTV 881, TVG 200, TVG 209, Teleball-Cassetten-System, W TV 4, video sports, Elektor TV Games Computer, XGameStation series.
- Folded into an existing answer as an alias (3): Super Famicom Naizou TV SF1 -> Super Nintendo Entertainment System, Xbox One X -> Xbox One, Atari 2600+ -> Atari 2600.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/video-game-console.md: 11.
- Left for you in the Inbox: 7 (6 unsure, 0 proposed aliases, 0 titles to name, 1 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:13 UTC (Sonnet; its 247 unsure to Opus, which answered 227; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): Rowtron (Listed on the 1292 Advanced Programmable Video System page as a rebrand of that console, so an alias/variant of another console.); 3D Gamate (Listed on Arcadia 2001 and 1292 APVS pages as a clone/variant; not a distinct console on its own, likely a 3D-glasses accessory/variant. Unsure it is a real console.); Allied Leisure Name of the Game (No source; I'm unsure it exists as a console. Allied Leisure made arcade games and Pong-style units, and 'Name of the Game' sounds like a game title, not a console.))

- Accepted into their suggested tiers as (auto), no source names them (143): Astro City Mini, Atari 7800+, Atari Flashback 2, Atari Gamestation Pro, Binatone TV Master, Bit System, CCE Supergame VG-2800, Capcom Home Arcade, ColecoVision Flashback, Dynavision, Egret II Mini, Evercade EXP, Hanimex HMG-2650, HyperMegaTech Super Pocket, Intellivision Flashback, Master System Evolution, MobiGo, Neo Geo Mini, Phantom System, Philips Tele-Spiel ES-2201, PolyStation, Sega Genesis Mini 2, Videomaster Home T.V. Game, Active Game Master, Activision 10-in-1, Arcade Action, Arcade Gold featuring Pac-Man, Arcade Motion Classic, Arcade Motion Dual, Asder PC 95, Astro City Mini V, Atari 10-in-1 TV Games, Atari 2600 Tiny Arcade, Atari Flashback 12 Gold, Atari Flashback 3, Atari Flashback 4, Atari Flashback 5, Atari Flashback 50th Anniversary Edition, Atari Flashback 6, Atari Flashback 64, Atari Flashback 7, Atari Flashback 8, Atari Flashback 9, Atari Flashback Portable, Atari Flashback X, Atari Micro Player, Atari Pocket Player, Bemani Pocket, Bitman, Classiq N, Coleco Sonic, Crazy Boy, Creation, Cyber Boy, DISCover, Digitron Wireless Xtreme, Dinostar, Dr.Boy, Evercade Nexus, FC Compact, Family FR102 / FR202, Family Game, Fugi Home Game Computer, GA-3060, Gamax, Game Console R33S, R35S/R36S, Game Gear Micro, Game Player, Game Station, GameForce, GameForce Ace, Generation NEX, Genesis Gencore, Geniecom, Go Retro! Portable, Gold Leopard King, GunBoy, Handy FamiEight, IQ301 Computer Game, IQ502, Intellivision 10 TV Play Power, Intellivision 25 TV Play Power, Intellivision Sprint, Intellivision X2 15 TV Play Power, Inteltron 7000, Kenga KenKid, Kibord K-001, Leapster TV, Legends Core, Legends Flashback, Leonardo, Little Master, Magic Computer, Mega Joy, MegaRetroN HD, Micro Genius IQ-201, Mitashi Game In Champ, My Arcade Micro Player, N-Joypad/CD3900, NASA Entertainment Computer System, Neo-Fami, Nichi-man, OC-2000, Pac-Man Connect and Play, PocketFami, PocketStation, Retro Duo Portable, RetroN 1, RetroN 2, RetroN 3 HD, Rumble Station, SNES-101, Sega Genesis Classic Game Console, Sega Mega Drive Mini 2, Sega Mega Drive/Genesis PlayTV Legends, Sega Mega Drive/Genesis PlayTV Legends Volume II, Soccer Station, Spica, Subor SB 978, Subor SB-218, SupaBoy Portable Pocket Console, SupaRetroN HD, Super Com 72, Super Com SP-60, Super Pocket, Super Retro Trio, Super Retro-Cade, Namco Plug & Play, Turbo Game, Turbo Touch 360, Turbotronic, Uzebox, VG Pocket Max, V~Com, V~Com Portable, Wi Vision, Wintech, WizKid, X Play Vintage, Yobo FC, Zemmix Mini, Zemmix Super Mini.
- Folded into an existing answer as an alias (60): Apple Bandai Pippin -> Apple Pippin, Acetronic MPU-1000 -> Advanced Programmable Video System, Audiosonic PP-1292 -> Advanced Programmable Video System, New Nintendo 3DS XL -> Nintendo 3DS, Nintendo Switch OLED Model -> Nintendo Switch, Palladium Video-Computer-Game -> Advanced Programmable Video System, Polyvox Atari 2600 -> Atari 2600, Radofin 1292 Advanced Programmable Video System -> Advanced Programmable Video System, Sega Genesis CDX -> Sega Genesis, Tectoy Mega Drive 4 -> Sega Genesis, Tunix Home Arcade -> Arcadia 2001, Victor Wondermega -> Sega Genesis, Voltmace Database -> Advanced Programmable Video System, Acetronic -> Advanced Programmable Video System, Advision Home Arcade -> Arcadia 2001, Bandai Arcadia 2001 -> Arcadia 2001, WonderSwan / WonderSwan Color -> WonderSwan, Cosmos -> Arcadia 2001, Dendy Classic -> Dendy, Dendy Classic-2 -> Dendy, Dendy Junior -> Dendy, Dendy Junior II -> Dendy, Educat -> Arcadia 2001, Ekusera -> Arcadia 2001, Hanimex HMG-1292 Advanced Programmable Video System -> Advanced Programmable Video System, Hanimex HMG-1392 Advanced Programmable Video System -> Advanced Programmable Video System, Home Arcade Centre -> Arcadia 2001, Home Entertainment Centre Ch-50 -> Arcadia 2001, ITMC MPT-03 -> Arcadia 2001, Intelligent Game MPT-03 -> Arcadia 2001, Intercord XL 2000 System -> Arcadia 2001, Intervision 2001 -> Arcadia 2001, Jeu Video TV -> Advanced Programmable Video System, Lansay 1392 -> Advanced Programmable Video System, PP-1292 Advanced Programmable Video System -> Advanced Programmable Video System, PP-1392 Advanced Programmable Video System -> Advanced Programmable Video System, Polybrain Video Computer Game -> Arcadia 2001, Poppy MPT-03 Tele Computer Spiel -> Arcadia 2001, Prestige Video Computer Game MPT-03 -> Arcadia 2001, Robdajet MPT-03 -> Arcadia 2001, Rowtron 2000 -> Arcadia 2001, Schmid TVG-2000 -> Arcadia 2001, Sheen Home Video Centre 2001 -> Arcadia 2001, Soundic MPT-03 -> Arcadia 2001, Super Play Computer 4000 -> Advanced Programmable Video System, Super-Space -> Advanced Programmable Video System, Tedelex Home Arcade -> Arcadia 2001, Tele Computer -> Advanced Programmable Video System, Television Computer System -> Advanced Programmable Video System, Tempest MPT-03 -> Arcadia 2001, Tobby MPT-03 -> Arcadia 2001, Trakton Computer Video Game -> Arcadia 2001, Tryom Video Game Center -> Arcadia 2001, UVI Compu-Game -> Arcadia 2001, VC 4000 -> Interton VC 4000, VC-6000 -> Advanced Programmable Video System, Video Computer H-21 -> Advanced Programmable Video System, Video Master -> Arcadia 2001, Vidéo Ordinateur MPT-05 -> Advanced Programmable Video System, Wiz -> GP2X Wiz.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/video-game-console.md: 155.
- Left for you in the Inbox: 42 (42 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (17): Colour Video Sport 106C -> Colour Video Sport, Hide Away Colour TV game -> Hide-Away TV Game, Gradiente Phantom System -> Phantom System, Atari Flashback 2+ -> Atari Flashback 2, Atari Flashback Portable 2.0 -> Atari Flashback Portable, Atari Flashback Portable 3.0 -> Atari Flashback Portable, Atari Flashback Portable 4.0 -> Atari Flashback Portable, Intellivision 10 2nd Edition TV Play Power -> Intellivision 10 TV Play Power, Magic Computer PC-95 -> Magic Computer, Super Pocket Activision Edition -> Super Pocket, Super Pocket Atari Edition -> Super Pocket, Super Pocket Capcom Edition -> Super Pocket, Super Pocket Data East Edition -> Super Pocket, Super Pocket Neo Geo Edition -> Super Pocket, Super Pocket Rare Edition -> Super Pocket, Super Pocket Taito Edition -> Super Pocket, Super Pocket Technōs Edition -> Super Pocket.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/video-game-console.md: 3.
- Left for you in the Inbox: 22 (22 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
