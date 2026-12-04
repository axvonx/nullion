# Scoring: top-level-domain (Name a top-level domain)

379 answers (Bit Flip and Works on my machine left out); 88 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (2%) | 6 | 0 |
| npe | 47 (12%) | 47 | 0 |
| leak | 54 (14%) | 53 | 0 |
| race | 11 (3%) | 19 | 0 |
| heisenbug | 261 (69%) | 254 | 0 |

Same tier as today: 370/379 (98%).

## Off-by-one (6)

com 6.7 [0c 12434q 0f 0s], dev 6.0* [0c 0q 0f 0s], org 5.3 [0c 0q 0f 0s], in 5.0* [0c 0q 0f 0s], net 5.0* [0c 338533q 28f 0s], io 4.7 [0c 0q 0f 0s]

## Null pointer exception (47)

uk 4.0* [0c 0q 0f 0s], us 4.0* [0c 0q 0f 0s], edu 4.0* [0c 0q 0f 0s], gov 4.0* [0c 0q 0f 0s], app 4.0* [0c 183q 0f 0s], ai 3.0* [0c 0q 0f 0s], ch 3.0* [0c 11q 2f 0s], co 3.0* [0c 115q 0f 0s], eu 3.0* [0c 0q 0f 0s], it 3.0* [0c 0q 0f 0s], tv 3.0* [0c 1107q 0f 0s], wiki 3.0* [0c 1626q 1f 0s], id 3.0* [0c 0q 0f 0s], xyz 2.9 [0c 49q 0f 0s], ngo 2.8 [0c 0q 0f 0s], de 2.8 [0c 0q 0f 0s], ca 2.6 [0c 0q 0f 0s], jp 2.6 [0c 0q 0f 0s], cn 2.4 [0c 0q 0f 0s], nl 2.4 [0c 17q 0f 0s], fr 2.4 [0c 0q 0f 0s], club 2.4 [0c 0q 0f 0s], asia 2.3 [0c 0q 0f 0s], nyc 2.3 [0c 152q 0f 0s], africa 2.2 [0c 0q 1f 0s], es 2.2 [0c 0q 0f 0s], lgbt 2.2 [0c 0q 0f 0s], au 2.2 [0c 0q 0f 0s], sg 2.1 [0c 0q 0f 0s], ie 2.1 [0c 0q 0f 0s], st 2.1 [0c 0q 0f 0s], ru 2.0 [0c 0q 0f 0s], mil 2.0 [0c 0q 0f 0s], kg 2.0 [0c 0q 0f 0s], mobi 2.0 [0c 25q 0f 0s], al 2.0 [0c 0q 0f 0s], me 2.0* [0c 0q 0f 0s], info 2.0* [0c 225q 2f 0s], no 2.0* [0c 0q 0f 0s], cc 2.0* [0c 296q 0f 0s], be 2.0* [0c 0q 0f 0s], as 2.0* [0c 0q 0f 0s], is 2.0* [0c 0q 0f 0s], tr 2.0 [0c 872q 0f 0s], cat 2.0* [0c 0q 0f 0s], cloud 2.0* [0c 0q 0f 0s], post 2.0* [0c 0q 0f 0s]

## Memory leak (54)

.mov 2.0 [1453c 485q 0f 0s], jobs 2.0 [0c 3041q 0f 0s], cl 1.9 [0c 314q 0f 0s], mx 1.8 [0c 775q 0f 0s], tk 1.8 [0c 2510q 0f 0s], ng 1.8 [0c 7368q 0f 0s], py 1.8 [0c 2192438q 0f 0s], ps 1.8 [0c 2018q 0f 0s], mv 1.8 [0c 1506q 0f 0s], nc 1.7 [0c 1009q 0f 0s], tel 1.7 [0c 255q 0f 0s], ag 1.5 [0c 140q 0f 0s], il 1.5 [0c 1074q 0f 0s], pe 1.5 [0c 1073q 0f 0s], ml 1.5 [0c 673q 0f 0s], tc 1.5 [0c 387q 0f 0s], np 1.5 [0c 497q 0f 0s], eco 1.5 [0c 60q 0f 0s], ws 1.4 [0c 342q 0f 0s], az 1.4 [0c 139481q 0f 0s], td 1.4 [0c 23048q 0f 0s], tm 1.4 [0c 1080q 0f 0s], ss 1.3 [0c 92q 0f 0s], vc 1.3 [0c 31678q 0f 0s], ci 1.2 [0c 13980q 0f 0s], gs 1.2 [0c 54677q 0f 0s], gm 1.2 [0c 118q 0f 0s], gn 1.2 [0c 98q 0f 0s], md 1.2 [0c 114q 0f 0s], dm 1.1 [0c 103q 0f 0s], istanbul 1.1 [0c 632q 2f 0s], cv 1.1 [0c 15754q 0f 0s], mc 1.1 [0c 323q 0f 0s], gf 1.1 [0c 45q 0f 0s], gt 1.0 [0c 493q 0f 0s], cf 1.0 [0c 867q 0f 0s], blog 1.0* [0c 2930q 1f 0s], int 1.0* [0c 13595q 0f 0s], cd 1.0* [0c 883q 0f 0s], vi 1.0* [0c 2798q 0f 0s], cs 1.0* [0c 4494q 0f 0s], google 1.0 [0c 533q 0f 0s], pf 1.0 [0c 294q 0f 0s], mt 0.9 [0c 43q 0f 0s], sd 0.9 [0c 338q 0f 0s], cg 0.9 [0c 303q 0f 0s], pg 0.8 [0c 871q 0f 0s], ls 0.8 [0c 3117q 0f 0s], gd 0.8 [0c 2992q 0f 0s], mq 0.7 [0c 654q 0f 0s], ovh 0.7 [0c 472q 0f 0s], wf 0.7 [0c 1419q 0f 0s], bq 0.4 [0c 25959q 0f 0s], .ninja 0.0* [0c 650q 55f 0s]

## Race condition (11)

ir 1.9 [0c 11q 0f 0s], sc 1.8 [0c 11q 0f 0s], arpa 1.7 [4346c 0q 0f 0s], cm 1.7 [0c 15q 0f 0s], yt 1.6 [0c 20q 0f 0s], gr 1.6 [0c 10q 0f 0s], rs 1.5 [0c 25q 0f 0s], sn 1.1 [0c 15q 0f 0s], sx 0.7 [0c 19q 0f 0s], amazon 0.0* [0c 27q 0f 0s], global 0.0* [0c 0q 29f 0s]

## Heisenbug (261)

ar 2.0 [0c 0q 0f 0s], ms 1.9 [0c 0q 0f 0s], coop 1.9 [0c 0q 1f 0s], travel 1.9 [0c 0q 0f 0s], hk 1.9 [0c 0q 0f 0s], museum 1.9 [0c 0q 2f 0s], cz 1.9 [0c 0q 0f 0s], la 1.9 [0c 0q 0f 0s], se 1.9 [0c 0q 0f 0s], video 1.9 [0c 0q 0f 0s], ישראל 1.9 [0c 0q 0f 0s], pt 1.9 [0c 0q 0f 0s], fi 1.9 [0c 0q 0f 0s], im 1.9 [0c 0q 0f 0s], br 1.8 [0c 0q 3f 0s], xxx 1.8 [0c 0q 0f 0s], ph 1.8 [0c 0q 0f 0s], dk 1.8 [0c 0q 0f 0s], nz 1.8 [0c 0q 0f 0s], berlin 1.8 [0c 0q 0f 0s], kr 1.8 [0c 0q 0f 0s], ro 1.8 [0c 0q 0f 0s], .pizza 1.8 [0c 0q 0f 0s], ac 1.8 [0c 0q 0f 0s], ki 1.7 [0c 0q 0f 0s], مصر 1.7 [0c 0q 0f 0s], by 1.7 [0c 0q 0f 0s], si 1.7 [0c 0q 0f 0s], kiwi 1.7 [0c 0q 0f 0s], pl 1.7 [0c 0q 0f 0s], 한국 1.7 [0c 0q 0f 0s], tw 1.7 [0c 0q 0f 0s], realtor 1.7 [0c 0q 0f 0s], cr 1.7 [0c 0q 0f 0s], gg 1.7 [0c 0q 0f 0s], paris 1.6 [0c 0q 0f 0s], li 1.6 [0c 0q 0f 0s], ma 1.6 [0c 0q 0f 0s], gi 1.6 [0c 0q 0f 0s], rio 1.6 [0c 0q 0f 0s], art 1.6 [0c 0q 0f 0s], ee 1.6 [0c 0q 0f 0s], hr 1.6 [0c 0q 0f 0s], mo 1.6 [0c 0q 0f 0s], hu 1.6 [0c 0q 0f 0s], gh 1.6 [0c 0q 0f 0s], af 1.6 [0c 0q 0f 0s], ge 1.6 [0c 0q 0f 0s], am 1.5 [0c 0q 0f 0s], pr 1.5 [0c 7q 0f 0s], ec 1.5 [0c 0q 0f 0s], ua 1.5 [0c 0q 0f 0s], pa 1.5 [0c 0q 0f 0s], za 1.5 [0c 0q 0f 0s], ba 1.5 [0c 0q 0f 0s], pm 1.5 [0c 0q 0f 0s], aero 1.5 [0c 0q 0f 0s], sa 1.5 [0c 0q 0f 0s], bank 1.5 [0c 0q 0f 0s], cu 1.4 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
