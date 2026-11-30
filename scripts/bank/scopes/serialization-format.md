# Scope: Name a data serialization format
id: serialization-format · by: claude (draft: the owner may veto any line)

A named format for encoding structured data as bytes or text for storage or transport, whether a text format, a binary format, or a schema-driven interface definition language with its wire encoding. Covers formats across all eras and ecosystems: text formats such as JSON and YAML, binary formats such as MessagePack and BSON, schema-based formats such as Protocol Buffers and Avro, and older standards such as ASN.1 and S-expressions. A format is named by its standard or project name, not by a library or tool that reads or writes it.

## Sub-kinds
- text formats: CSV, JSON, YAML, TOML, XML, INI, S-expressions, EDN, JSON5
- binary formats: MessagePack, CBOR, BSON, Ion, Smile, Bencode, Fast Infoset
- schema-based binary formats: Protocol Buffers, Apache Avro, Thrift binary protocol, Cap'n Proto, FlatBuffers, ASN.1 (BER, DER, PER)
- markup and document-object formats: XML, HTML-embedded data islands, SGML, RDF/XML, Plist (Apple property lists)
- data-interchange and wire encodings: netstrings, Hessian, Ion text, Simple Binary Encoding, XDR, NDR

## In
- Any named format that encodes structured data for storage or transport, current or historical.
- Standard names and project names when that is how people refer to the format (JSON, Protocol Buffers, Avro).
- Schema-driven formats, including their binary wire encoding (Protocol Buffers, Thrift binary protocol).
- Named variants of a format that have their own spec (BER, DER, PER, JSON Lines, NDJSON).

## Out
- Libraries, parsers, serializers and codecs that implement a format (jsonlib, simdjson, pickle as a module, Jackson): these make the thing, they are not the format.
- Schema or interface definition languages that only describe a format without defining its encoding (.proto files as text, JSON Schema, XSD, RELAX NG).
- Parser generators, compilers and code generators (protoc, flatc, avrogen, yacc).
- Programming-language object persistence that is not a format of its own (Python pickle protocol, Java Object Serialization, Ruby Marshal) unless the format has a standalone name.
- Compression and encryption formats (gzip, zstd, TLS records) and hashing or checksum formats.
- Individual files, config keys, MIME types and per-instance data (package.json, settings.toml, application/json).
- Database storage engines and query languages (SQLite file format, SQL, JSONPath).

## Examples
- off-by-one: JSON, CSV, YAML, XML, INI
- npe: MessagePack, BSON, Protocol Buffers, Avro, TOML
- leak: ASN.1, Smile, Bencode, netstrings, XDR
- race: CBOR, Cap'n Proto, FlatBuffers, Thrift binary protocol, S-expressions
- heisenbug: Ion, Hessian, NDR, Fast Infoset, Simple Binary Encoding
