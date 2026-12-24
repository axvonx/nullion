# Older answers the 2026-12-22 scopes and audit question

Seven approved categories got their first written scope with the Opus 5.6 sweep. These answers were already in play, so the owner decided: applied 2026-12-24, except MIPI, which stays. All are `(auto)` lines. Rulings: Opus 5.6 (`scripts/bank/accepted-audit.py`).

## Not an answer under the scope

### bus-standard

- IrDA: Wireless infrared link, excluded like Bluetooth
- Gunning Transceiver Logic: A logic signalling level, not a bus or interface standard
- HiSLIP: A TCP/IP instrument-control network protocol
- Channel I/O: Generic I/O architecture concept, not a named interface standard
- MIPI: MIPI is an industry alliance, not a bus or interface standard
- SPI-3: Numbered revision of SCSI Parallel Interface

### color-space

- ColorADD: Colorblind color-identification code, not a color space

### language-feature

- C++/CX: Language extension name, not a feature
- fold: Library function, not a language construct
- long double: A single type, not a construct
- Map: Library higher-order function, not a language construct
- SQL/PSM: SQL/PSM is a language extension standard, not a feature
- Tagged pointer: Implementation technique, not a language feature

### video-codec

- STANAG-4591: STANAG 4591 is the MELPe speech codec, which is audio

### web-framework

- Bootstrap: CSS/UI component toolkit, not an application framework
- Jamroom: CMS product, excluded by scope
- MODX: CMS product, excluded by scope
- Rack: Ruby web server interface and middleware spec, not a framework
- StrongLoop: A company (maker of LoopBack), not a framework

### x86-instruction

- CAPABILITIES: Section heading or feature name, not an instruction mnemonic
- UD: SDM heading grouping UD0, UD1, UD2; not a mnemonic itself

## The same as another answer (merge as an alias)

### bus-standard

- Low Pin Count (LPC) -> LPC: Expansion of LPC
- Micro Channel Architecture (MCA) -> Micro Channel: Same bus, full name with abbreviation
- Intel High Definition Audio -> HD Audio: Same standard, vendor-prefixed full name
- HP GSC bus -> GSC: Same HP bus with vendor prefix
- HIL bus -> HP-HIL: Same HP Human Interface Link bus
- Intelligent Peripheral Interface -> IPI: Expansion of IPI
- Digital Storage Systems Interconnect -> DSSI: Expansion of DSSI
- Intel QuickPath Interconnect -> QuickPath Interconnect: Same interconnect with vendor prefix
- Europe Card Bus -> ECB bus: Expansion of ECB
- MOST Bus -> MOST: Same Media Oriented Systems Transport bus
- NVM Express -> NVMe: Expansion of NVMe
- SCSI Parallel Interface -> Parallel SCSI: SCSI Parallel Interface is parallel SCSI
- Serial Storage Architecture -> SSA: Expansion of SSA
- Serial Storage Architecture (SSA) -> SSA: Same Serial Storage Architecture
- ST-506/ST-412 -> ST-506: Same ST-506 drive interface
- UltraSPARC Port Architecture -> UPA: Expansion of UPA
- VXIbus -> VXI: Same VMEbus eXtensions for Instrumentation

### color-space

- Rec. 2020 (BT.2020) -> Rec. 2020: Rec. 2020 with BT.2020 alias added
- Rec. 709 (BT.709) -> Rec. 709: Rec. 709 with BT.709 alias added
- LMS color space -> LMS: LMS with 'color space' suffix
- Log3G10 encoding -> Log3G10: Log3G10 with 'encoding' suffix
- RED Log3G10 -> Log3G10: Log3G10 with vendor prefix
- EBU Tech 3213-E -> EBU 3213-E: Same EBU Tech 3213-E primaries
- ECI RGB v2 -> ECI-RGB: Versioned form of ECI-RGB
- Natural Color System -> NCS: Expansion of NCS
- Canon Cinema Gamut -> Cinema Gamut: Cinema Gamut with vendor prefix
- Rec. ITU-R BT.2100 -> Rec. 2100: Full designation of Rec. 2100
- CAM16 -> CIECAM16: Short form of CIECAM16
- IPT Ragoo 2021 -> Ragoo 2021: Same Ragoo 2021 IPT-style space
- CIE 1931 color space -> CIE XYZ: CIE 1931 color space is CIE XYZ
- CIE 1964 color space -> CIE UVW: CIE 1964 color space is CIE UVW
- CIE 1964 UVW -> CIE UVW: CIE UVW with year added
- NTSC 1987 -> SMPTE-C: NTSC 1987 primaries are SMPTE-C
- PAL/SECAM -> BT.470 625: PAL/SECAM primaries are BT.470 625
- Practical Color Coordinate System -> PCCS: Expansion of PCCS
- TSL color space -> TSL: Same space; the 'color space' suffix is just a longer form.
- UCS -> CIE UCS: UCS is the short form of the CIE 1960 UCS.

### design-pattern

- Lazy Load -> lazy loading: Fowler's name for the same lazy loading pattern
- Marker interface pattern -> marker interface: Same pattern with the 'pattern' qualifier added
- Multiton pattern -> multiton: Same pattern with the 'pattern' qualifier added
- Strangler Fig pattern -> strangler fig: Same pattern; 'pattern' suffix is only a qualifier
- Twin pattern -> twin: Same pattern; 'pattern' suffix is only a qualifier
- Server Session State -> server session: Fowler's Server Session State, the same pattern under its fuller name

### language-feature

- Assignment operators -> Assignment operator: Plural form
- Concept -> Concepts: Singular form
- Default argument -> default arguments: Singular form of the same feature
- Delimited continuation -> delimited continuations: Singular form of the same feature
- First-class function -> first-class functions: Singular form of the same feature
- Escape sequences in C -> Escape sequence: Same feature, with a language-specific heading
- Generics in Java -> generics: Generics, qualified by one language
- modules -> module: Plural of module
- Operators -> Operator: Plural of Operator
- Safe navigation operator -> Optional chaining: Safe navigation operator is optional chaining
- Ternary conditional operator -> ternary operator: Same operator, longer form
- variadic functions -> Variadic function: Plural of the same answer
- Void type -> void: Same type, longer form

### video-codec

- Apple Graphics (SMC) -> Apple Graphics: SMC is Apple Graphics
- ASV1 -> ASUS Video 1: ASV1 abbreviates ASUS Video 1
- AVS (CAVS) -> AVS: CAVS is the first AVS standard
- Bethsoft VID -> Bethsoft Video: Same Bethesda video codec, abbreviated
- BMV Video -> BMV: Same Discworld II BMV codec
- Canopus Lossless Codec -> Canopus Lossless: Same codec with 'Codec' suffix
- Cirrus Logic AccuPak (CLJR) -> CLJR: CLJR is Cirrus Logic AccuPak
- Digital Video Interactive -> DVI: DVI abbreviates Digital Video Interactive
- Display Stream Compression (DSC) -> VESA Display Stream Compression (DSC): Same VESA DSC, without vendor prefix
- EA Madcow -> EA MAD: Madcow is the EA MAD codec
- H.264/AVC -> H.264: H.264 is AVC
- H.265/HEVC -> HEVC: H.265 is HEVC
- H.266/VVC -> VVC: H.266 is VVC
- IBM UltiMotion -> Ultimotion: Same IBM Ultimotion codec
- Indeo Video -> Indeo: Indeo Video is Indeo
- LCL MSZH -> MSZH: LCL MSZH is the MSZH codec
- MPEG-2 Part 2 (H.262) -> MPEG-2: MPEG-2 Part 2 is MPEG-2 video
- MPEG-4 Part 2 (ASP) -> MPEG-4 Part 2: ASP is the main profile of MPEG-4 Part 2
- Nintendo Mobiclip -> Mobiclip: Same codec, vendor prefix
- QuickTime RLE -> QuickTime Animation: QuickTime Animation is the QuickTime RLE codec
- RealVideo 1.0 -> RealVideo 1: Same version, different spelling
- SMC -> QuickTime Graphics: SMC is the fourcc of QuickTime Graphics
- SMPTE VC-1 -> VC-1: Same standard with a body prefix
- Sorenson Spark (FLV1) -> Sorenson Spark: Same codec with its FLV1 tag
- TechSmith Screen Capture Codec -> TSCC: Expansion of TSCC
- VBLE Lossless Codec -> VBLE: Same codec, long name

### web-framework

- Apache Flex -> Flex: Apache Flex is the same framework as Flex
- Apache Struts 1 -> Struts: Struts with its version number
- Jakarta Faces -> JavaServer Faces: Jakarta Faces is the renamed JavaServer Faces
- Oracle Application Development Framework -> Oracle ADF: expansion of the abbreviation ADF
- Oracle Application Express -> Oracle APEX: expansion of the abbreviation APEX
- Zope 2 -> Zope: Zope 2 is the original Zope under its version number

### x86-instruction

- DECSTP -> FDECSTP: FDECSTP without its F prefix
- FCMOVcc -> FCMOV: FCMOV written with its condition placeholder
- VENDSCALEPH -> VRNDSCALEPH: Likely misspelling of VRNDSCALEPH; no VENDSCALE instruction known
- VENDSCALESH -> VRNDSCALESH: Likely misspelling of VRNDSCALESH; no VENDSCALE instruction known
