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

2026-11-30 18:26 UTC, scripts/bank/resource.py (pipeline v1, 10859a3+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 117 -> 117 (0 added). Scope: existing.
- Head recall (probe of 55): 40 -> 40 playable. Still missed (no source names them; add by hand if they belong): wild pointer, strict aliasing violation, catastrophic cancellation, truncation error, Y10K problem, leap second bug, endianness bug, sign extension bug, dangling else, resource starvation, lost update, lock convoy, lock-order inversion, lost wakeup, memory ordering bug.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 4,793 tokens in, 16,395 out; 66 s wall (memory 65s, sources 2s).

### Added, by tier

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 04:39 UTC (Sonnet; precision check 3/4; flagged (stayed in the Inbox): phase-of-the-moon bug (No source line names it, and I cannot confirm it as an established named kind of defect. It reads as a joke or folklore phrase rather than a term experts use. Heisenbug is too deep a tier for an unverified, obscure name.))

- Accepted into their suggested tiers as (auto), no source names them (3): wild pointer, catastrophic cancellation, silent data corruption.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bug.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:13 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): phase-of-the-moon bug.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bug.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:51 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bug.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:28 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): thundering herd, Beaujolais effect, Bridging fault, Byzantine fault, Cupertino effect, Fandango on core, Halloween Problem, Paper cut bug, Poison message, Storage violation, Z-fighting.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bug.md: 1.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:06 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Uncontrolled format string.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bug.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 03:40 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 2/3; flagged (stayed in the Inbox): Year 2100 problem (Listed on Leap year problem page, but it is a specific instance of the leap-year bug (2100 is not a leap year), not a distinct named kind; variant of the leap year problem. Heisenbug tier is also off.))

- Accepted into their suggested tiers as (auto), no source names them (2): Y10K problem, Stack underflow.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bug.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:11 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 9/10; flagged (stayed in the Inbox): Copy-paste bug (Describes a cause of bugs, a generic description rather than an established named defect kind; no source.))

- Accepted into their suggested tiers as (auto), no source names them (23): Year 2100 problem, Aging-related bug, Atomicity violation, Dangling else, Double fetch, Fall-through bug, Integer truncation, Invalid free, Lock convoy, Lost update, Lost wakeup, Memory ordering bug, Order violation, Reference counting bug, Sign extension bug, Signedness bug, Sleeping in atomic context, Spurious wakeup, Stack clash, Starvation, Unreachable code, use-after-return, use-after-scope.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (1): Lock order inversion -> deadlock.
- Rejected to design/inbox-rejected/bug.md: 0.
- Left for you in the Inbox: 2 (1 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:01 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 5/10, second sample 6/10; below 90%: every accepted line reviewed (18 more, 4 more flagged); flagged (stayed in the Inbox): Phantom read (Phantom read is a database isolation anomaly, a transaction concurrency phenomenon rather than a software bug type. The source lines recorded nothing, and the Wikipedia article is Isolation (database systems). Out of scope, and the tier is off.); Split brain (Split-brain is a distributed-systems cluster state or failure scenario, a neighbouring-domain concept rather than a code defect class. The tier is also off.); Missing break statement (This is a description of one specific coding slip; the named kind is switch fallthrough. It is a generic description rather than a name, and the tier is wrong.); Clipping (Clipping is a game graphics/collision glitch or a signal-processing term, not a standard named software defect class. Wikipedia only has a disambiguation page, and the tier is far too high.); secondary damage (Secondary damage is a vague phrase for a bug's consequence, not a named kind of defect. The source lines are empty and the memory-only suggestion is weak. Heisenbug tier is wrong.); Desync (Generic networking/game symptom; not a distinct named defect class, and the Lag article is a namesake.); Overrun screw (Folklore term for a buffer overrun that corrupts adjacent data; not established, and the source line shows nothing. Alias of buffer overflow.); memory smash (Alias of buffer overflow/memory stomp; the source line shows nothing and no article exists.); Rowhammer (Hardware DRAM disturbance exploit/attack, a specific attack name rather than a software bug kind; also not a race.); Missing unlock (A descriptive phrase for forgetting to release a lock (lock leak), not an established named kind; fragment-like with no source.); Metastability (Metastable failure is a system-level failure state/mode in distributed systems (and a hardware phenomenon), not a code defect kind; more a state than a bug type.); truncation error (The Wikipedia article is about numerical analysis approximation error, a namesake and not a software bug kind; integer truncation is a different, more specific name. Tier 'Null pointer exception' is also off.); Precedence lossage (Source line reads 'None'; 'precedence lossage' is a Jargon File style term for operator precedence mistakes, but it is obscure and an alias-like description of a precedence bug; unsure it is an established named kind. Tier 'Race condition' is far too common for it.))

- Accepted into their suggested tiers as (auto), no source names them (25): Y2K22, Year 2036 problem, Alloc-dealloc mismatch, Cache stampede, Dirty read, Double encoding, Endianness bug, Goroutine leak, Infinite recursion, Leap second bug, Lock inversion, Misaligned access, Missing memory barrier, Operator precedence error, Reference count leak, Signed integer overflow, Sleep in atomic context, Soft error, Stale closure, Static initialization order fiasco, Strict aliasing violation, Stuck-at fault, Write hole, Write skew, Runtime error.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (3): core leak -> memory leak, obi-wan error -> off-by-one, Stack exhaustion -> stack overflow.
- Rejected to design/inbox-rejected/bug.md: 0.
- Left for you in the Inbox: 19 (15 unsure, 4 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Misaligned pointer -> Misaligned access.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bug.md: 14.
- Left for you in the Inbox: 4 (0 unsure, 4 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
