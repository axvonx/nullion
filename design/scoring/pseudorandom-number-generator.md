# Scoring: pseudorandom-number-generator (Name a pseudorandom number generator)

75 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 9 (12%) | 9 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 63 (84%) | 63 | 0 |

Same tier as today: 75/75 (100%).

## Off-by-one (2)

Mersenne Twister 4.3 [0c 167q 1f 0s], linear congruential generator 4.0* [5642c 0q 0f 0s]

## Null pointer exception (9)

linear-feedback shift register 3.0 [5031c 46q 0f 0s], MT19937-64 3.0 [0c 0q 0f 0s], xorshift 2.9 [0c 0q 0f 0s], ChaCha20 2.6 [0c 0q 0f 0s], RC4 2.4 [2628c 0q 0f 0s], xoshiro256** 2.2 [0c 0q 0f 0s], xoroshiro 2.1 [0c 0q 0f 0s], PCG 2.0 [0c 0q 0f 0s], KISS 2.0* [59c 0q 0f 0s]

## Memory leak (1)

Dual EC DRBG 1.1 [5321c 0q 0f 0s]

## Race condition (0)



## Heisenbug (63)

middle-square method 1.9 [599c 0q 0f 0s], Xorshift* 1.9 [0c 0q 0f 0s], xoshiro128** 1.8 [0c 0q 0f 0s], Lehmer generator 1.7 [881c 0q 0f 0s], xorshift128+ 1.6 [0c 0q 0f 0s], Squares 1.6 [0c 0q 0f 0s], xoroshiro128** 1.6 [0c 0q 0f 0s], xoshiro256+ 1.6 [0c 0q 0f 0s], Park-Miller minimal standard 1.5 [0c 0q 0f 0s], SplitMix 1.5 [0c 0q 0f 0s], Fortuna 1.5 [528c 0q 2f 0s], lagged Fibonacci generator 1.5 [0c 0q 0f 0s], ISAAC 1.4 [136c 0q 2f 0s], xoshiro256++ 1.4 [0c 0q 0f 0s], WELL 1.3 [155c 0q 0f 0s], Blum Blum Shub 1.3 [950c 0q 0f 0s], combined linear congruential generator 1.3 [64c 0q 0f 0s], xoshiro512** 1.3 [0c 0q 0f 0s], Yarrow 1.3 [115c 0q 0f 0s], subtract with carry 1.3 [0c 0q 0f 0s], Salsa20 1.3 [0c 0q 0f 0s], multiply-with-carry 1.2 [0c 0q 0f 0s], Xorshift1024* 1.2 [0c 0q 0f 0s], RANMAR 1.2 [0c 0q 0f 0s], xoroshiro128++ 1.2 [0c 0q 0f 0s], GFSR 1.1 [0c 0q 0f 0s], sfc64 1.1 [0c 0q 0f 0s], ChaCha12 1.1 [0c 0q 0f 0s], Tausworthe generator 1.1 [0c 0q 0f 0s], SFMT 1.1 [0c 0q 0f 0s], Wichmann-Hill 1.0 [85c 0q 0f 0s], Xorgens 1.0* [0c 0q 0f 0s], Philox 1.0 [0c 0q 0f 0s], xorwow 1.0 [0c 0q 0f 0s], dSFMT 0.9 [0c 0q 12f 0s], HMAC_DRBG 0.9 [0c 0q 0f 0s], Threefry 0.9 [0c 0q 0f 0s], Blum-Micali 0.9 [89c 0q 0f 0s], Hash_DRBG 0.9 [0c 0q 0f 0s], TinyMT 0.9 [0c 0q 1f 0s], RANLUX 0.9 [0c 0q 0f 0s], middle-square Weyl sequence 0.9 [0c 0q 0f 0s], MIXMAX 0.8 [54c 0q 0f 0s], Coveyou generator 0.8 [0c 0q 0f 0s], Jenkins small fast generator 0.8 [0c 0q 0f 0s], MRG32k3a 0.8 [0c 0q 0f 0s], PCG-XSH-RR 0.8 [0c 0q 0f 0s], ACORN 0.7 [0c 0q 0f 0s], multiple recursive generator 0.7 [0c 0q 0f 0s], CTR_DRBG 0.7 [0c 0q 0f 0s], Knuth's subtractive generator 0.6 [0c 0q 0f 0s], inversive congruential generator 0.6 [89c 0q 0f 0s], LXM 0.6 [0c 0q 0f 0s], combined multiple recursive generator 0.5 [0c 0q 0f 0s], PCG-XSL-RR 0.5 [0c 0q 0f 0s], shrinking generator 0.5 [63c 0q 0f 0s], Micali-Schnorr generator 0.5 [0c 0q 0f 0s], self-shrinking generator 0.5 [30c 0q 0f 0s], Doty-Humphrey small fast counting generator 0.5 [0c 0q 0f 0s], Feedback with Carry Shift Registers 0.5 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
