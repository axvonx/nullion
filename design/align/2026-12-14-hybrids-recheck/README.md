# Align, Phase 0 (2026-12-14-hybrids-recheck): does each definition match what the player sees?

Read-only (`scripts/bank/align.py`, `docs/category-card.md`). Per category: the probes the matcher rejects, classed by two J_text calls (prompt + subtitle) and two J_card calls (the scope spec). **gap**: the definition says in, the bank lacks it. **misaligned**: the player's text says in, the definition says out. **excluded**: both out (cost 2+ = both reader families named it unprompted, or a player missed it). **split**: a judge flipped or the views half-disagree.

Totals over 12 categories: 1 gap, 3 form, 11 misaligned, 153 excluded, 36 split, 5 junk.

| Category | Subtitle | Probes | Misaligned | Gap | Split | Excluded (cost 2+) |
|---|---|---|---|---|---|---|
| software-failure | yes | 97 | 6 | 1 | 13 | 28 (0) |
| mobile-operating-system | yes | 34 | 4 | 0 | 1 | 3 (0) |
| x86-cpu-feature-flag | yes | 45 | 1 | 0 | 0 | 3 (0) |
| fuzzer | yes | 33 | 0 | 0 | 8 | 4 (3) |
| network-protocol | yes | 41 | 0 | 0 | 5 | 6 (0) |
| domain-specific-language | yes | 56 | 0 | 0 | 4 | 13 (2) |
| system-on-chip | yes | 42 | 0 | 0 | 2 | 10 (0) |
| cms | yes | 30 | 0 | 0 | 1 | 2 (2) |
| documentation-generator | yes | 32 | 0 | 0 | 1 | 6 (2) |
| storage-engine | yes | 43 | 0 | 0 | 1 | 22 (3) |
| linux-tracing-tool | yes | 34 | 0 | 0 | 0 | 7 (3) |
| microprocessor | yes | 78 | 0 | 0 | 0 | 49 (4) |

## Per category

### software-failure: Name a software failure · *Named software-flaw incident; outages only if a bug caused it. Not bug types or nicknames*
- **misaligned**: Blaster worm («Security attacks and breaches as such»); Equifax breach («Security attacks and breaches as such»); Ethereum DAO hack («Security attacks and breaches as such»); Sasser («Security attacks and breaches as such»); WannaCry («Security attacks and breaches as such»); deadlock («Bug types in general»)
- **gap**: Ariane («a specific failure that people refer to by name»)
- form of an existing line (alias pass): CrowdStrike outage → 2024 CrowdStrike incident; Knight Capital glitch → Knight Capital 2012 trading loss

### mobile-operating-system: Name a smartphone or mobile operating system · *Phone, PDA or tablet systems, not skins, watches or desktops*
- **misaligned**: ColorOS («Launchers and custom skins»); EMUI («Launchers and custom skins: One UI, MIUI, EMUI»); MIUI («Launchers and custom skins: One UI, MIUI, EMUI»); OxygenOS («Launchers and custom skins»)

### x86-cpu-feature-flag: Name an x86 CPU feature flag · *Flags from CPUID or /proc/cpuinfo, not instructions or CPU models*
- **misaligned**: lm («Architecture and mode names: x86-64, AMD64, long mode»)

### fuzzer: Name a fuzzer · *Not web proxies or scanners like Burp Suite or OWASP ZAP; not ClusterFuzz or OSS-Fuzz*
- excluded, cost 2+: Burp Intruder, ClusterFuzz, OSS-Fuzz

### network-protocol: Name a network protocol · *Not file formats or ports; any era, wired or wireless*

### domain-specific-language: Name a domain-specific language · *One-field language; not general-purpose, not a data format; no generic labels*
- excluded, cost 2+: MATLAB, YAML

### system-on-chip: Name a system on a chip · *The chip itself, not a board or device (Raspberry Pi), family (XScale), or 8051*
- form of an existing line (alias pass): Tensor G3 → Google Tensor G3

### cms: Name a CMS or website builder · *Site and content platforms, not static site generators (Jekyll, Hugo) or wikis*
- excluded, cost 2+: Hugo, Jekyll

### documentation-generator: Name a documentation generator · *Tools that build docs, not hosting sites or wikis*
- excluded, cost 2+: Hugo, Read the Docs

### storage-engine: Name a storage engine · *Engine under a database, not the server, a file system or a B-tree*
- excluded, cost 2+: Cassandra, MongoDB, ext4

### linux-tracing-tool: Name a Linux tracing tool · *Records execution traces, not samples; debuggers, language debuggers, packet sniffers don't count*
- excluded, cost 2+: atop, gdb, htop

### microprocessor: Name a microprocessor · *A specific CPU chip, not a brand (Pentium, Athlon), architecture, or microcontroller*
- excluded, cost 2+: Pentium, PowerPC, RISC-V, x86

## Changes since 2026-12-08-full

Probes whose class moved, on the same probes (`--probes-from`).
98 probes moved.


- **software-failure**: AT&T 1990: gap → accepted; AWS S3 outage: excluded → split; Apollo 11 1202 alarm: form → accepted; Ariane: split → gap; Ariane 5 explosion: form → accepted; Blaster worm: split → misaligned; CrowdStrike: misaligned → accepted; CrowdStrike outage: misaligned → form; DAO hack: split → accepted; Denver airport baggage system: form → accepted; Denver baggage: form → accepted; Equifax breach: split → misaligned; Ethereum DAO hack: split → misaligned; Excel 65536 rows: split → excluded; Facebook outage 2021: excluded → split; Gangnam Style Excel bug: split → excluded; Intel FDIV: form → accepted; Java Y2038: excluded → split; Log4j: gap → accepted; NASA Mars Polar Lander: form → accepted; No Man's Sky launch: excluded → split; Northeast blackout: form → accepted; Patriot missile: form → accepted; Patriot missile failure: form → accepted; Pentium FDIV: form → accepted; Post Office Horizon: form → accepted; Sasser: split → misaligned; Spectre bug: form → accepted; Therac: form → accepted; WannaCry: split → misaligned; Windows update bricked PCs: excluded → split; Y2038: gap → accepted; Y2K38: gap → accepted; Zune leap year: form → accepted; deadlock: excluded → misaligned; left-pad: form → accepted; the 2038 problem: form → accepted
- **mobile-operating-system**: Android 14: form → accepted; ColorOS: excluded → misaligned; EMUI: excluded → misaligned; MIUI: excluded → misaligned; Nokia S40: form → accepted; OxygenOS: excluded → misaligned; Pixel OS: excluded → split
- **x86-cpu-feature-flag**: CLMUL: form → accepted; HT: gap → accepted; NX: gap → accepted; lm: split → misaligned; pclmul: split → accepted
- **fuzzer**: ClusterFuzz: misaligned → excluded; Echidna: gap → accepted; OSS-Fuzz: misaligned → excluded
- **network-protocol**: EIA RS-232: excluded → split; RFC 3588: split → excluded; SFTP: gap → accepted
- **domain-specific-language**: Dockerfile: misaligned → accepted; MATLAB: split → excluded; Makefile: gap → accepted; Prolog: split → excluded; R: split → excluded; SQL query language: form → accepted; Thrift: excluded → split
- **system-on-chip**: 7c: split → excluded; A14 Bionic: form → accepted; ARM SoC: excluded → split
- **cms**: GoDaddy Website Builder: gap → accepted
- **documentation-generator**: AsciiDoc: split → excluded; Doxygen (C++): form → accepted; Hugo: split → excluded; Jekyll: split → excluded; Stoplight: split → accepted
- **storage-engine**: H2: excluded → split; Redis: excluded → accepted
- **linux-tracing-tool**: perf top: split → excluded
- **microprocessor**: AMD Athlon: split → excluded; AMD Athlon 64: gap → accepted; ARM Cortex-A72: gap → accepted; ATmega328: misaligned → excluded; Apple M1: split → accepted; Apple M2: split → accepted; Athlon: split → excluded; Duron: split → excluded; Intel 8051: misaligned → excluded; Intel Atom: split → excluded; Intel Core i5-11600K: misaligned → accepted; Intel Core i5-13600K: misaligned → accepted; Intel Core i5-7600K: misaligned → accepted; Intel Core i7-11700K: misaligned → accepted; Intel Core i7-12700K: misaligned → accepted; Intel Core i7-13700K: misaligned → accepted; Intel Core i7-7700K: misaligned → accepted; Intel Core i9-11900K: misaligned → accepted; Intel Core i9-13900K: misaligned → accepted; Intel Pentium Dual-Core: split → excluded; M1: split → accepted; MCS-51: misaligned → excluded; Pentium: split → excluded; Raspberry Pi RP2040: misaligned → excluded
## After this report

- **software-failure** was rechecked after its subtitle was regenerated ("Named bug incident: not attacks, nicknames, operator error, bug types, non-bug outages"): **0 misaligned** (master's cards and subtitle on the same probes: 1). Its json here is that recheck; the table above shows the run before it (6: WannaCry-style attacks read as software-flaw incidents).
- **mobile-operating-system**: the skins (MIUI, EMUI, ColorOS, OxygenOS) are misaligned here and in a second run (3 of 4), but excluded on master's cards (0). Their subtitle ("not skins") and the card's skins line did not change; only the batch of rejected guesses J_text sees did. Left for the owner.
- **x86-cpu-feature-flag**: lm is misaligned on master's cards too.
