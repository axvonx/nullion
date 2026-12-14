# Out lines rewritten to test the property (GitHub #9)

`scripts/bank/align-hybrids.py rewrite` (2026-12-14; owner, 2026-12-14: "(1) yes"). Each line excluded a sibling category by its label; Sonnet rewrote it from the rulings on its hybrids (`design/align/misaligned-2026-12-14-hybrids.json`). **Veto any**: the old line comes back.

## microprocessor excludes system-on-chip: 75 in, 0 out

- was: Microcontrollers, single-board computers and SoC marketing names: PIC16F84, ATmega328, Raspberry Pi. Counted only if the source itself calls the part a microprocessor.
- now: **Microcontrollers and single-board computers: PIC16F84, ATmega328, Raspberry Pi. A part is out if it is a microcontroller (on-chip flash/RAM, fixed embedded control role) or a finished board or kit, not a CPU chip; general-purpose CPUs and SoCs with a full application-class CPU (Apple M1 Max, AWS Graviton) count.**

## domain-specific-language excludes programming-language: 37 in, 2 out

- was: General-purpose languages: Python, C, Java, Rust, Go, even when used for one domain (R for statistics, MATLAB for signal processing).
- now: **General-purpose languages: Python, C, Java, Rust, Go, even when used for one domain (R for statistics, MATLAB for signal processing). Not a fit: languages built to write arbitrary programs in any domain, or generic category phrases rather than a specific language. A language limited to one narrow domain (queries, config, PLC logic, schemas) does fit, e.g. ladder logic, SPARQL-Generate, GNU Awk.**

## fuzzer excludes penetration-testing-tool: 35 in, 0 out

- was: Vulnerability scanners and web proxies (Nessus, nikto, Burp Suite), even where they include a fuzzing feature.
- now: **General-purpose vulnerability scanners and web proxies (Nessus, nikto, Burp Suite) that merely include a fuzzing feature are not fuzzers; a tool counts only if generating malformed or mutated inputs to find bugs is its core purpose (e.g. WebSlayer, JBroFuzz, WSFuzzer).**

## storage-engine excludes database: 26 in, 0 out

- was: Whole database servers and products: PostgreSQL, MySQL, Oracle, Cassandra, MongoDB. The engine under them counts; the server does not.
- now: **Standalone database servers and products you run and query as a whole: PostgreSQL, MySQL, Oracle, Cassandra, MongoDB. The engine under them counts; the server does not. Embeddable key-value or storage libraries that are themselves engines (libmdbx, redb, Sparkey, SlateDB) count even if called databases.**

## system-on-chip excludes instruction-set-architecture: 20 in, 2 out

- was: Bare CPU cores and ISAs with no system around them (Cortex-A78, Zen 4 core, RISC-V, ARMv8): name the SoC that contains them.
- now: **Bare CPU cores and ISAs with no system around them, or made by many vendors with no single chip (Cortex-A78, Zen 4 core, RISC-V, ARMv8, 8051): name the SoC that contains them. A single-chip family with its own on-chip memory and peripherals (MSP430, AVR, PIC) does count.**

## system-on-chip excludes microprocessor: 15 in, 2 out

- was: Standalone CPUs, GPUs or memory (Intel Core i9-13900K desktop CPU without integrated system, NVIDIA RTX 4090, DRAM chips).
- now: **Standalone CPUs, GPUs or memory with no other system blocks on the die (Intel Core i9-13900K desktop CPU without integrated system, NVIDIA RTX 4090, DRAM chips), and core families rather than one specific chip (StrongARM, XScale). A CPU with integrated I/O, audio or controllers, like Ricoh 2A03 or Apollo Lake, does count.**

## linux-tracing-tool excludes profiler: 12 in, 2 out

- was: Pure profilers that sample or count without recording a trace: OProfile in sampling mode, bcc `profile`.
- now: **Tools that only sample or count and never record a trace of events over time (a pure profiler or a viewer of sampled profiles): OProfile in sampling mode, bcc `profile`, Hotspot; tools that record event traces (heaptrack, memray) are in; language-level debuggers whose tracing is secondary (Xdebug) are out too.**

## mobile-operating-system excludes windows-version: 13 in, 0 out

- was: Desktop and laptop OSes: Windows, macOS, ChromeOS, Linux distributions.
- now: **Desktop and laptop OSes: Windows, macOS, ChromeOS, Linux distributions. Excluded only if it is a general-purpose desktop/laptop OS; Windows builds made for handhelds, phones, or tablets (Windows CE, Pocket PC, Windows Mobile, Windows Phone, Windows RT) are mobile OSes and count here.**

## x86-cpu-feature-flag excludes x86-instruction: 13 in, 0 out

- was: Individual instruction mnemonics that are not a feature's name: PCMPESTRI, VGATHERDD, RDTSC, CPUID.
- now: **Individual instruction mnemonics that are not a feature's name and have no CPUID feature bit of their own: PCMPESTRI, VGATHERDD, RDTSC, CPUID (but instructions that are enumerated by their own flag, like CLFLUSH, MOVBE, INVPCID, RDTSCP, PREFETCHW, do count).**

## documentation-generator excludes static-site-generator: 12 in, 0 out

- was: Generic static site generators: Hugo, Jekyll, Eleventy are out unless a documentation generator is their named purpose (MkDocs and VitePress stay in).
- now: **Generic static site generators: Hugo, Jekyll, Eleventy are out when they are general-purpose site builders with no documentation focus; a tool built to produce documentation sites or books from docs content stays in (MkDocs, VitePress, VuePress, Starlight, Jupyter Book).**

## cms excludes static-site-generator: 4 in, 3 out

- was: Static site generators (Jekyll, Hugo, Eleventy) and documentation generators: the live static-site-generator category has them (split by Claude 2026-12-02, so the two days do not share answers; the owner may veto).
- now: **Static site generators (Jekyll, Hugo, Eleventy) and documentation generators: the live static-site-generator category has them (split by Claude 2026-12-02, so the two days do not share answers; the owner may veto). Exception: ones with their own admin or visual editor for non-developers (Lektor, Publii, Primo, HubPress); file-only or blog-only generators stay out.**

## software-failure excludes it-outage: 9 in, 2 out

- was: Service outages and IT outages with no separate named failure, such as the CrowdStrike 2024 update outage or cloud provider outages.
- now: **Service outages and IT outages with no single identified software defect behind them, such as cloud provider outages, plus operator error or a mascot spanning many outages; a one-off outage traced to a specific software fault (AT&T long-distance crash, Azure leap day outage) stays here.**

software-failure: the CrowdStrike example was dropped by hand after the rewrite (round 2 ruled the 2024 CrowdStrike incident in).
linux-tracing-tool: the Xdebug clause was turned by hand (the rewrite let it in; both rulings kept it out).
