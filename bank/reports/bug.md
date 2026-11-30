# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## bug

9 candidates; 9 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Handle leak ⚠ no evidence | 0 | 0 | 1 | 0.00 | leak | judge | leak | — |
| Stale pointer bug ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lapsed listener problem ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Leap year problem ⚠ no evidence | 0 | 1 | 0 | 0.00 | npe | judge | npe | — |
| Fragile binary interface problem ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sorcerer's Apprentice syndrome ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GPS week number rollover ⚠ no evidence | 0 | 1 | 0 | 0.00 | race | judge | race | — |
| Japanese calendar era bug ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Scunthorpe problem ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: aba problem, algorithm downgrade, ansi injection, argument injection, assertion failure, billion laughs attack, bit flip, bit rot, bohrbug, buffer over-read, buffer overflow, buffer under-read, buffer underwrite, character encoding bug, clickjacking, code injection, command injection, confused deputy, crlf injection, cross-site scripting, cross-site websocket hijacking, csv injection, dangling pointer, deadlock, dependency confusion, deserialization of untrusted data, divide by zero, dll preloading, double free, double-checked locking, el injection, eval injection, false sharing, file descriptor leak, floating-point precision error, format string bug, heap-based buffer overflow, heisenbug, higgs-bugson, hindenbug, hql injection, http request smuggling, http request splitting, improper null termination, infinite loop, information disclosure, insecure direct object reference, integer overflow, integer underflow, intent spoofing, ldap injection, livelock, loch ness monster bug, log forging, logic error, mandelbug, mass assignment, memory leak, mismatched memory management routines, moth, nosql injection, null pointer dereference, numeric truncation error, off-by-one, open redirect, out-of-bounds array index, out-of-bounds read, out-of-bounds write, parser differential, path traversal, priority inversion, prompt injection, prototype pollution, race condition, redos, reflection injection, remote file inclusion, resource exhaustion, resource leak, schrödinbug, segfault, server-side request forgery, signal handler race condition, sql injection, stack overflow, stack-based buffer overflow, stale file descriptor, syntax error, tabnabbing, timezone bug, toctou, torn write, type confusion, type error, uncaught exception, unchecked return value, uncontrolled recursion, unexpected sign extension, use of uninitialized variable, use-after-free, write-what-where condition, xml injection, xpath injection, xquery injection, xxe, y2038, y2k, zip slip

## Re-source report

2026-11-30 16:25 UTC, scripts/bank/resource.py (pipeline v1, 567a81a). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 108 -> 117 (9 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 59): 38 -> 38 playable. Still missed (no source names them; add by hand if they belong): uninitialized memory read, wild pointer, use-after-return, use-after-scope, uninitialized pointer, integer truncation, catastrophic cancellation, sign extension error, sign extension defect, boundary condition error, starvation, lost update, lock convoy, memory ordering bug, lost wakeup, double fetch, lock-order inversion, double unlock, reentrancy bug, probe effect, observer effect.
- Precision on added answers: 9/9 members.
- Sources added to the plan: Category:Software bugs.
- **Sub-kinds with no source** (nothing harvested for them; name a listing for each, or edit scripts/bank/scopes/bug.md if the sub-kind is wrong): arithmetic and numeric defects, concurrency defects, heisenbug.
- Cost: 8 calls, 32,067 tokens in, 30,818 out; 194 s wall (scope 6s, memory 49s, sources 47s, pipeline 48s, names 31s, precision 12s).

### Added, by tier

- **Null pointer exception** (2): Leap year problem, Scunthorpe problem
- **Memory leak** (3): Handle leak, Stale pointer bug, Lapsed listener problem
- **Race condition** (4): Fragile binary interface problem, Sorcerer's Apprentice syndrome, GPS week number rollover, Japanese calendar era bug
