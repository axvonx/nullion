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

## Out
- The technique itself: "fuzzing" and "fuzz testing" name the activity, not a fuzzer.
- Harnesses and targets: `LLVMFuzzerTestOneInput`, `fuzz_parse_header`, corpora, dictionaries and command-line flags such as `-max_len`.
- Property-based testing frameworks (QuickCheck, Hypothesis, proptest): they generate inputs to check properties, not to find crashes, and their own docs do not call them fuzzers.
- Fuzzing services and infrastructure (OSS-Fuzz, ClusterFuzz): these run fuzzers, they are not one.
- Symbolic and concolic execution engines (KLEE, angr, SAGE): they solve for inputs rather than fuzz.
- Sanitizers and crash detectors (AddressSanitizer, UBSan, Valgrind).
- Vulnerability scanners and web proxies (Nessus, nikto, Burp Suite), even where they include a fuzzing feature.

## Examples
- off-by-one: AFL, libFuzzer, honggfuzz
- npe: Radamsa, Peach, zzuf
- leak: boofuzz, Sulley, wfuzz
- race: syzkaller, trinity, Csmith
- heisenbug: Grammarinator, Jazzer, go-fuzz

## Rulings
- 2026-12-14 · ClusterFuzz is a other, not one answer: out until the redirect exists · by: align · owner may veto
- 2026-12-14 · OSS-Fuzz is a other, not one answer: out until the redirect exists · by: align · owner may veto

## Levels
- ClusterFuzz: other → redirect (not built yet; no guess spent)
- OSS-Fuzz: other → redirect (not built yet; no guess spent)
