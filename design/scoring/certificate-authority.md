# Scoring: certificate-authority (Name a certificate authority)

21 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (5%) | 5 | 0 |
| npe | 14 (67%) | 5 | 0 |
| leak | 2 (10%) | 5 | 0 |
| race | 1 (5%) | 3 | 0 |
| heisenbug | 3 (14%) | 3 | 0 |

Same tier as today: 8/21 (38%).

## Off-by-one (1)

Let's Encrypt 4.8 [4787c 3104q 0f 0s 0p]

## Null pointer exception (14)

Verisign 4.3 [5083c 57q 0f 0s 0p], GoDaddy 4.2 [10742c 521q 0f 0s 0p], DigiCert 3.6 [2625c 36q 0f 0s 0p], Symantec 3.6 [1515c 192q 0f 0s 0p], Google Trust Services 3.3 [0c 533q 0f 0s 0p], Amazon Trust Services 3.0 [0c 273q 0f 0s 0p], Sectigo 3.0 [1761c 0q 0f 0s 0p], GeoTrust 2.8 [737c 0q 0f 0s 0p], GlobalSign 2.8 [1022c 0q 0f 0s 0p], IdenTrust 2.5 [263c 0q 0f 0s 0p], StartCom 2.4 [285c 0q 0f 0s 0p], Thawte 2.2 [460c 24q 0f 0s 0p], Entrust 2.1 [1283c 0q 0f 0s 0p], eMudhra 1.1 [126876c 0q 0f 0s 0p]^

## Memory leak (2)

DigiNotar 1.8 [7292c 0q 0f 0s 0p], Equifax 1.8 [5654c 0q 0f 0s 0p]

## Race condition (1)

Network Solutions 2.0 [1651c 3q 0f 0s 0p]

## Heisenbug (3)

WoSign 1.2 [0c 0q 0f 0s 0p], Certum 1.1 [0c 0q 0f 0s 0p], PKIoverheid 0.9 [148c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
