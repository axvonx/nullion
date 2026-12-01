# Scoring: post-quantum-signature-scheme (Name a post-quantum signature scheme)

56 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 3 (5%) | 2 | 0 |
| leak | 0 (0%) | 1 | 0 |
| race | 1 (2%) | 3 | 0 |
| heisenbug | 50 (89%) | 48 | 0 |

Same tier as today: 53/56 (95%).

## Off-by-one (2)

ML-DSA 2.5 [3415c 0q 1f 0s], SPHINCS 2.2 [0c 0q 0f 0s]

## Null pointer exception (3)

Falcon 2.2 [474c 0q 11f 0s], Lamport 2.1 [0c 0q 0f 0s], Lamport signature 2.0 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (1)

LESS 0.9 [0c 0q 58f 0s]

## Heisenbug (50)

SLH-DSA 2.0 [0c 0q 0f 0s], Merkle signature scheme 1.9 [569c 0q 0f 0s], HuFu 1.9 [0c 0q 0f 0s], LMS 1.7 [0c 0q 0f 0s], NTRUSign 1.5 [70c 5q 0f 0s], Winternitz one-time signature 1.5 [0c 0q 0f 0s], Rainbow 1.5 [0c 0q 0f 0s], XMSS 1.4 [0c 0q 1f 63s], Wave 1.3 [0c 0q 3f 0s], Gui 1.2 [0c 0q 0f 0s], Picnic 1.2 [0c 0q 0f 0s], Mirath 1.1 [0c 0q 0f 0s], Gravity-SPHINCS 1.1 [0c 0q 0f 0s], MIRA 1.1 [0c 0q 3f 0s], qTESLA 1.0 [0c 0q 0f 0s], GGH 1.0 [60c 0q 0f 0s], CROSS 0.9 [0c 0q 2f 0s], BLISS 0.9 [59c 0q 0f 0s], FuLeeca 0.9 [0c 0q 0f 0s], MEDS 0.9 [0c 0q 0f 0s], UOV 0.8 [436c 0q 0f 0s], SDitH 0.8 [0c 0q 0f 0s], XMSS-MT 0.8 [0c 0q 0f 0s], HSS 0.8 [0c 0q 0f 0s], Biscuit 0.8 [0c 0q 3f 0s], RYDE 0.8 [0c 0q 0f 0s], HAWK 0.7 [0c 0q 3f 0s], GLP 0.7 [0c 0q 0f 0s], MAYO 0.7 [0c 0q 5f 0s], Giophantus 0.7 [0c 0q 0f 0s], SQUIRRELS 0.7 [0c 0q 0f 0s], ALTEQ 0.7 [0c 0q 0f 0s], QR-UOV 0.6 [0c 0q 0f 0s], RaCoSS 0.5 [0c 0q 0f 0s], SOFIA 0.5 [0c 0q 0f 0s], HAETAE 0.5 [0c 0q 0f 0s], LUOV 0.5 [0c 0q 0f 0s], SNOVA 0.5 [0c 0q 0f 0s], MQOM 0.5 [0c 0q 0f 0s], DME-Sign 0.5 [0c 0q 0f 0s], GeMSS 0.5 [0c 0q 0f 0s], PERK 0.5 [0c 0q 0f 0s], Raccoon 0.4 [0c 0q 3f 0s], HiMQ-3 0.4 [0c 0q 0f 0s], FAEST 0.4 [0c 0q 0f 0s], pqsigRM 0.4 [0c 0q 0f 0s], MQDSS 0.4 [0c 0q 0f 0s], RankSign 0.4 [0c 0q 0f 0s], DualModeMS 0.3 [0c 0q 0f 0s], EagleSign 0.3 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
