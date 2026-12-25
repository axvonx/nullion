# Scoring: serialization-format (Name a data serialization format)

374 answers (Bit Flip and Works on my machine left out); 14 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (1%) | 3 | 0 |
| npe | 27 (7%) | 28 | 0 |
| leak | 54 (14%) | 53 | 0 |
| race | 33 (9%) | 33 | 0 |
| heisenbug | 257 (69%) | 257 | 0 |

Same tier as today: 373/374 (100%).

## Off-by-one (3)

JSON 6.4 [37716c 361184q 5f 0s 11022p], XML 5.8 [13851c 214682q 0f 0s 0p], CSV 5.3 [24981c 0q 0f 0s 13p]

## Null pointer exception (27)

YAML 4.2 [16545c 15569q 0f 0s 3398p], Protocol Buffers 3.6 [4753c 7762q 60f 72210s 841p], Pickle 3.0* [0c 0q 0f 0s 0p], MIME 3.0* [0c 0q 3f 0s 0p], INI 2.8 [5458c 0q 1f 0s 64p], Parquet 2.6 [6727c 0q 0f 0s 0p], multipart/form-data 2.5 [0c 4761q 0f 0s 24p], application/x-www-form-urlencoded 2.5 [0c 0q 0f 0s 13p], BSON 2.5 [1293c 1410q 0f 0s 51p], JSON Lines 2.4 [1224c 153q 0f 0s 456p], Avro 2.4 [1534c 3734q 22f 3317s 108p], TOML 2.4 [5453c 260q 0f 0s 1086p], Java serialization 2.3 [0c 0q 0f 0s 16p], MessagePack 2.3 [756c 418q 23f 0s 97p], GeoJSON 2.2 [3632c 4357q 0f 0s 146p], Java properties 2.2 [941c 18283q 1f 0s 4p], plist 2.1 [872c 3523q 1f 0s 146p], Thrift 2.0 [967c 167q 35f 0s 0p], JSON Web Token 2.0* [6737c 18024q 0f 0s 11p], TSV 2.0* [2020c 90258q 0f 0s 5p], delimiter-separated values 2.0* [614c 90258q 0f 0s 1p], EDI 2.0 [0c 0q 0f 0s 0p], FlatBuffers 1.9 [759c 389q 45f 26668s 94p]^, JSON-LD 1.8 [287397c 963q 0f 0s 154p]^, Office Open XML 1.6 [7002c 3800q 1f 0s 140p]^, HDF5 1.6 [2821c 2620q 47f 1010s 28p]^, GGUF 0.8 [3662c 0q 1f 0s 882p]

## Memory leak (54)

S-expressions 2.0 [3254c 138q 1f 0s 0p], Apache Arrow 1.8 [987c 668q 25f 17406s 0p], XLSX 1.8 [0c 3570q 0f 0s 393p], SGML 1.8 [0c 137q 0f 0s 128p], CBOR 1.8 [2516c 101q 0f 0s 150p], JSON5 1.6 [0c 24q 1f 0s 130p], ASN.1 1.5 [3228c 775q 0f 0s 162p], XML-RPC 1.5 [871c 1736q 4f 0s 31p], DOCX 1.5 [0c 3168q 0f 0s 746p], JSON:API 1.5 [0c 705q 0f 0s 232p], vCard 1.4 [0c 725q 1f 0s 42p], RDF/XML 1.4 [230c 52q 0f 0s 5p], pcap 1.3 [0c 1581q 0f 0s 135p], D-Bus 1.2 [3978c 1910q 54f 0s 253p], iCalendar 1.1 [0c 2477q 0f 0s 37p], Cap'n Proto 1.1 [569c 100q 38f 13262s 80p], IDoc 1.1 [368c 94q 0f 0s 3p], Turtle 1.0 [1758c 278q 0f 0s 0p], TopoJSON 1.0 [0c 609q 0f 0s 17p], URL-encoded form data 1.0* [0c 151q 0f 0s 13p], Hessian 0.9 [0c 159q 3f 0s 0p], HOCON 0.9 [0c 93q 1f 0s 11p], NetCDF 0.9 [1108c 2339q 42f 608s 19p], FASTQ 0.9 [2787c 266q 1f 3s 21p], Lottie 0.9 [1266c 853q 0f 0s 0p], ASDF 0.9 [118c 222q 0f 0s 0p], XLSB 0.9 [0c 107q 0f 0s 4p], OPML 0.9 [778c 38q 0f 0s 105p], GraphML 0.9 [0c 210q 0f 0s 2p], ONNX 0.8 [1653c 864q 21f 0s 507p], Safetensors 0.8 [0c 12q 3f 0s 115p], JSON Patch 0.8 [221c 194q 2f 0s 17p], FHIR 0.8 [0c 1030q 0f 0s 94p], SWIFT MT 0.8 [0c 53q 0f 0s 1p], Zarr 0.8 [0c 102q 1f 0s 20p], FASTA 0.7 [3719c 931q 7f 0s 2p], EDIFACT 0.7 [0c 118q 0f 0s 21p], ISO 8583 0.7 [0c 284q 1f 0s 14p], Activity Streams 0.7 [193c 36q 0f 0s 12p], GTFS 0.6 [945c 278q 0f 0s 51p], N-Triples 0.6 [378c 73q 0f 0s 3p], WDDX 0.5 [92c 32q 0f 0s 1p], URDF 0.5 [0c 35q 1f 0s 12p], BAML 0.5 [0c 37q 2f 9719s 0p], PMML 0.5 [0c 306q 0f 0s 1p], MTOM 0.4 [0c 367q 0f 0s 0p], MusicXML 0.4 [1024c 65q 0f 0s 28p], TriX 0.4 [47c 180q 1f 0s 0p], hOCR 0.4 [405c 33q 1f 0s 4p], GEDCOM 0.4 [2403c 45q 0f 0s 15p], TTML 0.3 [398c 36q 0f 0s 9p], DGML 0.3 [0c 32q 0f 0s 1p], European Data Format 0.3 [224c 42q 0f 0s 0p], XFDF 0.3 [0c 53q 0f 0s 0p]

## Race condition (33)

PEM 1.8 [1715c 0q 0f 0s 0p], JSON Feed 1.7 [332c 0q 0f 0s 32p], Bincode 1.6 [0c 19q 0f 0s 9p], Hierarchical Data Format 1.6 [0c 0q 0f 0s 28p], Binary XML 1.3 [168c 17q 0f 0s 9p], HAR 1.2 [2355c 7q 0f 1s 0p], Recutils 1.2 [169c 0q 22f 0s 25p], GVariant 1.2 [0c 12q 0f 0s 0p], Bencode 1.2 [757c 0q 2f 51s 18p], Well-known text (WKT) 1.0 [2772c 0q 0f 0s 0p], HL7 1.0 [2599c 0q 0f 0s 0p], JSONC 1.0 [0c 0q 59f 0s 67p], Ion 0.9 [228c 17q 0f 0s 8p], Simple Binary Encoding 0.9 [0c 0q 1f 3535s 4p], Intel HEX 0.9 [2615c 0q 3f 0s 2p], GPS Exchange Format 0.9 [2237c 0q 0f 0s 0p], UN/EDIFACT 0.9 [0c 0q 0f 0s 21p], DXF 0.8 [2166c 0q 0f 0s 0p], Hjson 0.8 [0c 13q 3f 0s 15p], Graph Modelling Language 0.8 [171c 21q 0f 0s 0p], DOT 0.7 [0c 0q 0f 0s 30p], JWK Set 0.6 [0c 0q 0f 0s 39p], MARC 0.6 [2157c 0q 0f 0s 1p], CSON 0.6 [0c 22q 0f 0s 0p], PGN 0.5 [2268c 0q 0f 0s 0p], WBXML 0.5 [0c 23q 1f 0s 1p], N-Quads 0.4 [0c 19q 0f 0s 0p], TNEF 0.4 [0c 24q 28f 0s 3p], ONIX 0.4 [126c 17q 0f 0s 0p], Fast Infoset 0.4 [82c 15q 2f 0s 1p], Requirements Interchange Format 0.3 [472c 12q 0f 0s 2p], FpML 0.3 [0c 22q 0f 0s 1p], Log ASCII Standard (LAS) 0.2 [86c 14q 0f 0s 0p]

## Heisenbug (257)

Binary property list 1.9 [0c 0q 0f 0s 8p], PER 1.9 [0c 0q 0f 0s 2p], Apache ORC 1.7 [0c 0q 15f 774s 0p], Feather 1.6 [0c 0q 7f 0s 0p], XDR 1.6 [422c 0q 0f 0s 0p], Gob 1.6 [0c 0q 0f 0s 3p], PHP serialize 1.6 [92c 0q 0f 0s 3p], Resource Interchange File Format 1.5 [1397c 0q 0f 0s 0p], DER 1.4 [0c 0q 0f 0s 9p], Extensible Binary Meta Language 1.4 [247c 3q 0f 0s 5p], Valve KeyValues 1.3 [0c 0q 0f 0s 0p], FAST 1.2 [0c 0q 0f 0s 0p], Common Data Representation 1.2 [64c 0q 0f 0s 0p], Standard Interchange Format 1.2 [0c 0q 0f 0s 0p], Simple Outline XML 1.2 [0c 0q 0f 0s 0p], Simple Serialize 1.2 [0c 0q 0f 0s 0p], Bebop 1.2 [0c 0q 0f 0s 0p], BiM 1.2 [38c 0q 0f 0s 0p], EDN 1.2 [0c 0q 0f 0s 0p], GSER 1.1 [0c 0q 0f 0s 2p], CER 1.1 [0c 0q 0f 0s 0p], BER 1.1 [0c 0q 0f 0s 6p], Apache Thrift Binary Protocol 1.1 [0c 0q 0f 0s 0p], NBT 1.1 [0c 0q 0f 0s 0p], Keyhole Markup Language (KML) 1.1 [0c 0q 0f 0s 0p], HAL+JSON 1.1 [0c 0q 0f 0s 0p], ANSI X12 1.1 [0c 0q 0f 0s 2p], Kiwi 1.0 [0c 0q 0f 0s 0p], Apache Thrift Compact Protocol 1.0 [0c 0q 0f 0s 0p], LDAP Data Interchange Format (LDIF) 1.0 [0c 0q 0f 0s 3p], Borsh 1.0 [0c 2q 0f 0s 4p], BJSON 1.0 [0c 0q 0f 0s 0p], NDR 1.0 [0c 0q 0f 0s 0p], Efficient XML Interchange 1.0 [270c 0q 0f 0s 2p], RCFile 0.9 [0c 0q 0f 0s 0p], BCS 0.9 [0c 0q 0f 0s 0p], Well-known binary 0.9 [0c 0q 0f 0s 0p], Apache Fory 0.9 [0c 0q 1f 0s 11p], KML 0.9 [0c 0q 0f 0s 0p], FIX tag-value encoding 0.9 [0c 0q 0f 0s 0p], UBJSON 0.9 [155c 0q 0f 0s 2p], Action Message Format 0.9 [171c 0q 0f 0s 1p], OPC UA Binary 0.8 [0c 0q 0f 0s 0p], Ethereum ABI encoding 0.8 [0c 0q 0f 0s 0p], SCALE 0.8 [0c 0q 1f 0s 1p], RoadXML 0.8 [0c 0q 0f 0s 0p], Transit 0.8 [0c 0q 1f 0s 0p], tnetstrings 0.8 [0c 0q 0f 0s 5p], OpenStreetMap XML 0.8 [0c 0q 0f 0s 0p], Netstrings 0.8 [204c 0q 0f 0s 6p], OIOXML 0.8 [0c 0q 0f 0s 0p], Common Data Format (CDF) 0.8 [0c 5q 0f 0s 0p], FlexBuffers 0.8 [0c 0q 0f 0s 1p], Microsoft Bond 0.8 [0c 0q 1f 0s 0p], ASTERIX 0.8 [0c 0q 0f 0s 0p], BED 0.8 [890c 0q 0f 0s 0p], SXML 0.8 [0c 9q 0f 0s 0p], XER 0.7 [0c 0q 0f 0s 1p], XMLTV 0.7 [0c 0q 13f 428s 4p], JsonML 0.7 [96c 7q 0f 0s 1p] ...

## Recency: lifted one tier by a rise in the last two years

- GGUF: Memory leak -> Null pointer exception — hn "gguf": 514 in the two years to 2024-12, 1,443 since (1,027 of them in the last 12 months), by 313 people before and 882 since in 749 threads; wiki GGUF: no recorded readers in 2024-11 under this or a former title, 3,662 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
