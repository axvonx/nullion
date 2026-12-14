# Misaligned rows from align's full run (2026-12-14-hybrids)

`scripts/bank/align-misaligned.py` (owner, 2026-12-09: "yes" to step 3). Two Sonnet calls per category judged each guess (alias / widen / subtitle / redirect); where they disagreed, Opus decided (the doc's route for a split). **Veto any line**: strike it or tell Claude the name.

41 alias, 1 alias dropped, 5 redirect, 6 subtitle, 1 widen dropped, 230 widened.

## cms: Name a CMS or website builder

Subtitle: ~~Site and content platforms, not static site generators or wikis~~ → **Site and content platforms, not static site generators (Jekyll, Hugo) or wikis** (from the subtitle sheet's draft)

- Lektor: **widened: new answer** (Memory leak) — Self-describes as a static CMS with a web admin panel.
- Publii: **widened: new answer** (Memory leak) — Markets itself as a desktop CMS for static sites.
- Primo: **widened: new answer** (Race condition) — Visual website builder with CMS editing; fair reading includes it.
- Enduro.js: **subtitle** — Mainly a static site generator; players can't infer exclusion.
- Simplified Saaze: **subtitle** — Flat-file static site generator; exclusion must be stated.
- Gridea: **subtitle** — Opus tie-break: Static blog generator client; the SSG split is principled but invisible to players. (Sonnet: subtitle, then widen)
- HubPress: **widened: new answer** (Heisenbug) — Blog engine with a web admin on GitHub Pages; a fair CMS guess.

## documentation-generator: Name a documentation generator

- VuePress: **widened: new answer** (Null pointer exception) — Docs-focused site builder, like VitePress.
- Jupyter Book: **widened: new answer** (Memory leak) — Sphinx-based builder of documentation and books from notebooks.
- Codedoc: **widened: new answer** (Heisenbug) — Named purpose is building technical documentation sites.
- Docnado: **widened: new answer** (Heisenbug) — Documentation site builder from Markdown, by name and purpose.
- Docpress: **widened: new answer** (Heisenbug) — Builds documentation sites from Markdown; docs is its purpose.
- GrazeDocs: **widened: new answer** (Heisenbug) — Documentation generator by name and purpose.
- Teedoc: **widened: new answer** (Heisenbug) — Documentation website generator by stated purpose.
- Starlight: **widened: new answer** (Heisenbug) — Astro's documentation site framework; docs is its purpose.
- Rspress: **widened: new answer** (Heisenbug) — Documentation site generator, comparable to VitePress.
- Couscous: **widened: new answer** (Heisenbug) — Builds project documentation sites from Markdown files.
- MarkBind: **widened: new answer** (Heisenbug) — Builds software project documentation sites from Markdown.
- Orchid: **widened: new answer** (Heisenbug) — Documentation engine for building project docs sites.

## domain-specific-language: Name a domain-specific language

Subtitle: ~~One-field language; not general-purpose, not a data format~~ → **One-field language; not general-purpose, not a data format; no generic labels** (from the subtitle sheet's draft)

- XACML: **widened: new answer** (Memory leak) — Named access-control policy language; fits DSL like ALFA, EPAL already in.
- FXML: **widened: new answer** (Memory leak) — UI markup language like XAML, QML, Glade XML already in.
- ShaderLab: **widened: new answer** (Memory leak) — Unity shader declaration language; shading languages already in.
- ladder logic: **widened: new answer** (Memory leak) — Opus tie-break: Best-known PLC language; siblings Structured Text and FBD are listed. (Sonnet: alias, then widen)
- Kaitai Struct: **widened: new answer** (Memory leak) — Binary format description language like Binary Format Description language, DFDL.
- SMT-LIB: **widened: new answer** (Memory leak) — Domain-specific solver input language like MiniZinc, PDDL.
- CFEngine: **widened: new answer** (Memory leak) — Configuration language like Puppet, Pan already in.
- SATySFi: **widened: new answer** (Race condition) — Typesetting language like LaTeX, Typst, TeX already in.
- Logica: **widened: new answer** (Race condition) — Datalog-style logic query language like Datalog, Soufflé.
- EdgeQL: **widened: new answer** (Heisenbug) — Query language like Cypher, GraphQL, SQL.
- Sequential Function Chart: **widened: new answer** (Heisenbug) — Opus tie-break: Named IEC 61131-3 PLC notation, like listed Function Block Diagram. (Sonnet: alias, then widen)
- TTCN-3: **alias of TTCN** — Version of Testing and Test Control Notation.
- GNU Awk: **alias of AWK** — gawk is already an alias of AWK.
- DATATRIEVE: **widened: new answer** (Heisenbug) — DEC query and report language like Easytrieve, FOCUS.
- XUpdate: **widened: new answer** (Heisenbug) — XML update language like XQuery, XSLT already in.
- Continuous Function Chart: **widened: new answer** (Heisenbug) — Graphical process-control notation like Function Block Diagram.
- EasyLanguage: **widened: new answer** (Heisenbug) — Trading strategy language; domain-specific like MetaTrader-style notations.
- Digital Asset Modeling Language (DAML): **widened: new answer** (Heisenbug) — Smart contract DSL like Solidity, Vyper already in.
- DatalogZ: **alias of Datalog** — Datalog variant, same notation family.
- Business Intelligence Markup Language: **widened: new answer** (Memory leak) — Markup DSL like other XML-based domain languages.
- page description markup language: **redirect (other)** — Generic category phrase, not a specific language.
- Table Producing Language: **widened: new answer** (Heisenbug) — Report/table DSL like SQR, Easytrieve.
- SassScript: **widened: new answer** (Null pointer exception) — Opus tie-break: Stylesheet DSL sibling of Less and Stylus, both already listed. (Sonnet: alias, then widen)
- ANSYS Parametric Design Language: **widened: new answer** (Heisenbug) — Simulation scripting DSL like Abaqus, NASTRAN.
- Eltron Programming Language: **widened: new answer** (Heisenbug) — Printer language like ZPL, Printer Command Language.
- SPARQL-Generate: **alias of SPARQL** — Extension of SPARQL.
- CRN++: **widened: new answer** (Heisenbug) — Chemical reaction network DSL, domain-specific.
- ZetaSQL: **alias of SQL** — ZetaSQL is GoogleSQL's former name, an SQL dialect.
- Mosel language: **widened: new answer** (Race condition) — Optimization modeling language like AMPL, GAMS.
- Publicodes: **widened: new answer** (Heisenbug) — Declarative domain-specific rules language.
- linear Datalog: **alias of Datalog** — Restricted fragment of Datalog.
- guarded Datalog: **alias of Datalog** — Restricted fragment of Datalog.
- frontier-guarded Datalog: **alias of Datalog** — Restricted fragment of Datalog.
- Yarn Spinner: **widened: new answer** (Heisenbug) — Dialogue scripting language for games, domain-specific.
- IDQL: **widened: new answer** (Heisenbug) — Identity query language, a query DSL.
- Instruction list: **widened: new answer** (Heisenbug) — Opus tie-break: Named IEC 61131-3 PLC language; Structured Text and FBD already listed. (Sonnet: alias, then widen)
- Grap: **widened: new answer** (Heisenbug) — Graph-drawing language like pic, Gnuplot.
- Easytrieve Plus: **alias of Easytrieve** — Version of Easytrieve.
- POV-Ray SDL: **alias dropped: holds another entry's name (SDL)** — POV-Ray's scene description language, same thing.

## fuzzer: Name a fuzzer

- PowerFuzzer: **widened: new answer** (Heisenbug) — A named fuzzer, not a scanner or proxy.
- PROTOS: **widened: new answer** (Heisenbug) — Named protocol fuzzing project; not a scanner or proxy.
- sfuzz: **widened: new answer** (Heisenbug) — Named network protocol fuzzer.
- Netzob: **widened: new answer** (Heisenbug) — Opus tie-break: Self-described protocol modeling and fuzzing tool; not a scanner or proxy. (Sonnet: widen, then subtitle)
- bfbtester: **widened: new answer** (Heisenbug) — Named brute-force binary tester fuzzer.
- easyfuzzer: **widened: new answer** (Heisenbug) — Named fuzzer by tool name.
- FileFuzz: **widened: new answer** (Heisenbug) — Named file format fuzzer.
- ftp-fuzz: **widened: new answer** (Heisenbug) — Named FTP protocol fuzzer.
- Fuddly: **widened: new answer** (Heisenbug) — Named fuzzing framework.
- Fusil: **widened: new answer** (Heisenbug) — Named fuzzing framework.
- fuzzap: **widened: new answer** (Heisenbug) — Named Wi-Fi access point fuzzer.
- fuzzball2: **widened: new answer** (Heisenbug) — Named TCP/IP stack fuzzer.
- Fuzzowski: **widened: new answer** (Heisenbug) — Named network protocol fuzzer.
- fuzztalk: **widened: new answer** (Heisenbug) — Named fuzzer by tool name.
- PyJFuzz: **widened: new answer** (Heisenbug) — Named JSON fuzzer.
- sshfuzz: **widened: new answer** (Heisenbug) — Named SSH protocol fuzzer.
- tlsfuzzer: **widened: new answer** (Heisenbug) — Named TLS test and fuzzing tool.
- VoIPER: **widened: new answer** (Heisenbug) — Named VoIP fuzzing toolkit.
- WebSlayer: **widened: new answer** (Heisenbug) — Named web fuzzer, same as wfuzz/ffuf kind.
- sandsifter: **widened: new answer** (Heisenbug) — Named x86 instruction fuzzer.
- AJPfuzzer: **widened: new answer** (Heisenbug) — Named AJP protocol fuzzer.
- backfuzz: **widened: new answer** (Heisenbug) — Named protocol fuzzer.
- capfuzz: **widened: new answer** (Heisenbug) — Named web API fuzzer; not a scanner or proxy.
- CIRT Fuzzer: **widened: new answer** (Heisenbug) — Named protocol fuzzer.
- Dizzy: **widened: new answer** (Heisenbug) — Named protocol fuzzing framework.
- doona: **widened: new answer** (Heisenbug) — Named network fuzzer, fork of bed.
- JBroFuzz: **widened: new answer** (Heisenbug) — Named web protocol fuzzer.
- malybuzz: **widened: new answer** (Heisenbug) — Named network protocol fuzzer.
- PROTOS SIP: **alias of PROTOS (widened to an answer it already is)** — Test suite of the named PROTOS fuzzing project.
- spiderpig-pdffuzzer: **widened: new answer** (Heisenbug) — Named PDF fuzzer.
- taof: **widened: new answer** (Heisenbug) — Named network protocol fuzzer.
- tftp-fuzz: **widened: new answer** (Heisenbug) — Named TFTP protocol fuzzer.
- uniofuzz: **widened: new answer** (Heisenbug) — Named fuzzer by tool name.
- WSFuzzer: **widened: new answer** (Heisenbug) — Named web services fuzzer.
- peach-fuzz: **alias of Peach** — Another name for the Peach fuzzer.

## linux-tracing-tool: Name a Linux tracing tool

Subtitle: ~~Records execution traces; debuggers and packet sniffers don't count~~ → **Records execution traces, not samples; debuggers, language debuggers, packet sniffers don't count** (from the subtitle sheet's draft)

- heaptrack: **widened: new answer** (Race condition) — Records allocation backtraces as a trace on Linux; not a sampling-only profiler.
- Hotspot: **subtitle** — Opus tie-break: GUI for sampled perf profiles; the profiler line holds. (Sonnet: widen, then subtitle)
- memray: **widened: new answer** (Heisenbug) — Records every allocation as a trace; fair Linux tracing answer.
- Xdebug: **subtitle** — PHP debugger; its tracing is secondary and not Linux-specific.
- ROCProfiler: **widened: new answer** (Heisenbug) — Opus tie-break: Records HIP/HSA API and GPU kernel dispatch traces on Linux; not sampling-only. (Sonnet: widen, then subtitle)
- Bytehound: **widened: new answer** (Race condition) — Linux-only memory tracer recording allocation events.
- Vampir: **widened: new answer** (Heisenbug) — Trace viewer for execution traces, commonly run on Linux.
- Paraver: **widened: new answer** (Heisenbug) — Trace viewer and analyser for execution traces; viewers count.
- Extrae: **widened: new answer** (Heisenbug) — Generates execution trace files on Linux HPC systems.
- Scalasca: **widened: new answer** (Heisenbug) — Analyses execution traces on Linux HPC systems; analysers count.
- Score-P: **widened: new answer** (Heisenbug) — Measurement infrastructure that records execution traces on Linux.
- magic-trace: **widened: new answer** (Memory leak) — Intel PT-based execution tracer for Linux; clearly a tracing tool.
- Palanteer: **widened: new answer** (Race condition) — Records execution traces with instrumentation and viewer; runs on Linux.
- VizTracer: **widened: new answer** (Heisenbug) — Python tracer recording execution traces; fair tracing answer.

## microprocessor: Name a microprocessor

- Apple M1 Max: **alias of Apple M1** — A higher-end version of the M1 chip
- Apple M1 Ultra: **alias of Apple M1** — A version of the M1 design
- Apple M2 Pro: **alias of Apple M2** — A higher-end version of the M2 chip
- Apple M2 Max: **alias of Apple M2** — A higher-end version of the M2 chip
- Apple M3 Pro: **alias of Apple M3** — A higher-end version of the M3 chip
- Apple M3 Max: **alias of Apple M3** — A higher-end version of the M3 chip
- Apple M4: **widened: new answer** (Null pointer exception) — Sibling of accepted M1, M2, M3 and M5
- AWS Graviton: **widened: new answer** (Race condition) — Opus tie-break: Named server CPU family like Opteron or Itanium; none of its generations are listed (Sonnet: widen, then redirect)
- AMD Renoir: **widened: new answer** (Null pointer exception) — Named AMD processor codename, like accepted Carrizo and Cezanne
- Apple M3 Ultra: **alias of Apple M3** — A version of the M3 design
- Apple M1 Pro: **alias of Apple M1** — A higher-end version of the M1 chip
- Apple M2 Ultra: **alias of Apple M2** — A version of the M2 design
- AWS Graviton2: **widened: new answer** (Heisenbug) — Distinct named server CPU generation
- AWS Graviton3: **widened: new answer** (Heisenbug) — Distinct named server CPU generation
- AWS Graviton4: **widened: new answer** (Heisenbug) — Distinct named server CPU generation
- Marvell ThunderX3: **widened: new answer** (Heisenbug) — Named server CPU, a specific chip design
- Nvidia Grace: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- Ampere Altra: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- AmpereOne: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- AWS Graviton5: **widened: new answer** (Heisenbug) — Distinct named server CPU generation
- Kunpeng 916: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- Baikal-T1: **widened: new answer** (Heisenbug) — Named MIPS-based processor chip
- Single-chip Cloud Computer: **widened: new answer** (Heisenbug) — Named Intel research processor, fits research designs
- AMD Carrizo-L: **widened: new answer** (Heisenbug) — Named AMD processor codename, sibling of accepted Carrizo
- AMD Stoney Ridge: **widened: new answer** (Heisenbug) — Named AMD processor codename like Carrizo
- AMD Barceló: **widened: new answer** (Heisenbug) — Named AMD processor codename like Cezanne
- AMD Dalí: **widened: new answer** (Heisenbug) — Named AMD processor codename like Cezanne
- AMD Pollock: **widened: new answer** (Heisenbug) — Named AMD processor codename like Cezanne
- AMD Hondo: **widened: new answer** (Heisenbug) — Named AMD processor codename like Temash
- AMD Beema: **widened: new answer** (Heisenbug) — Named AMD processor codename like Temash
- AMD Mullins: **widened: new answer** (Heisenbug) — Named AMD processor codename like Temash
- AMD Steppe Eagle: **widened: new answer** (Heisenbug) — Named AMD processor codename like Temash
- AMD Crowned Eagle: **widened: new answer** (Heisenbug) — Named AMD processor codename like Temash
- AMD Bald Eagle: **widened: new answer** (Heisenbug) — Named AMD processor codename like Temash
- AMD Merlin Falcon: **widened: new answer** (Heisenbug) — Named AMD processor codename like Carrizo
- AMD Brown Falcon: **widened: new answer** (Heisenbug) — Named AMD processor codename like Carrizo
- AMD Prairie Falcon: **widened: new answer** (Heisenbug) — Named AMD processor codename like Carrizo
- AMD Great Horned Owl: **widened: new answer** (Heisenbug) — Named AMD processor codename like Carrizo
- AMD Banded Kestrel: **widened: new answer** (Heisenbug) — Named AMD processor codename like Carrizo
- AMD Grey Hawk: **widened: new answer** (Heisenbug) — Named AMD processor codename like Carrizo
- AMD Kyoto: **widened: new answer** (Heisenbug) — Named AMD processor codename like Temash
- AMD Toronto: **widened: new answer** (Heisenbug) — Named AMD processor codename like Temash
- AMD Gorgon Point: **widened: new answer** (Heisenbug) — Named AMD processor codename like Strix Point
- Alibaba Yitian 710: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- AMD Opteron A1100: **widened: new answer** (Heisenbug) — Named Arm-based Opteron chip; Opteron already accepted
- OpenSPARC T1: **alias of UltraSPARC T1** — Open-source release of the UltraSPARC T1 design
- StrongARM SA-1110: **alias of StrongARM** — A version of the StrongARM chip
- Intel XScale PXA255: **alias of XScale** — A version of the XScale chip
- Phytium FT-2000: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- AMD Trinity: **widened: new answer** (Heisenbug) — Named AMD processor codename like Carrizo
- AMD Kaveri: **widened: new answer** (Heisenbug) — Named AMD processor codename like Carrizo
- AMD Raven Ridge: **widened: new answer** (Memory leak) — Named AMD processor codename like Cezanne
- Qualcomm Centriq: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- AMD Richland: **widened: new answer** (Heisenbug) — Named AMD processor codename like Carrizo
- AMD Kabini: **widened: new answer** (Heisenbug) — Named AMD processor codename like Temash
- AMD Bristol Ridge: **widened: new answer** (Heisenbug) — Named AMD processor codename like Carrizo
- AMD Picasso: **widened: new answer** (Heisenbug) — Named AMD processor codename like Cezanne
- AMD Lucienne: **widened: new answer** (Heisenbug) — Named AMD processor codename like Cezanne
- AMD Rembrandt: **widened: new answer** (Heisenbug) — Named AMD processor codename like Cezanne
- AMD Phoenix: **widened: new answer** (Heisenbug) — Named AMD processor codename like Raphael
- AMD Dragon Range: **widened: new answer** (Heisenbug) — Named AMD processor codename like Raphael
- APM X-Gene: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- AMD Strix Point: **widened: new answer** (Heisenbug) — Named AMD processor codename like Raphael
- Microsoft Cobalt 100: **widened: new answer** (Heisenbug) — Named Arm server CPU; sibling Cobalt 200 is listed
- Google Axion: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- Marvell ThunderX2: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- Cavium ThunderX: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- Huawei Kunpeng 920: **widened: new answer** (Race condition) — Named Arm server CPU, a specific chip
- OpenPiton: **widened: new answer** (Heisenbug) — Open-source research manycore processor with its own papers
- StrongARM SA-1100: **alias of StrongARM** — A version of the StrongARM chip
- Ampere eMAG: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- Microsoft Azure Cobalt 200: **widened: new answer** (Heisenbug) — Named Arm server CPU, a specific chip
- BlackParrot: **widened: new answer** (Heisenbug) — Open-source core named in its own docs and papers
- Intel Timna: **widened: new answer** (Heisenbug) — Named Intel processor design, like Pineview
- Rabbit 2000: **widened: new answer** (Heisenbug) — Named chip sold as a microprocessor, Z80-derived

## mobile-operating-system: Name a smartphone or mobile operating system

- Windows CE 4.2: **alias of Windows CE** — Version of Windows CE
- Windows Mobile 5: **alias of Windows Mobile** — Version of Windows Mobile
- Windows Mobile 6: **alias of Windows Mobile** — Version of Windows Mobile
- Windows Pocket PC 2000: **alias of Windows CE** — Pocket PC 2000 is a Windows CE release
- Windows Pocket PC 2002: **alias of Windows CE** — Pocket PC 2002 is a Windows CE release
- Windows RT 8.1: **alias of Windows RT** — Version of Windows RT
- Windows CE 1.0: **alias of Windows CE** — Version of Windows CE
- Windows CE 2.0: **alias of Windows CE** — Version of Windows CE
- Windows CE 3.0: **alias of Windows CE** — Version of Windows CE
- Windows Phone 7.8: **alias of Windows Phone** — Version of Windows Phone 7
- Windows CE 2.1: **alias of Windows CE** — Version of Windows CE
- Windows CE 2.11: **alias of Windows CE** — Version of Windows CE
- Windows CE 2.12: **alias of Windows CE** — Version of Windows CE

## software-failure: Name a software failure

Subtitle: ~~A named incident or disaster, not outages or general bug types~~ → **Named bug incident: not attacks, nicknames, operator error, bug types, non-bug outages** (from the subtitle sheet's draft)

- Fail Whale: **redirect (other)** — Opus tie-break: Error-page mascot spanning many Twitter outages, not one failure. (Sonnet: redirect, then subtitle)
- AT&T long-distance crash: **alias of AT&T long-distance network crash of 1990** — Same 1990 incident under a shortened name.
- 2012 Azure leap day outage: **widened: new answer** (Heisenbug) — Documented leap-day bug with a known story, like CrowdStrike.
- GitLab database deletion: **subtitle** — Famous story, but human operator error, not software failure.
- Southwest meltdown 2022: **widened: new answer** (Null pointer exception) — Opus tie-break: Famous crew-scheduling software failure, same standing as CrowdStrike. (Sonnet: widen, then subtitle)
- TSB outage 2018: **widened: new answer** (Null pointer exception) — Opus tie-break: Famous failed migration with a well-documented story, like CrowdStrike. (Sonnet: widen, then subtitle)
- McAfee update outage 2010: **widened: new answer** (Null pointer exception) — Defective-update failure with a famous story, like CrowdStrike.
- Leap second outage 2012: **widened: new answer** (Null pointer exception) — Specific documented software bug that crashed many systems.
- 2012 RBS Group outage: **widened: new answer** (Heisenbug) — Opus tie-break: Documented batch-upgrade failure; bank already admits CrowdStrike and AT&T 1990. (Sonnet: widen, then subtitle)
- AS 7007 incident: **widened: new answer** (Heisenbug) — Named 1997 BGP routing failure with a documented story.
- ARPANET routing collapse: **widened: new answer** (Heisenbug) — Named, documented 1980 software failure in a historic network.

## storage-engine: Name a storage engine

- Krati: **widened: new answer** (Heisenbug) — Persistent embedded key-value store library, not a server.
- Shore: **widened: new answer** (Heisenbug) — A storage manager library, which is an engine.
- Sparkey: **widened: new answer** (Race condition) — Embedded key-value storage library from Spotify.
- UnQLite: **widened: new answer** (Race condition) — Embedded key-value and document store library.
- libmdbx: **widened: new answer** (Heisenbug) — Embedded B-tree engine library derived from LMDB.
- redb: **widened: new answer** (Heisenbug) — Embedded Rust B-tree key-value storage engine.
- Chronicle Map: **widened: new answer** (Memory leak) — Embedded off-heap key-value store library.
- Metakit: **widened: new answer** (Heisenbug) — Embedded database library, a storage engine.
- BabuDB: **widened: new answer** (Heisenbug) — Embedded LSM key-value store library.
- BuntDB: **widened: new answer** (Heisenbug) — Embedded in-memory key-value store library.
- DBreeze: **widened: new answer** (Heisenbug) — Embedded .NET storage engine library.
- EmbedDB: **widened: new answer** (Heisenbug) — Embedded time-series storage engine for microcontrollers.
- IonDB: **widened: new answer** (Heisenbug) — Embedded key-value storage engine for microcontrollers.
- LeanStore: **widened: new answer** (Heisenbug) — Research storage engine, named by its own name.
- MDBM: **widened: new answer** (Heisenbug) — Embedded hash-based key-value store library from Yahoo.
- NutsDB: **widened: new answer** (Heisenbug) — Embedded Go key-value storage library.
- SlateDB: **widened: new answer** (Heisenbug) — Embedded LSM storage engine on object storage.
- SplinterDB: **widened: new answer** (Heisenbug) — Embedded key-value storage engine library.
- TidesDB: **widened: new answer** (Heisenbug) — Embedded LSM storage engine library.
- Tonbo: **widened: new answer** (Heisenbug) — Embedded LSM storage engine in Rust.
- upscaledb: **alias of hamsterdb** — upscaledb is hamsterdb's later name, same product.
- Vedis: **widened: new answer** (Heisenbug) — Embedded key-value store library, sibling of UnQLite.
- nessDB: **widened: new answer** (Heisenbug) — Embedded LSM key-value storage engine.
- FlashDB: **widened: new answer** (Heisenbug) — Embedded key-value and time-series database library.
- HanoiDB: **widened: new answer** (Heisenbug) — Erlang LSM-style storage engine library.
- Pogreb: **widened: new answer** (Heisenbug) — Embedded Go key-value store library.

## system-on-chip: Name a system on a chip

Subtitle: ~~The chip itself, not a board or device like Raspberry Pi~~ → **The chip itself, not a board or device (Raspberry Pi), family (XScale), or 8051** (from the subtitle sheet's draft)

- 8051: **redirect (other)** — An ISA/core made by many vendors, mapping to no single chip.
- MSP430: **widened: new answer** (Memory leak) — Opus tie-break: MCU family like the accepted MSP432 and Tiva families. (Sonnet: widen, then redirect)
- AVR: **widened: new answer** (Null pointer exception) — Opus tie-break: MCU family; ATmega328P is already an answer. (Sonnet: widen, then redirect)
- ColdFire: **widened: new answer** (Memory leak) — Opus tie-break: Integrated embedded MCU family, like the accepted PowerQUICC. (Sonnet: widen, then redirect)
- PIC: **widened: new answer** (Null pointer exception) — Opus tie-break: Iconic MCU family; PIC32 is already an answer. (Sonnet: widen, then redirect)
- H8: **widened: new answer** (Heisenbug) — Opus tie-break: MCU family with on-chip memory and peripherals. (Sonnet: widen, then redirect)
- Renesas RL78: **widened: new answer** (Heisenbug) — Opus tie-break: MCU family like the accepted RA4 and STM32 families. (Sonnet: widen, then redirect)
- Renesas RX: **widened: new answer** (Race condition) — Opus tie-break: MCU family like the accepted RA4 and STM32 families. (Sonnet: widen, then redirect)
- M16C: **widened: new answer** (Heisenbug) — Opus tie-break: MCU family with integrated memory and peripherals. (Sonnet: widen, then redirect)
- Z8: **widened: new answer** (Heisenbug) — Opus tie-break: Historical single-chip microcontroller family, per the historical ruling. (Sonnet: widen, then redirect)
- R8C: **widened: new answer** (Heisenbug) — Opus tie-break: MCU family with integrated memory and peripherals. (Sonnet: widen, then redirect)
- RH850: **widened: new answer** (Heisenbug) — Opus tie-break: Automotive MCU family; Renesas RA families are already accepted. (Sonnet: widen, then redirect)
- eZ8: **widened: new answer** (Heisenbug) — Opus tie-break: MCU family with on-chip flash and peripherals. (Sonnet: widen, then redirect)
- eZ80: **widened: new answer** (Heisenbug) — Opus tie-break: MCU family with integrated memory and peripherals. (Sonnet: widen, then redirect)
- Infineon C166: **widened: new answer** (Heisenbug) — Opus tie-break: MCU family with integrated peripherals. (Sonnet: widen, then redirect)
- C166: **alias of Infineon C166 (widened to an answer it already is)** — Opus tie-break: MCU family with integrated peripherals; same as Infineon C166. (Sonnet: widen, then redirect)
- NEC V850: **widened: new answer** (Heisenbug) — Opus tie-break: MCU family with integrated memory and peripherals. (Sonnet: widen, then redirect)
- MCS-48: **widened: new answer** (Heisenbug) — Opus tie-break: Historical single-chip computer family, in under the historical ruling. (Sonnet: widen, then redirect)
- Intel MCS-48: **widen dropped: already a name of Intel MCS-48; as its alias: already a key of the entry** — Opus tie-break: Historical single-chip computer family, in under the historical ruling. (Sonnet: widen, then redirect)
- Motorola 6805: **widened: new answer** (Heisenbug) — Opus tie-break: Historical single-chip computer family, in under the historical ruling. (Sonnet: widen, then redirect)
- Freescale HC11: **widened: new answer** (Heisenbug) — Opus tie-break: MCU family with on-chip memory and I/O. (Sonnet: widen, then redirect)
- Intel MCS-96: **widened: new answer** (Heisenbug) — Opus tie-break: Single-chip MCU family, like the accepted STM32 and LPC families. (Sonnet: widen, then redirect)
- StrongARM: **redirect (family)** — Opus tie-break: Core family; its SA-1100 and SA-1110 SoCs are separate answers. (Sonnet: widen, then redirect)
- NEORV32: **widened: new answer** (Heisenbug) — Open-source RISC-V SoC project with integrated peripherals.
- Ricoh 2A03: **widened: new answer** (Race condition) — Whole-system chip with CPU and APU; historical sense counts.
- Elkhart Lake: **widened: new answer** (Heisenbug) — Atom SoC for embedded, like other accepted Atom SoCs.
- Panther Lake: **widened: new answer** (Heisenbug) — Client SoC like Lunar Lake and Meteor Lake.
- XScale: **redirect (family)** — Opus tie-break: Core family; its PXA255 and PXA270 SoCs are separate answers. (Sonnet: widen, then redirect)
- NEC V25: **widened: new answer** (Heisenbug) — Microcontroller-style CPU with integrated peripherals; historical SoC.
- Ricoh 5A22: **widened: new answer** (Heisenbug) — SNES CPU with integrated DMA and I/O; historical sense counts.
- Apollo Lake: **widened: new answer** (Heisenbug) — Atom SoC, same kind as other accepted Atom SoCs.
- Tunnel Creek: **widened: new answer** (Heisenbug) — Atom E600 embedded SoC, an integrated system.
- Wildcat Lake: **widened: new answer** (Heisenbug) — Client SoC like Lunar Lake and Meteor Lake.
- Cloverview: **widened: new answer** (Heisenbug) — Atom Z2760 SoC, an integrated system.
- Avoton: **widened: new answer** (Heisenbug) — Atom C2000 server SoC, an integrated system.
- Cherry Trail: **widened: new answer** (Heisenbug) — Atom SoC, same kind as other accepted Atom SoCs.
- Penwell: **alias of Intel Atom Z2460** — Opus tie-break: Penwell is the SoC die of Medfield, already an alias. (Sonnet: alias, then widen)
- Twin Lake-N: **widened: new answer** (Heisenbug) — Opus tie-break: Distinct 2025 refresh line; the bank lists refreshes separately, like Snapdragon 860. (Sonnet: widen, then alias)
- LR35902: **widened: new answer** (Heisenbug) — Game Boy SoC with CPU, sound and I/O on one die.

## x86-cpu-feature-flag: Name an x86 CPU feature flag

- CLFLUSH: **widened: new answer** (Race condition) — Its own CPUID feature bit and cpuinfo flag, so the name is the feature's.
- VMFUNC: **widened: new answer** (Heisenbug) — A listed VMX capability flag in cpuinfo, named by its mnemonic.
- HRESET: **widened: new answer** (Heisenbug) — Own CPUID feature bit and cpuinfo flag; the mnemonic is the feature name.
- INVPCID: **widened: new answer** (Heisenbug) — Own CPUID bit and cpuinfo flag, related to pcid but distinct.
- MOVBE: **widened: new answer** (Heisenbug) — Own CPUID bit and cpuinfo flag; the name is the feature's.
- PCONFIG: **widened: new answer** (Heisenbug) — Own CPUID feature bit, tied to TME; the mnemonic is the feature name.
- PREFETCHW: **widened: new answer** (Heisenbug) — Own CPUID feature bit, shown as 3dnowprefetch in Linux.
- PTWRITE: **widened: new answer** (Heisenbug) — Own CPUID bit under Processor Trace; the mnemonic is the feature name.
- RDTSCP: **widened: new answer** (Heisenbug) — Own CPUID bit and cpuinfo flag, distinct from TSC.
- WBNOINVD: **widened: new answer** (Heisenbug) — Own CPUID bit and cpuinfo flag; the mnemonic is the feature name.
- XSAVEC: **widened: new answer** (Heisenbug) — Own CPUID bit and cpuinfo flag, separate from XSAVE and XSAVEOPT.
- PREFETCHWT1: **widened: new answer** (Heisenbug) — Own CPUID feature bit; the mnemonic is the feature name.
- PCOMMIT: **widened: new answer** (Heisenbug) — Formerly a CPUID feature bit and flag, even though deprecated.

★ named by both reader families unprompted, or missed by a real player.
