# Scoring: tcp-congestion-control-algorithm (Name a TCP congestion control algorithm)

111 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 7 (6%) | 7 | 0 |
| leak | 2 (2%) | 2 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 99 (89%) | 99 | 0 |

Same tier as today: 111/111 (100%).

## Off-by-one (2)

Reno 3.6 [0c 0q 1f 0s 4p], Slow Start 3.5 [0c 0q 0f 0s 0p]

## Null pointer exception (7)

A-Reno 3.3 [0c 0q 0f 0s 0p], additive increase/multiplicative decrease 3.2 [693c 0q 0f 0s 5p], CUBIC 3.2 [512c 0q 1f 0s 1p], TCP Tahoe 2.9 [0c 0q 0f 0s 1p], Sage 2.9 [0c 0q 0f 0s 0p], BBR 2.9 [0c 0q 0f 0s 5p], NewReno 2.6 [0c 2q 0f 0s 0p]

## Memory leak (2)

GEMINI 0.4 [0c 45q 0f 0s 0p], Orca 0.4 [0c 144q 0f 0s 0p]

## Race condition (1)

HighSpeed TCP 1.3 [11c 12q 0f 0s 0p]

## Heisenbug (99)

BBRv3 2.0 [0c 0q 0f 0s 2p], BBRv2 1.9 [0c 0q 0f 0s 1p], TCP Vegas 1.8 [198c 0q 1f 0s 0p], wVegas 1.6 [0c 0q 0f 0s 0p], TCP Westwood 1.6 [47c 0q 1f 0s 0p], FAST TCP 1.5 [0c 0q 0f 0s 2p], TCP BIC 1.4 [60c 0q 0f 0s 0p], Compound TCP 1.4 [57c 0q 0f 0s 0p], TCP Westwood+ 1.4 [0c 0q 0f 0s 0p], DCTCP 1.3 [0c 0q 0f 0s 4p], A2DTCP 1.3 [0c 0q 0f 0s 0p], SEARCH 1.2 [0c 0q 1f 0s 0p], H-TCP 1.1 [12c 0q 0f 0s 1p], TCP-Bolt 1.1 [0c 0q 0f 0s 0p], Vegas-A 1.1 [0c 0q 0f 0s 0p], Veno 1.0 [0c 0q 0f 0s 1p], Swift 1.0 [0c 0q 0f 0s 0p], Scalable TCP 1.0 [22c 0q 0f 0s 1p], ABC 1.0* [0c 0q 0f 0s 0p], TCP CERL 1.0 [0c 0q 0f 0s 0p], Copa 0.9 [0c 0q 1f 0s 0p], ExLL 0.9 [0c 0q 0f 0s 0p], XCP 0.8 [0c 0q 0f 0s 0p], TIMELY 0.8 [0c 0q 0f 0s 0p], PCC 0.8 [0c 0q 0f 0s 0p], OLIA 0.8 [0c 0q 0f 0s 0p], HyStart++ 0.8 [0c 0q 0f 0s 0p], Hybla 0.8 [0c 0q 0f 0s 0p], D2TCP 0.8 [0c 0q 0f 0s 0p], ecMTCP 0.8 [0c 0q 0f 0s 0p], Illinois 0.8 [0c 0q 0f 0s 0p], JTCP 0.8 [0c 0q 0f 0s 0p], DX 0.8 [0c 0q 0f 0s 0p], TCP Brutal 0.8 [0c 0q 0f 0s 4p], MPCC 0.8 [0c 0q 0f 0s 0p], TCP DUAL 0.8 [0c 0q 0f 0s 0p], DECbit 0.8 [0c 0q 0f 0s 0p], Agile-TCP 0.8 [0c 0q 0f 0s 0p], TCP Prague 0.7 [0c 0q 0f 0s 0p], Sprout 0.7 [0c 0q 0f 0s 0p], TCP-Real 0.7 [0c 0q 0f 0s 0p], QTCP 0.7 [0c 0q 0f 0s 0p], D-TCP 0.7 [0c 0q 2f 0s 0p], TCP Africa 0.7 [0c 0q 0f 0s 1p], CHD 0.7 [0c 0q 0f 0s 0p], TCP Santa Cruz 0.7 [0c 0q 0f 0s 0p], CDG 0.7 [0c 0q 0f 0s 0p], TCP Peach 0.7 [0c 0q 0f 0s 0p], XMP 0.7 [0c 0q 0f 0s 0p], BBRplus 0.7 [0c 0q 0f 0s 0p], CARD 0.7 [0c 0q 0f 0s 0p], New-CWV 0.7 [0c 0q 0f 0s 0p], BALIA 0.6 [0c 0q 0f 0s 0p], Layered TCP 0.6 [0c 0q 0f 0s 0p], MOCC 0.6 [0c 0q 0f 0s 0p], Elastic-TCP 0.6 [0c 0q 0f 0s 0p], binomial congestion control 0.6 [0c 0q 0f 0s 0p], PropRate 0.6 [0c 0q 0f 0s 0p], TCP-NV 0.5 [0c 0q 0f 0s 0p], TCP Nice 0.5 [0c 0q 0f 0s 2p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
