# Scope: Name a stream cipher
id: stream-cipher · by: claude (draft: the owner may veto any line)

A named symmetric cipher that encrypts data one bit or one byte at a time by combining it with a keystream the cipher generates from its key, usually by XOR. This covers software and hardware designs, telecom ciphers and historical teleprinter machines, current or historical.

## Sub-kinds
- synchronous software stream ciphers: RC4, Salsa20, ChaCha20, SEAL, SNOW 3G
- eSTREAM-era hardware-oriented designs: Trivium, Grain, MICKEY, Rabbit, Sosemanuk
- LFSR-based telecom and radio ciphers: A5/1, A5/2, E0 (Bluetooth)
- teleprinter and cipher machines that XOR a keystream: Lorenz cipher (SZ40/42), Geheimschreiber, Hagelin M-209

## In
- Any named cipher whose design is a keystream generator XORed with plaintext, at bit or byte granularity.
- Historical machines whose output is a keystream combined with the text, such as the Lorenz cipher.
- A cipher by its designer's or project's name when that is how people say it (Salsa20, Trivium).

## Out
- Block ciphers and their modes: AES, DES, Blowfish, and modes such as AES-CTR, OFB or CFB.
- Keystream generators and PRNGs without a cipher built on them: LFSR alone, Mersenne Twister, Fortuna.
- MACs, AEAD constructions and hash functions: Poly1305, ChaCha20-Poly1305, SHA-256.
- Public-key ciphers: RSA, ElGamal.
- Rotor machines that substitute letters rather than XOR a keystream: Enigma.
- Methods rather than named ciphers: the one-time pad as a general idea.
- API, library or config names: EVP_chacha20, rc4 in a config file.

## Examples
- off-by-one: RC4, Salsa20, A5/1, Lorenz cipher, ChaCha20
- npe: Trivium, Grain, E0, Hagelin M-209, Geheimschreiber
- leak: SEAL, MICKEY, SNOW 3G, Rabbit, SZ40
- race: Sosemanuk, Helix
- heisenbug: Pike, Phelix

## Rulings
- 2026-12-28 · the one-time pad is out: a method, not a named cipher · by: owner (design/vet/prompts-recheck-2026-12-28.md)
