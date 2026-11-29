# Source audit: column-encoding-scheme (Name a column encoding scheme)

Status draft, 51 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## dictionary · ~1 in bank · 2 verified missing

Missing: RLE_DICTIONARY, PLAIN_DICTIONARY

- ✓ url `https://parquet.apache.org/docs/file-format/data-pages/encodings/`: HTTP 200, 387403 bytes, naming 2 of the missing (RLE_DICTIONARY, PLAIN_DICTIONARY): needs fetching (fetch-references.py) and an extract
- ~ github `apache/arrow cpp/src/parquet`: 118 entries, 0 already in the bank, 118 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, ParquetConfig.cmake, README, api, arrow, benchmark util, benchmark util, bloom filter, bloom filter, bloom filter avx2
- ✓ github `duckdb/duckdb src/storage/compression`: 23 entries, 9 already in the bank, 14 new. New: CMakeLists, bitpacking hugeint, compression segment reader, dict fsst, dict fsst, empty validity, fixed size uncompressed, numeric constant, roaring, standard compression state

## delta · ~4 in bank · 2 verified missing

Missing: Zigzag encoding, XOR delta encoding

- ✓ github `ClickHouse/ClickHouse src/Compression`: 66 entries, 4 already in the bank, 62 new. New: Adaptive, CMakeLists, CachedCompressedReadBuffer, CachedCompressedReadBuffer, CheckingCompressedReadBuffer, CheckingCompressedReadBuffer, CompressedReadBuffer, CompressedReadBuffer, CompressedReadBufferBase, CompressedReadBufferBase
- ~ github `apache/arrow cpp/src/parquet`: 118 entries, 0 already in the bank, 118 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, ParquetConfig.cmake, README, api, arrow, benchmark util, benchmark util, bloom filter, bloom filter, bloom filter avx2
- ✓ github `duckdb/duckdb src/storage/compression`: 23 entries, 9 already in the bank, 14 new. New: CMakeLists, bitpacking hugeint, compression segment reader, dict fsst, dict fsst, empty validity, fixed size uncompressed, numeric constant, roaring, standard compression state

## integer byte codes · ~6 in bank · 2 verified missing

Missing: LEB128, PrefixVarint

- ~ github `lemire/streamvbyte include`: 3 entries, 1 already in the bank, 2 new (shares almost nothing with the bank: probably not a list of this category). New: streamvbyte zigzag, streamvbytedelta
- ✓ github `lemire/FastPFor headers`: 50 entries, 7 already in the bank, 43 new. New: bitpackingaligned, bitpackinghelpers, bitpackingunaligned, blockpacking, codecfactory, codecs, common, compositecodec, cpubenchmark, csv
- ✓ wiki `Category:Data compression`: 389 entries, 3 already in the bank, 386 new. New: .ipa, 7z, 842, A law algorithm, ACE, ARC, ARJ, AV1, AV2, AVC Intra

## run-length · ~5 in bank · 1 verified missing

Missing: PackBits

- ✓ github `duckdb/duckdb src/storage/compression`: 23 entries, 9 already in the bank, 14 new. New: CMakeLists, bitpacking hugeint, compression segment reader, dict fsst, dict fsst, empty validity, fixed size uncompressed, numeric constant, roaring, standard compression state
- ✓ github `ClickHouse/ClickHouse src/Compression`: 66 entries, 4 already in the bank, 62 new. New: Adaptive, CMakeLists, CachedCompressedReadBuffer, CachedCompressedReadBuffer, CheckingCompressedReadBuffer, CheckingCompressedReadBuffer, CompressedReadBuffer, CompressedReadBuffer, CompressedReadBufferBase, CompressedReadBufferBase
- ✓ url `https://parquet.apache.org/docs/file-format/data-pages/encodings/`: HTTP 200, 387403 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## frame of reference · ~7 in bank · 1 verified missing

Missing: SIMD-FastPFOR

- ✓ github `lemire/FastPFor headers`: 50 entries, 7 already in the bank, 43 new; lists 1 of the missing (SIMD-FastPFOR). New: bitpackingaligned, bitpackinghelpers, bitpackingunaligned, blockpacking, codecfactory, codecs, common, compositecodec, cpubenchmark, csv
- ✓ github `duckdb/duckdb src/storage/compression`: 23 entries, 9 already in the bank, 14 new. New: CMakeLists, bitpacking hugeint, compression segment reader, dict fsst, dict fsst, empty validity, fixed size uncompressed, numeric constant, roaring, standard compression state
- ✓ wiki `Category:Data compression`: 389 entries, 3 already in the bank, 386 new. New: .ipa, 7z, 842, A law algorithm, ACE, ARC, ARJ, AV1, AV2, AVC Intra

## bit packing · ~8 in bank · 1 verified missing

Missing: BP32

- ✓ github `lemire/FastPFor headers`: 50 entries, 7 already in the bank, 43 new. New: bitpackingaligned, bitpackinghelpers, bitpackingunaligned, blockpacking, codecfactory, codecs, common, compositecodec, cpubenchmark, csv
- ~ github `lemire/streamvbyte include`: 3 entries, 1 already in the bank, 2 new (shares almost nothing with the bank: probably not a list of this category). New: streamvbyte zigzag, streamvbytedelta
- ~ github `apache/arrow cpp/src/parquet`: 118 entries, 0 already in the bank, 118 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, ParquetConfig.cmake, README, api, arrow, benchmark util, benchmark util, bloom filter, bloom filter, bloom filter avx2

## floating point · ~11 in bank · 1 verified missing

Missing: fpzip

- ✓ github `ClickHouse/ClickHouse src/Compression`: 66 entries, 4 already in the bank, 62 new. New: Adaptive, CMakeLists, CachedCompressedReadBuffer, CachedCompressedReadBuffer, CheckingCompressedReadBuffer, CheckingCompressedReadBuffer, CompressedReadBuffer, CompressedReadBuffer, CompressedReadBufferBase, CompressedReadBufferBase
- ✓ url `https://parquet.apache.org/docs/file-format/data-pages/encodings/`: HTTP 200, 387403 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ~ github `apache/arrow cpp/src/parquet`: 118 entries, 0 already in the bank, 118 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, ParquetConfig.cmake, README, api, arrow, benchmark util, benchmark util, bloom filter, bloom filter, bloom filter avx2

## string · ~4 in bank · 1 verified missing

Missing: Prefix encoding

- ✓ url `https://parquet.apache.org/docs/file-format/data-pages/encodings/`: HTTP 200, 387403 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ~ github `apache/arrow cpp/src/parquet`: 118 entries, 0 already in the bank, 118 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, ParquetConfig.cmake, README, api, arrow, benchmark util, benchmark util, bloom filter, bloom filter, bloom filter avx2
- ✓ github `ClickHouse/ClickHouse src/Compression`: 66 entries, 4 already in the bank, 62 new. New: Adaptive, CMakeLists, CachedCompressedReadBuffer, CachedCompressedReadBuffer, CheckingCompressedReadBuffer, CheckingCompressedReadBuffer, CompressedReadBuffer, CompressedReadBuffer, CompressedReadBufferBase, CompressedReadBufferBase
