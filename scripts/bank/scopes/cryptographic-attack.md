# Scope: Name a cryptographic attack
id: cryptographic-attack · by: claude (draft: the owner may veto any line)

A named method for breaking or weakening cryptography, as experts name it in cryptanalysis papers, standards, and library docs. It covers attacks on ciphers, hash functions, MACs, public-key schemes, the protocols built on them (TLS, SSH), and implementations (side channels, faults, nonce misuse). The attack must have a name of its own, either a family ("brute force") or a named method ("Wiener's attack"), not a one-off break of a single system. Primitives, tools, and generic threats do not count.

## Sub-kinds
- Search and precomputation: brute force, dictionary attack, rainbow tables (Hellman time-memory tradeoff)
- Classical cryptanalysis: frequency analysis, Kasiski examination, known-plaintext attack
- Block and stream cipher cryptanalysis: differential cryptanalysis, linear cryptanalysis, related-key attack, meet-in-the-middle attack, Sweet32 (birthday attack on 64-bit blocks)
- Hash and collision attacks: birthday attack, length extension attack, chosen-prefix collision attack (MD5, SHA-1)
- Public-key attacks: Wiener's attack (small private exponent), Pollard's rho and kangaroo (discrete log), index calculus, Coppersmith's attack, invalid curve attack
- Oracle and protocol attacks: padding oracle attack, Bleichenbacher's attack, BEAST, CRIME, Lucky Thirteen, downgrade attacks (POODLE, FREAK, Logjam)
- Side-channel and fault attacks: timing attack (Kocher), power analysis (SPA/DPA), cache attacks (Flush+Reload, Prime+Probe), Rowhammer, cold boot attack

## In
- Named attack families and named methods from cryptanalysis papers, standards, and library docs, whatever the system or era (historical ciphers included).
- Attacks named after the people who published them ("Bleichenbacher's attack") when the name is the one used in the literature.
- Attacks on a protocol's cryptography, such as a padding oracle in TLS or a downgrade to weak export ciphers.
- Fault and hardware attacks (Rowhammer) when they are used to break keys or ciphers.
- replay attack (align 2026-12-09: Named unprompted; bank already accepts man-in-the-middle and reflection attack, so excluding it is unprincipled.)

## Out
- Primitives and schemes themselves: AES, RSA, SHA-256, the one-time pad, the Enigma machine.
- Tools: hashcat, John the Ripper, sqlmap, Metasploit.
- Generic or non-cryptographic attacks: SQL injection, XSS, CSRF, buffer overflow, DDoS, phishing, social engineering.
- Generic threat categories: man-in-the-middle and replay attacks count only under a crypto-specific name.
- Bugs named after a product or CVE (Heartbleed, Shellshock). These are vulnerabilities, not methods.
- Breaches of one system, such as a single site's password leak or one vendor's key, unless the attack itself has a name.
- Protocol and standard names (TLS, Kerberos, WPA2).

## Examples
- off-by-one: brute force, dictionary attack, frequency analysis, birthday attack, rainbow table
- npe: timing attack, padding oracle attack, length extension attack, meet-in-the-middle attack, differential cryptanalysis
- leak: BEAST, CRIME, Wiener's attack, Coppersmith's attack, cold boot attack
- race: Lucky Thirteen, Logjam, Flush+Reload, Rowhammer, Sweet32
- heisenbug: invalid curve attack, related-key attack, Pollard's kangaroo, Hellman time-memory tradeoff, Bleichenbacher's attack

## Rulings
- 2026-12-09 · replay attack is in · by: align (two Sonnet calls agreed) · owner may veto
