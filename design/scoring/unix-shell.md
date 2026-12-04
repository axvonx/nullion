# Scoring: unix-shell (Name a Unix shell)

47 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 8 (17%) | 8 | 0 |
| leak | 5 (11%) | 5 | 0 |
| race | 5 (11%) | 5 | 0 |
| heisenbug | 27 (57%) | 27 | 0 |

Same tier as today: 47/47 (100%).

## Off-by-one (2)

bash 5.9 [16985c 0q 56f 0s], sh 4.7 [3671c 8601q 0f 9229s]

## Null pointer exception (8)

csh 4.0* [1917c 1543q 2f 0s], zsh 3.5 [5142c 6062q 1f 0s], ksh 2.5 [0c 3738q 0f 289s], fish 2.2 [2030c 0q 45f 34570s], dash 2.0 [0c 0q 0f 0s], ash 2.0 [0c 0q 0f 0s], PowerShell 1.9 [11877c 127535q 16f 56351s]^, nushell 1.5 [0c 50q 29f 41158s]^

## Memory leak (5)

tcsh 1.9 [1466c 1138q 43f 0s], rc 1.1 [643c 381q 0f 0s], xonsh 0.9 [0c 48q 16f 9707s], elvish 0.8 [0c 0q 22f 6401s], hotwire 0.2 [0c 44q 3f 0s]

## Race condition (5)

mksh 1.0 [0c 24q 33f 0s], brush 0.9 [0c 0q 9f 2450s], murex 0.7 [0c 0q 8f 1928s], yash 0.6 [0c 2q 23f 584s], oksh 0.5 [0c 0q 20f 437s]

## Heisenbug (27)

ksh93 1.6 [0c 0q 0f 0s], ksh88 1.2 [0c 0q 0f 0s], rush 1.1 [0c 0q 0f 0s], posh 1.1 [0c 0q 13f 0s], hush 1.0 [0c 0q 2f 3s], bosh 1.0* [0c 0q 0f 0s], Thompson shell 1.0 [436c 1q 0f 0s], psh 0.8 [0c 0q 0f 67s], loksh 0.8 [0c 0q 12f 132s], ion 0.7 [0c 0q 2f 0s], lshell 0.7 [0c 2q 7f 466s], mrsh 0.7 [0c 0q 0f 0s], Oils 0.7 [0c 0q 14f 0s], pdksh 0.7 [0c 7q 10f 0s], Mashey shell 0.6 [97c 0q 0f 0s], fizsh 0.6 [0c 0q 3f 314s], lksh 0.5 [0c 0q 0f 0s], heirloom-sh 0.5 [0c 0q 7f 0s], es 0.5 [0c 0q 0f 377s], Hilbish 0.4 [0c 0q 4f 570s], mpibash 0.4 [0c 0q 4f 90s], v7sh 0.4 [0c 0q 2f 0s], scsh 0.3 [147c 0q 8f 431s], nsh 0.3 [0c 0q 0f 0s], sash 0.2 [33c 0q 13f 0s], ysh 0.2 [0c 0q 0f 0s], etsh 0.0* [0c 0q 9f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
