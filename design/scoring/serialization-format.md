# Scoring: serialization-format (Name a data serialization format)

69 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 3 | 0 |
| npe | 20 (29%) | 20 | 0 |
| leak | 13 (19%) | 12 | 0 |
| race | 8 (12%) | 8 | 0 |
| heisenbug | 25 (36%) | 26 | 0 |

Same tier as today: 67/69 (97%).

## Off-by-one (3)

JSON 6.4 [37716c 361184q 5f 0s 11022p], XML 5.8 [13851c 214682q 0f 0s 0p], CSV 5.3 [24981c 0q 0f 0s 13p]

## Null pointer exception (20)

YAML 4.2 [16545c 15569q 0f 0s 3398p], Protocol Buffers 3.6 [4753c 7762q 60f 72210s 841p], Pickle 3.0* [0c 0q 0f 0s 0p], INI 2.8 [5458c 0q 1f 0s 64p], Parquet 2.6 [6727c 0q 0f 0s 0p], BSON 2.5 [1293c 1410q 0f 0s 51p], JSON Lines 2.4 [1224c 153q 0f 0s 456p], Avro 2.4 [1534c 3734q 22f 3317s 108p], TOML 2.4 [5453c 260q 0f 0s 1086p], Java serialization 2.3 [0c 0q 0f 0s 16p], MessagePack 2.3 [756c 418q 23f 0s 97p], GeoJSON 2.2 [3632c 4357q 0f 0s 146p], Java properties 2.2 [941c 18283q 1f 0s 4p], plist 2.1 [872c 3523q 1f 0s 146p], Thrift 2.0 [967c 167q 35f 0s 0p], TSV 2.0* [2020c 0q 0f 0s 5p], delimiter-separated values 2.0* [614c 90258q 0f 0s 1p], FlatBuffers 1.9 [759c 389q 45f 26668s 94p]^, JSON-LD 1.8 [287397c 963q 0f 0s 154p]^, HDF5 1.6 [2821c 2620q 47f 1010s 28p]^

## Memory leak (13)

Apache Arrow 1.8 [987c 668q 25f 17406s 0p], SGML 1.8 [0c 137q 0f 0s 128p], CBOR 1.8 [2516c 101q 0f 0s 150p], JSON5 1.6 [0c 24q 1f 0s 130p], ASN.1 1.5 [3228c 775q 0f 0s 162p], D-Bus 1.2 [3978c 1910q 54f 0s 253p], Cap'n Proto 1.1 [569c 100q 38f 13262s 80p], IDoc 1.1 [368c 94q 0f 0s 3p], Hessian 0.9 [0c 159q 3f 0s 0p], HOCON 0.9 [0c 93q 1f 0s 11p], NetCDF 0.9 [1108c 2339q 42f 608s 19p], EDIFACT 0.7 [0c 118q 0f 0s 21p], WDDX 0.5 [92c 32q 0f 0s 1p]

## Race condition (8)

Recutils 1.2 [169c 0q 22f 0s 25p], Bencode 1.2 [757c 0q 2f 51s 18p], Turtle 1.0 [1758c 0q 0f 0s 0p], JSONC 1.0 [0c 0q 59f 0s 67p], Ion 0.9 [0c 17q 0f 0s 8p], Simple Binary Encoding 0.9 [0c 0q 1f 3535s 4p], Hjson 0.8 [0c 13q 3f 0s 15p], Fast Infoset 0.4 [82c 15q 2f 0s 1p]

## Heisenbug (25)

PER 1.9 [0c 0q 0f 0s 2p], XDR 1.6 [422c 0q 0f 0s 0p], Gob 1.6 [0c 0q 0f 0s 3p], PHP serialize 1.6 [92c 0q 0f 0s 3p], DER 1.4 [0c 0q 0f 0s 9p], Common Data Representation 1.2 [64c 0q 0f 0s 0p], EDN 1.2 [0c 0q 0f 0s 0p], GSER 1.1 [0c 0q 0f 0s 2p], CER 1.1 [0c 0q 0f 0s 0p], BER 1.1 [0c 0q 0f 0s 6p], Efficient XML Interchange 1.0 [270c 0q 0f 0s 2p], UBJSON 0.9 [155c 0q 0f 0s 2p], Action Message Format 0.9 [171c 0q 0f 0s 1p], OPC UA Binary 0.8 [0c 0q 0f 0s 0p], Netstrings 0.8 [204c 0q 0f 0s 6p], XER 0.7 [0c 0q 0f 0s 1p], JsonML 0.7 [96c 7q 0f 0s 1p], OER 0.7 [0c 0q 0f 0s 0p], JData 0.6 [0c 0q 0f 0s 0p], SDXF 0.5 [70c 0q 0f 0s 0p], HDT 0.5 [0c 0q 0f 0s 0p], Smile 0.4 [340c 0q 7f 0s 0p], OpenDDL 0.3 [30c 0q 0f 0s 0p], OGDL 0.0* [24c 0q 0f 0s 0p], JER 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
