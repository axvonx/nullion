# Scoring: tcp-congestion-control-algorithm (Name a TCP congestion control algorithm)

41 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (5%) | 2 | 0 |
| npe | 4 (10%) | 4 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 35 (85%) | 35 | 0 |

Same tier as today: 41/41 (100%).

## Off-by-one (2)

Reno 3.6 [0c 0q 1f 0s 4p], additive increase/multiplicative decrease 3.2 [693c 0q 0f 0s 5p]

## Null pointer exception (4)

CUBIC 3.2 [512c 0q 1f 0s 1p], TCP Tahoe 2.9 [0c 0q 0f 0s 1p], BBR 2.9 [0c 0q 0f 0s 5p], NewReno 2.6 [0c 2q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (35)

BBRv3 2.0 [0c 0q 0f 0s 2p], BBRv2 1.9 [0c 0q 0f 0s 1p], TCP Vegas 1.8 [198c 0q 1f 0s 0p], TCP Westwood 1.6 [47c 0q 1f 0s 0p], FAST TCP 1.5 [0c 0q 0f 0s 2p], TCP BIC 1.4 [60c 0q 0f 0s 0p], Compound TCP 1.4 [57c 0q 0f 0s 0p], TCP Westwood+ 1.4 [0c 0q 0f 0s 0p], HighSpeed TCP 1.3 [11c 0q 0f 0s 0p], DCTCP 1.3 [0c 0q 0f 0s 4p], H-TCP 1.1 [12c 0q 0f 0s 1p], Veno 1.0 [0c 0q 0f 0s 1p], Swift 1.0 [0c 0q 0f 0s 0p], Scalable TCP 1.0 [22c 0q 0f 0s 1p], Copa 0.9 [0c 0q 1f 0s 0p], TIMELY 0.8 [0c 0q 0f 0s 0p], PCC 0.8 [0c 0q 0f 0s 0p], Hybla 0.8 [0c 0q 0f 0s 0p], Illinois 0.8 [0c 0q 0f 0s 0p], Agile-TCP 0.8 [0c 0q 0f 0s 0p], TCP Prague 0.7 [0c 0q 0f 0s 0p], Sprout 0.7 [0c 0q 0f 0s 0p], TCP-Real 0.7 [0c 0q 0f 0s 0p], CHD 0.7 [0c 0q 0f 0s 0p], CDG 0.7 [0c 0q 0f 0s 0p], Elastic-TCP 0.6 [0c 0q 0f 0s 0p], binomial congestion control 0.6 [0c 0q 0f 0s 0p], TCP-NV 0.5 [0c 0q 0f 0s 0p], TCP Nice 0.5 [0c 0q 0f 0s 2p], TCP-LP 0.5 [0c 0q 0f 0s 1p], YeAH 0.5 [0c 0q 0f 0s 1p], TCP Jersey 0.4 [0c 0q 0f 0s 0p], Agile-SD 0.4 [0c 0q 0f 0s 1p], Zeta-TCP 0.2 [0c 0q 0f 0s 0p], GAIMD 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
