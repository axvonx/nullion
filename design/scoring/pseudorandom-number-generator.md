# Scoring: pseudorandom-number-generator (Name a pseudorandom number generator)

75 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 9 (12%) | 9 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 1 (1%) | 0 | 0 |
| heisenbug | 62 (83%) | 63 | 0 |

Same tier as today: 74/75 (99%).

## Off-by-one (2)

Mersenne Twister 4.3 [0c 167q 1f 0s 24p], linear congruential generator 4.0* [5642c 0q 0f 0s 0p]

## Null pointer exception (9)

linear-feedback shift register 3.0 [5031c 46q 0f 0s 23p], MT19937-64 3.0 [0c 0q 0f 0s 0p], xorshift 2.9 [0c 0q 0f 0s 34p], ChaCha20 2.6 [0c 0q 0f 0s 115p], RC4 2.4 [2628c 0q 0f 0s 6p], xoshiro256** 2.2 [0c 0q 0f 0s 6p], xoroshiro 2.1 [0c 0q 0f 0s 7p], PCG 2.0 [0c 0q 0f 0s 5p], KISS 2.0* [59c 0q 0f 0s 0p]

## Memory leak (1)

Dual EC DRBG 1.1 [5321c 0q 0f 0s 74p]

## Race condition (1)

Xorshift* 1.9 [0c 0q 0f 0s 34p]

## Heisenbug (62)

middle-square method 1.9 [599c 0q 0f 0s 0p], xoshiro128** 1.8 [0c 0q 0f 0s 0p], Lehmer generator 1.7 [881c 0q 0f 0s 0p], xorshift128+ 1.6 [0c 0q 0f 0s 12p], Squares 1.6 [0c 0q 0f 0s 0p], xoroshiro128** 1.6 [0c 0q 0f 0s 0p], xoshiro256+ 1.6 [0c 0q 0f 0s 1p], Park-Miller minimal standard 1.5 [0c 0q 0f 0s 2p], SplitMix 1.5 [0c 0q 0f 0s 2p], Fortuna 1.5 [528c 0q 2f 0s 0p], lagged Fibonacci generator 1.5 [0c 0q 0f 0s 1p], ISAAC 1.4 [136c 0q 2f 0s 0p], xoshiro256++ 1.4 [0c 0q 0f 0s 3p], WELL 1.3 [155c 0q 0f 0s 0p], Blum Blum Shub 1.3 [950c 0q 0f 0s 5p], combined linear congruential generator 1.3 [64c 0q 0f 0s 0p], xoshiro512** 1.3 [0c 0q 0f 0s 0p], Yarrow 1.3 [115c 0q 0f 0s 0p], subtract with carry 1.3 [0c 0q 0f 0s 0p], Salsa20 1.3 [0c 0q 0f 0s 0p], multiply-with-carry 1.2 [0c 0q 0f 0s 0p], Xorshift1024* 1.2 [0c 0q 0f 0s 0p], RANMAR 1.2 [0c 0q 0f 0s 0p], xoroshiro128++ 1.2 [0c 0q 0f 0s 2p], GFSR 1.1 [0c 0q 0f 0s 2p], sfc64 1.1 [0c 0q 0f 0s 1p], ChaCha12 1.1 [0c 0q 0f 0s 6p], Tausworthe generator 1.1 [0c 0q 0f 0s 2p], SFMT 1.1 [0c 0q 0f 0s 1p], Wichmann-Hill 1.0 [85c 0q 0f 0s 0p], Xorgens 1.0* [0c 0q 0f 0s 0p], Philox 1.0 [0c 0q 0f 0s 2p], xorwow 1.0 [0c 0q 0f 0s 0p], dSFMT 0.9 [0c 0q 12f 0s 0p], HMAC_DRBG 0.9 [0c 0q 0f 0s 0p], Threefry 0.9 [0c 0q 0f 0s 0p], Blum-Micali 0.9 [89c 0q 0f 0s 2p], Hash_DRBG 0.9 [0c 0q 0f 0s 0p], TinyMT 0.9 [0c 0q 1f 0s 0p], RANLUX 0.9 [0c 0q 0f 0s 0p], middle-square Weyl sequence 0.9 [0c 0q 0f 0s 2p], MIXMAX 0.8 [54c 0q 0f 0s 1p], Coveyou generator 0.8 [0c 0q 0f 0s 0p], Jenkins small fast generator 0.8 [0c 0q 0f 0s 0p], MRG32k3a 0.8 [0c 0q 0f 0s 0p], PCG-XSH-RR 0.8 [0c 0q 0f 0s 1p], ACORN 0.7 [0c 0q 0f 0s 0p], multiple recursive generator 0.7 [0c 0q 0f 0s 0p], CTR_DRBG 0.7 [0c 0q 0f 0s 4p], Knuth's subtractive generator 0.6 [0c 0q 0f 0s 0p], inversive congruential generator 0.6 [89c 0q 0f 0s 0p], LXM 0.6 [0c 0q 0f 0s 0p], combined multiple recursive generator 0.5 [0c 0q 0f 0s 0p], PCG-XSL-RR 0.5 [0c 0q 0f 0s 0p], shrinking generator 0.5 [63c 0q 0f 0s 0p], Micali-Schnorr generator 0.5 [0c 0q 0f 0s 0p], self-shrinking generator 0.5 [30c 0q 0f 0s 0p], Doty-Humphrey small fast counting generator 0.5 [0c 0q 0f 0s 0p], Feedback with Carry Shift Registers 0.5 [0c 0q 0f 0s 0p], Borosh-Niederreiter generator 0.1 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
