# Scope: Name a fuzzer
id: fuzzer · by: claude (draft: the owner may veto any line)
subtitle: Not web proxies or scanners like Burp Suite or OWASP ZAP; not ClusterFuzz or OSS-Fuzz

A program that feeds another program or interface a stream of generated, mutated or structured inputs to find crashes, hangs, memory errors and wrong behaviour. Fuzzers exist for every platform and era: coverage-guided fuzzers that learn from the code they exercise, mutation and grammar generators, protocol and network fuzzers, kernel fuzzers, and web and language-runtime fuzzers. A player may name a fuzzer by its tool name or its project name. The technique of fuzzing is not a fuzzer, and neither is a harness someone writes for a particular target.

## Sub-kinds
- coverage-guided: AFL, AFL++, libFuzzer, honggfuzz, cargo-fuzz (a front end to libFuzzer), Go's native fuzzing
- mutation-based: Radamsa, zzuf, Peach's file mutators
- grammar and generation: Csmith (random C programs for compiler testing), Grammarinator, Hypothesis-style structured generators only when the project calls them a fuzzer
- protocol and network: boofuzz, Sulley, Peach, Defensics
- kernel and system call: syzkaller, trinity, kAFL
- web and HTTP: wfuzz, ffuf
- language runtime: Jazzer (JVM), JQF, go-fuzz
- embedded and firmware: Fuzzware, ProFuzzBench-style emulation fuzzers

## In
- Named fuzzers as tools, frameworks or research systems, current or historical, on any platform.
- Named fuzzing designs that have their own name (AFL's "afl-fuzz" as a design, Csmith's random program generator).
- A fuzzer by its project name when that is how people say it (syzkaller, Radamsa).
- PowerFuzzer (align 2026-12-14: A named fuzzer, not a scanner or proxy.)
- PROTOS (align 2026-12-14: Named protocol fuzzing project; not a scanner or proxy.)
- sfuzz (align 2026-12-14: Named network protocol fuzzer.)
- Netzob (align 2026-12-14: Self-described protocol modeling and fuzzing tool; not a scanner or proxy.)
- bfbtester (align 2026-12-14: Named brute-force binary tester fuzzer.)
- easyfuzzer (align 2026-12-14: Named fuzzer by tool name.)
- FileFuzz (align 2026-12-14: Named file format fuzzer.)
- ftp-fuzz (align 2026-12-14: Named FTP protocol fuzzer.)
- Fuddly (align 2026-12-14: Named fuzzing framework.)
- Fusil (align 2026-12-14: Named fuzzing framework.)
- fuzzap (align 2026-12-14: Named Wi-Fi access point fuzzer.)
- fuzzball2 (align 2026-12-14: Named TCP/IP stack fuzzer.)
- Fuzzowski (align 2026-12-14: Named network protocol fuzzer.)
- fuzztalk (align 2026-12-14: Named fuzzer by tool name.)
- PyJFuzz (align 2026-12-14: Named JSON fuzzer.)
- sshfuzz (align 2026-12-14: Named SSH protocol fuzzer.)
- tlsfuzzer (align 2026-12-14: Named TLS test and fuzzing tool.)
- VoIPER (align 2026-12-14: Named VoIP fuzzing toolkit.)
- WebSlayer (align 2026-12-14: Named web fuzzer, same as wfuzz/ffuf kind.)
- sandsifter (align 2026-12-14: Named x86 instruction fuzzer.)
- AJPfuzzer (align 2026-12-14: Named AJP protocol fuzzer.)
- backfuzz (align 2026-12-14: Named protocol fuzzer.)
- capfuzz (align 2026-12-14: Named web API fuzzer; not a scanner or proxy.)
- CIRT Fuzzer (align 2026-12-14: Named protocol fuzzer.)
- Dizzy (align 2026-12-14: Named protocol fuzzing framework.)
- doona (align 2026-12-14: Named network fuzzer, fork of bed.)
- JBroFuzz (align 2026-12-14: Named web protocol fuzzer.)
- malybuzz (align 2026-12-14: Named network protocol fuzzer.)
- spiderpig-pdffuzzer (align 2026-12-14: Named PDF fuzzer.)
- taof (align 2026-12-14: Named network protocol fuzzer.)
- tftp-fuzz (align 2026-12-14: Named TFTP protocol fuzzer.)
- uniofuzz (align 2026-12-14: Named fuzzer by tool name.)
- WSFuzzer (align 2026-12-14: Named web services fuzzer.)

## Out
- The technique itself: "fuzzing" and "fuzz testing" name the activity, not a fuzzer.
- Harnesses and targets: `LLVMFuzzerTestOneInput`, `fuzz_parse_header`, corpora, dictionaries and command-line flags such as `-max_len`.
- Property-based testing frameworks (QuickCheck, Hypothesis, proptest): they generate inputs to check properties, not to find crashes, and their own docs do not call them fuzzers.
- Fuzzing services and infrastructure (OSS-Fuzz, ClusterFuzz): these run fuzzers, they are not one.
- Symbolic and concolic execution engines (KLEE, angr, SAGE): they solve for inputs rather than fuzz.
- Sanitizers and crash detectors (AddressSanitizer, UBSan, Valgrind).
- General-purpose vulnerability scanners and web proxies (Nessus, nikto, Burp Suite) that merely include a fuzzing feature are not fuzzers; a tool counts only if generating malformed or mutated inputs to find bugs is its core purpose (e.g. WebSlayer, JBroFuzz, WSFuzzer).

## Examples
- off-by-one: AFL, libFuzzer, honggfuzz
- npe: Radamsa, Peach, zzuf
- leak: boofuzz, Sulley, wfuzz
- race: syzkaller, trinity, Csmith
- heisenbug: Grammarinator, Jazzer, go-fuzz

## Rulings
- 2026-12-14 · ClusterFuzz is a other, not one answer: out until the redirect exists · by: align · owner may veto
- 2026-12-14 · OSS-Fuzz is a other, not one answer: out until the redirect exists · by: align · owner may veto
- 2026-12-14 · PowerFuzzer is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · PROTOS is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · sfuzz is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Netzob is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · bfbtester is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · easyfuzzer is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · FileFuzz is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · ftp-fuzz is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Fuddly is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Fusil is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · fuzzap is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · fuzzball2 is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Fuzzowski is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · fuzztalk is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · PyJFuzz is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · sshfuzz is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · tlsfuzzer is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · VoIPER is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · WebSlayer is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · sandsifter is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · AJPfuzzer is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · backfuzz is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · capfuzz is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · CIRT Fuzzer is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Dizzy is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · doona is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · JBroFuzz is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · malybuzz is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · spiderpig-pdffuzzer is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · taof is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · tftp-fuzz is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · uniofuzz is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · WSFuzzer is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · the Out line on penetration-testing-tool tests the property, not the label (GitHub #9; was: "Vulnerability scanners and web proxies (Nessus, nikto, Burp Suite), even where they include a fuzzing feature.") · by: align (Sonnet, from the hybrids' rulings) · owner may veto

## Levels
- ClusterFuzz: other → redirect (not built yet; no guess spent)
- OSS-Fuzz: other → redirect (not built yet; no guess spent)
