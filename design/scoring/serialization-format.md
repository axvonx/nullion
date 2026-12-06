# Scoring: serialization-format (Name a data serialization format)

69 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 3 | 0 |
| npe | 20 (29%) | 20 | 0 |
| leak | 12 (17%) | 12 | 0 |
| race | 8 (12%) | 8 | 0 |
| heisenbug | 26 (38%) | 26 | 0 |

Same tier as today: 69/69 (100%).

## Off-by-one (3)

JSON 6.4 [37716c 361184q 5f 0s], XML 5.8 [13851c 214682q 0f 0s], CSV 5.3 [24981c 0q 0f 0s]

## Null pointer exception (20)

YAML 4.2 [16545c 15569q 0f 0s], Protocol Buffers 3.6 [4753c 7762q 60f 72210s], Pickle 3.0* [0c 0q 0f 0s], INI 2.8 [5458c 0q 1f 0s], Parquet 2.6 [6727c 0q 0f 0s], BSON 2.5 [1293c 1410q 0f 0s], JSON Lines 2.4 [1224c 153q 0f 0s], Avro 2.4 [1534c 3734q 22f 3317s], TOML 2.4 [5453c 260q 0f 0s], Java serialization 2.3 [0c 0q 0f 0s], MessagePack 2.3 [756c 418q 23f 0s], GeoJSON 2.2 [3632c 4357q 0f 0s], Java properties 2.2 [941c 18283q 1f 0s], plist 2.1 [872c 3523q 1f 0s], Thrift 2.0 [967c 167q 35f 0s], TSV 2.0* [2020c 0q 0f 0s], delimiter-separated values 2.0* [614c 90258q 0f 0s], FlatBuffers 1.9 [759c 389q 45f 26668s]^, JSON-LD 1.8 [287397c 963q 0f 0s]^, HDF5 1.6 [2821c 2620q 47f 1010s]^

## Memory leak (12)

Apache Arrow 1.8 [987c 668q 25f 17406s], SGML 1.8 [0c 137q 0f 0s], CBOR 1.8 [2516c 101q 0f 0s], ASN.1 1.5 [3228c 775q 0f 0s], D-Bus 1.2 [3978c 1910q 54f 0s], Cap'n Proto 1.1 [569c 100q 38f 13262s], IDoc 1.1 [368c 94q 0f 0s], Hessian 0.9 [0c 159q 3f 0s], HOCON 0.9 [0c 93q 1f 0s], NetCDF 0.9 [1108c 2339q 42f 608s], EDIFACT 0.7 [0c 118q 0f 0s], WDDX 0.5 [92c 32q 0f 0s]

## Race condition (8)

JSON5 1.6 [0c 24q 1f 0s], Recutils 1.2 [169c 0q 22f 0s], Turtle 1.0 [1758c 0q 0f 0s], JSONC 1.0 [0c 0q 59f 0s], Ion 0.9 [0c 17q 0f 0s], Simple Binary Encoding 0.9 [0c 0q 1f 3535s], Hjson 0.8 [0c 13q 3f 0s], Fast Infoset 0.4 [82c 15q 2f 0s]

## Heisenbug (26)

PER 1.9 [0c 0q 0f 0s], XDR 1.6 [422c 0q 0f 0s], Gob 1.6 [0c 0q 0f 0s], PHP serialize 1.6 [92c 0q 0f 0s], DER 1.4 [0c 0q 0f 0s], Common Data Representation 1.2 [64c 0q 0f 0s], Bencode 1.2 [757c 0q 2f 51s], EDN 1.2 [0c 0q 0f 0s], GSER 1.1 [0c 0q 0f 0s], CER 1.1 [0c 0q 0f 0s], BER 1.1 [0c 0q 0f 0s], Efficient XML Interchange 1.0 [270c 0q 0f 0s], UBJSON 0.9 [155c 0q 0f 0s], Action Message Format 0.9 [171c 0q 0f 0s], OPC UA Binary 0.8 [0c 0q 0f 0s], Netstrings 0.8 [204c 0q 0f 0s], XER 0.7 [0c 0q 0f 0s], JsonML 0.7 [96c 7q 0f 0s], OER 0.7 [0c 0q 0f 0s], JData 0.6 [0c 0q 0f 0s], SDXF 0.5 [70c 0q 0f 0s], HDT 0.5 [0c 0q 0f 0s], Smile 0.4 [340c 0q 7f 0s], OpenDDL 0.3 [30c 0q 0f 0s], OGDL 0.0* [24c 0q 0f 0s], JER 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
