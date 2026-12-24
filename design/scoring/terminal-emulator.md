# Scoring: terminal-emulator (Name a terminal emulator)

168 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 33 (20%) | 28 | 0 |
| leak | 5 (3%) | 17 | 0 |
| race | 28 (17%) | 62 | 0 |
| heisenbug | 100 (60%) | 59 | 0 |

Same tier as today: 104/168 (62%).

## Off-by-one (2)

PuTTY 4.7 [12216c 0q 42f 0s 0p], xterm 4.5 [1391c 1022q 41f 0s 387p]

## Null pointer exception (33)

Windows Terminal 4.3 [1992c 622q 1f 105548s 237p], GNOME Terminal 4.1 [1101c 1375q 34f 0s 0p], iTerm2 3.8 [1803c 1272q 3f 0s 545p], Terminal.app 3.7 [1985c 444q 0f 0s 140p], kitty 3.3 [1608c 0q 31f 35900s 0p], Alacritty 3.0 [1003c 76q 40f 66348s 254p], Termius 2.9 [0c 9q 6f 0s 106p], xterm.js 2.9 [0c 140q 0f 0s 105p], Warp 2.8 [1549c 4q 9f 66161s 0p], Konsole 2.8 [519c 363q 40f 0s 166p], Hyper 2.8 [0c 145q 7f 44739s 0p], WezTerm 2.8 [0c 4q 21f 29723s 272p], MobaXterm 2.6 [0c 404q 4f 0s 16p], Termux 2.4 [3896c 451q 1f 0s 620p], ConEmu 2.4 [114c 652q 4f 9297s 8p], SecureCRT 2.3 [424c 73q 0f 0s 10p], Minicom 2.2 [676c 105q 38f 0s 16p], Xshell 2.2 [0c 16q 0f 0s 5p], Cmder 2.2 [0c 353q 3f 27014s 6p], Guake 2.1 [0c 27q 19f 4665s 23p], LXTerminal 2.1 [0c 25q 26f 195s 5p], rxvt-unicode 2.1 [0c 329q 37f 0s 33p], Xfce Terminal 2.1 [0c 121q 36f 0s 19p], mintty 2.1 [227c 232q 3f 1803s 9p], Tera Term 2.1 [1314c 88q 2f 0s 4p], rxvt 2.1 [419c 258q 15f 0s 25p], Tilix 2.0 [0c 9q 14f 5744s 12p], aixterm 2.0 [0c 0q 0f 0s 2p], WindTerm 1.9 [0c 0q 5f 32921s 1p]^, Tabby 1.8 [0c 0q 8f 75623s 0p]^, Ghostty 1.7 [0c 1q 20f 64563s 1505p]^, cool-retro-term 1.5 [0c 0q 23f 26602s 21p]^, eDEX-UI 1.2 [0c 0q 4f 45019s 2p]^

## Memory leak (5)

Console2 1.7 [0c 117q 0f 0s 0p], WeTTY 1.7 [0c 0q 1f 5502s 2p], Kaku 1.0* [0c 0q 1f 6325s 0p], jQuery Terminal 0.9 [0c 130q 0f 0s 2p], QModem 0.6 [0c 0q 0f 0s 87p]

## Race condition (28)

Terminator 2.0 [157c 0q 27f 2703s 0p], GNOME Console 2.0 [0c 0q 24f 0s 0p], MATE Terminal 1.9 [0c 13q 30f 147s 0p], Yakuake 1.9 [0c 7q 32f 0s 32p], foot 1.8 [0c 0q 34f 0s 0p], Tilda 1.7 [0c 9q 24f 1338s 0p], Terminology 1.7 [0c 0q 25f 0s 0p], ConsoleZ 1.6 [0c 0q 2f 2915s 0p], QTerminal 1.5 [0c 0q 30f 728s 3p], Termite 1.5 [0c 0q 5f 2703s 0p], wsltty 1.5 [0c 0q 2f 3194s 0p], JuiceSSH 1.4 [0c 0q 0f 0s 29p], Sakura 1.4 [0c 6q 28f 235s 0p], Attachmate EXTRA! 1.3 [0c 19q 0f 0s 0p], SwiftTerm 1.2 [0c 0q 0f 0s 18p], Contour 1.2 [0c 0q 13f 3100s 0p], HyperACCESS 1.2 [265c 10q 0f 0s 0p], ProComm Plus 1.2 [95c 0q 0f 0s 18p], kmscon 1.2 [0c 0q 23f 1001s 16p], IBM Personal Communications 1.1 [0c 15q 0f 0s 0p], Kermit 1.0 [0c 29q 0f 0s 0p], Ptyxis 0.9 [0c 0q 23f 0s 0p], Extraterm 0.8 [0c 0q 4f 2838s 1p], VTM 0.8 [0c 0q 0f 3390s 0p], mtm 0.8 [0c 0q 0f 1228s 0p], libvterm 0.6 [0c 0q 3f 2005s 11p], Darktile 0.6 [0c 0q 3f 3080s 1p], QTermWidget 0.4 [0c 0q 30f 609s 0p]

## Heisenbug (100)

Fluent Terminal 1.9 [0c 0q 1f 0s 0p], aterm 1.9 [0c 0q 0f 0s 0p], hterm 1.8 [0c 0q 3f 0s 1p], Android Terminal Emulator 1.8 [0c 0q 1f 0s 0p], Shell In A Box 1.8 [0c 0q 9f 0s 3p], kterm 1.7 [0c 0q 6f 0s 0p], term.js 1.7 [0c 0q 0f 0s 1p], NComm 1.6 [12c 0q 0f 0s 0p], Blink Shell 1.6 [0c 0q 0f 0s 0p], Wterm 1.6 [0c 0q 6f 169s 0p], MacTerminal 1.6 [96c 0q 0f 0s 2p], mrxvt 1.6 [37c 0q 17f 0s 0p], MacTerm 1.5 [0c 0q 0f 0s 0p], Termit 1.5 [0c 0q 11f 144s 0p], ZOC 1.5 [166c 0q 0f 0s 0p], PComm 1.5 [0c 0q 0f 0s 0p], SmarTTY 1.4 [0c 0q 2f 0s 0p], ConnectBot 1.4 [118c 0q 0f 0s 15p], Pantheon Terminal 1.4 [0c 0q 10f 427s 0p], Rio 1.4 [0c 0q 0f 0s 0p], ROXTerm 1.4 [0c 0q 18f 117s 1p], xvt 1.4 [0c 0q 0f 0s 0p], iSH 1.4 [0c 0q 0f 0s 0p], Eterm 1.4 [0c 0q 14f 0s 0p], dtterm 1.4 [0c 0q 0f 0s 3p], Liri Terminal 1.3 [0c 0q 1f 29s 0p], tn5250 1.3 [0c 0q 14f 66s 3p], Wave Terminal 1.3 [0c 0q 1f 0s 5p], mlterm 1.3 [0c 0q 17f 0s 3p], pterm 1.3 [0c 0q 3f 0s 0p], GTKTerm 1.3 [0c 0q 11f 141s 0p], xst 1.3 [0c 0q 0f 0s 0p], yaft 1.2 [0c 0q 3f 690s 0p], Electerm 1.2 [0c 0q 4f 0s 0p], Attachmate Reflection 1.2 [0c 8q 0f 0s 0p], AbsoluteTelnet 1.2 [110c 0q 0f 0s 0p], pw3270 1.2 [0c 0q 3f 87s 0p], hpterm 1.2 [0c 0q 0f 0s 0p], suite3270 1.2 [0c 0q 5f 0s 0p], Deepin Terminal 1.1 [0c 0q 7f 179s 0p], winterm 1.1 [0c 0q 0f 0s 0p], Kermit 95 1.1 [846c 0q 0f 0s 2p], Telix 1.1 [173c 0q 0f 0s 0p], BlueZone 1.0 [0c 8q 0f 0s 0p], VTE 1.0 [0c 0q 0f 0s 0p], WinComm 1.0 [0c 0q 0f 0s 0p], HostExplorer 1.0 [0c 0q 0f 0s 0p], Zutty 1.0 [0c 0q 13f 0s 10p], Kuake 1.0 [0c 0q 1f 0s 1p], Red Ryder 1.0* [15c 0q 0f 0s 0p], CuteCom 1.0 [0c 0q 19f 156s 1p], TotalTerminal 1.0 [0c 0q 0f 0s 3p], 9term 1.0 [0c 0q 0f 0s 4p], a-Shell 1.0 [0c 0q 6f 0s 0p], DECterm 1.0 [0c 0q 0f 0s 1p], LilyTerm 1.0 [0c 0q 7f 197s 0p], tn3270 0.9 [0c 0q 1f 0s 13p], yeahconsole 0.9 [0c 0q 13f 0s 0p], Gate One 0.9 [0c 3q 0f 0s 0p], QWS3270 0.9 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- QModem: Race condition -> Memory leak — hn "qmodem": 1 in the two years to 2024-12, 100 since (7 of them in the last 12 months), by 1 people before and 87 since in 6 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
