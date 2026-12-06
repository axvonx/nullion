# Scoring: intel-microarchitecture (Name an Intel microarchitecture)

64 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 23 (36%) | 23 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 3 (5%) | 3 | 0 |
| heisenbug | 36 (56%) | 36 | 0 |

Same tier as today: 64/64 (100%).

## Off-by-one (2)

Skylake 3.6 [8233c 14q 0f 0s], Haswell 3.5 [8683c 21q 0f 0s]

## Null pointer exception (23)

Ivy Bridge 3.5 [5229c 26q 0f 0s], Sandy Bridge 3.4 [5004c 27q 0f 0s], Kaby Lake 3.4 [6026c 10q 0f 0s], Alder Lake 3.2 [11206c 0q 0f 0s], Nehalem 3.1 [2913c 20q 0f 0s], Ice Lake 3.1 [0c 0q 0f 0s], Tiger Lake 3.0 [3755c 0q 0f 0s], Pentium Pro 3.0* [2110c 0q 0f 0s], Broadwell 3.0 [4533c 0q 0f 0s], Conroe 3.0 [0c 0q 1f 0s], Coffee Lake 2.8 [9120c 0q 0f 0s], Comet Lake 2.8 [5796c 0q 0f 0s], Westmere 2.7 [1374c 0q 0f 0s], Raptor Lake 2.6 [15796c 0q 0f 21s], i486 2.6 [7638c 0q 0f 0s], Golden Cove 2.5 [1554c 0q 0f 0s], Penryn 2.5 [552c 0q 0f 0s], NetBurst 2.4 [1525c 0q 1f 0s], Northwood 2.4 [0c 0q 0f 0s], Rocket Lake 2.3 [4869c 0q 0f 0s], Cascade Lake 2.3 [0c 0q 0f 0s], Whiskey Lake 2.2 [935c 0q 0f 0s], Prescott 2.2 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (3)

P6 1.9 [2337c 0q 0f 0s], Knights Landing 1.7 [0c 10q 0f 0s], Panther Lake 1.2 [0c 0q 0f 0s]

## Heisenbug (36)

Sunny Cove 1.9 [707c 0q 0f 0s], Merom 1.9 [0c 0q 0f 0s], P5 1.9 [0c 0q 0f 0s], Gracemont 1.9 [1097c 0q 0f 0s], Coppermine 1.9 [0c 0q 2f 0s], Tualatin 1.8 [0c 0q 0f 0s], Goldmont 1.7 [0c 0q 0f 0s], Silvermont 1.7 [0c 0q 0f 0s], Dothan 1.6 [0c 0q 0f 0s], Yonah 1.6 [0c 0q 0f 0s], Bonnell 1.5 [469c 0q 0f 0s], Willamette 1.5 [0c 0q 0f 0s], Katmai 1.3 [0c 0q 0f 0s], Goldmont Plus 1.3 [0c 0q 0f 0s], Knights Corner 1.2 [0c 0q 0f 0s], Lion Cove 1.2 [1377c 0q 0f 0s], Cooper Lake 1.2 [0c 0q 0f 0s], Banias 1.2 [0c 0q 0f 0s], Airmont 1.2 [0c 0q 0f 0s], Tremont 1.1 [986c 0q 0f 0s], Crestmont 1.1 [0c 0q 0f 0s], Deschutes 1.1 [0c 0q 0f 0s], Willow Cove 1.1 [291c 0q 0f 0s], Klamath 1.0 [0c 0q 0f 0s], Montecito 1.0 [0c 0q 0f 0s], Merced 0.9 [0c 0q 0f 0s], Knights Mill 0.8 [0c 0q 0f 0s], Nova Lake 0.8 [0c 0q 0f 0s], McKinley 0.8 [0c 0q 0f 0s], Cypress Cove 0.8 [0c 0q 0f 0s], Madison 0.7 [0c 0q 0f 0s], Tejas 0.7 [366c 0q 0f 0s], Redwood Cove 0.6 [0c 0q 0f 0s], Knights Ferry 0.6 [0c 0q 0f 0s], Skymont 0.6 [0c 0q 0f 0s], Poulson 0.0* [0c 0q 0f 0s]

## Recency: lifted one tier by a rise in the last two years

- Panther Lake: Heisenbug -> Race condition — hn "panther lake": 22 in the two years to 2024-12, 278 since (218 of them in the last 12 months), by 10 people before and 130 since in 172 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
