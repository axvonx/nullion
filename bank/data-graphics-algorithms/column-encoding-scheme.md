# Name a column encoding scheme
id: column-encoding-scheme · domain: data-graphics-algorithms · status: draft
> Any named encoding scheme for column-store data, excluding general-purpose byte compressors.

## Off-by-one
- run-length encoding | RLE (auto)
- bit packing | bit packed (auto)

## Works on my machine
- FSST | Fast Static Symbol Table
- Gorilla

## Null pointer exception
- dictionary encoding | dictionary compression | dictionary | dict encoding (auto)
- delta encoding | delta | delta coding | delta compression (auto)
- frame of reference | FOR (auto)
- Front coding | incremental encoding (auto)
- Byte stream split (auto)
- Delta-length byte array (auto)
- Simple-8b (auto)

## Memory leak
- patched frame of reference | PFOR (auto)
- double delta encoding | DoubleDelta (auto)
- Variable-byte encoding | VByte (auto)
- RLE/bit-packing hybrid (auto)
- Elias-Fano (auto)
- Bitshuffle (auto)
- Chimp (auto)
- Run-end encoding (auto)

## Race condition
- ALP | Adaptive Lossless floating-Point (auto)
- Pco | pcodec (auto)
- FFOR | fused frame of reference (auto)
- Delta-of-delta encoding (auto)
- ORC RLE v2 (auto)
- Delta binary packed (auto)
- Delta byte array (auto)
- PForDelta (auto)
- FastLanes (auto)
- Sprintz (auto)
- FastPFOR (auto)

## Heisenbug
- T64 (auto)
- Patas (auto)
- FPC (auto)
- ORC RLE v1 (auto)
- Stream VByte (auto)
- Simple-9 (auto)
- ALP-RD (auto)
- Chimp128 (auto)
- Elf (auto)
- TSXor (auto)
- Masked VByte (auto)
- Group varint (auto)
- Varint-G8IU (auto)
- Varint-SU (auto)
- Rice coding | Golomb-Rice (auto)
- Simple16 (auto)
- NewPFD (auto)
- OptPFD (auto)
- SIMD-BP128 | BP128 (auto)
- BitWeaving (auto)

## Bit Flip
- pseudodecimal encoding
