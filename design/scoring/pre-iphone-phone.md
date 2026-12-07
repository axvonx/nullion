# Scoring: pre-iphone-phone (Name a mobile phone from before the iPhone)

224 answers (Bit Flip and Works on my machine left out); 34 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (2%) | 5 | 0 |
| npe | 100 (45%) | 16 | 0 |
| leak | 1 (0%) | 50 | 0 |
| race | 2 (1%) | 71 | 0 |
| heisenbug | 116 (52%) | 82 | 0 |

Same tier as today: 82/224 (37%).

## Off-by-one (5)

Nokia 1100 6.0* [5341c 0q 0f 0s 0p], Nokia 3310 5.4 [17021c 0q 0f 0s 0p], BlackBerry 5.2 [51610c 0q 0f 0s 0p], Nokia 3210 4.7 [7164c 0q 0f 0s 0p], Motorola Razr V3 4.5 [8590c 0q 2f 0s 0p]

## Null pointer exception (100)

Nokia 8110 4.0* [3549c 0q 0f 0s 0p], Motorola StarTAC 4.0* [0c 0q 0f 0s 0p], Motorola DynaTAC 4.0* [0c 0q 0f 0s 0p], Nokia 5110 3.0* [6395c 0q 0f 0s 0p], BlackBerry Curve 3.0* [3996c 0q 0f 0s 0p], BlackBerry Pearl 3.0* [3786c 0q 2f 0s 0p], Nokia 6110 3.0* [3026c 0q 0f 0s 0p], Nokia 8210 3.0* [3008c 0q 0f 0s 0p], Nokia 3110 3.0* [2719c 0q 0f 0s 0p], Nokia 6310 3.0* [2384c 0q 0f 0s 0p], Nokia 3650 3.0 [2083c 0q 0f 0s 0p], Palm Treo 3.0* [1370c 0q 1f 0s 0p], Nokia 6100 3.0* [779c 0q 0f 0s 0p], Nokia 6610 2.9 [1282c 0q 0f 0s 0p], Nokia 8310 2.8 [1424c 0q 0f 0s 0p], Nokia 9000 Communicator 2.8 [2845c 0q 0f 0s 0p], Nokia 6210 2.8 [950c 0q 0f 0s 0p], Nokia 2600 2.7 [870c 0q 0f 0s 0p], Nokia 3220 2.7 [1376c 0q 0f 0s 0p], Nokia 3110 classic 2.7 [1034c 0q 0f 0s 0p], Nokia 5210 2.7 [1014c 0q 0f 0s 0p], Nokia 5200 2.6 [653c 0q 0f 0s 0p], Nokia N95 2.6 [7108c 0q 0f 0s 0p], Nokia 2610 2.6 [329c 0q 0f 0s 0p], T-Mobile Sidekick 2.6 [5367c 40q 0f 0s 0p], Nokia 5300 2.6 [1220c 0q 0f 0s 0p], Nokia 7210 2.5 [984c 0q 0f 0s 0p], Nokia 6510 2.5 [622c 20q 0f 0s 0p], Nokia 6010 2.5 [548c 0q 0f 0s 0p], Nokia 6630 2.5 [979c 0q 0f 0s 0p], Nokia 9210 Communicator 2.5 [1961c 0q 0f 0s 0p], Nokia N-Gage 2.5 [0c 0q 0f 0s 0p], Nokia 8850 2.5 [1298c 0q 0f 0s 0p], Nokia 3250 2.5 [922c 0q 0f 0s 0p], IBM Simon 2.4 [4571c 0q 2f 0s 0p], Nokia 9500 Communicator 2.4 [1004c 0q 0f 0s 0p], Nokia 3230 2.4 [731c 0q 0f 0s 0p], Nokia 3330 2.4 [0c 0q 0f 0s 0p], Nokia 6800 2.4 [698c 8q 0f 0s 0p], Nokia 7260 2.4 [386c 0q 0f 0s 0p], Nokia 1610 2.4 [1565c 0q 0f 0s 0p], Nokia 5510 2.4 [1018c 0q 0f 0s 0p], Motorola Slvr 2.3 [807c 0q 0f 0s 0p], Nokia 8800 2.3 [2005c 0q 0f 0s 0p], Nokia 6620 2.3 [710c 0q 0f 0s 0p], Motorola Rokr E1 2.3 [2718c 0q 0f 0s 0p], Nokia 6680 2.3 [1084c 0q 0f 0s 0p], Nokia 7250 2.3 [708c 0q 0f 0s 0p], Nokia 6030 2.3 [375c 0q 0f 0s 0p], Nokia 3600 2.3 [0c 0q 0f 0s 0p], Nokia 3660 2.3 [0c 0q 0f 0s 0p], Nokia 7600 2.2 [1090c 0q 0f 0s 0p], Treo 180 2.2 [181c 0q 0f 0s 0p], Nokia 7610 2.2 [1026c 0q 0f 0s 0p], Nokia 9110 Communicator 2.2 [0c 0q 0f 0s 0p], Nokia N70 2.2 [1771c 0q 0f 0s 0p], Nokia E61 2.2 [1220c 0q 0f 0s 0p], Nokia 6230 2.2 [1216c 0q 0f 0s 0p], Nokia 6131 2.2 [372c 0q 0f 0s 0p], Nokia 6101 2.2 [586c 0q 0f 0s 0p] ...

## Memory leak (1)

Mobira Senator 0.6 [16430c 0q 0f 0s 0p]

## Race condition (2)

Nokia N93 1.7 [2011c 0q 0f 0s 0p], LG Chocolate 1.5 [2780c 0q 1f 0s 0p]

## Heisenbug (116)

Nokia 6150 2.0 [690c 0q 0f 0s 0p], Sony Ericsson P990 2.0 [627c 0q 0f 0s 0p], Nokia N90 2.0 [1131c 0q 0f 0s 0p], Nokia N91 1.9 [1264c 0q 0f 0s 0p], Sony Ericsson W810 1.9 [1249c 0q 0f 0s 0p], Nokia 5700 XpressMusic 1.9 [715c 0q 0f 0s 0p], Sony Ericsson W300i 1.9 [333c 0q 0f 0s 0p], Nokia 6170 1.9 [95c 0q 0f 0s 0p], Sony Ericsson K550 1.9 [244c 0q 0f 0s 0p], Nokia 7280 1.9 [1211c 0q 0f 0s 0p], Nokia 7370 1.9 [311c 0q 0f 0s 0p], Nokia 6290 1.9 [198c 0q 0f 0s 0p], Motorola MicroTAC 1.9 [0c 0q 0f 0s 0p], Sony Ericsson K810i 1.9 [576c 0q 0f 0s 0p], Sony Ericsson W600 1.9 [460c 0q 0f 0s 0p], Nokia 7500 1.9 [169c 0q 0f 0s 0p], Ericsson T28 1.9 [1208c 0q 0f 0s 0p], Sony Ericsson W200 1.9 [589c 0q 0f 0s 0p], Nokia N75 1.9 [528c 0q 0f 0s 0p], Nokia E70 1.9 [521c 0q 0f 0s 0p], Nokia 6650 1.9 [424c 0q 0f 0s 0p], Nokia 6280 1.9 [415c 0q 0f 0s 0p], Sony Ericsson W850i 1.8 [393c 0q 0f 0s 0p], Nokia E60 1.8 [363c 0q 0f 0s 0p], Nokia N80 1.8 [883c 0q 0f 0s 0p], Nokia 2115i 1.8 [323c 0q 0f 0s 0p], Sony Ericsson T300 1.8 [120c 0q 0f 0s 0p], Sony Ericsson Z710 1.8 [83c 0q 0f 0s 0p], Nokia N-Gage QD 1.8 [0c 0q 0f 0s 0p], Nokia 9300 1.8 [956c 0q 0f 0s 0p], Nokia 6125 1.8 [47c 0q 0f 0s 0p], Nokia 6136 1.8 [40c 0q 0f 0s 0p], Sony Ericsson P910 1.8 [538c 0q 0f 0s 0p], Nokia E50 1.7 [433c 0q 0f 0s 0p], Nokia 101 1.7 [1078c 0q 0f 0s 0p], HTC TyTN 1.7 [300c 0q 0f 0s 0p], Nokia E65 1.7 [315c 0q 0f 0s 0p], Sony Ericsson W710 1.7 [129c 0q 0f 0s 0p], Nokia 8800 Arte 1.7 [0c 0q 0f 0s 0p], Motorola Q 1.7 [496c 0q 0f 0s 0p], Sony Ericsson M600 1.7 [284c 0q 0f 0s 0p], Nokia 7360 1.7 [209c 0q 0f 0s 0p], Siemens C25 1.6 [410c 0q 0f 0s 0p], Nokia 5500 Sport 1.6 [314c 0q 0f 0s 0p], Nokia 2651 1.6 [129c 0q 0f 0s 0p], Sony Ericsson W950 1.6 [286c 0q 0f 0s 0p], Nokia 7380 1.6 [614c 0q 0f 0s 0p], Nokia 5070 1.6 [247c 0q 0f 0s 0p], HTC Universal 1.5 [153c 0q 0f 0s 0p], Nokia 8600 Luna 1.5 [305c 0q 0f 0s 0p], HTC Wizard 1.5 [204c 0q 0f 0s 0p], Motorola A925 1.5 [149c 0q 0f 0s 0p], HTC Magician 1.5 [104c 0q 0f 0s 0p], Motorola E770 1.5 [81c 0q 0f 0s 0p], HTC Blue Angel 1.4 [99c 0q 0f 0s 0p], Nokia 6275i 1.4 [60c 0q 0f 0s 0p], Motorola E815 1.4 [133c 0q 0f 0s 0p], Motorola Pebl 1.3 [812c 1q 2f 0s 0p], Siemens S55 1.3 [243c 0q 0f 0s 0p], Samsung SGH-T309 1.3 [12c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
