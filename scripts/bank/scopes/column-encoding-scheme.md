# Scope: Name a column encoding scheme
id: column-encoding-scheme · by: claude (draft: the owner may veto any line)
source kinds: papers

A named way of storing one column's values so they take less space or scan faster, as used by columnar stores, file formats and time-series databases: Parquet, ORC, Arrow, C-Store, Vertica, MonetDB, Gorilla. A scheme counts by its own name (dictionary encoding, Gorilla), not as a codec or a setting.

## Sub-kinds
- dictionary: a table of distinct values plus a small code per row (dictionary encoding, Arrow dictionary arrays, Parquet's dictionary page)
- run-length: runs of equal values stored as (value, count) pairs (run-length encoding, ORC RLE v2, Parquet's RLE/bit-packing hybrid)
- delta: each value stored as the difference from its predecessor (delta encoding, delta-length byte array, Parquet DELTA_BINARY_PACKED)
- frame of reference: values stored as offsets from a per-block minimum (frame of reference, patched frame of reference, Simple-8b)
- bit packing: fixed-width or shuffled bit layouts (bit packing, bitshuffle, Elias-Fano)
- floating point: XOR or prediction schemes for doubles and floats (Gorilla, Chimp, ALP, Parquet's BYTE_STREAM_SPLIT)
- string: prefix or symbol-table schemes for text (front coding, FSST, delta-length byte array)
- integer byte codes: variable-length integer layouts used as column encodings (group varint, Stream VByte, Masked VByte)

## In
- Any named encoding a column store or file format defines, current or historical, including ones from papers (Gorilla from Facebook's 2015 VLDB paper, PFOR from Zukowski et al.).
- Encodings known by their project name when that is how people say them (Parquet's BYTE_STREAM_SPLIT, ORC's RLE v2, FastLanes).
- Schemes the database literature names as kinds of encoding, even when a single product uses only one of them.

## Out
- General-purpose compressors and codecs (gzip, zstd, snappy, lz4, brotli): byte-level compression, not column encodings. The owner may rule otherwise.
- Data types and physical types (INT32, BYTE_ARRAY, varchar, timestamp).
- Enum values, flags and config keys that select an encoding (`parquet.enable.dictionary`, `orc.encoding.strategy`, `ENCODING_PLAIN`).
- Encoder and decoder API calls, classes and functions (`ParquetEncoder`, `arrow::compute::Cast`).
- A file's own encoding choice, or one column's settings in one table.
- Row-store page layouts, index structures (B-tree, bitmap index, Roaring bitmap) and serialisation formats (protobuf, base64, UTF-8).

## Examples
- off-by-one: dictionary encoding, run-length encoding, delta encoding, bit packing, frame of reference
- npe: delta-length byte array, front coding, byte stream split, Gorilla, Simple-8b
- leak: patched frame of reference, Elias-Fano, Chimp, FSST, bitshuffle
- race: ALP, FastLanes, BtrBlocks, Pco, Sprintz
- heisenbug: group varint, Stream VByte, Masked VByte, Rice coding
