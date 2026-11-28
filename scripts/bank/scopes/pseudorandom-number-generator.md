# Scope: Name a pseudorandom number generator
id: pseudorandom-number-generator · by: claude (draft: the owner may veto any line)

A deterministic algorithm that turns a seed into a sequence of numbers that looks random, named as a design, algorithm or primitive in a real codebase, its docs or a paper. This covers statistical, cryptographic, splittable and historical generators alike, and a named variant that papers give their own name (xoshiro256**, PCG-XSH-RR) counts too. The answer is the generator, not the function call that exposes it.

## Sub-kinds
- Linear congruential: linear congruential generator, Park-Miller minimal standard (MINSTD), RANDU, Lehmer generator
- Shift-register and xorshift: xorshift (Marsaglia), xoshiro and xoroshiro (Blackman-Vigna), Tausworthe generator, WELL
- Lagged and additive: Lagged Fibonacci generator, Knuth's subtractive generator (TAOCP vol. 2)
- Twisted and large-state: Mersenne Twister (MT19937, MT19937-64), Xorgens
- Multiple recursive and combined: MRG32k3a and the combined multiple recursive generator (L'Ecuyer), Wichmann-Hill, KISS (Marsaglia)
- Counter-based and splittable: PCG (PCG-XSH-RR, PCG64), SplitMix (Java's SplittableRandom), Philox and Threefry (Random123)
- Cryptographic: ChaCha20 as a CSPRNG, Fortuna, Yarrow, Blum Blum Shub, Dual_EC_DRBG, NIST SP 800-90A's CTR_DRBG and Hash_DRBG
- Historical: von Neumann's middle-square method

## In
- Named designs from papers, textbooks (Knuth's TAOCP), standards (NIST SP 800-90A) or real library docs, whatever their era or quality.
- Named variants that the literature names separately (xoshiro256**, PCG-XSH-RR, MT19937-64).
- Library bindings of a named generator answer as the generator they bind: `std::mt19937` is Mersenne Twister, NumPy's `PCG64` is PCG.
- Cryptographic PRNG designs by their own name (Fortuna, Yarrow), even when the player would say "a CSPRNG".

## Out
- API calls and library functions: rand(), random(), drand48(), rand_r, Math.random(), rand_s, arc4random. Their generators are the answers, not the calls.
- OS and hardware interfaces: /dev/urandom, /dev/random, getrandom(2), CryptGenRandom, RtlGenRandom.
- True random sources: RDRAND, RDSEED, ring oscillators, quantum RNGs (these are not pseudorandom).
- Hash functions used for mixing or hashing: MurmurHash, FNV, xxHash, the SplitMix finalizer on its own.
- Samplers and transforms: Box-Muller, Ziggurat, Marsaglia polar method, rejection sampling, Gaussian, Poisson.
- Statistical test suites: Diehard, TestU01, PractRand.
- Seeds, constants and parameter sets: the 1103515245 multiplier, the MT19937 initialiser, a seed value.
- Per-program generators named for their own use: "my_rng", a game's random table.
- Shuffles and permutations: Fisher-Yates, Knuth shuffle. The word "random" on its own.

## Examples
- off-by-one: Mersenne Twister, xorshift, PCG, ChaCha20, linear congruential generator
- npe: xoshiro, SplitMix, Blum Blum Shub, Park-Miller minimal standard, Lagged Fibonacci generator
- leak: Yarrow, Wichmann-Hill, Threefry, RANDU, Knuth's subtractive generator
- race: middle-square method, Dual_EC_DRBG, Philox, WELL, Fortuna
- heisenbug: Tausworthe generator, Xorgens, KISS, MRG32k3a
