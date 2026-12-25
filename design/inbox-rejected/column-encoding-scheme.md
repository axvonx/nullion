# Rejected from the column-encoding-scheme Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- DICTIONARY_V2 (suggested: race) — ORC enum value/config key selecting an encoding, out per scope.
- DIRECT_V2 (suggested: race) — ORC enum value selecting an encoding, out per scope.
- ORC (suggested: npe) — A file format, not a column encoding scheme.
- Parquet (suggested: off-by-one) — A file format, not a column encoding scheme.
- RAW (suggested: leak) — Generic word or disambiguation page, not a named column encoding.

## 2026-12-07

- SZ3 | SZ3 Lossy Compressor (suggested: heisenbug) — Lossy floating-point compressor codec in ClickHouse, a codec not a column encoding.

## 2026-12-18

- Variant Shredding (suggested: race) — Parquet layout splitting semi-structured fields into columns, not a value encoding

## 2026-12-22

- HOPE (suggested: heisenbug) — Key compressor for search-tree indexes; index structures are out.
- EncodingSliceFactory (suggested: heisenbug) — Factory class for encoding slices, not an encoding.
- NullableEncoding (suggested: race) — Null-handling wrapper, not a compression or scan encoding.
- SharedDictionaryBuilder (suggested: race) — Builder class, not an encoding scheme.
- SubIntSplitConfig (suggested: heisenbug) — Config struct, not an encoding.
- SubIntSplitCostModels (suggested: heisenbug) — Cost model code class, not an encoding.
- SubIntSplitMetrics (suggested: heisenbug) — Metrics helper class, not an encoding.
- SubIntSplitSampler (suggested: heisenbug) — Sampler helper class, not an encoding.
- SubIntSplitSelector (suggested: heisenbug) — Selector helper class, not an encoding.
- TrivialEncoding (suggested: heisenbug) — Raw values with no encoding applied.
- Parquet Variant (suggested: race) — Semi-structured data type, not a column encoding scheme.

## 2026-12-25

- Block dictionary (suggested: race) — the precision check: No source; a generic description of a dictionary variant, not a distinct named scheme. Covered by dictionary encoding.
- ALM (suggested: race) — the precision check: Antoshenkov-Lomet-Murray is a bitmap/Boolean compression scheme (from Oracle/Microsoft work), not clearly a column encoding; the only evidence is a model's memory and a Wikipedia disambiguation page, so existence is not shown.
- BLOCKDICT_COMP (suggested: heisenbug) — the precision check: No source; unsure it exists as a named scheme, looks like a config/enum-style symbol.
- DELTA32K (suggested: heisenbug) — the precision check: No source; looks like a codec/config symbol, not a known named scheme.
- DELTAVAL (suggested: heisenbug) — the precision check: Not a recognized scheme name from memory; looks like a generic description (delta value encoding) or an alias of delta encoding.
- Exponential-Golomb coding (suggested: race) — the precision check: Wikipedia article exists, but it is a general entropy/universal integer code for video codecs, not a column encoding scheme named in columnar stores. It is not in the scope's examples (Rice coding is, as a heisenbug), so it is out of scope.
- Fibonacci coding (suggested: race) — the precision check: Fibonacci coding is a general universal integer code, listed under lossless compression in Wikipedia; there is no evidence a column store uses it as a column encoding, and it is not among the integer byte codes in scope.
- GCDDELTA (suggested: heisenbug) — the precision check: No source; unsure it exists as a named scheme, likely an enum symbol.
- Hu-Tucker coding (suggested: race) — the precision check: An optimal alphabetic binary tree coding algorithm, not a column encoding scheme in column stores; no source line.
- RLBE (suggested: heisenbug) — the precision check: No verifiable source; unsure it exists as a named scheme, likely a variant of RLE.
- ndzip (suggested: heisenbug) — the precision check: ndzip is a compressor for floating-point grid data (HPC), closer to a codec than a column encoding; not a column-store scheme.
