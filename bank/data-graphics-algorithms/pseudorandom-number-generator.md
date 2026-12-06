# Name a pseudorandom number generator
id: pseudorandom-number-generator · domain: data-graphics-algorithms · status: approved
> Any named deterministic generator of pseudorandom numbers, from papers, standards or library implementations.

## Off-by-one
- Mersenne Twister | MT19937 (auto)
- linear congruential generator | JDKRandom | LCG | linear congruential (auto)

## Works on my machine
- RANDU | RANDU generator

## Null pointer exception
- PCG | Permuted congruential generator | PCG64 (auto)
- xoshiro256** | xoshiro | Xoshiro256 (auto)
- linear-feedback shift register | LFSR (auto)
- xorshift | xorshift32 | xorshift128 | Marsaglia xorshift (auto)
- ChaCha20 | ChaCha | ChaCha20 CSPRNG (auto)
- xoroshiro | xoroshiro128+ | xoroshiro128 (auto)
- MT19937-64 | MersenneTwister64 (auto)
- KISS | Keep It Simple Stupid (auto)
- RC4 (auto)

## Memory leak
- Dual EC DRBG | Dual EC | Dual Elliptic Curve Deterministic Random Bit Generator (auto)

## Race condition
- Xorshift* (auto)

## Heisenbug
- Tausworthe generator | taus | taus113 | taus88 | Tausworthe (auto)
- combined multiple recursive generator | CMRG (auto)
- RANLUX | ranlxd | ranlxs (auto)
- Borosh-Niederreiter generator | borosh13 (auto)
- Coveyou generator (auto)
- GFSR | generalized feedback shift register (auto)
- RANMAR (auto)
- inversive congruential generator | ICG (auto)
- MIXMAX | MIXMAX generator (auto)
- ACORN | Additive congruential random number generator (auto)
- Feedback with Carry Shift Registers | FCSR (auto)
- shrinking generator (auto)
- Blum-Micali | Blum–Micali algorithm (auto)
- LXM | L64X128Mix (auto)
- middle-square Weyl sequence | MSWS (auto)
- combined linear congruential generator | CLCG (auto)
- Jenkins small fast generator | Jenkins small fast | JenkinsSmallFast32 (auto)
- ARS (auto)
- Doty-Humphrey small fast counting generator (auto)
- TinyMT (auto)
- MRG32k3a (auto)
- Xorgens (auto)
- dSFMT (auto)
- Squares | Squares RNG (auto)
- PCG-XSL-RR (auto)
- xoshiro512** (auto)
- Micali-Schnorr generator (auto)
- sfc64 (auto)
- Romu (auto)
- Xorshift1024* (auto)
- SplitMix | SplitMix64 | SplittableRandom (auto)
- Park-Miller minimal standard | MINSTD | Park-Miller (auto)
- lagged Fibonacci generator | LFG | lagged Fibonacci (auto)
- ISAAC | ISAACRandom | ISAAC64 | ISAAC RNG (auto)
- xorshift128+ (auto)
- Yarrow | Yarrow algorithm (auto)
- Wichmann-Hill (auto)
- Threefry (auto)
- Knuth's subtractive generator | ran3 (auto)
- Lehmer generator | Lehmer random number generator | Lehmer RNG | Multiplicative congruential generator (auto)
- xoroshiro128** (auto)
- xoshiro256++ (auto)
- xoshiro128** (auto)
- xoroshiro128++ (auto)
- ChaCha12 (auto)
- xoshiro256+ (auto)
- Philox | Philox4x32 | Philox4x64 (auto)
- Fortuna (auto)
- WELL | Well equidistributed long-period linear | Well19937a | Well512a (auto)
- subtract with carry | Subtract with borrow (auto)
- multiply-with-carry | Multiply-with-carry pseudorandom number generator | MWC (auto)
- multiple recursive generator | MRG (auto)
- PCG-XSH-RR | PcgXshRr32 (auto)
- SFMT (auto)
- CTR_DRBG (auto)
- Hash_DRBG (auto)
- HMAC_DRBG (auto)
- xorwow (auto)
- Salsa20 (auto)
- Blum Blum Shub | BBS (auto)
- middle-square method | middle square | von Neumann middle-square (auto)
- self-shrinking generator (auto)

## Bit Flip
- R250
  note: Ferrenberg, Landau and Wong (Phys. Rev. Lett. 69, 1992) showed that the widely trusted R250 shift-register generator gave systematically wrong energies in Wolff-algorithm Monte Carlo simulations of the 2D Ising model.
