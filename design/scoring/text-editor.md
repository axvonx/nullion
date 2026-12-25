# Scoring: text-editor (Name a text editor)

256 answers (Bit Flip and Works on my machine left out); 55 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 7 (3%) | 7 | 0 |
| npe | 23 (9%) | 23 | 0 |
| leak | 26 (10%) | 26 | 0 |
| race | 26 (10%) | 26 | 0 |
| heisenbug | 174 (68%) | 174 | 0 |

Same tier as today: 256/256 (100%).

## Off-by-one (7)

VS Code 5.6 [26511c 975q 22f 195708s 5078p], vim 5.1 [9289c 0q 8f 41301s 9p], vi 4.8 [6342c 97q 1f 0s 0p], Notepad 4.8 [7041c 1137q 2f 0s 69p], emacs 4.7 [9564c 20041q 56f 0s 3768p], Sublime Text 4.6 [3346c 3685q 17f 3025s 0p], Notepad++ 4.4 [12980c 10155q 8f 30006s 565p]

## Null pointer exception (23)

Atom 3.9 [2721c 3774q 7f 60673s 4p], nano 3.9 [1984c 587q 59f 336s 4p], gedit 3.5 [677c 625q 39f 0s 38p], neovim 3.4 [3544c 2226q 48f 103887s 1695p], ne 2.4 [545c 0q 0f 0s 0p], TextMate 2.4 [557c 1329q 1f 0s 91p], Kate 2.2 [1206c 227q 43f 0s 0p], TextPad 2.2 [263c 174q 1f 0s 12p], vis 2.2 [0c 0q 0f 0s 0p], micro 2.2 [0c 4q 35f 29997s 0p], TextEdit 2.2 [1931c 264q 1f 0s 186p], Notepad2 2.2 [0c 23q 3f 0s 6p], Brackets 2.1 [560c 1078q 7f 1519s 1p], mcedit 2.1 [0c 19q 0f 0s 20p], UltraEdit 2.1 [415c 126q 2f 0s 7p], MacVim 2.0 [0c 1146q 3f 7899s 14p], TED Notepad 2.0* [131c 0q 0f 0s 0p], ee 2.0 [0c 0q 0f 0s 0p], VSCodium 1.8 [0c 65q 21f 34611s 246p]^, Helix 1.7 [0c 10q 34f 47084s 0p]^, MS-DOS Editor 1.5 [1426c 0q 26f 14826s 55p], Zed 1.4 [4112c 0q 23f 95899s 0p]^, Lapce 1.0* [0c 0q 14f 39136s 20p]^

## Memory leak (26)

Notepad3 1.9 [0c 0q 2f 6865s 3p], Geany 1.8 [826c 514q 45f 3766s 28p], BBEdit 1.7 [672c 180q 2f 0s 91p], jEdit 1.7 [184c 143q 17f 0s 11p], EditPlus 1.7 [0c 32q 0f 0s 1p], EmEditor 1.6 [198c 175q 2f 0s 4p], SciTE 1.5 [398c 136q 29f 0s 18p], TextWrangler 1.4 [0c 214q 0f 0s 3p], EditPad 1.4 [0c 32q 0f 0s 3p], Programmer's Notepad 1.4 [0c 49q 2f 0s 1p], Komodo Edit 1.4 [362c 145q 5f 2202s 2p], SlickEdit 1.4 [251c 34q 0f 0s 4p], NotepadNext 1.3 [0c 0q 6f 14831s 11p], Texmaker 1.2 [637c 77q 29f 0s 0p], XEmacs 1.2 [470c 68q 12f 0s 31p], Light Table 1.2 [195c 138q 4f 0s 0p], Kakoune 1.2 [408c 15q 32f 11160s 84p], TeXstudio 1.1 [1029c 46q 34f 3758s 10p], Lite XL 1.1 [0c 0q 20f 6572s 15p], MarkEdit 1.0 [20c 0q 1f 6042s 5p], Aquamacs 1.0 [0c 201q 1f 0s 2p], ghostwriter 1.0* [0c 0q 33f 5060s 0p], xi-editor 1.0* [0c 0q 2f 19779s 0p], deepin-editor 0.7 [0c 98q 7f 111s 0p], Espresso 0.0* [0c 3350q 0f 0s 0p], Write! 0.0* [0c 140q 2f 0s 0p]

## Race condition (26)

iA Writer 1.8 [387c 0q 1f 0s 56p], KWrite 1.7 [281c 7q 4f 0s 26p], Mousepad 1.7 [438c 0q 35f 0s 0p], Edlin 1.5 [691c 0q 5f 23s 45p], retext 1.5 [0c 0q 19f 2067s 0p], NEdit 1.5 [337c 5q 25f 0s 21p], GNOME Text Editor 1.4 [657c 0q 30f 0s 0p], MicroEMACS 1.4 [927c 0q 7f 0s 18p], Yi 1.4 [0c 0q 0f 1553s 0p], Pluma 1.4 [292c 0q 28f 191s 0p], PSPad 1.3 [125c 19q 5f 0s 2p], Zile 1.3 [0c 0q 28f 0s 0p], Bluefish 1.2 [442c 0q 34f 0s 0p], CotEditor 1.2 [0c 0q 1f 0s 20p], XEDIT 1.2 [361c 0q 20f 0s 12p], Leafpad 1.2 [399c 0q 29f 76s 4p], SAKURA Editor 1.1 [37c 6q 28f 0s 2p], Notepadqq 1.1 [0c 0q 13f 2338s 6p], CPEditor 1.0 [0c 0q 5f 2193s 0p], TeXworks 1.0 [399c 4q 21f 791s 1p], CudaText 0.9 [0c 0q 6f 3256s 9p], FeatherPad 0.9 [316c 0q 27f 525s 2p], Kile 0.9 [238c 10q 26f 0s 0p], kibi 0.4 [0c 0q 12f 1965s 0p], ox 0.0* [0c 0q 0f 3755s 0p], Zee 0.0* [0c 0q 0f 1819s 0p]

## Heisenbug (174)

pico 1.9 [972c 0q 3f 0s 0p], le 1.9 [0c 0q 0f 58s 0p], Epsilon 1.8 [118c 0q 0f 0s 0p], Sysedit 1.8 [53c 0q 0f 0s 0p], SimpleText 1.6 [180c 0q 1f 6s 0p], NoteTab 1.6 [0c 0q 0f 0s 1p], VZ Editor 1.6 [39c 0q 0f 0s 0p], Pulsar 1.6 [0c 0q 0f 0s 0p], Jedit X 1.5 [0c 0q 0f 0s 0p], VEDIT 1.5 [61c 0q 0f 0s 3p], sam 1.5 [932c 0q 0f 0s 0p], jed 1.4 [226c 0q 0f 65s 0p], se 1.4 [10c 0q 0f 40s 0p], ISPF editor 1.4 [0c 0q 0f 0s 1p], l3afpad 1.4 [0c 0q 15f 80s 0p], Edwood 1.4 [0c 0q 3f 455s 1p], Tinypad 1.4 [0c 0q 0f 0s 0p], Panic Nova 1.4 [0c 0q 0f 0s 0p], bim 1.4 [0c 0q 0f 294s 0p], JOE 1.3 [433c 0q 0f 70s 0p], WZ Editor 1.3 [0c 0q 0f 0s 0p], Elvis 1.3 [293c 3q 0f 0s 0p], mg 1.3 [0c 0q 0f 0s 0p], vile 1.3 [256c 0q 16f 0s 0p], Cream 1.3 [0c 0q 10f 0s 0p], ConTEXT 1.3 [0c 0q 3f 1s 0p], Multi-Edit 1.2 [155c 0q 0f 0s 11p], VimR 1.2 [0c 0q 1f 0s 0p], EDIX 1.2 [0c 0q 0f 0s 0p], Metapad 1.2 [141c 0q 1f 0s 10p], Sodium 1.2 [0c 0q 0f 0s 0p], EDT 1.2 [50c 0q 0f 0s 0p], Acode 1.2 [0c 0q 0f 0s 0p], WinEdt 1.1 [115c 0q 1f 0s 0p], xyzzy 1.1 [0c 0q 1f 0s 0p], Lem 1.1 [0c 0q 0f 0s 0p], Enter TeX 1.1 [212c 0q 19f 0s 0p], Crimson Editor 1.1 [67c 0q 0f 0s 0p], ED (CP/M) 1.1 [0c 0q 0f 0s 0p], levee 1.1 [0c 0q 3f 0s 0p], Chocolat 1.1 [0c 0q 0f 0s 0p], Programmer's File Editor 1.1 [71c 0q 0f 0s 0p], nvi 1.1 [590c 0q 5f 201s 3p], xnedit 1.1 [0c 0q 7f 131s 3p], aee 1.1 [0c 0q 0f 0s 0p], Macromedia HomeSite 1.1 [212c 0q 0f 0s 2p], Editra 1.1 [46c 0q 4f 0s 1p], Fresh 1.1 [0c 0q 0f 0s 0p], RJ TextEd 1.0 [48c 0q 0f 0s 0p], Norton Editor 1.0 [0c 0q 0f 0s 0p], TECO 1.0 [969c 1q 7f 203s 0p], Stevie 1.0 [330c 0q 0f 0s 0p], Meadow 1.0 [0c 0q 0f 0s 0p], Yudit 1.0 [27c 0q 14f 0s 0p], Vigor 1.0 [0c 0q 5f 0s 0p], Scribes 1.0 [18c 0q 2f 0s 0p], qemacs 1.0 [0c 0q 13f 246s 3p], Eddie 1.0 [0c 0q 5f 0s 0p], ex 1.0* [1458c 0q 0f 0s 0p], Apostrophe 1.0* [250c 0q 10f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- MS-DOS Editor: Memory leak -> Null pointer exception — hn "microsoft-edit": 10 in the two years to 2024-12, 64 since (28 of them in the last 12 months), by 10 people before and 55 since in 40 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
