# Scoring: pseudorandom-number-generator (Name a pseudorandom number generator)

270 answers (Bit Flip and Works on my machine left out); 19 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 11 (4%) | 10 | 0 |
| leak | 1 (0%) | 5 | 0 |
| race | 2 (1%) | 50 | 0 |
| heisenbug | 254 (94%) | 203 | 0 |

Same tier as today: 218/270 (81%).

## Off-by-one (2)

Mersenne Twister 4.3 [0c 167q 1f 0s 24p], linear congruential generator 4.0* [5642c 0q 0f 0s 0p]

## Null pointer exception (11)

linear-feedback shift register 3.0 [5031c 46q 0f 0s 23p], MT19937-64 3.0 [0c 0q 0f 0s 0p], xorshift 2.9 [0c 0q 0f 0s 34p], ChaCha20 2.6 [0c 0q 0f 0s 115p], RC4 2.4 [2628c 0q 1f 0s 6p], xoshiro256** 2.2 [0c 0q 0f 0s 6p], xoroshiro 2.1 [0c 0q 0f 0s 7p], xorshift64 2.0 [0c 0q 0f 0s 0p], PCG 2.0 [0c 0q 1f 90s 5p], KISS 2.0* [59c 0q 0f 0s 0p], aesctr 2.0* [0c 0q 0f 0s 1p]

## Memory leak (1)

Dual EC DRBG 1.1 [5321c 0q 0f 0s 74p]

## Race condition (2)

Xorshift* 1.9 [0c 0q 0f 0s 34p], Rule 30 1.5 [4200c 0q 0f 0s 0p]

## Heisenbug (254)

middle-square method 1.9 [599c 0q 0f 0s 0p], r1279 1.8 [0c 0q 0f 0s 0p], xoshiro128** 1.8 [0c 0q 0f 0s 0p], xoshiro128+ 1.8 [0c 0q 0f 0s 0p], Marsaglia LCG (69069) 1.7 [0c 0q 0f 0s 0p], Lehmer generator 1.7 [881c 0q 0f 0s 0p], xorshift128pp 1.7 [0c 0q 0f 0s 0p], xorshift128+ 1.6 [0c 0q 0f 0s 12p], Squares 1.6 [0c 0q 0f 0s 0p], xoroshiro128** 1.6 [0c 0q 0f 0s 0p], xoshiro256+ 1.6 [0c 0q 0f 0s 1p], xorrot128 1.6 [0c 0q 0f 0s 0p], xoroshiro32 1.5 [0c 0q 0f 0s 0p], xoroshiro64** 1.5 [0c 0q 0f 0s 0p], Park-Miller minimal standard 1.5 [0c 0q 0f 0s 2p], SplitMix 1.5 [0c 0q 0f 0s 2p], Fortuna 1.5 [528c 0q 2f 0s 0p], ranq1 1.5 [0c 0q 0f 0s 0p], lagged Fibonacci generator 1.5 [0c 0q 0f 0s 1p], xoroshiro64* 1.4 [0c 0q 0f 0s 0p], ISAAC 1.4 [136c 0q 2f 0s 0p], rand48 1.4 [0c 0q 0f 0s 0p], xorshiftr+ 1.4 [0c 0q 0f 0s 0p], xoshiro128++ 1.4 [0c 0q 0f 0s 1p], xoshiro256++ 1.4 [0c 0q 0f 0s 3p], ANSI X9.31 1.4 [0c 0q 0f 0s 0p], xorshift7 1.4 [0c 0q 0f 0s 0p], WELL 1.3 [155c 0q 0f 0s 0p], Blum Blum Shub 1.3 [950c 0q 0f 0s 5p], combined linear congruential generator 1.3 [64c 0q 0f 0s 0p], MCG31m1 1.3 [0c 0q 0f 0s 0p], ranq2 1.3 [0c 0q 0f 0s 0p], Add-with-carry 1.3 [0c 0q 0f 0s 0p], xoshiro512** 1.3 [0c 0q 0f 0s 0p], Quadratic congruential generator 1.3 [0c 0q 0f 0s 0p], Yarrow 1.3 [115c 0q 0f 0s 0p], xorshift1024+ 1.3 [0c 0q 0f 0s 0p], subtract with carry 1.3 [0c 0q 0f 0s 0p], Salsa20 1.3 [0c 0q 0f 0s 0p], xoroshiro32++ 1.3 [0c 0q 0f 0s 0p], ran2 1.3 [0c 0q 0f 0s 0p], lehmer64 1.2 [0c 0q 0f 0s 1p], multiply-with-carry 1.2 [0c 0q 0f 0s 0p], xoroshiro64++ 1.2 [0c 0q 0f 0s 0p], xoshiro512++ 1.2 [0c 0q 0f 0s 0p], Xorshift1024* 1.2 [0c 0q 0f 0s 0p], MCG59 1.2 [0c 0q 0f 0s 0p], GJrand64 1.2 [0c 0q 0f 0s 0p], RANMAR 1.2 [0c 0q 0f 0s 0p], xoroshiro128++ 1.2 [0c 0q 0f 0s 2p], Ranshi 1.2 [0c 0q 0f 0s 0p], xoroshiro1024st 1.2 [0c 0q 0f 0s 0p], Alea 1.1 [0c 0q 0f 0s 0p], GFSR 1.1 [0c 0q 0f 0s 2p], sfc64 1.1 [0c 0q 0f 0s 1p], ChaCha12 1.1 [0c 0q 0f 0s 6p], KISS99 1.1 [0c 0q 0f 0s 0p], ghsc64 1.1 [0c 0q 0f 0s 0p], Tausworthe generator 1.1 [0c 0q 0f 0s 2p], ultra 1.1 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
