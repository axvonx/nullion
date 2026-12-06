# Scoring: complexity-class (Name a complexity class)

191 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 3 (2%) | 3 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 6 (3%) | 5 | 0 |
| heisenbug | 180 (94%) | 181 | 0 |

Same tier as today: 190/191 (99%).

## Off-by-one (2)

P 4.6 [1818c 0q 1f 0s 0p], NP 4.6 [8031c 497q 0f 0s 83p]

## Null pointer exception (3)

PSPACE 2.9 [1896c 0q 0f 0s 35p], ESPACE 2.2 [31c 0q 0f 0s 0p], coNP 2.0 [1230c 0q 0f 0s 6p]

## Memory leak (0)



## Race condition (6)

BPP 2.0 [1499c 23q 0f 0s 0p], BQP 1.4 [1540c 0q 0f 0s 0p], 2-EXP 1.2 [0c 0q 0f 0s 26p], EXP 1.0* [1651c 0q 0f 0s 0p], AH 0.9 [1661c 0q 0f 0s 0p], RL 0.7 [3166c 0q 0f 0s 1p]

## Heisenbug (180)

DTIME 1.8 [264c 0q 0f 0s 1p], NTIME 1.8 [170c 0q 0f 0s 0p], RE 1.8 [457c 0q 0f 0s 14p], L 1.7 [1479c 0q 0f 0s 3p], PH 1.7 [992c 0q 0f 0s 0p], DSPACE 1.6 [121c 0q 0f 0s 0p], NSPACE 1.6 [59c 0q 0f 0s 2p], RP 1.5 [605c 0q 0f 0s 1p], EXPSPACE 1.5 [436c 0q 0f 0s 2p], coUP 1.5 [0c 0q 0f 0s 0p], BQNP 1.4 [0c 0q 0f 0s 0p], coMA 1.4 [0c 0q 2f 0s 0p], 2-EXPTIME 1.4 [202c 0q 0f 0s 1p], E 1.4 [107c 0q 0f 0s 0p], NL 1.4 [836c 0q 0f 0s 1p], P/poly 1.4 [528c 0q 0f 0s 0p], NEXP 1.4 [434c 0q 2f 0s 5p], IP 1.4 [379c 0q 0f 0s 12p], NEXP_plo 1.3 [0c 0q 0f 0s 0p], R 1.3 [164c 0q 0f 0s 4p], #P 1.3 [0c 0q 0f 0s 0p], SUBEXP 1.2 [0c 0q 0f 0s 0p], coNE 1.2 [0c 0q 9f 0s 0p], ZPP 1.2 [362c 0q 0f 0s 0p], PP 1.1 [1334c 0q 0f 0s 0p], NC 1.1 [1060c 0q 0f 0s 2p], NPSPACE 1.1 [0c 0q 0f 0s 1p], PR 1.1 [92c 7q 0f 0s 0p], ALL 1.1 [53c 0q 0f 0s 0p], coRP 1.1 [0c 0q 0f 0s 0p], NLIN 1.0 [69c 0q 0f 0s 0p], NE 1.0 [0c 0q 0f 0s 0p], ASPACE 1.0 [0c 0q 0f 0s 0p], ELEMENTARY 1.0* [212c 0q 5f 0s 0p], EESPACE 1.0* [0c 0q 0f 0s 0p], CNP 1.0* [0c 0q 0f 0s 0p], AC 1.0 [85c 0q 0f 0s 0p], AM 1.0 [0c 0q 0f 0s 1p], CC 1.0 [68c 0q 0f 0s 0p], coRE 0.9 [0c 0q 0f 0s 0p], Sigma_2P 0.9 [0c 0q 0f 0s 0p], BPSPACE 0.9 [0c 0q 0f 0s 0p], MA 0.9 [0c 0q 0f 0s 3p], QP 0.9 [0c 0q 0f 0s 4p], PPSPACE 0.9 [0c 0q 0f 0s 0p], BQNC 0.9 [0c 0q 0f 0s 0p], ALogTime 0.9 [0c 0q 0f 0s 0p], MIP 0.9 [0c 0q 0f 0s 0p], EEE 0.8 [0c 0q 0f 0s 0p], PPAD 0.8 [426c 0q 0f 0s 1p], BPQP 0.8 [0c 0q 0f 0s 0p], AC0 0.8 [406c 0q 0f 0s 0p], BPL 0.8 [1418c 0q 0f 0s 0p], BPTIME 0.8 [0c 0q 0f 0s 0p], AP 0.8 [0c 0q 0f 0s 0p], coNL 0.8 [0c 0q 0f 0s 8p], Δ₂P 0.8 [0c 0q 0f 0s 0p], QMA 0.8 [691c 0q 0f 0s 0p], UP 0.8 [105c 0q 0f 0s 0p], AH_plo 0.8 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
