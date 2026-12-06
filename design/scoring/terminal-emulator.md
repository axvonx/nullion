# Scoring: terminal-emulator (Name a terminal emulator)

75 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 27 (36%) | 27 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 14 (19%) | 14 | 0 |
| heisenbug | 31 (41%) | 31 | 0 |

Same tier as today: 75/75 (100%).

## Off-by-one (2)

PuTTY 4.7 [12216c 0q 42f 0s 0p], xterm 4.5 [1391c 1022q 41f 0s 387p]

## Null pointer exception (27)

Windows Terminal 4.3 [1992c 622q 1f 105548s 237p], GNOME Terminal 4.1 [1101c 1375q 34f 0s 0p], iTerm2 3.8 [1803c 1272q 3f 0s 545p], Terminal.app 3.7 [1985c 444q 0f 0s 140p], kitty 3.3 [1608c 0q 31f 35900s 0p], Alacritty 3.0 [1003c 76q 40f 66348s 254p], xterm.js 2.9 [0c 140q 0f 0s 105p], Warp 2.8 [1549c 4q 9f 66161s 0p], Konsole 2.8 [519c 363q 40f 0s 166p], Hyper 2.8 [0c 145q 7f 44739s 0p], WezTerm 2.8 [0c 4q 21f 29723s 272p], MobaXterm 2.6 [0c 404q 4f 0s 16p], ConEmu 2.4 [114c 652q 4f 9297s 8p], SecureCRT 2.3 [424c 73q 0f 0s 10p], Xshell 2.2 [0c 16q 0f 0s 5p], Cmder 2.2 [0c 353q 3f 27014s 6p], Guake 2.1 [0c 27q 19f 4665s 23p], LXTerminal 2.1 [0c 25q 26f 195s 5p], rxvt-unicode 2.1 [0c 329q 37f 0s 33p], Xfce Terminal 2.1 [0c 121q 36f 0s 19p], mintty 2.1 [227c 232q 3f 1803s 9p], Tera Term 2.1 [1314c 88q 2f 0s 4p], rxvt 2.1 [419c 258q 15f 0s 25p], Tilix 2.0 [0c 9q 14f 5744s 12p], Tabby 1.8 [0c 0q 8f 75623s 0p]^, Ghostty 1.7 [0c 1q 20f 64563s 1505p]^, cool-retro-term 1.5 [0c 0q 23f 26602s 21p]^

## Memory leak (1)

Console2 1.7 [0c 117q 0f 0s 0p]

## Race condition (14)

Terminator 2.0 [157c 0q 27f 2703s 0p], GNOME Console 2.0 [0c 0q 24f 0s 0p], MATE Terminal 1.9 [0c 13q 30f 147s 0p], Yakuake 1.9 [0c 7q 32f 0s 32p], foot 1.8 [0c 0q 34f 0s 0p], Tilda 1.7 [0c 9q 24f 1338s 0p], Terminology 1.7 [0c 0q 25f 0s 0p], QTerminal 1.5 [0c 0q 30f 728s 3p], Sakura 1.4 [0c 6q 28f 235s 0p], Contour 1.2 [0c 0q 13f 3100s 0p], kmscon 1.2 [0c 0q 23f 1001s 16p], Ptyxis 0.9 [0c 0q 23f 0s 0p], libvterm 0.6 [0c 0q 3f 2005s 11p], QTermWidget 0.4 [0c 0q 30f 609s 0p]

## Heisenbug (31)

Fluent Terminal 1.9 [0c 0q 1f 0s 0p], aterm 1.9 [0c 0q 0f 0s 0p], hterm 1.8 [0c 0q 3f 0s 1p], kterm 1.7 [0c 0q 6f 0s 0p], Wterm 1.6 [0c 0q 6f 169s 0p], mrxvt 1.6 [0c 0q 17f 0s 0p], Termit 1.5 [0c 0q 11f 144s 0p], ZOC 1.5 [166c 0q 0f 0s 0p], Pantheon Terminal 1.4 [0c 0q 10f 427s 0p], Rio 1.4 [0c 0q 0f 0s 0p], ROXTerm 1.4 [0c 0q 18f 117s 1p], xvt 1.4 [0c 0q 0f 0s 0p], Eterm 1.4 [0c 0q 14f 0s 0p], mlterm 1.3 [0c 0q 17f 0s 3p], GTKTerm 1.3 [0c 0q 11f 141s 0p], xst 1.3 [0c 0q 0f 0s 0p], yaft 1.2 [0c 0q 3f 690s 0p], HyperACCESS 1.2 [265c 0q 0f 0s 0p], pw3270 1.2 [0c 0q 3f 87s 0p], suite3270 1.2 [0c 0q 5f 0s 0p], Deepin Terminal 1.1 [0c 0q 7f 179s 0p], VTE 1.0 [0c 0q 0f 0s 0p], Zutty 1.0 [0c 0q 13f 0s 10p], yeahconsole 0.9 [0c 0q 13f 0s 0p], fbterm 0.9 [0c 5q 14f 91s 3p], ZTerm 0.8 [75c 0q 0f 0s 0p], COSMIC Terminal 0.8 [0c 0q 13f 604s 0p], Blackbox Terminal 0.8 [0c 0q 8f 0s 0p], pyte 0.8 [0c 0q 2f 758s 0p], RUMBA 0.6 [121c 0q 0f 0s 0p], Tym 0.0* [0c 0q 0f 198s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
