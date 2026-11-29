# Source audit: pseudorandom-number-generator (Name a pseudorandom number generator)

Status draft, 76 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Shift-register and xorshift · ~20 in bank · 8 verified missing

Missing: xorshift64, xoshiro128+, xoshiro128++, xoshiro512+, xoshiro512++, xoroshiro1024*, xoroshiro1024**, Nonlinear feedback shift register

- ✗ github `rust-random/rand rand_xoshiro/src`: gh api: gh: Not Found (HTTP 404)
- ✓ github `numpy/numpy numpy/random/src`: 7 entries, 5 already in the bank, 2 new. New: distributions, legacy
- ~ local `kernel/linux-src/lib`: 227 entries, 0 already in the bank, 227 new (shares almost nothing with the bank: probably not a list of this category). New: bust spinlocks, test objpool, llist, sg split, lshrdi3, fdt empty tree, test context analysis, locking selftest, oid registry, btree

## Linear congruential · ~8 in bank · 6 verified missing

Missing: drand48, minstd_rand0, minstd_rand, Quadratic congruential generator, RANF, Lehmer64

- ✓ github `ampl/gsl rng`: 50 entries, 13 already in the bank, 37 new; lists 1 of the missing (RANF). New: ChangeLog, Makefile, Makefile, TODO, coveyou, default, file, fishman18, fishman20, fishman2x
- ✓ github `boostorg/random include/boost/random`: 60 entries, 9 already in the bank, 51 new. New: additive combine, bernoulli distribution, beta distribution, binomial distribution, cauchy distribution, chi squared distribution, detail, discard block, discrete distribution, exponential distribution
- ✓ wiki `Category:Pseudorandom number generators`: 54 entries, 28 already in the bank, 26 new. New: Alias method, Analog feedback shift register, Complementary sequences, Counter based random number generator, CryptGenRandom, Cryptographically secure pseudorandom number generator, Entropy, Full cycle, Generalized inversive congruential pseudorandom numbers, Gimli

## Twisted and large-state · ~7 in bank · 6 verified missing

Missing: WELL512, WELL1024a, WELL19937c, WELL44497b, MTGP, dcmt

- ✓ github `ampl/gsl rng`: 50 entries, 13 already in the bank, 37 new. New: ChangeLog, Makefile, Makefile, TODO, coveyou, default, file, fishman18, fishman20, fishman2x
- ✓ github `numpy/numpy numpy/random/src`: 7 entries, 5 already in the bank, 2 new. New: distributions, legacy
- ✓ wiki `Category:Pseudorandom number generators`: 54 entries, 28 already in the bank, 26 new. New: Alias method, Analog feedback shift register, Complementary sequences, Counter based random number generator, CryptGenRandom, Cryptographically secure pseudorandom number generator, Entropy, Full cycle, Generalized inversive congruential pseudorandom numbers, Gimli

## Cryptographic · ~14 in bank · 5 verified missing

Missing: ChaCha8, ANSI X9.31 PRNG, ANSI X9.17 PRNG, RC4, Quadratic residue generator

- ~ github `openssl/openssl crypto/rand`: 11 entries, 0 already in the bank, 11 new (shares almost nothing with the bank: probably not a list of this category). New: build, prov seed, deprecated, egd, hash salt, lib, local, meth, pool, uniform
- ✗ github `rust-random/rand rand_chacha/src`: gh api: gh: Not Found (HTTP 404)
- ✓ wiki `Category:Cryptographically secure pseudorandom number generators`: 11 entries, 6 already in the bank, 5 new. New: CryptGenRandom, Cryptographically secure pseudorandom number generator, Gimli, NIST SP 800 90A, NIST SP 800 90B

## Historical · ~10 in bank · 5 verified missing

Missing: Ran0, Ran1, Ran2, RANF, Rule 30

- ✓ github `ampl/gsl rng`: 50 entries, 13 already in the bank, 37 new; lists 4 of the missing (Ran0, Ran1, Ran2, RANF). New: ChangeLog, Makefile, Makefile, TODO, coveyou, default, file, fishman18, fishman20, fishman2x
- ✓ wiki `Category:Pseudorandom number generators`: 54 entries, 28 already in the bank, 26 new; lists 1 of the missing (Rule 30). New: Alias method, Analog feedback shift register, Complementary sequences, Counter based random number generator, CryptGenRandom, Cryptographically secure pseudorandom number generator, Entropy, Full cycle, Generalized inversive congruential pseudorandom numbers, Gimli
- ✓ wiki `Category:Random number generation`: 82 entries, 25 already in the bank, 57 new; lists 1 of the missing (Rule 30). New: /dev/random, A Million Random Digits with 100,000 Normal Deviates, Alias method, Analog feedback shift register, Bach's algorithm, Box–Muller transform, Clock drift, Complementary sequences, Convolution random number generator, Counter based random number generator

## Multiple recursive and combined · ~6 in bank · 4 verified missing

Missing: MRG31k3p, MRG63k3a, LFSR113, LFSR258

- ✓ github `ampl/gsl rng`: 50 entries, 13 already in the bank, 37 new. New: ChangeLog, Makefile, Makefile, TODO, coveyou, default, file, fishman18, fishman20, fishman2x
- ✓ github `boostorg/random include/boost/random`: 60 entries, 9 already in the bank, 51 new. New: additive combine, bernoulli distribution, beta distribution, binomial distribution, cauchy distribution, chi squared distribution, detail, discard block, discrete distribution, exponential distribution
- ✓ wiki `Category:Pseudorandom number generators`: 54 entries, 28 already in the bank, 26 new. New: Alias method, Analog feedback shift register, Complementary sequences, Counter based random number generator, CryptGenRandom, Cryptographically secure pseudorandom number generator, Entropy, Full cycle, Generalized inversive congruential pseudorandom numbers, Gimli

## Lagged and additive · ~7 in bank · 3 verified missing

Missing: ranlux48, Additive lagged Fibonacci generator, ALFG

- ✓ github `ampl/gsl rng`: 50 entries, 13 already in the bank, 37 new. New: ChangeLog, Makefile, Makefile, TODO, coveyou, default, file, fishman18, fishman20, fishman2x
- ✓ github `boostorg/random include/boost/random`: 60 entries, 9 already in the bank, 51 new. New: additive combine, bernoulli distribution, beta distribution, binomial distribution, cauchy distribution, chi squared distribution, detail, discard block, discrete distribution, exponential distribution
- ✓ wiki `Category:Pseudorandom number generators`: 54 entries, 28 already in the bank, 26 new. New: Alias method, Analog feedback shift register, Complementary sequences, Counter based random number generator, CryptGenRandom, Cryptographically secure pseudorandom number generator, Entropy, Full cycle, Generalized inversive congruential pseudorandom numbers, Gimli

## Counter-based and splittable · ~6 in bank · 3 verified missing

Missing: Philox2x32, Threefry2x32, Threefry4x32

- ✓ github `DEShawResearch/random123 include/Random123`: 13 entries, 3 already in the bank, 10 new. New: MicroURNG, ReinterpretCtr, aes, array, boxmuller, conventional, features, gsl microrng, u01fixedpt, uniform
- ~ local `src/openjdk/src/java.base/share/classes/java/util`: 138 entries, 1 already in the bank, 137 new (shares almost nothing with the bank: probably not a list of this category). New: LazyCollections, FormatterClosedException, SequencedSet, SequencedCollection, EventListenerProxy, PropertyPermission, IllformedLocaleException, MissingResourceException, Vector, TreeMap
- ✓ github `numpy/numpy numpy/random/src`: 7 entries, 5 already in the bank, 2 new. New: distributions, legacy
