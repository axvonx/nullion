# Rejected from the pseudorandom-number-generator Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- NIST SP 800-90 series | SP800-90 series on Random Number Generation (suggested: race) — A standards document series, not a single generator; its DRBGs are separate answers.
- Weyl sequence | Weyl sequences (suggested: race) — Weyl sequence is a mathematical sequence component, not a standalone PRNG design.

## 2026-12-07

- gsl_rng_rand | Unix random number generators gsl_rng_rand (suggested: heisenbug) — gsl_rng_rand is the BSD rand() call binding; a function, an LCG.
- random_bsd | gsl_rng_random_bsd (suggested: heisenbug) — random_bsd is the BSD random() function binding.
- random_glibc2 | gsl_rng_random_glibc2 (suggested: heisenbug) — random_glibc2 is the glibc random() function binding.
- random_libc5 | gsl_rng_random_libc5 (suggested: heisenbug) — random_libc5 is the libc5 random() function binding.

## 2026-12-18

- Maximum-length sequence (suggested: race) — A class of LFSR output sequences, not a named generator design
- Pseudorandom binary sequence (suggested: race) — Describes a kind of bit stream, not a named generator.

## 2026-12-22

- CryptGenRandom (suggested: leak) — CryptGenRandom is an OS API, excluded by scope.
- Lorenz cipher (suggested: leak) — Historical cipher machine, not a PRNG design
- drand48 (suggested: leak) — drand48 is an API call; its generator is an LCG
- grube73_mrg2 (suggested: heisenbug) — Grube 1973 parameter set for an MRG, not a named generator
- grube73_mrg3 (suggested: heisenbug) — Grube 1973 parameter set for an MRG, not a named generator
- loop_7fff_w64 (suggested: heisenbug) — Deliberately flawed test loop generator for the test suite, not a design.
- loop_antigap_w64 (suggested: heisenbug) — Deliberately flawed test generator for SmokeRand, not a real design.
- nasam (suggested: heisenbug) — Evensen's NASAM is a mixing function; mixers on their own are out
- ranhash (suggested: heisenbug) — Numerical Recipes Ranhash is a random hash function, which scope puts out.
- rrmxmx (suggested: heisenbug) — Evensen's rrmxmx is a bit mixer/finalizer, which scope puts out.
- sirius64_bad (suggested: heisenbug) — Deliberately broken test variant, not a named design
- speck128sc (suggested: heisenbug) — Speck block cipher in a harness mode, not a named generator
- wanghash64 (suggested: heisenbug) — Wang hash is a hash function, out of scope.

## 2026-12-25

- A5/1 (suggested: leak) — the precision check: A5/1 is a GSM stream cipher, not a named PRNG design; Wikipedia lists it under stream ciphers only.
- ChaCha8 (suggested: leak) — the precision check: ChaCha8 is a reduced-round variant of ChaCha20. It is a named variant, but it has no separate paper name, and the spec lists ChaCha20 as a CSPRNG. It is best treated as an alias or variant of ChaCha.
- Goldreich's generator (suggested: heisenbug) — the precision check: Goldreich's PRG is a theoretical candidate construction, a one-way-function-based PRG. It is not a standard named deterministic generator in a codebase, and I am unsure it is a recognised name, so I reject it.
- Grain (suggested: race) — the precision check: Grain is a stream cipher family, not a named PRNG in the scope; the Wikipedia evidence is the stream cipher category and a company namesake. Generic name, not a kept PRNG design.
- HILL generator (suggested: heisenbug) — the precision check: No source line. The HILL construction (Håstad-Impagliazzo-Levin-Luby) is a theoretical PRG construction from one-way functions, not commonly named as a 'HILL generator'; unsure it exists as a named generator.
- Hurd160 (suggested: heisenbug) — the precision check: No source line. Hurd160 and Hurd288 are Boost.Random/Crypto++-style engine names that I cannot confirm; unsure it exists, so reject.
- Hurd288 (suggested: heisenbug) — the precision check: No source line. Cannot confirm it exists as a named generator; the 'Hurd288Engine' naming is likely from the Intel MKL/Hurd variants, but I am unsure.
- MICKEY (suggested: race) — the precision check: MICKEY is a stream cipher (Wikipedia Category:Stream ciphers), not a named PRNG design. The harvested line is empty. Not a member under the scope spec.
- Rabbit (suggested: race) — the precision check: Rabbit is a stream cipher (Wikipedia Category:Stream ciphers), not a named PRNG design. It is a cipher keystream generator, not a PRNG as the category defines it, so I reject it.
- ABC (suggested: heisenbug) — the precision check: ABC is a stream cipher in Wikipedia's Stream ciphers category, not a PRNG, and the name is also a disambiguation page. Out of scope as a generic cipher.
- CJCSG (suggested: heisenbug) — the precision check: A stream cipher listed in Wikipedia's Stream ciphers category, not a named PRNG design.
- Crypto-1 (suggested: heisenbug) — the precision check: A cipher for MIFARE cards, not a PRNG design.
- DECIM (suggested: heisenbug) — the precision check: An eSTREAM stream cipher, not offered as a PRNG.
- DICING (suggested: heisenbug) — the precision check: A stream cipher, not offered as a PRNG.
- Dragon (suggested: heisenbug) — the precision check: A stream cipher, and the bare name is ambiguous.
- E0 (suggested: heisenbug) — the precision check: The Bluetooth stream cipher. The evidence page is a disambiguation page, so the name is ambiguous.
- F-FCSR (suggested: heisenbug) — the precision check: Listed as a stream cipher family; it is not a standalone PRNG design.
- FISH (suggested: heisenbug) — the precision check: The evidence is a disambiguation page, and the name is ambiguous and generic. It is a stream cipher rather than a PRNG answer.
- Grain-128a (suggested: heisenbug) — the precision check: A stream cipher variant, not a PRNG design.
- HC-256 (suggested: heisenbug) — the precision check: Wikipedia lists it only as an eSTREAM stream cipher. It is not named as a PRNG design, so it is out of scope.
- Hermes8 (suggested: race) — the precision check: A stream cipher from Wikipedia's stream cipher category, not presented as a PRNG.
- KCipher-2 (suggested: race) — the precision check: A stream cipher (CRYPTREC/ISO standard), not named as a PRNG. The evidence only shows it is a stream cipher.
- Leviathan (suggested: heisenbug) — the precision check: A stream cipher, not a PRNG. The name is also ambiguous.
- LEX (suggested: race) — the precision check: LEX is a stream cipher (Wikipedia Category:Stream ciphers), not named as a PRNG. The Wikipedia title is a disambiguation page.
- LILI-128 (suggested: race) — the precision check: LILI-128 is a stream cipher, listed in Wikipedia's stream ciphers category, not a named PRNG design.
- MULTI S01 (suggested: heisenbug) — the precision check: An encryption scheme (a cipher mode over a PRNG), not a PRNG itself.
- Mir 1 (suggested: heisenbug) — the precision check: A stream cipher; the title is a disambiguation page. It is not a named PRNG.
- NLS (suggested: heisenbug) — the precision check: A stream cipher; the title is a disambiguation page. It is not a named PRNG.
- ORYX (suggested: heisenbug) — the precision check: A stream cipher used in cellular data encryption, not a PRNG design.
- Panama (suggested: heisenbug) — the precision check: A hash/stream cipher primitive; the evidence does not describe it as a PRNG, and the name is ambiguous.
- Phelix (suggested: heisenbug) — the precision check: Stream cipher with built-in MAC, found only in Category:Stream ciphers; not named as a PRNG design.
- Pike (suggested: heisenbug) — the precision check: Stream cipher found only in the stream cipher category; the title is a disambiguation page; not a PRNG.
- QUAD (suggested: race) — the precision check: Stream cipher found only in Category:Stream ciphers; the title is a disambiguation page; no PRNG evidence.
- SFINKS (suggested: heisenbug) — the precision check: Stream cipher found only in the stream cipher category; not a PRNG.
- SNOW (suggested: race) — the precision check: Stream cipher family found only in Category:Stream ciphers; not named as a PRNG.
- SOBER (suggested: race) — the precision check: Stream cipher family found only in the stream cipher category; not a PRNG.
- SOBER-128 (suggested: race) — the precision check: Stream cipher with MAC, a variant of SOBER; no PRNG evidence.
- SSS (suggested: heisenbug) — the precision check: Stream cipher whose title is a disambiguation page; no PRNG evidence.
- SCREAM (suggested: race) — the precision check: Stream cipher whose title is a disambiguation page; no PRNG evidence.
- TRBDK3 YAEA (suggested: heisenbug) — the precision check: A stream cipher from Wikipedia's Stream ciphers category, not a named PRNG design. Nothing shows it is used or documented as one.
- TSC 3 (suggested: heisenbug) — the precision check: A stream cipher (Wikipedia Stream ciphers category), not recognised as a PRNG design.
- VEST (suggested: heisenbug) — the precision check: A stream cipher family (Wikipedia Stream ciphers category) that also does hashing and authenticated encryption. It is not a named PRNG.
- VMPC | Variably Modified Permutation Composition (suggested: heisenbug) — the precision check: A stream cipher (Variably Modified Permutation Composition) and an alias of the same entry. Not a PRNG as such.
- WG (suggested: race) — the precision check: The Welch-Gong stream cipher; the name is also a generic disambiguation page. Not a named PRNG.
- ZUC | ZUC stream cipher (suggested: race) — the precision check: A stream cipher for 3GPP (Wikipedia Stream ciphers category), not a PRNG design in the scope's sense.
- ia (suggested: heisenbug) — the precision check: Marsaglia-era 'ia' is the Bob Jenkins ISAAC predecessor name, but as a 2-letter token it is too short/generic (under 3 characters); the Wikipedia hit is a disambiguation namesake.
- mularx128 (suggested: heisenbug) — the precision check: It appears only in SmokeRand's list, with no paper or article showing a standard named design. It looks like a SmokeRand-specific ad hoc generator, so I can't confirm it is a named kind.
- ran (suggested: leak) — the precision check: Bare 'ran' is the Numerical Recipes function name (ran0/ran1/ran2 routines), ambiguous; a function call and a common word, not a distinct named generator. Wikipedia page is a disambiguation namesake.
- sapparot2 (suggested: heisenbug) — the precision check: Version variant of sapparot (same design family), so an alias rather than a separate entry.
- SFC8 (suggested: heisenbug) — the precision check: Tiny 8-bit width variant of SFC, listed only as a test config; it's a width variant of the SFC entry rather than a separately named design.
