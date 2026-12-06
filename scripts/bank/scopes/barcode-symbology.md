# Scope: Name a barcode type
id: barcode-symbology · by: claude (draft: the owner may veto any line)

A named barcode or 2D code symbology: a standardized or widely used scheme that encodes data as a machine-readable pattern of bars, modules or marks, such as QR Code, UPC, EAN, Code 128, Data Matrix, PDF417, MaxiCode or POSTNET. Variants and versions count as aliases of their parent symbology (UPC-A and UPC-E under UPC, Micro QR under QR Code). RFID and NFC are out.

## Sub-kinds
- linear retail and product codes: UPC, EAN-13, EAN-8, ISBN-13 and ISSN as EAN usage, JAN, GTIN-carrying symbols
- linear industrial and general-purpose codes: Code 39, Code 93, Code 128, Interleaved 2 of 5, Codabar, MSI Plessey, Code 11, Pharmacode
- stacked and composite codes: PDF417, MicroPDF417, Codablock F, Code 16K, Code 49, GS1 Composite
- matrix (2D) codes: QR Code, Data Matrix, Aztec Code, MaxiCode, Han Xin Code, Code One, DotCode, JAB Code
- postal codes: POSTNET, PLANET, Royal Mail 4-State (RM4SCC), Intelligent Mail barcode, Australia Post 4-state, Japan Post, KIX
- GS1 DataBar family: DataBar Omnidirectional, Stacked, Limited, Expanded

## In
- Any named symbology, current or historical, linear, stacked or 2D.
- Variants and versions as aliases of their parent (Code 128 subsets, QR Model 1 and 2, Micro QR, rMQR, EAN-13).
- Postal barcodes, since POSTNET is named outright.
- A symbology by its standard name or the name people use (QR code, Aztec code).
- Proprietary symbologies that are named and documented (MaxiCode, Code 49, Code One).

## Out
- RFID and NFC tags and standards (EPC Gen2, NDEF, Mifare): radio technologies, not printed symbologies.
- Numbering and identifier systems that are not symbologies (GTIN, SSCC, ISBN, ASIN, DOI): they are encoded by a barcode, not one themselves, unless named as a symbol such as EAN-13.
- Barcode scanners, printers, generators and reader libraries (ZXing, ZBar, Zebra scanners).
- Application standards layered on a symbology (GS1-128 data structure, AIM and FNC1 conventions, SEPA payment QR content formats).
- Pure image or visual codes with no standard symbology (Snapcodes, Spotify Codes, Apple App Clips Codes, ad-hoc logo QR styles).
- Magnetic stripe, OCR fonts (OCR-A, OCR-B), MICR and punched cards: not barcodes.
- One-off barcodes or specific encoded values (a particular product's UPC).

## Examples
- off-by-one: UPC, QR Code, EAN-13, Code 128, Code 39
- npe: Data Matrix, PDF417, POSTNET, Aztec Code, Interleaved 2 of 5
- leak: MaxiCode, Codabar, Intelligent Mail barcode, GS1 DataBar, Code 93
- race: RM4SCC, Micro QR, MSI Plessey, Han Xin Code, Pharmacode
- heisenbug: Code 49, Codablock F, DotCode, Code One, KIX
