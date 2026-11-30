# Name a data serialization format
id: serialization-format · domain: data-graphics-algorithms · status: approved
> Any named format for encoding structured data as bytes or text for storage or transport.

## Off-by-one
- CSV | Comma-Separated Values
- JSON | JavaScript Object Notation | json file
- XML | eXtensible Markup Language | xml file (auto)

## Works on my machine
- Protocol Buffers | protobuf | protocol buffer | Google Protocol Buffers
  note: Google's schema-compiled binary format, the pick that says you've shipped gRPC.

## Null pointer exception
- TSV | tab-separated values (auto)
- JSON Lines | JSONL | NDJSON | newline-delimited JSON (auto)
- Avro | Apache Avro (auto)
- MessagePack | msgpack (auto)
- Parquet | Apache Parquet (auto)
- TOML | Tom's Obvious Minimal Language (auto)
- BSON | Binary JSON (auto)
- Thrift | Apache Thrift | Thrift binary protocol | Thrift (protocol) (auto)
- Pickle | Python pickle | pickle format (auto)
- Java serialization | Java object serialization | Java serialisation (auto)
- INI | INI file (auto)
- Java properties | properties file | .properties (auto)
- Plist | property list | Apple property list (auto)
- YAML | YAML Ain't Markup Language | yml (auto)
- FlatBuffers | flatbuffer (auto)
- GeoJSON (auto)
- JSON-LD (auto)
- Delimiter-separated values | DSV (auto)

## Memory leak
- Cap'n Proto | Capnp (auto)
- CBOR | Concise Binary Object Representation (auto)
- S-expressions | S-expression | sexp | Lisp s-expression | Canonical S-expressions (auto)
- ASN.1 | Abstract Syntax Notation One (auto)
- Hessian | Hessian binary protocol (auto)
- SGML (auto)
- WDDX (auto)
- IDoc (auto)

## Race condition
- Fast Infoset (auto)
- Turtle (auto)
- Recutils (auto)

## Heisenbug
- Bencode | BitTorrent bencode (auto)
- UBJSON | Universal Binary JSON (auto)
- Gob | Go gob | encoding/gob (auto)
- Smile | Smile binary JSON | Smile (data interchange format) (auto)
- EDN | Extensible Data Notation (auto)
- XDR | External Data Representation (auto)
- OGDL (auto)
- OpenDDL (auto)
- SDXF | Structured Data eXchange Formats (auto)
- HDT (auto)
- JsonML (auto)
- Data Interchange Format | DIF (auto)
- JData (auto)
- Efficient XML Interchange (auto)
- PHP serialize | PHP serialization format (auto)
- Netstring (auto)
- Action Message Format | AMF (auto)
- PER (auto)
- Common Data Representation (auto)

## Bit Flip
- Ion | Amazon Ion
  note: Amazon's typed superset of JSON, with interchangeable text and binary forms.

## Inbox
- OER (suggested: heisenbug)
- Apache Arrow (suggested: leak)
- D-Bus | D-Bus Message Protocol (suggested: race)
- Netstrings (suggested: race)
- OPC UA Binary (suggested: race)
- XML-RPC (suggested: leak)
- BER (suggested: leak)
- DER (suggested: race)
- XER (suggested: race)
- JER (suggested: race)
- GSER (suggested: heisenbug)
- HL7 | Health Level 7 (suggested: leak)
- FHIR | Fast Healthcare Interoperability Resources (suggested: leak)
