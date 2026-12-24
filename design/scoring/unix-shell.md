# Scoring: unix-shell (Name a Unix shell)

88 answers (Bit Flip and Works on my machine left out); 12 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 9 (10%) | 8 | 0 |
| leak | 6 (7%) | 7 | 0 |
| race | 10 (11%) | 19 | 0 |
| heisenbug | 61 (69%) | 52 | 0 |

Same tier as today: 75/88 (85%).

## Off-by-one (2)

bash 5.9 [16985c 0q 56f 0s 0p], sh 4.7 [3671c 8601q 0f 9229s 0p]

## Null pointer exception (9)

csh 4.0* [1917c 1543q 2f 0s 0p], zsh 3.5 [5142c 6062q 1f 0s 0p], ksh 2.5 [0c 3738q 0f 289s 16p], fish 2.2 [2030c 0q 45f 34570s 0p], dash 2.0 [0c 0q 0f 0s 3p], ash 2.0 [0c 0q 6f 0s 10p], xs 2.0* [0c 132q 0f 0s 0p], PowerShell 1.9 [11877c 127535q 16f 56351s 1207p]^, nushell 1.5 [0c 50q 29f 41158s 229p]^

## Memory leak (6)

tcsh 1.9 [1466c 1138q 43f 0s 42p], rc 1.1 [643c 381q 0f 0s 12p], Eshell 1.1 [0c 99q 0f 0s 56p], xonsh 0.9 [0c 48q 16f 9707s 47p], elvish 0.8 [0c 0q 22f 6401s 0p], hotwire 0.2 [0c 44q 3f 0s 0p]

## Race condition (10)

mksh 1.0 [0c 24q 33f 0s 10p], brush 0.9 [0c 0q 9f 2450s 0p], murex 0.7 [0c 0q 8f 1928s 0p], Qshell 0.7 [62c 7q 1f 1025s 1p], yash 0.6 [0c 2q 23f 584s 0p], Closh 0.5 [0c 0q 1f 1627s 0p], execline 0.5 [0c 2q 21f 0s 9p], oksh 0.5 [0c 0q 20f 437s 6p], Oh 0.5 [0c 0q 0f 1380s 0p], Cicada 0.4 [0c 0q 5f 1009s 0p]

## Heisenbug (61)

ksh93 1.6 [0c 0q 0f 0s 14p], wksh 1.3 [0c 0q 0f 0s 0p], ksh88 1.2 [0c 0q 0f 0s 3p], ibsh 1.2 [0c 0q 1f 0s 0p], rush 1.1 [0c 0q 0f 0s 0p], Zrc 1.1 [0c 0q 0f 27s 0p], posh 1.1 [0c 0q 13f 0s 0p], tksh 1.1 [0c 0q 0f 0s 0p], Zoidberg 1.0 [0c 0q 1f 0s 0p], hush 1.0 [0c 0q 2f 3s 0p], Nash 1.0* [0c 0q 0f 0s 0p], rash 1.0* [0c 0q 7f 0s 0p], bosh 1.0* [0c 0q 0f 0s 0p], cash 1.0* [0c 0q 0f 0s 0p], ksh2020 0.9 [0c 0q 0f 0s 1p], psh 0.8 [0c 0q 0f 67s 0p], loksh 0.8 [0c 0q 12f 132s 1p], ksh86 0.8 [0c 0q 0f 0s 0p], ion 0.7 [0c 0q 2f 0s 0p], lshell 0.7 [0c 2q 7f 466s 0p], mrsh 0.7 [0c 0q 0f 0s 0p], schemesh 0.7 [0c 0q 5f 354s 14p], Oils 0.7 [0c 0q 14f 0s 13p], NGS 0.7 [0c 0q 0f 0s 0p], pdksh 0.7 [0c 7q 10f 0s 7p], dtksh 0.6 [0c 0q 0f 0s 3p], Mashey shell 0.6 [97c 0q 0f 0s 0p], fizsh 0.6 [0c 0q 3f 314s 2p], Marcel 0.6 [0c 0q 2f 358s 0p], Janet Shell 0.6 [0c 0q 0f 0s 0p], lksh 0.5 [0c 0q 0f 0s 0p], heirloom-sh 0.5 [0c 0q 7f 0s 0p], es 0.5 [0c 0q 0f 377s 0p], Crush 0.5 [0c 0q 10f 0s 0p], Smoosh 0.5 [0c 0q 0f 0s 0p], klish 0.5 [0c 0q 6f 0s 1p], Hilbish 0.4 [0c 0q 4f 570s 0p], Shill 0.4 [0c 0q 0f 0s 0p], Mash 0.4 [0c 0q 1f 0s 0p], mpibash 0.4 [0c 0q 4f 90s 0p], Ergonomica 0.4 [0c 0q 0f 0s 1p], v7sh 0.4 [0c 0q 2f 0s 0p], toysh 0.3 [0c 0q 0f 0s 1p], Inferno shell 0.3 [0c 0q 0f 0s 0p], scsh 0.3 [147c 0q 8f 431s 16p], Shok 0.3 [0c 0q 0f 0s 0p], nsh 0.3 [0c 0q 0f 0s 0p], sash 0.2 [33c 0q 13f 0s 0p], dgsh 0.2 [0c 0q 2f 1s 10p], ysh 0.2 [0c 0q 0f 0s 0p], Plash 0.2 [0c 0q 0f 0s 0p], Dancer's Shell 0.2 [0c 0q 0f 0s 0p], Shell++ 0.2 [0c 0q 1f 176s 0p], Neugram 0.2 [0c 0q 0f 0s 0p], shed 0.2 [0c 0q 0f 0s 0p], lash 0.0* [0c 0q 17f 0s 0p], etsh 0.0* [0c 0q 9f 0s 0p], Gash 0.0* [0c 0q 6f 0s 0p], NYoSh 0.0* [0c 0q 0f 0s 0p], daudin 0.0* [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
