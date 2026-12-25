# Scoring: elliptic-curve (Name an elliptic curve)

128 answers (Bit Flip and Works on my machine left out); 12 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 7 (5%) | 7 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 119 (93%) | 119 | 0 |

Same tier as today: 128/128 (100%).

## Off-by-one (2)

P-256 3.7 [0c 7q 0f 0s 6p], Curve25519 3.6 [5139c 30q 0f 0s 36p]

## Null pointer exception (7)

secp256k1 3.3 [0c 65q 0f 0s 33p], P-384 2.8 [7761c 0q 0f 0s 4p], P-224 2.8 [0c 0q 0f 0s 0p], P-192 2.6 [0c 0q 0f 0s 0p], edwards25519 2.6 [0c 0q 0f 0s 1p], P-521 2.2 [0c 0q 0f 0s 2p], Curve41417 2.1 [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (119)

BLS12-381 1.9 [0c 0q 0f 0s 4p], prime239v1 1.9 [0c 0q 0f 0s 0p], secp224k1 1.9 [0c 0q 0f 0s 0p], Curve448 1.9 [559c 0q 2f 0s 4p], NIST P-224 1.9 [0c 0q 0f 0s 2p], Curve383187 1.8 [0c 0q 0f 0s 0p], secq256k1 1.8 [0c 0q 0f 0s 0p], SM2 1.8 [0c 0q 0f 0s 0p], Ed448 1.8 [0c 0q 0f 0s 13p], M-383 1.8 [0c 0q 0f 0s 0p], Stark curve 1.8 [0c 0q 0f 0s 0p], Pallas 1.7 [0c 0q 0f 0s 0p], FP256BN 1.6 [0c 0q 0f 0s 0p], prime192v2 1.6 [0c 0q 0f 0s 0p], NUMSP384T1 1.5 [0c 0q 0f 0s 0p], Curve3617 1.5 [0c 0q 0f 0s 0p], E-521 1.5 [0c 0q 0f 0s 0p], NUMSP256D1 1.4 [0c 0q 0f 0s 0p], NUMSP384D1 1.4 [0c 0q 0f 0s 0p], sect409k1 1.4 [0c 0q 0f 0s 0p], sect409r1 1.4 [0c 0q 0f 0s 0p], secp160k1 1.4 [0c 0q 0f 0s 0p], BN254 1.3 [0c 2q 0f 0s 1p], brainpoolP256r1 1.3 [0c 0q 0f 0s 0p], brainpoolP256t1 1.3 [0c 0q 0f 0s 0p], sect283k1 1.3 [0c 0q 0f 0s 0p], brainpoolP384r1 1.2 [0c 0q 0f 0s 0p], Fp254BNb 1.2 [0c 0q 0f 0s 0p], secp192k1 1.2 [0c 0q 0f 0s 0p], sect283r1 1.2 [0c 0q 0f 0s 0p], GC256C 1.2 [0c 0q 0f 0s 0p], GC512A 1.2 [0c 0q 0f 0s 0p], ANSSI FRP256v1 1.2 [0c 0q 0f 0s 0p], brainpoolP512t1 1.2 [0c 0q 0f 0s 0p], sect233k1 1.1 [0c 0q 0f 0s 0p], sect163k1 1.1 [0c 0q 0f 0s 0p], brainpoolP512r1 1.1 [0c 0q 0f 0s 0p], do255s 1.1 [0c 0q 0f 0s 0p], sect571k1 1.1 [0c 0q 0f 0s 0p], GC512B 1.1 [0c 0q 0f 0s 0p], Curve1174 1.1 [586c 0q 0f 0s 0p], NUMSP512D1 1.1 [0c 0q 0f 0s 0p], GC256B 1.0 [0c 0q 0f 0s 0p], sect233r1 1.0 [0c 0q 0f 0s 0p], Curve9767 1.0 [0c 0q 0f 0s 0p], secp112r1 1.0 [0c 0q 0f 0s 0p], sect239k1 1.0 [0c 0q 0f 0s 0p], FRP256v1 1.0* [0c 0q 0f 0s 0p], Grumpkin 1.0* [0c 0q 0f 0s 0p], Bandersnatch 1.0* [0c 0q 0f 0s 0p], brainpoolP224r1 1.0 [0c 0q 0f 0s 0p], NUMSP512T1 1.0 [0c 0q 0f 0s 0p], c2pnb163v1 1.0 [0c 0q 0f 0s 0p], Baby Jubjub 1.0 [0c 0q 0f 0s 0p], Jubjub 0.9 [0c 0q 0f 0s 0p], BN462 0.9 [0c 0q 0f 0s 0p], secp160r1 0.9 [0c 0q 0f 0s 0p], brainpoolP384t1 0.9 [0c 0q 0f 0s 0p], BLS48-581 0.9 [0c 0q 0f 0s 0p], brainpoolP320t1 0.9 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
