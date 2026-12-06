# Scoring: intel-microarchitecture (Name an Intel microarchitecture)

64 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 24 (38%) | 23 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 4 (6%) | 3 | 0 |
| heisenbug | 34 (53%) | 36 | 0 |

Same tier as today: 61/64 (95%).

## Off-by-one (2)

Skylake 3.6 [8233c 14q 0f 0s 117p], Haswell 3.5 [8683c 21q 0f 0s 114p]

## Null pointer exception (24)

Ivy Bridge 3.5 [5229c 26q 0f 0s 0p], Sandy Bridge 3.4 [5004c 27q 0f 0s 0p], Kaby Lake 3.4 [6026c 10q 0f 0s 29p], Alder Lake 3.2 [11206c 0q 0f 0s 0p], Nehalem 3.1 [2913c 20q 0f 0s 28p], Ice Lake 3.1 [0c 0q 0f 0s 0p], Tiger Lake 3.0 [3755c 0q 0f 0s 0p], Pentium Pro 3.0* [2110c 0q 0f 0s 105p], Broadwell 3.0 [4533c 0q 0f 0s 43p], Conroe 3.0 [0c 0q 1f 0s 0p], Coffee Lake 2.8 [9120c 0q 0f 0s 0p], Comet Lake 2.8 [5796c 0q 0f 0s 0p], Westmere 2.7 [1374c 0q 0f 0s 14p], Raptor Lake 2.6 [15796c 0q 0f 21s 0p], i486 2.6 [7638c 0q 0f 0s 49p], Golden Cove 2.5 [1554c 0q 0f 0s 0p], Penryn 2.5 [552c 0q 0f 0s 4p], NetBurst 2.4 [1525c 0q 1f 0s 41p], Northwood 2.4 [0c 0q 0f 0s 0p], Rocket Lake 2.3 [4869c 0q 0f 0s 0p], Cascade Lake 2.3 [0c 0q 0f 0s 0p], Whiskey Lake 2.2 [935c 0q 0f 0s 1p], Prescott 2.2 [0c 0q 0f 0s 0p], Panther Lake 1.2 [0c 0q 0f 0s 130p]

## Memory leak (0)



## Race condition (4)

P6 1.9 [2337c 0q 0f 0s 0p], Knights Landing 1.7 [0c 10q 0f 0s 8p], Nova Lake 0.8 [0c 0q 0f 0s 33p], Skymont 0.6 [0c 0q 0f 0s 19p]

## Heisenbug (34)

Sunny Cove 1.9 [707c 0q 0f 0s 0p], Merom 1.9 [0c 0q 0f 0s 0p], P5 1.9 [0c 0q 0f 0s 0p], Gracemont 1.9 [1097c 0q 0f 0s 13p], Coppermine 1.9 [0c 0q 2f 0s 0p], Tualatin 1.8 [0c 0q 0f 0s 10p], Goldmont 1.7 [0c 0q 0f 0s 2p], Silvermont 1.7 [0c 0q 0f 0s 3p], Dothan 1.6 [0c 0q 0f 0s 0p], Yonah 1.6 [0c 0q 0f 0s 5p], Bonnell 1.5 [469c 0q 0f 0s 0p], Willamette 1.5 [0c 0q 0f 0s 0p], Katmai 1.3 [0c 0q 0f 0s 0p], Goldmont Plus 1.3 [0c 0q 0f 0s 1p], Knights Corner 1.2 [0c 0q 0f 0s 4p], Lion Cove 1.2 [1377c 0q 0f 0s 0p], Cooper Lake 1.2 [0c 0q 0f 0s 0p], Banias 1.2 [0c 0q 0f 0s 0p], Airmont 1.2 [0c 0q 0f 0s 1p], Tremont 1.1 [986c 0q 0f 0s 8p], Crestmont 1.1 [0c 0q 0f 0s 4p], Deschutes 1.1 [0c 0q 0f 0s 0p], Willow Cove 1.1 [291c 0q 0f 0s 0p], Klamath 1.0 [0c 0q 0f 0s 0p], Montecito 1.0 [0c 0q 0f 0s 0p], Merced 0.9 [0c 0q 0f 0s 0p], Knights Mill 0.8 [0c 0q 0f 0s 2p], McKinley 0.8 [0c 0q 0f 0s 0p], Cypress Cove 0.8 [0c 0q 0f 0s 0p], Madison 0.7 [0c 0q 0f 0s 0p], Tejas 0.7 [366c 0q 0f 0s 0p], Redwood Cove 0.6 [0c 0q 0f 0s 0p], Knights Ferry 0.6 [0c 0q 0f 0s 1p], Poulson 0.0* [0c 0q 0f 0s 0p]

## Recency: lifted one tier by a rise in the last two years

- Panther Lake: Memory leak -> Null pointer exception — hn "panther lake": 22 in the two years to 2024-12, 278 since (218 of them in the last 12 months), by 10 people before and 130 since in 172 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
