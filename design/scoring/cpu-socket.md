# Scoring: cpu-socket (Name a CPU socket)

96 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 16 (17%) | 16 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 2 (2%) | 2 | 0 |
| heisenbug | 75 (78%) | 75 | 0 |

Same tier as today: 96/96 (100%).

## Off-by-one (2)

AM4 3.2 [7179c 0q 0f 0s 4p], LGA 1151 3.1 [6475c 0q 0f 0s 3p]

## Null pointer exception (16)

LGA 1700 3.0 [7357c 0q 0f 0s 2p], AM5 2.9 [8267c 0q 0f 0s 8p], LGA 775 2.9 [3243c 17q 0f 0s 4p], LGA 1155 2.9 [3181c 0q 0f 0s 1p], LGA 2011 2.7 [4459c 0q 0f 0s 5p], LGA 1150 2.6 [3524c 0q 0f 0s 1p], Socket 478 2.6 [1324c 0q 0f 0s 0p], LGA 1200 2.6 [3924c 0q 0f 0s 0p], AM2 2.5 [757c 0q 0f 0s 1p], AM3 2.5 [1224c 0q 0f 0s 0p], LGA 1156 2.4 [1542c 0q 0f 0s 1p], Socket 7 2.4 [1325c 0q 0f 0s 9p], Socket 370 2.3 [990c 0q 0f 0s 12p], AM3+ 2.2 [1399c 0q 0f 0s 1p], Socket A 2.1 [896c 0q 0f 0s 0p], LGA 1366 2.0 [1203c 0q 0f 0s 1p]

## Memory leak (1)

LGA 1851 1.5 [5436c 0q 0f 0s 3p]

## Race condition (2)

LGA 2066 1.9 [2256c 0q 0f 0s 0p], LGA 1954 1.0 [4523c 0q 0f 0s 1p]

## Heisenbug (75)

Socket 423 1.9 [534c 0q 0f 0s 0p], Socket 939 1.9 [865c 0q 0f 0s 4p], AM2+ 1.9 [738c 6q 0f 0s 2p], Socket 8 1.9 [572c 0q 0f 0s 0p], LGA 1356 1.8 [413c 0q 0f 0s 0p], P 1.8 [389c 0q 0f 0s 0p], Socket 2 1.8 [383c 0q 0f 0s 0p], Socket 5 1.8 [605c 0q 0f 0s 0p], LGA 2011-3 1.8 [0c 0q 0f 0s 1p], LGA 771 1.7 [639c 0q 0f 0s 1p], Socket 754 1.7 [590c 0q 0f 0s 2p], LGA 1567 1.7 [234c 0q 0f 0s 0p], FM2 1.7 [519c 0q 0f 0s 0p], Socket 288 1.7 [0c 0q 0f 0s 0p], Socket 940 1.6 [184c 0q 0f 0s 1p], FM2+ 1.6 [805c 0q 0f 0s 0p], F 1.5 [226c 0q 0f 0s 0p], SP3 1.5 [800c 0q 0f 0s 2p], AM1 1.4 [667c 0q 0f 0s 0p], Socket SP4 1.4 [0c 0q 0f 0s 0p], Socket N 1.4 [0c 0q 0f 0s 0p], Socket 4 1.4 [620c 0q 0f 0s 0p], LGA 4677 1.4 [929c 0q 0f 0s 1p], LGA 4710 1.3 [558c 0q 0f 0s 0p], LGA 3647 1.3 [1372c 0q 0f 0s 0p], Super Socket 7 1.3 [601c 0q 0f 0s 3p], FS1 1.3 [148c 0q 0f 0s 0p], LGA 4189 1.2 [979c 0q 0f 0s 1p], Socket S1 1.2 [122c 0q 0f 0s 0p], TR4 1.2 [720c 0q 0f 0s 0p], Intel Socket G3 1.2 [403c 0q 0f 0s 0p], G1 1.2 [372c 0q 0f 0s 0p], Socket 587 1.2 [0c 0q 0f 0s 0p], Socket 495 1.2 [152c 0q 0f 0s 0p], FM1 1.2 [298c 0q 0f 0s 0p], Socket 499 1.2 [0c 0q 0f 0s 0p], sTRX4 1.2 [667c 0q 0f 0s 1p], AMD Socket G3 1.1 [0c 0q 0f 0s 0p], Socket 3 1.1 [600c 0q 0f 0s 1p], Socket 604 1.1 [350c 0q 0f 0s 0p], Socket 479 1.1 [370c 0q 0f 0s 0p], LGA 4129 1.1 [0c 0q 0f 0s 0p], Socket 1 1.0* [405c 0q 0f 0s 0p], PGA132 1.0 [0c 0q 0f 0s 0p], G3 1.0* [0c 0q 0f 0s 0p], Socket 6 1.0 [118c 0q 0f 0s 0p], G2 1.0 [746c 0q 0f 0s 0p], Socket 603 1.0 [214c 0q 0f 0s 0p], Socket 431 0.9 [0c 0q 0f 0s 0p], sTR5 0.9 [1139c 0q 0f 0s 4p], LGA 1248 0.9 [127c 0q 0f 0s 1p], Socket SP7 0.9 [0c 0q 0f 0s 0p], LGA 9324 0.9 [0c 0q 0f 0s 1p], FP2 0.9 [36c 0q 0f 0s 0p], G34 0.9 [232c 0q 0f 0s 1p], FP3 0.8 [60c 0q 0f 0s 0p], F+ 0.8 [12c 0q 0f 0s 0p], LGA 4926 0.8 [0c 0q 0f 0s 1p], LGA 7529 0.8 [757c 0q 0f 0s 0p], FT1 0.7 [43c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
