# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: serialization, data format.

## serialization-format

28 candidates; 22 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| JSON-LD | 1 | 1 | 3 | 0.40 | npe | judge | npe | — |
| Packed Encoding Rules | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| SGML | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| HDT | 0 | 0 | 1 | 0.40 | heisenbug | judge | heisenbug | — |
| Data Interchange Format | 0 | 0 | 1 | 0.40 | heisenbug | judge | heisenbug | — |
| Turtle | 0 | 0 | 4 | 0.40 | race | judge | race | — |
| Netstring ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fast Infoset ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeoJSON ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Basic Encoding Rules ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Distinguished Encoding Rules ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| XML Encoding Rules ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Octet encoding rules ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Generic String Encoding Rules ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JSON encoding rules ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Efficient XML Interchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Common Data Representation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OGDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open Data Description Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WDDX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Action Message Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JsonML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PHP serialization format ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IDoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JData ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delimiter-separated values ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Recutils ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SDXF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: asn.1, avro, bencode, bson, cap'n proto, cbor, csv, edn, flatbuffers, gob, hessian, ini, ion, java properties, java serialization, json, json lines, messagepack, parquet, pickle, plist, protocol buffers, s-expressions, smile, thrift, toml, tsv, ubjson, xdr, xml, yaml

## Re-source report

2026-11-30 05:56 UTC, scripts/bank/resource.py (pipeline v1, 8159dfa+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 31 -> 53 (22 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 57): 25 -> 34 playable. Still missed (no source names them; add by hand if they belong): JSON5, HJSON, JSON Text Sequences, Rison, Sereal, NBT, Bond, BER, DER, ASN.1 CER, ASN.1 OER, ASN.1 XER, Thrift compact protocol, RDF/XML, HTML data islands, WBXML, N-Triples, Notation3, NDR, TNetstrings, Simple Binary Encoding, RLP, SSZ.
- Precision on added answers: 10/10 members; tier questionable: Fast Infoset.
- Sources added to the plan: Category:Data serialization formats, refs/wikipedia-lists/Comparison_of_data-serialization_formats.links.txt.
- Cost: 7 calls, 36,268 tokens in, 37,455 out; 139 s wall (scope 7s, memory 48s, pipeline 55s, names 11s, precision 17s).

### Added, by tier

- **Null pointer exception** (1): GeoJSON
- **Memory leak** (7): Efficient XML Interchange, PHP serialize, JSON-LD, Netstring, SGML, Action Message Format, Delimiter-separated values
- **Race condition** (5): PER, Common Data Representation, Fast Infoset, Turtle, WDDX
- **Heisenbug** (9): OGDL, OpenDDL, SDXF, HDT, JsonML, IDoc, Data Interchange Format, JData, Recutils

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (8): OER, Netstrings, OPC UA Binary, BER, DER, XER, JER, GSER.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/serialization-format.md: 0.
- Left for you in the Inbox: 5.

### 2026-12-01 03:10 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Apache Arrow, D-Bus.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/serialization-format.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:15 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): JSON5, Hjson, HDF5, NetCDF, CER, Simple Binary Encoding, EDIFACT.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/serialization-format.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:12 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (42): XML-RPC, HL7, FHIR, EDI, 3MF, ANSI X12, FlexBuffers, Microsoft Bond, OpenStep, BUFR, CBOR Sequences, EXI, JSON Text Sequences, MARC, N-Quads, N-Triples, STEP Part 21, RDF/XML, SenML, TriG, jCard, xCard, KDL, XFDF, jCal, xCal, CBOR Sequence, iCalendar, Notation3, vCard, SOSI, Apache Arrow IPC File Format, Apache Arrow IPC Stream Format, PGN, GEDCOM, MiniSEED, SEED, DAG-CBOR, DAG-JSON, JCAMP-DX, WBXML, XMI.
- Folded into an existing answer as an alias (1): SBE -> Simple Binary Encoding.
- Rejected to design/inbox-rejected/serialization-format.md: 163.
- Left for you in the Inbox: 182 (174 unsure, 8 titles to name, 0 clash with a tiered name).

### 2026-12-07 10:49 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (19): MDF4, MIME, GeoJSON Text Sequence, SPARQL Results XML, Mason, MaxMind DB, LwM2M TLV encoding, MusicXML, Siren, pcap, URL-encoded form data, JSON Web Token, UN/EDIFACT, SPARQL Query Results XML Format, Apache Arrow IPC File, Apache Arrow IPC Stream, Apache Thrift Binary Protocol, Apache Thrift Compact Protocol, Binson.
- Folded into an existing answer as an alias (2): ECMA-404 -> JSON, STD 67 -> XML.
- Rejected to design/inbox-rejected/serialization-format.md: 1111.
- Left for you in the Inbox: 285 (248 unsure, 37 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:22 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (43): LuaJIT Serializer, DOT, USD, JSON:API, Collection+JSON, HAL+JSON, HDF4, CAR, Mapbox Vector Tile, ASDF, Apache CarbonData, Apache ORC, BiM, Extensible Binary Meta Language, JSON Feed, KLV, LDAP Data Interchange Format (LDIF), NZB, NDR, OIOXML, Office Open XML, ODDL, PVL, PFIF, PNML, PhyloXML, PAD, QuakeML, Quicken Interchange Format, RINEX, RailML, Requirements Interchange Format, Resource Interchange File Format, RoadXML, SXML, Self-defining Text Archive and Retrieval, SensorML, Short Payment Descriptor, Simple Outline XML, TriX, URDF, XML Telemetric and Command Exchange (XTCE), Zarr.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/serialization-format.md: 63.
- Left for you in the Inbox: 414 (373 unsure, 41 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:39 UTC (Sonnet; its 266 unsure to Opus, which answered 265; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (160): MTOM, JUMBF, SMPTE 336M, TNEF, RelPipe, Binary HTTP, multipart/form-data, JF2, JSON Patch, Lottie, N3, PEM, XOP, AutomationML AML (XML), JWK Set, Metalink 4, MFER, TTML, KML, OMA LwM2M TLV, OpenStreetMap XML, application/x-www-form-urlencoded, Godot binary resource, XML Data Container, XLSB, XLSX, DOCX, AIXM, ANSI X12 834, ANSI C12.19, ARINC 424, ASC CDL, ASTERIX, Activity Streams, Advanced Authoring Format, AecXML, AnIML, ALTO, DXF, BAM, BED, BCF, BAG, BeerXML, BAML, Binary XML, CityGML, Common Alerting Protocol (CAP), Common Data Format (CDF), Compound File Binary Format, COMTRADE, CIF, DGML, DSTV, Darwin Core Archive, Databank format, DATEX II, Digital Forensics XML, DSML, Dual Independent Map Encoding, EDIF, EULUMDAT, Ecological Metadata Language, Election Markup Language, Encoded Archival Context, Encoded Archival Description, Enhanced TV Binary Interchange Format, European Data Format, Extensible Configuration Checklist Description Format, Extensible Data Format, XMP, FASTA, FASTQ, FIBEX, Flow Cytometry Standard, FpML, FundsXML, GDSII, GENDEX, GESMES/TS, GGUF, GPS Exchange Format, GTFS, GTFS Realtime, GXL, Gene Transfer Format, General Data Format for Biomedical Signals, General Feature Format, Generic Sensor Format, GraphML, Graph Modelling Language, Green Building XML, HAR, hOCR, Harwell-Boeing File Format, Hierarchical Data Format, IEEE 1849, IGC, IPTC Information Interchange Model, ISO 2709, IXML, Incident Object Description Exchange Format, Intel HEX, Interchange File Format (IFF), Keyhole Markup Language (KML), LandXML, Log ASCII Standard (LAS), MapInfo Interchange Format (MIF), Matrix Market exchange format, Metalink, Mork, NMR-STAR, National Transfer Format, NeTEx, NeXML, NNEF, Newick, NEXUS, ODB++, ONIX, OPML, OFX, ONNX, PQDIF, PAGE XML, PDN, PMML, Protein Data Bank, QTI, QWK, RCFile, RIS, RNDF, Rule Interchange Format, SAF-T, SAM, SEG-Y, SIE, Sample and Data Relationship Format, Smart Game Format, Spatial Archive and Interchange Format, Standard Interchange Format, Standard Test Data Format, Standard Flowgram Format, Stockholm format, Substation Configuration Language, Synthetic Biology Open Language, TermBase eXchange, Training Center XML, Translation Memory eXchange, Trivial Graph Format, Trusted Data Format, Two-Line Element Set, Well-known text (WKT), XDMF, XDXF, XGMML, XML-binary Optimized Packaging (XOP), XMLTV, XOXO.
- Folded into an existing answer as an alias (4): SenML+CBOR -> SenML, SenML+JSON -> SenML, SenML+XML -> SenML, SenML-EXI -> SenML.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/serialization-format.md: 202.
- Left for you in the Inbox: 48 (7 unsure, 0 proposed aliases, 41 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:54 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 9/10; flagged (stayed in the Inbox): Microdata (HTML Microdata is an HTML attribute-based markup for embedding metadata, not a serialization format in its own right; disambiguation page only. Borderline, rejected as markup annotation.))

- Accepted into their suggested tiers as (auto), no source names them (9): Linkset (JSON), SensML (JSON), ASN.1 DER, BJSON, Colfer, MS-NRBF, NestedText, Transit, tnetstrings.
- Folded into an existing answer as an alias (2): Avro Object Container File -> Avro, Protocol Buffers text format -> Protocol Buffers.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/serialization-format.md: 5.
- Left for you in the Inbox: 49 (6 unsure, 0 proposed aliases, 43 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:47 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 9/10; flagged (stayed in the Inbox): GeoParquet (A geospatial metadata specification layered on Parquet, not a serialization format of its own; Parquet is the format.))

- Accepted into their suggested tiers as (auto), no source names them (33): Apache Fory, BCS, Bebop, Binary property list, Bincode, Borsh, CSON, D-Bus wire format, Erlang External Term Format, Ethereum ABI encoding, FAST, FIX tag-value encoding, Feather, FlatGeobuf, GVariant, Geobuf, ISO 8583, Kiwi, NBT, OpenStep property list, Postcard, Recursive Length Prefix, SCALE, SDLang, SNBT, SWIFT MT, Safetensors, Simple Serialize, TOON, TRADACOMS, TopoJSON, Valve KeyValues, Well-known binary.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/serialization-format.md: 5.
- Left for you in the Inbox: 53 (10 unsure, 0 proposed aliases, 43 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (11): XMI (XML Metadata Interchange) -> XMI, JSON Web Key Set (JWK Set) -> JWK Set, Binary HTTP (bhttp) -> Binary HTTP, SensML (XML) -> SensML (JSON), SensML (EXI) -> SensML (JSON), SenML (Sensor Measurement Lists) -> SenML, PGN (Portable Game Notation) -> PGN, Godot binary resource (.res) -> Godot binary resource, RLP -> Recursive Length Prefix, SSZ -> Simple Serialize, VDF -> Valve KeyValues.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/serialization-format.md: 2.
- Left for you in the Inbox: 40 (3 unsure, 0 proposed aliases, 37 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
