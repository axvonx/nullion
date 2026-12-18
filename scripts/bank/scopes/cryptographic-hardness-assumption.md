# Scope: Name a cryptographic hardness assumption
id: cryptographic-hardness-assumption · by: claude (draft: the owner may veto any line)
subtitle: A specific hard problem a proof relies on; P≠NP, one-way functions and goals don't count

A named computational or decisional problem, taken to be hard, that a cryptographic construction's security proof or documentation relies on, in any cryptographic system: classical number-theoretic, elliptic-curve and pairing-based, lattice, code-based, multivariate, isogeny, and historical. Only the assumption counts, not the scheme that uses it. Named problems from standards, papers, and library docs all count.

## Sub-kinds
- factoring family: integer factorization, RSA problem, strong RSA, phi-hiding, quadratic residuosity, decisional composite residuosity (DCR)
- discrete-log family: discrete logarithm, Diffie-Hellman problem (CDH), decisional Diffie-Hellman (DDH), gap DH, decisional linear (DLIN), q-SDH
- pairing-based: bilinear DH (BDH), co-CDH, SXDH, q-strong Diffie-Hellman
- elliptic-curve: ECDLP, elliptic-curve DDH
- lattice: shortest vector problem (SVP), closest vector problem (CVP), Short Integer Solution (SIS), Learning With Errors (LWE), Ring-LWE, Module-LWE, NTRU
- code-based: syndrome decoding, McEliece/Niederreiter assumption, Learning Parity with Noise (LPN)
- multivariate and isogeny: MQ problem, HFE-style assumptions, supersingular isogeny problems behind SIDH, CSIDH group action problem
- knapsack and subset-sum: subset sum, Merkle–Hellman knapsack (broken)

## In
- Named hardness problems and assumptions that a construction's security proof, spec, or docs rely on, by standard name or acronym (DDH, LWE, SVP).
- Named variants and families of assumptions (Strong RSA, one-more RSA inversion, knowledge of exponent).
- Assumptions named in NIST PQC specs, IACR papers, and cryptographic library docs, when experts use that name.

## Out
- Scheme, protocol, or product names on their own (RSA cryptosystem, Kyber, ECDSA, AES, Diffie-Hellman key exchange): the assumption is the problem they rest on, unless the name is the problem's own (RSA problem, DDH).
- Security goals and notions (IND-CPA, forward secrecy, zero-knowledge, collision resistance as a goal, perfect secrecy).
- Idealised models (random oracle model, generic group model, ideal cipher model): models, not assumptions.
- Attacks and solvers that break or solve problems (index calculus, number field sieve, Shor's algorithm, Grover's algorithm, BKZ).
- Named parameter sets, key sizes, and curves (Kyber-512, RSA-2048, P-256, Curve25519).
- Libraries, functions, and symbols (OpenSSL, libsodium, BN_mod_exp).
- Mathematical objects that are not assumptions (elliptic curves, lattices, pairings, groups) and generic phrases with no name ("hard problem", "discrete log" as a bare concept).

## Rulings
- 2026-12-07 · complexity conjectures (ETH, UGC, P ≠ NP) stay out, and the prompt says so directly · by: owner (pin bank-free-queue item 3, GitHub #6)
- 2026-12-17 · "says so directly" is a ✗ chip, "conjectures like P≠NP or ETH", not a prompt reword; planted clique stays in (a specific problem with a cryptographic use, not a complexity-class conjecture) · by: owner (Lavish pins-session (3))
- 2026-12-09 · lattice problems is a family, not one answer: out until the redirect exists · by: align · owner may veto
- 2026-12-09 · pairing-based assumptions is a family, not one answer: out until the redirect exists · by: align · owner may veto

## Examples
- off-by-one: factoring, discrete logarithm, RSA problem, Diffie-Hellman problem, ECDLP
- npe: decisional Diffie-Hellman (DDH), Learning With Errors (LWE), Short Integer Solution (SIS), syndrome decoding, Learning Parity with Noise (LPN)
- leak: Strong RSA, q-SDH, decisional linear (DLIN), Ring-LWE, MQ problem
- race: shortest vector problem (SVP), gap Diffie-Hellman, co-CDH, subset sum, NTRU
- heisenbug: supersingular isogeny problem (SIDH), CSIDH group action problem, knowledge of exponent, one-more RSA inversion, decisional composite residuosity (DCR)

## Levels
- lattice problems: family → redirect (not built yet; no guess spent)
- pairing-based assumptions: family → redirect (not built yet; no guess spent)
