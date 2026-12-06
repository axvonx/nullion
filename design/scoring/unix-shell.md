# Scoring: unix-shell (Name a Unix shell)

47 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 8 (17%) | 8 | 0 |
| leak | 5 (11%) | 5 | 0 |
| race | 5 (11%) | 5 | 0 |
| heisenbug | 27 (57%) | 27 | 0 |

Same tier as today: 47/47 (100%).

## Off-by-one (2)

bash 5.9 [16985c 0q 56f 0s 0p], sh 4.7 [3671c 8601q 0f 9229s 0p]

## Null pointer exception (8)

csh 4.0* [1917c 1543q 2f 0s 0p], zsh 3.5 [5142c 6062q 1f 0s 0p], ksh 2.5 [0c 3738q 0f 289s 16p], fish 2.2 [2030c 0q 45f 34570s 0p], dash 2.0 [0c 0q 0f 0s 3p], ash 2.0 [0c 0q 0f 0s 10p], PowerShell 1.9 [11877c 127535q 16f 56351s 1207p]^, nushell 1.5 [0c 50q 29f 41158s 229p]^

## Memory leak (5)

tcsh 1.9 [1466c 1138q 43f 0s 42p], rc 1.1 [643c 381q 0f 0s 12p], xonsh 0.9 [0c 48q 16f 9707s 47p], elvish 0.8 [0c 0q 22f 6401s 0p], hotwire 0.2 [0c 44q 3f 0s 0p]

## Race condition (5)

mksh 1.0 [0c 24q 33f 0s 10p], brush 0.9 [0c 0q 9f 2450s 0p], murex 0.7 [0c 0q 8f 1928s 0p], yash 0.6 [0c 2q 23f 584s 0p], oksh 0.5 [0c 0q 20f 437s 6p]

## Heisenbug (27)

ksh93 1.6 [0c 0q 0f 0s 14p], ksh88 1.2 [0c 0q 0f 0s 3p], rush 1.1 [0c 0q 0f 0s 0p], posh 1.1 [0c 0q 13f 0s 0p], hush 1.0 [0c 0q 2f 3s 0p], bosh 1.0* [0c 0q 0f 0s 0p], psh 0.8 [0c 0q 0f 67s 0p], loksh 0.8 [0c 0q 12f 132s 1p], ion 0.7 [0c 0q 2f 0s 0p], lshell 0.7 [0c 2q 7f 466s 0p], mrsh 0.7 [0c 0q 0f 0s 0p], schemesh 0.7 [0c 0q 5f 354s 14p], Oils 0.7 [0c 0q 14f 0s 13p], pdksh 0.7 [0c 7q 10f 0s 7p], Mashey shell 0.6 [97c 0q 0f 0s 0p], fizsh 0.6 [0c 0q 3f 314s 2p], lksh 0.5 [0c 0q 0f 0s 0p], heirloom-sh 0.5 [0c 0q 7f 0s 0p], es 0.5 [0c 0q 0f 377s 0p], Hilbish 0.4 [0c 0q 4f 570s 0p], mpibash 0.4 [0c 0q 4f 90s 0p], v7sh 0.4 [0c 0q 2f 0s 0p], scsh 0.3 [147c 0q 8f 431s 16p], nsh 0.3 [0c 0q 0f 0s 0p], sash 0.2 [33c 0q 13f 0s 0p], ysh 0.2 [0c 0q 0f 0s 0p], etsh 0.0* [0c 0q 9f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
