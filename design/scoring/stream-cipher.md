# Scoring: stream-cipher (Name a stream cipher)

116 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 2 (2%) | 2 | 0 |
| leak | 2 (2%) | 1 | 0 |
| race | 2 (2%) | 11 | 0 |
| heisenbug | 109 (94%) | 101 | 0 |

Same tier as today: 106/116 (91%).

## Off-by-one (1)

RC4 4.7 [0c 0q 1f 32s 6p]

## Null pointer exception (2)

one-time pad 4.0* [14207c 13q 0f 0s 0p], ChaCha20 3.3 [0c 0q 0f 0s 115p]

## Memory leak (2)

Espresso 0.8 [0c 3350q 0f 0s 0p], Lorenz cipher 0.6 [7605c 0q 0f 0s 3p]

## Race condition (2)

XChaCha20 2.0 [0c 0q 0f 0s 32p], FISH 1.0 [45c 0q 45f 0s 0p]

## Heisenbug (109)

Salsa20 1.8 [0c 0q 1f 0s 3p], XSalsa20 1.6 [0c 0q 0f 0s 6p], SEAL 1.4 [59c 0q 0f 0s 0p], ChaCha8 1.4 [0c 0q 0f 0s 5p], CipherSaber 1.3 [0c 0q 1f 0s 1p], Trivium 1.3 [271c 0q 0f 0s 0p], A5/1 1.2 [750c 0q 0f 0s 2p], Dragon 1.2 [16c 0q 0f 0s 0p], ChaCha12 1.2 [0c 0q 0f 0s 6p], Fruit 1.1 [0c 0q 11f 0s 0p], Rabbit 1.1 [105c 0q 3f 0s 0p], Crypto1 1.1 [271c 0q 0f 0s 1p], ISAAC 1.1 [136c 0q 2f 0s 0p], Phelix 1.0 [53c 0q 0f 0s 0p], Scream 1.0* [19c 0q 0f 0s 0p], SNOW 3G 1.0 [0c 0q 9f 0s 0p], Grain 1.0 [0c 0q 2f 0s 0p], A5/2 1.0 [132c 0q 0f 0s 0p], LEX 0.9 [0c 0q 0f 0s 0p], ZipCrypto 0.9 [0c 0q 0f 0s 1p], Rasta 0.9 [0c 0q 0f 0s 0p], E0 0.9 [147c 0q 0f 0s 0p], Pike 0.8 [10c 0q 7f 0s 0p], MAG 0.8 [0c 0q 0f 0s 0p], VEST 0.8 [56c 0q 0f 0s 0p], WG 0.8 [0c 0q 0f 0s 0p], A5/GMR-1 0.8 [0c 0q 0f 0s 0p], ABC 0.8 [0c 0q 0f 0s 0p], Grain-128 0.8 [0c 0q 0f 0s 0p], Py6 0.8 [0c 0q 0f 0s 0p], Turing 0.8 [18c 0q 1f 0s 0p], Kreyvium 0.7 [0c 0q 0f 0s 0p], Enocoro 0.7 [0c 0q 0f 0s 0p], RC4A 0.7 [0c 0q 0f 0s 0p], shrinking generator 0.7 [63c 0q 0f 0s 0p], DICING 0.7 [0c 0q 0f 0s 0p], HC-128 0.7 [0c 0q 0f 0s 0p], SNOW 2.0 0.7 [0c 0q 0f 0s 0p], HC-256 0.7 [0c 0q 0f 0s 0p], Spritz 0.7 [0c 0q 1f 0s 0p], Panama 0.7 [66c 0q 0f 0s 0p], Grain 128a 0.6 [115c 0q 0f 0s 0p], alternating step generator 0.6 [29c 0q 0f 0s 0p], TRBDK3 YAEA 0.6 [0c 0q 0f 0s 0p], NLS 0.6 [94c 0q 0f 0s 0p], FLIP 0.6 [0c 0q 6f 0s 0p], Helix 0.6 [0c 0q 1f 0s 0p], SOBER-128 0.6 [13c 0q 1f 0s 0p], DECIM 0.6 [12c 0q 0f 0s 0p], A5/GMR-2 0.6 [0c 0q 0f 0s 0p], CryptMT 0.6 [72c 0q 0f 0s 0p], ZUC 0.6 [111c 0q 0f 0s 0p], Edon80 0.6 [0c 0q 0f 0s 0p], WAKE 0.6 [0c 0q 1f 0s 0p], HERA 0.5 [0c 0q 2f 0s 0p], Fubuki 0.5 [0c 0q 1f 0s 0p], ORYX 0.5 [23c 0q 1f 0s 0p], KW-26 0.5 [0c 0q 0f 0s 0p], Sprout 0.5 [0c 0q 0f 0s 0p], Mir-1 0.5 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
