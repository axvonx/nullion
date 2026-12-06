# Scoring: post-quantum-signature-scheme (Name a post-quantum signature scheme)

56 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 3 (5%) | 3 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 1 (2%) | 1 | 0 |
| heisenbug | 50 (89%) | 50 | 0 |

Same tier as today: 56/56 (100%).

## Off-by-one (2)

ML-DSA 2.5 [0c 0q 1f 0s 84p], SPHINCS 2.2 [0c 0q 0f 0s 5p]

## Null pointer exception (3)

Falcon 2.2 [474c 0q 11f 0s 9p], Lamport 2.1 [0c 0q 0f 0s 0p], Lamport signature 2.0 [0c 0q 0f 0s 4p]

## Memory leak (0)



## Race condition (1)

LESS 0.9 [0c 0q 58f 0s 0p]

## Heisenbug (50)

SLH-DSA 2.0 [0c 0q 0f 0s 13p], Merkle signature scheme 1.9 [569c 0q 0f 0s 0p], HuFu 1.9 [0c 0q 0f 0s 0p], LMS 1.7 [0c 0q 0f 0s 0p], NTRUSign 1.5 [70c 5q 0f 0s 0p], Winternitz one-time signature 1.5 [0c 0q 0f 0s 2p], Rainbow 1.5 [0c 0q 0f 0s 0p], XMSS 1.4 [0c 0q 1f 63s 7p], Wave 1.3 [0c 0q 3f 0s 0p], Picnic 1.2 [0c 0q 0f 0s 0p], Gui 1.2 [0c 0q 0f 0s 0p], Mirath 1.1 [0c 0q 0f 0s 0p], Gravity-SPHINCS 1.1 [0c 0q 0f 0s 0p], MIRA 1.1 [0c 0q 3f 0s 0p], qTESLA 1.0 [0c 0q 0f 0s 0p], GGH 1.0 [60c 0q 0f 0s 0p], CROSS 0.9 [0c 0q 2f 0s 0p], BLISS 0.9 [59c 0q 0f 0s 0p], FuLeeca 0.9 [0c 0q 0f 0s 0p], MEDS 0.9 [0c 0q 0f 0s 0p], UOV 0.8 [436c 0q 0f 0s 0p], SDitH 0.8 [0c 0q 0f 0s 0p], XMSS-MT 0.8 [0c 0q 0f 0s 1p], HSS 0.8 [0c 0q 0f 0s 0p], Biscuit 0.8 [0c 0q 3f 0s 0p], RYDE 0.8 [0c 0q 0f 0s 0p], HAWK 0.7 [0c 0q 3f 0s 0p], GLP 0.7 [0c 0q 0f 0s 0p], MAYO 0.7 [0c 0q 5f 0s 0p], Giophantus 0.7 [0c 0q 0f 0s 0p], SQUIRRELS 0.7 [0c 0q 0f 0s 0p], ALTEQ 0.7 [0c 0q 0f 0s 0p], QR-UOV 0.6 [0c 0q 0f 0s 0p], RaCoSS 0.5 [0c 0q 0f 0s 0p], SOFIA 0.5 [0c 0q 0f 0s 0p], HAETAE 0.5 [0c 0q 0f 0s 0p], LUOV 0.5 [0c 0q 0f 0s 0p], SNOVA 0.5 [0c 0q 0f 0s 1p], MQOM 0.5 [0c 0q 0f 0s 1p], DME-Sign 0.5 [0c 0q 0f 0s 0p], GeMSS 0.5 [0c 0q 0f 0s 0p], PERK 0.5 [0c 0q 0f 0s 0p], Raccoon 0.4 [0c 0q 3f 0s 0p], HiMQ-3 0.4 [0c 0q 0f 0s 0p], FAEST 0.4 [0c 0q 0f 0s 1p], pqsigRM 0.4 [0c 0q 0f 0s 0p], MQDSS 0.4 [0c 0q 0f 0s 0p], RankSign 0.4 [0c 0q 0f 0s 0p], DualModeMS 0.3 [0c 0q 0f 0s 0p], EagleSign 0.3 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
