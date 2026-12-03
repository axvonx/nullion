# Name a column encoding scheme
id: column-encoding-scheme · domain: data-graphics-algorithms · status: approved
> Any named encoding scheme for column-store data, excluding general-purpose byte compressors.

## Off-by-one
- run-length encoding | RLE (auto)
- dictionary encoding | dictionary compression | dictionary | dict encoding (auto)

## Works on my machine

## Null pointer exception
- delta encoding | delta | delta coding | delta compression (auto)
- bit packing | bit packed (auto)
- Variable-byte encoding | VByte (auto)
- Gorilla (auto)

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
- frame of reference | FOR (auto)
- Front coding | incremental encoding (auto)
- Byte stream split (auto)
- Delta-length byte array (auto)
- Simple-8b (auto)
- FSST | Fast Static Symbol Table (auto)
- patched frame of reference | PFOR (auto)
- double delta encoding | DoubleDelta (auto)
- RLE/bit-packing hybrid (auto)
- Elias-Fano (auto)
- Bitshuffle (auto)
- Chimp (auto)
- Run-end encoding (auto)
- ALP | Adaptive Lossless floating-Point (auto)
- Pco | pcodec (auto)
- FFOR | fused frame of reference (auto)
- Delta-of-delta encoding (auto)
- ORC RLE v2 (auto)
- Delta binary packed | DBP (auto)
- Delta byte array (auto)
- PForDelta | PFD (auto)
- FastLanes (auto)
- Sprintz (auto)
- FastPFOR (auto)

## Bit Flip
- pseudodecimal encoding

## Inbox
- Huffman coding (suggested: leak)
