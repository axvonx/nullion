# Scoring: soviet-computer (Name a Soviet or Eastern Bloc computer)

168 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 1 (1%) | 1 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 163 (97%) | 163 | 0 |

Same tier as today: 168/168 (100%).

## Off-by-one (2)

Electronika BK 2.3 [818c 0q 0f 0s 0p], Robotron 2.0 [1091c 0q 0f 0s 0p]

## Null pointer exception (1)

Elektronika 2.0 [1076c 0q 0f 0s 0p]

## Memory leak (1)

M-2 0.6 [10142c 0q 0f 0s 0p]

## Race condition (1)

Elektronika 60 1.5 [1914c 0q 0f 0s 0p]

## Heisenbug (163)

ES EVM 1.9 [673c 0q 0f 0s 0p], BESM 1.8 [415c 0q 0f 0s 0p], Elektronika 100 1.7 [0c 0q 0f 0s 0p], Elektronika 85 1.7 [0c 0q 0f 0s 0p], Moskva 1.6 [0c 0q 0f 0s 0p], Elbrus 1.6 [1150c 0q 0f 0s 0p], KC 85 1.5 [232c 0q 0f 0s 0p], Ural 1.5 [241c 0q 0f 0s 0p], Minsk 1.5 [0c 0q 0f 0s 0p], Elektronika 79 1.5 [0c 0q 0f 0s 0p], Agat 1.4 [605c 0q 1f 0s 0p], Scorpion ZS-256 1.4 [128c 0q 0f 0s 0p], Iskra 1.4 [0c 0q 0f 0s 0p], Robotron Z1013 1.4 [128c 0q 0f 0s 0p], Robotron KC 87 1.4 [198c 0q 0f 0s 0p], PMD 85 1.3 [209c 0q 0f 0s 0p], Pravetz 1.2 [611c 0q 0f 0s 0p], Orion-128 1.2 [142c 0q 0f 0s 0p], Argon 1.2 [0c 0q 2f 0s 0p], Didaktik 1.2 [169c 0q 0f 0s 0p], Vector-06C 1.2 [149c 0q 0f 0s 0p], MIR 1.2 [121c 0q 0f 0s 0p], Kiev 1.2 [0c 0q 0f 0s 0p], Odra 1.2 [135c 0q 0f 0s 0p], IQ 151 1.1 [42c 0q 0f 0s 0p], P8000 1.1 [80c 0q 0f 0s 0p], ES-1020 1.1 [0c 0q 0f 0s 0p], UKNC 1.1 [186c 0q 0f 0s 0p], Elwro 1.1 [104c 0q 0f 0s 0p], Robotron K 1820 1.1 [80c 0q 0f 0s 0p], Tesla PMD 80 1.1 [0c 0q 0f 0s 0p], SM-4 1.1 [87c 0q 0f 0s 0p], Hobbit 1.1 [37c 0q 0f 0s 0p], ES PEVM 1.1 [178c 0q 0f 0s 0p], Elektronika D3-28 1.1 [0c 0q 0f 0s 0p], Pravetz 82 1.1 [108c 0q 0f 0s 0p], UM 1.1 [0c 0q 0f 0s 0p], Profi 1.1 [0c 0q 0f 0s 0p], DVK-3 1.0 [0c 0q 0f 0s 0p], Dnepr 1.0 [0c 0q 0f 0s 0p], Elektronika SS BIS 1.0 [0c 0q 0f 0s 0p], Corvette 1.0 [67c 0q 0f 0s 0p], Pravetz 16 1.0 [0c 0q 0f 0s 0p], Robotron 300 1.0 [0c 0q 0f 0s 0p], SM EVM 1.0 [138c 0q 0f 0s 0p], Leningrad 1.0* [0c 0q 0f 0s 0p], Elektronika MS 1502 1.0 [0c 0q 0f 0s 0p], Mikrosha 1.0 [0c 0q 0f 0s 0p], Baltic 1.0 [0c 0q 0f 0s 0p], Elektronika MS 1504 1.0 [242c 0q 0f 0s 0p], Pentagon 1.0 [195c 0q 0f 0s 0p], EC 1834 1.0 [148c 0q 0f 0s 0p], Micro-80 1.0 [138c 0q 0f 0s 0p], Pravetz 8D 1.0 [926c 0q 0f 0s 0p], Strela 1.0 [207c 0q 0f 0s 0p], Robotron A 7150 1.0 [0c 0q 0f 0s 0p], SM-3 1.0 [0c 0q 0f 0s 0p], Radon 1.0 [0c 0q 11f 0s 0p], PC 1715 1.0 [242c 0q 0f 0s 0p], SVS 1.0 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
