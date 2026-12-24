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
