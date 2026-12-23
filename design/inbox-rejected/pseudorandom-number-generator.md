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
