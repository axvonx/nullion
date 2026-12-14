# Scope: Name a block cipher
id: block-cipher · by: claude (draft: the owner may veto any line)
source kinds: papers

A symmetric block cipher is a named algorithm that encrypts fixed-size blocks of data under a secret key and has been published or standardized. The design is the answer, so any named cipher counts, whether it is an AES-era standard, a historical design, a national standard, or a research cipher from a paper. Key sizes, round counts and modes of operation are variants of one design, not separate answers.

## Sub-kinds
- Feistel ciphers: DES, Blowfish, Khufu, CAST-128, Skipjack, LOKI91, IDEA's relatives such as MISTY1
- substitution-permutation ciphers: AES (Rijndael), Serpent, PRESENT, Kuznyechik (GOST R 34.12-2015), SKINNY
- ARX ciphers (add, rotate, XOR, no lookup tables): Speck, Simon, Threefish (inside Skein), RC5, RC6
- standardized national and regional ciphers: Camellia (ISO/IEC 18033-3), SEED (Korea), ARIA (Korea), HIGHT, GOST 28147-89, LEA
- historical and research designs: Lucifer, Twofish, MARS, Square, Hasty Pudding, NOEKEON

## Main sources
- Block cipher: harvested block cipher list from Wikipedia (298 names new to the bank)
- torvalds/linux/crypto: kernel crypto directory with generic SPN cipher files (119 names new to the bank)
- Block ciphers: Wikipedia category listing block cipher articles (95 names new to the bank)

## In
- Named symmetric block ciphers from any era, from Lucifer and DES to recent lightweight designs.
- Finalists and losing candidates of public competitions (AES, NESSIE, CRYPTREC, CAESAR-era block designs) when the design itself is named.
- Ciphers known by a family name when that is how people say it, such as Threefish for Skein's cipher.

## Out
- Modes of operation and padding: CBC, CTR, GCM, PKCS#5, OFB.
- Stream ciphers: RC4, ChaCha20, Salsa20, Trivium.
- Public-key ciphers: RSA, ElGamal, Rabin.
- Hash functions and MACs: SHA-256, Poly1305, CMAC.
- Key sizes and round counts as separate answers: AES-256, Threefish-512, Blowfish-448.
- Cipher suites, API calls and config symbols: TLS_AES_128_GCM_SHA256, EVP_aes_256_cbc, `cipher=aes256`.
- Tools and libraries that run ciphers: OpenSSL, GnuPG, libsodium.
- Attacks and cryptanalysis techniques: linear cryptanalysis, meet-in-the-middle.

## Examples
- off-by-one: AES, DES, Blowfish, Twofish, Camellia
- npe: Serpent, IDEA, RC5, Skipjack, SEED
- leak: Speck, Simon, PRESENT, Khufu, GOST 28147-89
- race: Kuznyechik, ARIA, LEA, Threefish, KATAN
- heisenbug: Lucifer, MARS, RC6, Square, NOEKEON
