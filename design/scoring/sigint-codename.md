# Scoring: sigint-codename (Name a leaked NSA or GCHQ program codename)

95 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 12 (13%) | 12 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 82 (86%) | 82 | 0 |

Same tier as today: 95/95 (100%).

## Off-by-one (1)

PRISM 5.6 [11057c 0q 0f 0s]

## Null pointer exception (12)

XKeyscore 4.2 [5023c 0q 0f 0s], EternalBlue 4.0* [9370c 0q 0f 0s], Bullrun 3.3 [1449c 0q 0f 0s], SKYNET 3.0* [2571c 0q 0f 0s], MUSCULAR 2.9 [1170c 0q 0f 0s], QUANTUM 2.8 [0c 0q 2f 0s], Tempora 2.7 [1554c 0q 1f 0s], Stellar Wind 2.5 [2169c 0q 0f 0s], Boundless Informant 2.5 [1178c 0q 0f 0s], Upstream 2.0 [295c 0q 0f 0s], FAIRVIEW 2.0 [1322c 0q 0f 0s], DoublePulsar 2.0* [747c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (82)

FOXACID 1.8 [0c 0q 0f 0s], Squeaky Dolphin 1.8 [52c 0q 0f 0s], Optic Nerve 1.7 [313c 0q 0f 0s], GINSU 1.6 [0c 0q 0f 0s], ThinThread 1.6 [508c 0q 0f 0s], MYSTIC 1.4 [168c 0q 1f 0s], MAINWAY 1.3 [379c 0q 0f 0s], DISHFIRE 1.3 [150c 0q 0f 0s], DROPOUTJEEP 1.3 [0c 0q 0f 0s], Trailblazer 1.3 [937c 0q 2f 0s], HOWLERMONKEY 1.2 [0c 0q 0f 0s], TOTEGHOSTLY 1.2 [0c 0q 0f 0s], Blarney 1.1 [123c 0q 0f 0s], NIGHTWATCH 1.1 [0c 0q 0f 0s], Karma Police 1.1 [205c 0q 0f 0s], MonsterMind 1.1 [116c 0q 0f 0s], CROSSBEAM 1.1 [0c 0q 0f 0s], FUZZBUNCH 1.1 [0c 0q 1f 0s], TRAFFICTHIEF 1.1 [12c 0q 0f 0s], FIREWALK 1.1 [0c 0q 7f 0s], IRATEMONK 1.1 [0c 0q 0f 0s], OAKSTAR 1.0 [132c 0q 0f 0s], CRISSCROSS/PROTON 1.0 [0c 0q 0f 0s], RAGTIME 1.0 [0c 0q 1f 0s], ICREACH 1.0* [97c 0q 0f 0s], TRINITY 1.0* [0c 0q 0f 0s], DROPMIRE 1.0* [0c 0q 0f 0s], EBSR 0.9 [0c 0q 0f 0s], PICASSO 0.9 [0c 0q 2f 0s], NIGHTSTAND 0.9 [0c 0q 0f 0s], PINWALE 0.9 [264c 0q 0f 0s], Perfect Citizen 0.9 [28c 0q 0f 0s], TYPHON HX 0.9 [0c 0q 1f 0s], HEADWATER 0.9 [0c 0q 0f 0s], TAWDRYYARD 0.9 [0c 0q 0f 0s], HALLUXWATER 0.9 [0c 0q 0f 0s], TOTECHASER 0.9 [0c 0q 0f 0s], MARINA 0.9 [224c 0q 1f 0s], NEBULA 0.9 [0c 0q 0f 0s], RAMPART-A 0.8 [98c 0q 1f 0s], SIERRAMONTANA 0.8 [0c 0q 0f 0s], LOUDAUTO 0.8 [0c 0q 0f 0s], TURBULENCE 0.8 [303c 0q 1f 0s], ENTOURAGE 0.8 [0c 0q 0f 0s], FEEDTROUGH 0.8 [0c 0q 0f 0s], GOPHERSET 0.8 [0c 0q 0f 0s], JETPLOW 0.8 [0c 0q 0f 0s], Real Time Regional Gateway 0.8 [69c 0q 0f 0s], GENESIS 0.8 [0c 0q 4f 0s], WATERWITCH 0.8 [0c 0q 0f 0s], SCHOOLMONTANA 0.8 [0c 0q 0f 0s], Operation Anarchist 0.7 [56c 0q 0f 0s], JUNIORMINT 0.7 [0c 0q 0f 0s], TURBINE 0.7 [232c 0q 2f 0s], CANDYGRAM 0.7 [0c 0q 0f 0s], SWAP 0.7 [0c 0q 1f 0s], Sentry Eagle 0.7 [43c 0q 0f 0s], Nitro Zeus 0.6 [694c 0q 0f 0s], Operation Socialist 0.6 [266c 0q 0f 0s], COTTONMOUTH 0.6 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
