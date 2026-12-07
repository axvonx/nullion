# Scoring: soviet-computer (Name a Soviet or Eastern Bloc computer)

68 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 6 | 0 |
| npe | 0 (0%) | 6 | 0 |
| leak | 1 (1%) | 9 | 0 |
| race | 1 (1%) | 19 | 0 |
| heisenbug | 64 (94%) | 28 | 0 |

Same tier as today: 28/68 (41%).

## Off-by-one (2)

Electronika BK 2.3 [818c 0q 0f 0s 0p], Robotron 2.0 [1091c 0q 0f 0s 0p]

## Null pointer exception (0)



## Memory leak (1)

M-2 0.6 [10142c 0q 0f 0s 0p]

## Race condition (1)

Elektronika 60 1.5 [1914c 0q 0f 0s 0p]

## Heisenbug (64)

ES EVM 1.9 [673c 0q 0f 0s 0p], BESM 1.8 [415c 0q 0f 0s 0p], Elbrus 1.6 [1150c 0q 0f 0s 0p], KC 85 1.5 [232c 0q 0f 0s 0p], Ural 1.5 [241c 0q 0f 0s 0p], Minsk 1.5 [0c 0q 0f 0s 0p], Agat 1.4 [605c 0q 1f 0s 0p], Robotron Z1013 1.4 [128c 0q 0f 0s 0p], Robotron KC 87 1.4 [198c 0q 0f 0s 0p], PMD 85 1.3 [209c 0q 0f 0s 0p], Pravetz 1.2 [611c 0q 0f 0s 0p], Orion-128 1.2 [142c 0q 0f 0s 0p], Didaktik 1.2 [169c 0q 0f 0s 0p], Vector-06C 1.2 [149c 0q 0f 0s 0p], MIR 1.2 [121c 0q 0f 0s 0p], IQ 151 1.1 [42c 0q 0f 0s 0p], P8000 1.1 [80c 0q 0f 0s 0p], UKNC 1.1 [186c 0q 0f 0s 0p], Robotron K 1820 1.1 [80c 0q 0f 0s 0p], SM-4 1.1 [87c 0q 0f 0s 0p], Hobbit 1.1 [37c 0q 0f 0s 0p], ES PEVM 1.1 [178c 0q 0f 0s 0p], Pravetz 82 1.1 [108c 0q 0f 0s 0p], Corvette 1.0 [67c 0q 0f 0s 0p], Pravetz 16 1.0 [0c 0q 0f 0s 0p], SM EVM 1.0 [138c 0q 0f 0s 0p], Elektronika MS 1504 1.0 [242c 0q 0f 0s 0p], Pentagon 1.0 [195c 0q 0f 0s 0p], EC 1834 1.0 [148c 0q 0f 0s 0p], Micro-80 1.0 [138c 0q 0f 0s 0p], Pravetz 8D 1.0 [926c 0q 0f 0s 0p], Strela 1.0 [207c 0q 0f 0s 0p], PC 1715 1.0 [242c 0q 0f 0s 0p], Radio-86RK 0.9 [456c 0q 0f 0s 0p], Robotron K 1840 0.9 [91c 0q 0f 0s 0p], A 5120 0.9 [157c 0q 0f 0s 0p], M-20 0.9 [133c 0q 0f 0s 0p], Nairi 0.9 [77c 0q 0f 0s 0p], Specialist 0.8 [0c 0q 0f 0s 0p], Videoton TV-Computer 0.8 [175c 0q 0f 0s 0p], UT-88 0.8 [100c 0q 0f 0s 0p], CoBra 0.8 [0c 0q 2f 0s 0p], Robik 0.8 [77c 0q 0f 0s 0p], DVK 0.8 [329c 0q 0f 0s 0p], PS-2000 0.8 [27c 0q 0f 0s 0p], Minsk-32 0.8 [0c 0q 0f 0s 0p], MAŤO 0.8 [37c 0q 0f 0s 0p], HC-85 0.8 [143c 0q 0f 0s 0p], Iskra-1030 0.8 [125c 0q 0f 0s 0p], M-1 0.7 [60c 0q 0f 0s 0p], Interak 0.7 [0c 0q 0f 0s 0p], Poisk 0.7 [96c 0q 0f 0s 0p], Uzel 0.7 [13c 0q 0f 0s 0p], Dubna 48K 0.6 [158c 0q 0f 0s 0p], HRS-100 0.6 [0c 0q 0f 0s 0p], Besta 0.6 [53c 0q 0f 0s 0p], LC80 0.5 [27c 0q 0f 0s 0p], Aragats 0.5 [19c 0q 0f 0s 0p], Kronos 0.5 [187c 0q 2f 0s 0p], Mera-Elzab Meritum 0.5 [58c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
