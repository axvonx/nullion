# Scope: Name an elliptic curve
id: elliptic-curve · by: claude (draft: the owner may veto any line)
subtitle: A specific named curve, not a general model or signature or key-exchange scheme built on it
source kinds: papers

A named elliptic curve over a finite field, as standardized, implemented or published: the name a standard, library or paper gives the curve, including its common alias. The answer is the curve itself, not a scheme, protocol, coordinate form or implementation built on it. Covers curves from NIST, SEC, ANSI, Brainpool, RFCs, pairing and zero-knowledge systems, and research catalogues such as SafeCurves, from current use and history.

## Sub-kinds
- NIST prime curves: P-192, P-256 (secp256r1), P-384, P-521 (FIPS 186)
- Koblitz curves: secp256k1 (Bitcoin, Ethereum), sect163k1, sect283k1
- Binary-field curves: sect233r1, c2pnb163v1 (SEC 2 and X9.62)
- Montgomery and Edwards curves: Curve25519, Curve448 (Goldilocks), Curve1174, M-221, E-521
- Brainpool curves: brainpoolP256r1, brainpoolP512t1 (RFC 5639)
- Pairing-friendly curves: BN254 (alt_bn128), BLS12-381, MNT4-753
- SNARK-friendly curves: Jubjub, Baby Jubjub, Pallas, Vesta, Grumpkin
- Research curves: Curve383187, Curve41417, M-383, FourQ (SafeCurves and papers)

## In
- Any curve named in a standard, library, RFC or paper, current or historical.
- Common aliases of one curve, e.g. prime256v1 (OpenSSL) for P-256.
- Curve families named by their family name when that is how people say it, e.g. Curve25519.
- Ed25519 and X25519, as names for Curve25519. (owner, 2026-12-27)

## Out
- Schemes and functions built on curves: ECDSA, EdDSA, ECDH, as signature or key-exchange functions (name the curve instead).
- Protocols built on supersingular or isogeny curves: SIDH, SIKE, CSIDH.
- Coordinate or model forms with no specific curve: Weierstrass, Montgomery form, Edwards form, Jacobi quartic.
- Algorithms: Montgomery ladder, Schoof's algorithm, Miller loop, Pollard's rho.
- Library symbols and constants: secp256k1_ecdsa_sign, EC_GROUP_new, NID_X9_62_prime256v1, ecdsa-p256 in config.
- One-off or textbook instances such as y² = x³ + 2x + 3 over F₉₇.
- Generic terms: "elliptic curve", "ECC", "the NIST curves".

## Examples
- off-by-one: P-256, secp256k1, Curve25519, P-384
- npe: Curve448, brainpoolP256r1, BLS12-381, Jubjub
- leak: Pallas, Vesta, Curve1174, BN254
- race: M-221, Grumpkin, Curve383187, Baby Jubjub
- heisenbug: Curve41417, E-382, FourQ, M-383
