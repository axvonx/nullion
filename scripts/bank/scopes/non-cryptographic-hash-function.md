# Scope: Name a non-cryptographic hash function
id: non-cryptographic-hash-function · by: claude (draft: the owner may veto any line)

Any named function that maps arbitrary byte input to a fixed-size value without a security claim, in any language, library, kernel or historical system. The category covers the table and hash-map hashes of the 1970s-80s, the MurmurHash and xxHash families of fast general-purpose hashes, the newer wide-word designs, and the checksum codes (CRC, Adler, Fletcher) that get used as hashes. A name counts when people say it and its docs or papers present it as a hash, checksum or digest function.

## Sub-kinds
- byte-at-a-time table hashes: djb2, FNV-1a, Jenkins one-at-a-time, Pearson hashing
- Murmur family: MurmurHash, MurmurHash2, MurmurHash3
- wide-word fast hashes: xxHash, CityHash, FarmHash, wyhash, HighwayHash, MeowHash
- checksum codes used as hashes: CRC-32, Adler-32, Fletcher-16

## Main sources
- Hash functions: Enumerates named hash functions including table hashes (62 names new to the bank)
- List of hash functions: Curated list of hash functions with their names (48 names new to the bank)
- Checksum algorithms: Enumerates checksum and CRC algorithms (25 names new to the bank)

## In
- Named designs and their published variants (FNV-1a, MurmurHash3, xxHash64).
- Checksum and CRC families when a source presents them as a hash or digest function (CRC-32, Adler-32).
- Historical and platform-specific hashes (sdbm, Bernstein's djb2, the Java and Python string hashes when they have their own name).

## Out
- Cryptographic hashes and digests (SHA-2, SHA-3, BLAKE2, BLAKE3, MD5), which belong to the cryptographic category.
- Keyed PRFs and MACs (HMAC, SipHash, KMAC).
- Password-hashing functions (bcrypt, scrypt, Argon2).
- Error-correcting codes that do not produce a fixed-size digest (Reed-Solomon, Hamming, LDPC).
- Hash-table data structures and bucket schemes (chained hashing, cuckoo hashing, Robin Hood probing).
- Hash-map or language-level APIs (Python's hash(), Java's hashCode()) unless the hash has its own name.
- Identifier generators such as UUIDs and random tokens.

## Examples
- off-by-one: djb2, FNV-1a, Adler-32
- npe: MurmurHash3, xxHash, CityHash
- leak: Jenkins one-at-a-time, wyhash, Pearson hashing
- race: CRC-32, FarmHash, HighwayHash
- heisenbug: MeowHash, Fletcher-16, MurmurHash2

## Rulings
- 2026-12-28 · SipHash is out: a keyed function · by: owner (design/vet/prompts-recheck-2026-12-28.md)
