# Name a column encoding scheme
id: column-encoding-scheme · domain: data-graphics-algorithms · status: approved
> Any named encoding scheme for column-store data, excluding general-purpose byte compressors.

## Off-by-one
- run-length encoding | RLE | Run Length Encoding / Bit-Packing Hybrid | Run-length coded | RLE Compression | Run-length | Run length coding | RL Encoding (auto)
- dictionary encoding | dictionary compression | dictionary | dict encoding | Byte dictionary | substitution coder | Arrow dictionary array | RLE_DICTIONARY | Global dictionary | Order-preserving dictionary (auto)

## Works on my machine

## Null pointer exception
- delta encoding | delta | delta coding | delta compression | data differencing | Differential compression (auto)
- bit packing | bit packed (auto)
- variable-byte encoding | VByte (auto)
- Gorilla (auto)
- Plain (auto)

## Memory leak
- Huffman coding | Huffman encoding (auto)
- Bit-vector encoding (auto)
- Constant encoding (auto)
- Null suppression (auto)

## Race condition
- FastLanes (auto)
- AZ64 (auto)
- MOSTLY16 (auto)
- MOSTLY32 (auto)
- MOSTLY8 (auto)
- BtrBlocks (auto)
- DICT_FSST (auto)
- Elias gamma coding | Elias gamma | gamma coding (auto)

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
- group varint (auto)
- Varint-SU (auto)
- Rice coding | Golomb-Rice | Rice encoding (auto)
- Simple16 (auto)
- NewPFD (auto)
- OptPFD (auto)
- SIMD-BP128 | BP128 (auto)
- BitWeaving (auto)
- frame of reference | FOR (auto)
- front coding | incremental encoding | prefix encoding (auto)
- Byte stream split (auto)
- Delta-length byte array (auto)
- Simple-8b (auto)
- FSST | Fast Static Symbol Table (auto)
- patched frame of reference | PFOR | TurboPFor (auto)
- double delta encoding | DoubleDelta (auto)
- RLE/bit-packing hybrid (auto)
- Elias-Fano (auto)
- Bitshuffle (auto)
- Chimp (auto)
- Run-end encoding | Run-End Encoded | REE (auto)
- ALP | Adaptive Lossless floating-Point (auto)
- Pco | pcodec (auto)
- FFOR | fused frame of reference (auto)
- Delta-of-delta encoding | delta-of-delta (auto)
- ORC RLE v2 (auto)
- delta binary packed | DBP (auto)
- delta byte array (auto)
- PForDelta | PFD (auto)
- Sprintz (auto)
- FastPFOR (auto)
- pseudodecimal encoding (auto)
- Direct (auto)
- Short Repeat (auto)
- Partitioned Elias-Fano | PEF (auto)

## Bit Flip
- Varint-G8IU
  note: Varint-G8IU was introduced in the CIKM 2011 paper 'SIMD-Based Decoding of Posting Lists' from Amazon's A9, co-authored by Alexander Stepanov, creator of the C++ Standard Template Library.

## Inbox
- Block dictionary (suggested: race)
- Compressed common delta (suggested: race)
- Compressed delta range | delta range compression (suggested: race)
- Delta value encoding (suggested: race)
