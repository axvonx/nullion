# Scope: Name an error-detecting or error-correcting code
id: error-code · by: claude (draft: the owner may veto any line)

A named code or scheme that detects or corrects errors in stored or transmitted data, from simple parity to modern capacity-approaching codes, in any field: telecoms, storage, memory, networking, barcodes and identifiers. The name is a code's own name (a design, a standard, or a named family), not a function that implements it or a field that carries it. Historical and current codes both count, and so do codes that only detect errors, only correct them, or do both.

## Sub-kinds
- parity: the single parity bit, even and odd parity, and the two-dimensional parity scheme
- checksums: named checksums such as the Internet checksum (RFC 1071), Adler-32, Fletcher-16 and the BSD checksum
- cyclic redundancy checks: CRC-8, CRC-16, CRC-32, CRC-32C (Castagnoli) and the CRC-64 variants
- check digits: Luhn (credit cards), Verhoeff, Damm, the ISBN-10 and ISBN-13 check digit, and Modulus 11
- block codes: Hamming codes (Hamming(7,4) and SECDED), the binary Golay code, Reed-Muller codes and BCH codes
- algebraic and erasure codes: Reed-Solomon, LDPC, polar codes, the repetition code, the Hadamard code and fountain codes (LT, Raptor)
- convolutional and turbo codes: convolutional codes, turbo codes and trellis-coded modulation
- constant-weight codes: Berger code, m-of-n code and the Hamming-distance-based m-out-of-n code used in self-checking circuits

## In
- Any named scheme that appears in a standard, a textbook, a datasheet or a paper as a code: CRC-32 counts as much as Reed-Solomon.
- Codes known by a person's name or a standard's name, when that is how experts say it (Hamming, Golay, Luhn, Verhoeff).
- Named variants of a family (SECDED Hamming, CRC-32C, Raptor code) when the variant has its own name.

## Out
- Cryptographic hashes and MACs used as integrity checks (MD5, SHA-256, HMAC, Poly1305, xxHash): they detect tampering, and are not error codes.
- Compression and encoding (gzip, Huffman coding, Base64, UTF-8, Gray code as an ordering).
- Decoding algorithms, not codes: Viterbi, Berlekamp-Massey, Chien search, belief propagation, syndrome decoding.
- Generic words with no named scheme: "checksum", "parity", "error correction", "redundancy".
- API calls, library functions and instructions (zlib's `crc32()`, the x86 `crc32` instruction, `hashlib` methods).
- Per-instance uses: one book's ISBN, one card's Luhn digit, the Ethernet FCS field, a specific polynomial written as a config value.
- Standards and file formats that carry a code (PNG's CRC field, the RAID 6 parity scheme's product name).

## Examples
- off-by-one: parity bit, Luhn, CRC-32, Hamming code, repetition code
- npe: Reed-Solomon, Adler-32, Verhoeff, Berger code, Golay code
- leak: Fletcher checksum, Damm algorithm, Reed-Muller code, Hadamard code, BCH code
- race: LDPC code, Raptor code, Modulus 11, m-of-n code, Internet checksum
- heisenbug: polar code, turbo code, trellis-coded modulation, Castagnoli CRC-32C, SECDED Hamming
