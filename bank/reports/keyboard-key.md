# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: key, keyboard.

## keyboard-key

305 candidates; 131 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| A | 1430 | 9984 | 95101 | 1.00 | off-by-one | counts | off-by-one | — |
| S | 350 | 650 | 20886 | 0.98 | off-by-one | counts | off-by-one | — |
| News ⚠ counts said off-by-one | 163 | 969 | 19999 | 0.98 | heisenbug | judge (override) | heisenbug | — |
| New ⚠ counts said off-by-one | 163 | 969 | 19999 | 0.98 | race | judge (override) | race | — |
| Fn | 247 | 692 | 13356 | 0.96 | off-by-one | counts | npe | — |
| Ctrl | 181 | 662 | 12597 | 0.94 | off-by-one | counts | npe | — |
| 2 | 223 | 234 | 18059 | 0.90 | off-by-one | counts | off-by-one | — |
| Support ⚠ counts said off-by-one | 189 | 288 | 11917 | 0.89 | heisenbug | judge (override) | heisenbug | — |
| 1 | 306 | 156 | 18738 | 0.89 | off-by-one | counts | off-by-one | — |
| E | 164 | 266 | 13056 | 0.88 | off-by-one | counts | off-by-one | — |
| Select ⚠ counts said off-by-one | 70 | 518 | 9642 | 0.88 | race | judge (override) | race | — |
| Search | 58 | 517 | 5034 | 0.85 | npe | counts | leak | — |
| Power | 35 | 393 | 9103 | 0.84 | npe | counts | npe | — |
| 0 | 255 | 136 | 7221 | 0.84 | npe | counts | off-by-one | — |
| Shift | 16 | 1201 | 4334 | 0.84 | npe | counts | off-by-one | — |
| 3 | 134 | 133 | 11474 | 0.83 | npe | counts | off-by-one | — |
| Find ⚠ counts said npe | 68 | 164 | 15137 | 0.83 | race | judge (override) | race | — |
| Video ⚠ counts said npe | 23 | 511 | 5840 | 0.82 | race | judge (override) | race | — |
| I | 109 | 93 | 10387 | 0.80 | npe | counts | off-by-one | — |
| Open ⚠ counts said npe | 28 | 198 | 9770 | 0.79 | race | judge (override) | race | — |
| 4 | 103 | 114 | 6619 | 0.79 | npe | counts | off-by-one | — |
| Sun Props ⚠ counts said npe | 37 | 164 | 8310 | 0.79 | heisenbug | judge (override) | heisenbug | — |
| Ident ⚠ counts said npe | 15 | 607 | 2659 | 0.79 | heisenbug | judge (override) | heisenbug | — |
| End | 39 | 130 | 8532 | 0.78 | npe | counts | npe | — |
| Tools ⚠ counts said npe | 23 | 143 | 8562 | 0.76 | race | judge (override) | race | — |
| Presentation ⚠ counts said npe | 39 | 51 | 26010 | 0.76 | heisenbug | judge (override) | heisenbug | — |
| T | 251 | 80 | 2086 | 0.76 | npe | counts | off-by-one | — |
| 5 | 72 | 62 | 6740 | 0.75 | npe | counts | off-by-one | — |
| Alt | 42 | 97 | 4542 | 0.74 | npe | counts | npe | — |
| Browser Forward | 16 | 245 | 2666 | 0.74 | npe | counts | leak | — |
| N | 65 | 82 | 3616 | 0.73 | npe | counts | off-by-one | — |
| Compose ⚠ counts said npe | 9 | 383 | 1501 | 0.72 | race | judge (override) | race | — |
| ATTN ⚠ counts said npe | 4 | 158 | 9690 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| Word ⚠ counts said npe | 31 | 136 | 2056 | 0.71 | heisenbug | judge (override) | heisenbug | — |
| Audio Record ⚠ counts said npe | 50 | 86 | 2477 | 0.71 | race | judge (override) | race | — |
| Execute ⚠ counts said npe | 38 | 59 | 5207 | 0.71 | heisenbug | judge (override) | heisenbug | — |
| 8 | 90 | 43 | 3602 | 0.71 | npe | counts | off-by-one | — |
| Assistant ⚠ counts said npe | 1 | 379 | 3475 | 0.70 | race | judge (override) | race | — |
| D | 34 | 85 | 2249 | 0.69 | npe | counts | off-by-one | — |
| K | 15 | 110 | 2961 | 0.69 | npe | counts | off-by-one | — |
| 6 | 79 | 33 | 3967 | 0.69 | npe | counts | off-by-one | — |
| M | 15 | 160 | 1579 | 0.69 | npe | counts | off-by-one | — |
| X | 44 | 87 | 1440 | 0.69 | npe | counts | off-by-one | — |
| Henkan ⚠ counts said npe | 18 | 74 | 3639 | 0.68 | heisenbug | judge (override) | heisenbug | — |
| G | 87 | 16 | 7883 | 0.68 | npe | counts | off-by-one | — |
| C | 77 | 44 | 1890 | 0.68 | npe | counts | off-by-one | — |
| 7 | 50 | 33 | 3341 | 0.67 | npe | counts | off-by-one | — |
| Play | 6 | 64 | 5461 | 0.66 | npe | counts | npe | — |
| O | 37 | 35 | 2866 | 0.66 | npe | counts | off-by-one | — |
| Break | 20 | 83 | 1358 | 0.65 | npe | counts | leak | — |
| Equal | 8 | 115 | 1511 | 0.65 | npe | counts | npe | — |
| B | 32 | 40 | 1865 | 0.64 | npe | counts | off-by-one | — |
| Enter | 243 | 13 | 1408 | 0.64 | npe | counts | off-by-one | — |
| R | 16 | 50 | 1946 | 0.63 | npe | counts | off-by-one | — |
| Help | 25 | 18 | 4883 | 0.63 | npe | counts | leak | — |
| 9 | 33 | 20 | 2643 | 0.62 | npe | counts | off-by-one | — |
| Camera ⚠ counts said npe | 5 | 59 | 2288 | 0.61 | race | judge (override) | race | — |
| Option | 114 | 18 | 908 | 0.61 | npe | counts | npe | — |
| P | 32 | 24 | 1625 | 0.61 | npe | counts | off-by-one | — |
| H | 55 | 23 | 962 | 0.60 | npe | counts | off-by-one | — |
| Home | 12 | 84 | 515 | 0.60 | npe | counts | npe | — |
| Meeting ⚠ counts said npe | 2 | 73 | 2024 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| Setup ⚠ counts said npe | 22 | 27 | 1338 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| Period | 12 | 32 | 1599 | 0.59 | npe | counts | npe | — |
| Meta | 12 | 40 | 1160 | 0.59 | npe | counts | npe | — |
| Delete | 48 | 32 | 453 | 0.59 | npe | counts | npe | — |
| Calculator | 9 | 35 | 1568 | 0.58 | npe | counts | leak | — |
| Command | 120 | 14 | 590 | 0.58 | npe | counts | npe | — |
| Terminal ⚠ counts said npe | 9 | 54 | 771 | 0.58 | race | judge (override) | race | — |
| Q | 8 | 42 | 1194 | 0.58 | npe | counts | off-by-one | — |
| U | 25 | 20 | 1023 | 0.57 | npe | counts | off-by-one | — |
| V | 26 | 20 | 971 | 0.57 | npe | counts | off-by-one | — |
| F | 38 | 16 | 936 | 0.57 | npe | counts | off-by-one | — |
| Save ⚠ counts said npe | 43 | 12 | 1178 | 0.57 | race | judge (override) | race | — |
| L | 11 | 28 | 1022 | 0.56 | npe | counts | off-by-one | — |
| Insert | 24 | 21 | 780 | 0.56 | npe | counts | leak | — |
| Market ⚠ counts said leak | 1 | 63 | 1373 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| Super | 9 | 36 | 639 | 0.55 | leak | counts | leak | — |
| Send | 40 | 17 | 483 | 0.55 | leak | counts | race | — |
| Music | 0 | 113 | 584 | 0.53 | leak | counts | race | — |
| Battery | 10 | 24 | 512 | 0.52 | leak | counts | race | — |
| Stop | 17 | 13 | 625 | 0.51 | leak | counts | leak | — |
| Clear | 39 | 3 | 1512 | 0.50 | leak | counts | race | — |
| Phone | 3 | 44 | 301 | 0.50 | leak | counts | race | — |
| Cancel | 4 | 31 | 308 | 0.49 | leak | counts | leak | — |
| J ⚠ counts said leak | 10 | 18 | 321 | 0.49 | off-by-one | judge (override) | off-by-one | — |
| W ⚠ counts said leak | 8 | 11 | 692 | 0.48 | off-by-one | judge (override) | off-by-one | — |
| Travel ⚠ counts said leak | 2 | 27 | 518 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| Y ⚠ counts said leak | 30 | 8 | 307 | 0.48 | off-by-one | judge (override) | off-by-one | — |
| Bluetooth | 7 | 37 | 95 | 0.47 | leak | counts | race | — |
| Refresh | 4 | 31 | 183 | 0.47 | leak | counts | leak | — |
| Z ⚠ counts said leak | 7 | 15 | 322 | 0.47 | off-by-one | judge (override) | off-by-one | — |
| Hyper | 2 | 24 | 385 | 0.47 | womm | pin | heisenbug | — |
| Dup ⚠ counts said leak | 4 | 21 | 283 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| Menu | 20 | 24 | 61 | 0.46 | leak | counts | leak | — |
| Begin ⚠ counts said leak | 20 | 2 | 978 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| Pictures | 4 | 14 | 298 | 0.44 | leak | counts | race | — |
| F1 | 10 | 2 | 1383 | 0.44 | leak | counts | npe | — |
| Jump ⚠ counts said leak | 12 | 5 | 215 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Exit | 21 | 4 | 175 | 0.41 | leak | counts | race | — |
| Mail | 9 | 18 | 45 | 0.41 | leak | counts | leak | — |
| Ro ⚠ counts said leak | 5 | 12 | 114 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| WLAN | 3 | 20 | 58 | 0.39 | leak | counts | race | — |
| Shop ⚠ counts said leak | 0 | 17 | 190 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| Function key | 13 | 11 | 23 | 0.36 | leak | counts | npe | — |
| Spell ⚠ counts said leak | 2 | 11 | 84 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Escape ⚠ counts said leak | 3 | 4 | 192 | 0.35 | off-by-one | judge (override) | off-by-one | — |
| Sleep | 9 | 2 | 138 | 0.34 | leak | counts | leak | — |
| WWW | 5 | 2 | 177 | 0.33 | leak | counts | race | — |
| Gold ⚠ counts said leak | 0 | 4 | 329 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Insert Line | 1 | 3 | 132 | 0.30 | race | counts | heisenbug | — |
| Wake Up | 4 | 4 | 37 | 0.30 | race | counts | race | — |
| Reply | 4 | 2 | 77 | 0.30 | race | counts | heisenbug | — |
| Webcam | 4 | 3 | 27 | 0.27 | race | counts | race | — |
| On-Screen Keyboard | 1 | 14 | 6 | 0.26 | race | counts | heisenbug | — |
| Space bar ⚠ counts said race | 3 | 5 | 13 | 0.26 | off-by-one | judge (override) | off-by-one | — |
| Suspend | 14 | 0 | 37 | 0.24 | race | counts | race | — |
| F2 ⚠ counts said race | 6 | 2 | 14 | 0.24 | npe | judge (override) | npe | — |
| Undo | 3 | 2 | 23 | 0.24 | race | counts | race | — |
| Mode Switch | 0 | 4 | 26 | 0.23 | race | counts | race | — |
| Aspect Ratio | 1 | 1 | 54 | 0.23 | race | counts | heisenbug | — |
| Tilde | 0 | 0 | 244 | 0.22 | race | counts | leak | — |
| Eisu | 1 | 4 | 12 | 0.22 | race | counts | heisenbug | — |
| Eject ⚠ counts said heisenbug | 3 | 1 | 24 | 0.22 | leak | judge (override) | leak | — |
| Subtitle | 1 | 1 | 35 | 0.21 | heisenbug | counts | heisenbug | — |
| Tab ⚠ counts said heisenbug | 2 | 1 | 24 | 0.21 | off-by-one | judge (override) | off-by-one | — |
| Minus ⚠ counts said heisenbug | 4 | 0 | 38 | 0.20 | npe | judge (override) | npe | — |
| Dictate | 0 | 0 | 149 | 0.20 | heisenbug | counts | race | — |
| Messenger | 0 | 3 | 17 | 0.20 | heisenbug | counts | race | — |
| Up arrow | 7 | 2 | 3 | 0.19 | npe | judge | npe | — |
| Coffee | 0 | 2 | 21 | 0.19 | bitflip | pin | heisenbug | — |
| Calendar | 0 | 1 | 36 | 0.19 | heisenbug | counts | race | — |
| Arrow keys ⚠ counts said heisenbug | 13 | 2 | 1 | 0.18 | npe | judge (override) | npe | — |
| F5 | 5 | 1 | 6 | 0.18 | npe | judge | npe | — |
| Slash ⚠ counts said heisenbug | 5 | 0 | 17 | 0.18 | npe | judge (override) | npe | — |
| SysRq | 45 | 0 | 2 | 0.18 | heisenbug | counts | heisenbug | — |
| Multiple Candidate | 0 | 0 | 65 | 0.17 | heisenbug | counts | heisenbug | — |
| Backspace | 4 | 1 | 4 | 0.16 | npe | judge | npe | — |
| Mute | 8 | 0 | 7 | 0.16 | npe | judge | npe | — |
| Kanji | 0 | 4 | 4 | 0.16 | race | judge | race | — |
| Comma ⚠ counts said heisenbug | 10 | 0 | 5 | 0.16 | npe | judge (override) | npe | — |
| Zoom In | 0 | 0 | 46 | 0.15 | heisenbug | counts | race | — |
| Fast Forward | 0 | 1 | 16 | 0.15 | heisenbug | counts | race | — |
| Favorites | 1 | 0 | 19 | 0.14 | heisenbug | counts | race | — |
| F3 | 6 | 0 | 5 | 0.14 | npe | judge | npe | — |
| Down arrow | 6 | 0 | 4 | 0.13 | npe | judge | npe | — |
| F4 | 6 | 0 | 4 | 0.13 | npe | judge | npe | — |
| Windows key | 1 | 1 | 4 | 0.13 | npe | judge | npe | — |
| Audio Rewind | 1 | 0 | 12 | 0.13 | heisenbug | counts | race | — |
| Voice Command | 0 | 0 | 21 | 0.12 | heisenbug | counts | heisenbug | — |
| Key Click | 0 | 7 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Task Manager | 0 | 0 | 17 | 0.12 | heisenbug | counts | heisenbug | — |
| F10 | 4 | 0 | 3 | 0.11 | npe | judge | npe | — |
| Memo | 0 | 0 | 14 | 0.11 | heisenbug | counts | heisenbug | — |
| Power Off | 3 | 0 | 3 | 0.10 | leak | judge | leak | — |
| Hibernate | 4 | 0 | 2 | 0.10 | race | judge | race | — |
| Standby | 0 | 0 | 10 | 0.10 | heisenbug | counts | race | — |
| Single Candidate | 0 | 0 | 10 | 0.10 | heisenbug | counts | heisenbug | — |
| Caps Lock | 5 | 0 | 1 | 0.09 | npe | judge | npe | — |
| F8 | 5 | 0 | 1 | 0.09 | npe | judge | npe | — |
| Redo | 0 | 0 | 8 | 0.09 | race | judge | race | — |
| Num Lock | 4 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Keypad Multiply | 4 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Full Screen | 1 | 0 | 3 | 0.08 | race | judge | race | — |
| Program function key | 2 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Volume Down | 3 | 0 | 1 | 0.08 | npe | judge | npe | — |
| Code Input | 0 | 0 | 5 | 0.07 | heisenbug | judge | heisenbug | — |
| Semicolon | 1 | 0 | 2 | 0.07 | leak | judge | leak | — |
| F16 | 1 | 0 | 2 | 0.07 | race | judge | race | — |
| My Computer | 1 | 0 | 2 | 0.07 | race | judge | race | — |
| Han/Yeong | 0 | 1 | 1 | 0.07 | race | judge | race | — |
| F9 | 6 | 0 | 0 | 0.07 | npe | judge | npe | — |
| Home Page | 0 | 0 | 4 | 0.06 | leak | judge | leak | — |
| Zoom Out | 0 | 0 | 4 | 0.06 | race | judge | race | — |
| Clear Line | 0 | 0 | 4 | 0.06 | heisenbug | judge | heisenbug | — |
| Yen | 0 | 0 | 4 | 0.06 | heisenbug | judge | heisenbug | — |
| Brightness Adjust | 0 | 0 | 4 | 0.06 | heisenbug | judge | heisenbug | — |
| Keypad Enter | 5 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Print Screen | 4 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Keypad Divide | 4 | 0 | 0 | 0.06 | leak | judge | leak | — |
| F6 | 4 | 0 | 0 | 0.06 | npe | judge | npe | — |
| F12 | 4 | 0 | 0 | 0.06 | npe | judge | npe | — |
| Backslash | 0 | 0 | 3 | 0.06 | leak | judge | leak | — |
| Katakana/Hiragana/Romaji | 0 | 0 | 3 | 0.06 | race | judge | race | — |
| Media Player | 0 | 0 | 3 | 0.06 | race | judge | race | — |
| Apostrophe | 1 | 0 | 1 | 0.05 | leak | judge | leak | — |
| RF Kill | 1 | 0 | 1 | 0.05 | race | judge | race | — |
| Status key | 1 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Volume Up | 3 | 0 | 0 | 0.05 | npe | judge | npe | — |
| Brightness Up | 3 | 0 | 0 | 0.05 | leak | judge | leak | — |
| Brightness Down | 3 | 0 | 0 | 0.05 | leak | judge | leak | — |
| F7 | 3 | 0 | 0 | 0.05 | npe | judge | npe | — |
| Hiragana/Katakana | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Field Mark | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| F28 | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Right arrow | 2 | 0 | 0 | 0.04 | npe | judge | npe | — |
| F13 | 2 | 0 | 0 | 0.04 | leak | judge | leak | — |
| F11 | 2 | 0 | 0 | 0.04 | npe | judge | npe | — |
| Macro key | 2 | 0 | 0 | 0.04 | race | judge | race | — |
| Scroll Lock | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Muhenkan | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Romaji | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| F18 | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| HP User | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| F30 | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Do Not Disturb | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Page Up | 1 | 0 | 0 | 0.02 | npe | judge | npe | — |
| Page Down | 1 | 0 | 0 | 0.02 | npe | judge | npe | — |
| Left arrow | 1 | 0 | 0 | 0.02 | npe | judge | npe | — |
| F14 | 1 | 0 | 0 | 0.02 | leak | judge | leak | — |
| F15 | 1 | 0 | 0 | 0.02 | leak | judge | leak | — |
| PA3 | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| Keypad Plus | 1 | 0 | 0 | 0.02 | leak | judge | leak | — |
| Keypad Minus | 1 | 0 | 0 | 0.02 | leak | judge | leak | — |
| Mic Mute | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| Touchpad Toggle | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| Media Play/Pause | 1 | 0 | 0 | 0.02 | leak | judge | leak | — |
| Keyboard Backlight Toggle | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| Screen Lock | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| AltGr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| F-Lock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Backtick ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hankaku/Zenkaku ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hanja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ISO Level 5 Shift ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Back Tab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shift Lock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kana Lock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Touroku ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Massyo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mae Koho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hangul Romaja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hangul Jeonja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hangul Banja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Line Feed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| F17 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| F19 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| F20 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| F21 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F22 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F23 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F24 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sun Again ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sun Front ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sun Copy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sun Cut ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sun Paste ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PA1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PA2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erase EOF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erase Input ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alt Cursor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cursor Select ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keypad Decimal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Keypad Equal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Keypad Separator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Next Track ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Previous Track ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Browser Back ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Emoji Picker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Keyboard Brightness Up ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Keyboard Brightness Down ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zen Koho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Left bracket ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Right bracket ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Log Off ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Screensaver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iTouch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mail Forward ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Privacy Screen Toggle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Notification Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP Reset ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delete Line ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Insert Char ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delete Char ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alt Erase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keypad Comma ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Keypad Plus/Minus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hangul Jamo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F25 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F26 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F27 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F29 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F31 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F33 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F34 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F35 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sun Video Degauss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cursor Blink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Change Screen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cycle Angle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Media Stop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kana Switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| To Do List ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xfer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Launch key ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rotate Windows ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keypad JP Comma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keypad Left Paren ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keypad Right Paren ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 102nd key ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erase to End of Line ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erase to End of Screen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Arrow keys (counts said heisenbug, now npe), Compose (counts said npe, now race), Escape (counts said leak, now off-by-one), Gold (counts said leak, now heisenbug), Space bar (counts said race, now off-by-one), Tab (counts said heisenbug, now off-by-one), Comma (counts said heisenbug, now npe), Henkan (counts said npe, now heisenbug), Execute (counts said npe, now heisenbug), Find (counts said npe, now race), Begin (counts said leak, now heisenbug), Select (counts said off-by-one, now race), Sun Props (counts said npe, now heisenbug), Open (counts said npe, now race), ATTN (counts said npe, now heisenbug), Dup (counts said leak, now heisenbug), Ident (counts said npe, now heisenbug), Audio Record (counts said npe, now race), Eject (counts said heisenbug, now leak), Assistant (counts said npe, now race), Slash (counts said heisenbug, now npe), Minus (counts said heisenbug, now npe), J (counts said leak, now off-by-one), W (counts said leak, now off-by-one), Y (counts said leak, now off-by-one), Z (counts said leak, now off-by-one), Save (counts said npe, now race), Video (counts said npe, now race), Word (counts said npe, now heisenbug), Spell (counts said leak, now heisenbug), Travel (counts said leak, now heisenbug), Shop (counts said leak, now heisenbug), Support (counts said off-by-one, now heisenbug), Tools (counts said npe, now race), Terminal (counts said npe, now race), Meeting (counts said npe, now heisenbug), Market (counts said leak, now heisenbug), News (counts said off-by-one, now heisenbug), F2 (counts said race, now npe), Ro (counts said leak, now heisenbug), Jump (counts said leak, now heisenbug), New (counts said off-by-one, now race), Presentation (counts said npe, now heisenbug), Camera (counts said npe, now race), Setup (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## keyboard-key
_Name a keyboard key_

Works on my machine:
- [ ] SysRq
- [ ] Compose
- [ ] Scroll Lock
- [ ] Hyper
- [ ] Zenkaku/Hankaku
- [ ] Task Manager
- [ ] Wake Up
- [ ] Sleep
- [ ] Pause/Break
- [ ] Super
- [ ] Meta
- [ ] other: 

Bit Flip:
- [ ] Gold
- [ ] Hankaku/Zenkaku
- [ ] F-Lock
- [ ] Gold key
- [ ] Muhenkan
- [ ] Sun Props
- [ ] Massyo
- [ ] Erase EOF
- [ ] Sun Again
- [ ] Zen Koho
- [ ] HP System
- [ ] iTouch
- [ ] Motif Primary Paste
- [ ] HP Clear Line
- [ ] Alt Erase
- [ ] Zenkaku/Hankaku
- [ ] Front
- [ ] Coffee
- [ ] Alternate Erase
- [ ] Props
- [ ] ATTN
- [ ] SysRq
- [ ] Meta
- [ ] Attention
- [ ] Copy
- [ ] Program function key
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 20 |
| filter | done | 96 |
| compare | done | 0 |
| escalate | done | 88 |
| merge | done | 49 |
| aliases | done | 59 |
| recall | done | 65 |
| links | done | 0 |
| precision | done | 10 |
| search | failed | 0 |
| report | pending |  |

## keyboard-key
_Name a keyboard key_

Works on my machine:
- [ ] SysRq
- [ ] Compose
- [ ] Scroll Lock
- [ ] Hyper
- [ ] Zenkaku/Hankaku
- [ ] Task Manager
- [ ] Wake Up
- [ ] Sleep
- [ ] Pause/Break
- [ ] Super
- [ ] Meta
- [ ] other: 

Bit Flip:
- [ ] Gold
- [ ] Hankaku/Zenkaku
- [ ] F-Lock
- [ ] Gold key
- [ ] Muhenkan
- [ ] Sun Props
- [ ] Massyo
- [ ] Erase EOF
- [ ] Sun Again
- [ ] Zen Koho
- [ ] HP System
- [ ] iTouch
- [ ] Motif Primary Paste
- [ ] HP Clear Line
- [ ] Alt Erase
- [ ] Zenkaku/Hankaku
- [ ] Front
- [ ] Coffee
- [ ] Alternate Erase
- [ ] Props
- [ ] ATTN
- [ ] SysRq
- [ ] Meta
- [ ] Attention
- [ ] Copy
- [ ] Program function key
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 20 |
| filter | done | 96 |
| compare | done | 0 |
| escalate | done | 88 |
| merge | done | 49 |
| aliases | done | 59 |
| recall | done | 65 |
| links | done | 0 |
| precision | done | 10 |
| search | failed | 0 |
| report | pending |  |

## Pipeline report

Generated 2026-12-05 23:28 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/keyboard-key.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 9 aliases claimed by two candidates were kept on one only: Right Alt (of AltGr, kept by Alt); Function key (of Fn, kept by Function key); Windows key (of Meta, kept by Windows key); Super (of Meta, kept by Super); Win key (of Windows key, kept by Meta); Tilde key (of Tilde, kept by Backtick); Super key (of Super, kept by Meta); Windows key (of Super, kept by Windows key)
- Bit Flip / Works on my machine are PRELIMINARY (Coffee; Hyper): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/keyboard-key.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 473, pass B kept 544 of 4985 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted; skipped: Windows key (its names match 2 different answers) |
| head recall | PASS | head 20/20 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 105/110 (95%); 1 Inbox-only, 4 added to the Inbox; misses: PF1, Rubout, Symbol Shift, Caps Shift, Keypad Clear (design/recall/keyboard-key-probe.md) |
| link coverage | WARN | 35/278 answers have an article (35 found now) (13%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 278 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 14 | 14 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 73 | 73 |
| Memory leak | 48 | 48 |
| Race condition | 56 | 56 |
| Heisenbug | 85 | 85 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 31.

Source gaps (report only, adopting a source is the owner's call): 6 listed answers the bank lacks; 28 proposed sources exist (design/source-audit/keyboard-key.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Coffee**: oddity: In the Linux kernel's input headers, KEY_SCREENLOCK is defined as KEY_COFFEE, so the screen-lock key's canonical name is Coffee.
- **Works on my machine: Hyper** (insider): Emacs users and Lisp-machine and space-cadet keyboard veterans type it to show they know the modifier beyond Ctrl/Alt/Super, and it carries a nameable lineage of MIT and Symbolics keyboards.

Contenders:

- Bit Flip: F-Lock: cautionary: Microsoft added an F Lock key to its Office and Natural keyboards in the early 2000s; with it off, F1-F12 sent Office commands such as Undo and Reply, and on many models it reset to off at every reboot, which drew widespread user complaints.
- Bit Flip: Gold: other: On DEC VT100-family terminals, the EDT editor used the PF1 keypad key as the 'Gold' prefix key, which gave each keypad key a second function.
- Works on my machine: Scroll Lock: Players name it as the running joke of the useless key nobody knows the use of, but many would also type it sincerely, so it nearly fails the second test.
- Works on my machine: Compose: Linux and Unix users type it as the deep cut for entering accented characters via sequences, a reputation from Sun and X11 keyboards, though it is arguably a sincere answer for some.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## keyboard-key
_Name a keyboard key_

Works on my machine:
- [ ] SysRq
- [ ] Compose
- [ ] Scroll Lock
- [ ] Hyper
- [ ] Zenkaku/Hankaku
- [ ] Task Manager
- [ ] Wake Up
- [ ] Sleep
- [ ] Pause/Break
- [ ] Super
- [ ] Meta
- [ ] other: 

Bit Flip:
- [ ] Gold
- [ ] Hankaku/Zenkaku
- [ ] F-Lock
- [ ] Gold key
- [ ] Muhenkan
- [ ] Sun Props
- [ ] Massyo
- [ ] Erase EOF
- [ ] Sun Again
- [ ] Zen Koho
- [ ] HP System
- [ ] iTouch
- [ ] Motif Primary Paste
- [ ] HP Clear Line
- [ ] Alt Erase
- [ ] Zenkaku/Hankaku
- [ ] Front
- [ ] Coffee
- [ ] Alternate Erase
- [ ] Props
- [ ] ATTN
- [ ] SysRq
- [ ] Meta
- [ ] Attention
- [ ] Copy
- [ ] Program function key
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 20 |
| filter | done | 96 |
| compare | done | 0 |
| escalate | done | 88 |
| merge | done | 49 |
| aliases | done | 59 |
| recall | done | 65 |
| links | done | 0 |
| precision | done | 10 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:03 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (28): F25, F26, F27, F28, F29, F30, F31, F32, F33, F34, F35, Brightness Adjust, Cycle Angle, Aspect Ratio, Jump, New, On-Screen Keyboard, Presentation, Subtitle, To Do List, Xfer, Voice Command, Rotate Windows, Program function key, Rubout, Symbol Shift, Caps Shift, Keypad Clear.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/keyboard-key.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:03 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 9/10; flagged (rejected): Clear Input (No source line or article; I can't confirm a key by this name (the 3270 and 5250 key is Erase Input).))

- Accepted into their suggested tiers as (auto), no source names them (61): Hangul Jamo, Launch key, Abort, Atari key, BRK RLS, CLR/HOME, Circle, Closed Apple, Copilot key, Data/Talk, Do, Extend Mode, FCTN, FIGS, Field Exit, Field Minus, Field Plus, GRAPH, Globe key, Greek, Here Is, Hold Output, Hold Screen, INST/DEL, LTRS, Launchpad, Left Thumb Shift, MULT PCH, Mission Control, Network, Next Screen, No Scroll, OPT.1, OPT.2, Office key, Open Apple, Quick Insert key, REL, RESTORE, RUN/STOP, Record Backspace, Remove, Repeat, Reset, Resume, Right Thumb Shift, Roll Down, Roll Up, Solid Apple, Stop Output, ThinkVantage, WRU, XF1, vf1, LAT, RUS, RUS/LAT, PF1, PF2, PF3, PF4.
- Folded into an existing answer as an alias (10): Kana Switch -> Mode Switch, NFER -> Muhenkan, Prev Screen -> Page Up, SU -> Ctrl, Compose Character -> Compose, LF -> Line Feed, Error Reset -> Reset, GRPH -> GRAPH, REPT -> Repeat, POVT -> Repeat.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/keyboard-key.md: 2.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
