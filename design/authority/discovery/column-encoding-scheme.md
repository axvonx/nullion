# Authority discovery: column-encoding-scheme (Name a column encoding scheme)

Pages found by web search, fetched and parsed here. head = how many of the bank's head answers the page names (a list of this category names most of them); bank = all answers it names; new = its list items the bank lacks.

- ★ candidate https://parquet.apache.org/docs/file-format/data-pages/encodings: head 9/11, bank 12/51, 102 list items. Official Apache Parquet spec page listing every Parquet encoding: PLAIN, PLAIN_DICTIONARY, RLE_DICTIONARY, RLE/bit-packing hybrid, BIT_PACKED, DELTA_BINARY_PACK
  - new to the bank (examples): Community, Concepts, Configurations, Extensibility, Metadata, Types Geospatial Type, Logical Types, Variant Shredding, Variant Type, Nested Encoding, Bloom Filter, Data Pages Compression, Encodings, Encryption, ALP Encoding, Checksumming, Column Chunks, Error Recovery, Page Index, Implementation status
- ★ candidate https://orc.apache.org/specification/ORCv1: head 9/11, bank 5/51, 46 list items. Official ORC spec: column encoding kinds (DIRECT, DICTIONARY, DIRECT_V2, DICTIONARY_V2) plus RLEv1, RLEv2 sub-encodings (Short Repeat, Direct, Patched Base, Del
  - new to the bank (examples): DIRECT_V2, DICTIONARY_V2
- ★ candidate https://clickhouse.com/docs/reference/statements/create/table/codec: head 8/11, bank 11/51, 385 list items. ClickHouse column codec reference. Its specialized codecs are Delta, DoubleDelta, Gorilla, FPC and T64. Drop its general-purpose compressors such as LZ4 and ZST
  - new to the bank (examples): Syntax, ALTER, ATTACH, DATABASE, FUNCTION, HANDLER, QUOTA, RESOURCE, ROLE, CODEC, TOKEN, USER, VIEW, WORKLOAD, DELETE, DETACH, DROP, EXCHANGE, EXISTS, EXPLAIN
- ★ candidate https://docs.aws.amazon.com/redshift/latest/dg/c_Compression_encodings.html: head 7/11, bank 4/51, 47 list items. Amazon Redshift column compression encodings: RAW, AZ64, BYTEDICT, DELTA/DELTA32K, MOSTLY8/16/32, RUNLENGTH, TEXT255/TEXT32K, ZSTD/LZO (drop the byte compressor
  - new to the bank (examples): England, Japan, Total, Totals, Blue, Green, Yellow, Raw, Text
- ✗ https://docs.rs/parquet/latest/parquet/format/struct.Encoding.html: HTTPError: HTTP Error 404: 
- ✗ https://apache.googlesource.com/orc/+/refs/tags/v1.7.5/proto/orc_proto.proto: HTTPError: HTTP Error 503: Service Unavailable
