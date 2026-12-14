# Scope: Name a post-quantum signature scheme
id: post-quantum-signature-scheme · by: claude (draft: the owner may veto any line)
source kinds: papers

A named digital signature scheme designed to resist quantum attacks, from any post-quantum family: lattice, hash, code, multivariate, isogeny, or zero-knowledge based. Counts the scheme by the name cryptographers and standards bodies use, including NIST-standardized names and the names of their original submissions. Key exchange, encryption, and classical signatures are out.

## Sub-kinds
- lattice-based: ML-DSA (CRYSTALS-Dilithium), FN-DSA (Falcon), HAWK
- hash-based: SLH-DSA (SPHINCS+), XMSS, LMS/HSS
- multivariate: Rainbow, UOV, MAYO, GeMSS
- code-based: CFS (Courtois-Finiasz-Sendrier), Wave, LESS, CROSS
- isogeny-based: SQIsign, CSI-FiSh, SeaSign
- zero-knowledge-based: Picnic, FAEST

## In
- Any named post-quantum signature scheme, whether standardized, submitted to a NIST process, or proposed in a paper.
- Schemes known by a project name when that is how people say it (SQIsign, CROSS).
- Original submission names for standardized schemes (CRYSTALS-Dilithium for ML-DSA).

## Out
- Key encapsulation and encryption schemes (ML-KEM/Kyber, Classic McEliece as a KEM): they agree or wrap keys and do not sign.
- Classical signatures (RSA, ECDSA, Ed25519): quantum attacks break them, so they are not designed to resist quantum attacks.
- Parameter sets and security levels (ML-DSA-65, Falcon-512): name the scheme, not the set.
- Standards documents (FIPS 204, FIPS 205): name the scheme they standardize.
- Hash functions (SHA-3, SHAKE) and protocols that use signatures (hybrid TLS handshakes, X.509 certificate formats).

## Examples
- off-by-one: ML-DSA, Falcon, SPHINCS+, SQIsign
- npe: XMSS, Rainbow, Picnic, CSI-FiSh
- leak: UOV, MAYO, LESS, HAWK
- race: CFS, Wave, FAEST, GeMSS
- heisenbug: CROSS, LMS, SeaSign
