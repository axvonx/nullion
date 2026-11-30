# Scope: Name a cryptographic hash function
id: cryptographic-hash-function · by: claude (draft: the owner may veto any line)

A named fixed-output function that maps input of any length to a digest and is designed to resist preimage, second-preimage and collision attacks, as set out in a standard or a published design. Broken functions count as much as current ones, and national standards count as much as international ones.

## Sub-kinds
- MD family: Rivest's Merkle–Damgård designs MD2, MD4 and MD5.
- SHA family: SHA-0, SHA-1 and SHA-2 (FIPS 180), including SHA-256 and SHA-512 as named variants.
- SHA-3 and Keccak: the sponge function Keccak and the FIPS 202 standard built on it, with SHAKE128 and SHAKE256.
- RIPEMD and HAVAL: RIPEMD, RIPEMD-160, RIPEMD-320 and HAVAL.
- Academic and competition designs: Whirlpool, Tiger, RadioGatun, Panama, Snefru, Shabal, SWIFFT, BLAKE, BLAKE2, BLAKE3, Skein, Grøstl, JH, ECHO, Fugue, CubeHash and Blue Midnight Wish.
- National standards: GOST R 34.11-94 and Streebog (GOST R 34.11-2012) from Russia, SM3 from China, HAS-160 and LSH from Korea, and Kupyna (DSTU 7564) from Ukraine.

## Main sources
- Comparison of cryptographic hash functions: Comparison table listing SHA variants (139 names new to the bank)
- torvalds/linux/crypto: Linux kernel crypto dir with generic SHA implementations (117 names new to the bank)
- List of hash functions: Wikipedia list of hash functions, includes MD-family entries (62 names new to the bank)
- Cryptographic hash functions: Wikipedia category covering MD-family designs (42 names new to the bank)
- openssl/openssl/crypto/sha: OpenSSL SHA implementation directory (10 names new to the bank)

## In
- Named variants that a standard defines, such as SHA-256, SHA-512/256, SHAKE128 and BLAKE2b, count under their family.
- Designs with a published specification or paper, including broken ones and ones that lost a competition.
- Standards from any national body.

## Out
- Non-cryptographic hashes: CRC32, Adler-32, FNV, MurmurHash, xxHash, CityHash.
- Password hashing and key derivation: bcrypt, scrypt, Argon2, PBKDF2.
- Keyed constructions and MACs: HMAC, KMAC, Poly1305, SipHash.
- Construction methods rather than functions: Merkle–Damgård, the sponge construction, HAIFA.
- Tools, library calls and commands: sha256sum, openssl dgst, hashlib.sha256, Java's MessageDigest.
- Checksums, digital signature schemes, block ciphers such as AES, and error-detecting codes.

## Examples
- off-by-one: MD5, SHA-1, SHA-256, SHA-3, BLAKE2
- npe: Whirlpool, RadioGatun, Tiger, Skein, Grøstl
- leak: RIPEMD-160, Streebog, SM3, BLAKE3, Keccak
- race: HAVAL, Snefru, Shabal, ECHO, JH
- heisenbug: SWIFFT, Fugue, LSH, Kupyna, Panama
