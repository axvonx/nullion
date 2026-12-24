# Scoring: intel-microarchitecture (Name an Intel microarchitecture)

130 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 3 | 0 |
| npe | 28 (22%) | 25 | 0 |
| leak | 3 (2%) | 19 | 0 |
| race | 9 (7%) | 39 | 0 |
| heisenbug | 88 (68%) | 44 | 0 |

Same tier as today: 76/130 (58%).

## Off-by-one (2)

Core 4.2 [0c 0q 0f 0s 0p], Skylake 3.6 [8233c 14q 0f 0s 117p]

## Null pointer exception (28)

Haswell 3.5 [8683c 21q 0f 0s 114p], Ivy Bridge 3.5 [5229c 26q 0f 0s 0p], Sandy Bridge 3.4 [5004c 27q 0f 0s 0p], Kaby Lake 3.4 [6026c 10q 0f 0s 29p], Alder Lake 3.2 [11206c 0q 0f 0s 0p], Nehalem 3.1 [2913c 20q 0f 0s 28p], Ice Lake 3.1 [0c 0q 0f 0s 0p], Tiger Lake 3.0 [3755c 0q 0f 0s 0p], Pentium Pro 3.0* [2110c 0q 0f 0s 105p], Broadwell 3.0 [4533c 0q 0f 0s 43p], Conroe 3.0 [0c 0q 1f 0s 0p], Coffee Lake 2.8 [9120c 0q 0f 0s 0p], Comet Lake 2.8 [5796c 0q 0f 0s 0p], Westmere 2.7 [1374c 0q 0f 0s 14p], Raptor Lake 2.6 [15796c 0q 0f 21s 0p], i486 2.6 [7638c 6q 0f 0s 49p], Golden Cove 2.5 [1554c 0q 0f 0s 0p], Penryn 2.5 [552c 0q 0f 0s 4p], NetBurst 2.4 [1525c 0q 1f 0s 41p], Northwood 2.4 [0c 0q 0f 0s 0p], Rocket Lake 2.3 [4869c 0q 0f 0s 0p], Cascade Lake 2.3 [0c 0q 0f 0s 0p], Whiskey Lake 2.2 [935c 0q 0f 0s 1p], Prescott 2.2 [0c 0q 0f 0s 0p], Sapphire Rapids 2.1 [3061c 0q 0f 0s 24p], Arrow Lake 2.0 [14881c 0q 0f 0s 0p], Panther Lake 1.2 [17213c 0q 0f 0s 130p], Nova Lake 0.8 [18152c 0q 0f 0s 33p]

## Memory leak (3)

Meteor Lake 1.9 [5179c 0q 0f 0s 0p], Lunar Lake 1.4 [5642c 0q 0f 0s 0p], Wildcat Lake 0.6 [0c 0q 0f 0s 19p]

## Race condition (9)

P6 1.9 [2337c 0q 0f 0s 0p], Knights Landing 1.7 [0c 10q 0f 0s 8p], Emerald Rapids 1.5 [1992c 0q 0f 0s 11p], Granite Rapids 1.2 [4365c 0q 0f 0s 29p], XScale 1.1 [0c 25q 0f 0s 34p], i860 0.7 [0c 0q 0f 0s 30p], Skymont 0.6 [0c 0q 0f 0s 19p], i960 0.5 [0c 0q 0f 0s 21p], iAPX 432 0.5 [0c 0q 0f 0s 22p]

## Heisenbug (88)

Lynnfield 2.0 [321c 0q 0f 0s 0p], Sunny Cove 1.9 [707c 0q 0f 0s 0p], Clovertown 1.9 [0c 0q 0f 0s 1p], Merom 1.9 [0c 0q 0f 0s 0p], P5 1.9 [0c 0q 0f 0s 0p], Gracemont 1.9 [1097c 0q 0f 0s 13p], Coppermine 1.9 [0c 0q 2f 0s 0p], Arrandale 1.8 [369c 0q 0f 0s 0p], Tualatin 1.8 [0c 0q 0f 0s 10p], Clarkdale 1.7 [280c 0q 0f 0s 1p], Goldmont 1.7 [0c 0q 0f 0s 2p], Wolfdale 1.7 [486c 0q 0f 0s 1p], Woodcrest 1.7 [0c 0q 0f 0s 1p], Silvermont 1.7 [0c 0q 0f 0s 3p], Clarksfield 1.6 [115c 0q 0f 0s 0p], Jasper Lake 1.6 [0c 0q 0f 0s 0p], Apollo Lake 1.6 [0c 0q 0f 0s 3p], Yonah 1.6 [845c 0q 0f 0s 5p], Dothan 1.6 [0c 0q 0f 0s 0p], Gulftown 1.6 [128c 0q 0f 0s 0p], Harpertown 1.6 [0c 0q 0f 0s 0p], Bloomfield 1.6 [262c 0q 0f 0s 0p], Bonnell 1.5 [469c 0q 0f 0s 0p], Willamette 1.5 [0c 0q 0f 0s 0p], Kentsfield 1.5 [356c 0q 0f 0s 1p], Gemini Lake 1.5 [0c 0q 0f 0s 3p], Centerton 1.4 [0c 0q 0f 0s 0p], P55C 1.4 [0c 0q 0f 0s 0p], Dempsey 1.4 [0c 0q 0f 0s 0p], Dunnington 1.4 [0c 0q 0f 0s 1p], Lakefield 1.4 [0c 0q 0f 0s 0p], Yorkfield 1.3 [371c 0q 0f 0s 0p], Katmai 1.3 [0c 0q 0f 0s 0p], Goldmont Plus 1.3 [0c 0q 0f 0s 1p], Knights Corner 1.2 [0c 0q 0f 0s 4p], Lion Cove 1.2 [1377c 0q 0f 0s 0p], Silverthorne 1.2 [0c 0q 0f 0s 0p], Cooper Lake 1.2 [866c 0q 0f 0s 0p], Raptor Cove 1.2 [0c 0q 0f 0s 0p], Banias 1.2 [0c 0q 0f 0s 0p], Quark 1.2 [0c 0q 8f 0s 11p], Airmont 1.2 [0c 0q 0f 0s 1p], Knights Hill 1.1 [0c 0q 0f 0s 1p], Smithfield 1.1 [0c 0q 0f 0s 0p], Cedarview 1.1 [0c 0q 0f 0s 0p], Tremont 1.1 [986c 0q 0f 0s 8p], Crestmont 1.1 [0c 0q 0f 0s 4p], Pineview 1.1 [0c 0q 0f 0s 0p], Cougar Cove 1.1 [0c 0q 0f 0s 0p], Deschutes 1.1 [0c 0q 0f 0s 0p], Kittson 1.1 [0c 0q 0f 0s 0p], Willow Cove 1.1 [291c 0q 0f 0s 0p], Presler 1.0 [0c 0q 0f 0s 2p], Klamath 1.0 [0c 0q 0f 0s 0p], Cedar Mill 1.0 [0c 0q 0f 0s 0p], Montecito 1.0 [0c 0q 0f 0s 0p], Gainestown 1.0 [0c 0q 0f 0s 0p], Sierra Forest 1.0 [1023c 0q 0f 0s 0p], Tukwila 0.9 [0c 0q 0f 0s 8p], Diamond Rapids 0.9 [0c 0q 0f 0s 9p] ...

## Recency: lifted one tier by a rise in the last two years

- Panther Lake: Memory leak -> Null pointer exception — hn "panther lake": 22 in the two years to 2024-12, 278 since (218 of them in the last 12 months), by 10 people before and 130 since in 172 threads
- Nova Lake: Memory leak -> Null pointer exception — hn "nova lake": 4 in the two years to 2024-12, 57 since (36 of them in the last 12 months), by 3 people before and 33 since in 44 threads; wiki Nova_Lake_(microprocessor): no recorded readers in 2024-11 under this or a former title, 18,152 a month now
- Wildcat Lake: Race condition -> Memory leak — hn "wildcat lake": 0 in the two years to 2024-12, 26 since (24 of them in the last 12 months), by 0 people before and 19 since in 18 threads; wiki Panther_Lake_(microprocessor): no recorded readers in 2024-11 under this or a former title, 17,213 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
