# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: congestion.

## tcp-congestion-control-algorithm

3 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| FAST TCP ⚠ no evidence | 0 | 3 | 1 | 0.00 | race | judge | race | — |
| Zeta-TCP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Additive increase/multiplicative decrease ⚠ counts said heisenbug | 0 | 1 | 10 | 0.00 | leak | judge (override) | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Additive increase/multiplicative decrease (counts said heisenbug, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: bbr, bbrv2, bbrv3, cdg, chd, compound tcp, copa, cubic, dctcp, h-tcp, highspeed tcp, hybla, illinois, ledbat, newreno, pcc, reno, scalable tcp, sprout, swift, tcp bic, tcp nice, tcp tahoe, tcp vegas, tcp westwood, tcp westwood+, tcp-lp, tcp-nv, timely, veno, yeah

## Re-source report

2026-11-30 05:58 UTC, scripts/bank/resource.py (pipeline v1, 0572938+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 31 -> 34 (3 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 30): 24 -> 25 playable. Still missed (no source names them; add by hand if they belong): MulTCP, TCP-Peach, TCP Prague, D2TCP, TCP Jersey.
- Precision on added answers: 3/3 members; tier questionable: FAST TCP.
- Sources added to the plan: refs/wikipedia-lists/TCP_congestion_control.links.txt; scope Main sources written: torvalds/linux/net/ipv4, TCP congestion control, freebsd/freebsd-src/sys/netinet/cc.
- Cost: 6 calls, 27,548 tokens in, 18,932 out; 101 s wall (scope 17s, memory 44s, sources 5s, pipeline 22s, promote 1s, names 5s, precision 6s).

### Added, by tier

- **Null pointer exception** (1): FAST TCP
- **Memory leak** (1): Additive increase/multiplicative decrease
- **Heisenbug** (1): Zeta-TCP

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (7): Binomial congestion control, GAIMD, TCP-Real, TCP Jersey, Elastic-TCP, Agile-TCP, TCP Prague.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/tcp-congestion-control-algorithm.md: 2.
- Left for you in the Inbox: 5.

### 2026-12-01 03:15 UTC (Sonnet; precision check 0/3; flagged (stayed in the Inbox): MaxNet (MaxNet (Wang and Crowcroft, 2005) is a router-assisted max-min rate protocol that requires network-side changes and is not a TCP window algorithm usable on standard stacks, so it falls under the In/Out rules. No source line or article supports it in the batch. Heisenbug is plausible for deep-internals research.); XCP (XCP (eXplicit Control Protocol, Katabi et al. 2002) is a router-assisted transport protocol with a new header, not a window rule usable on a standard TCP stack. Only a disambiguation page supports its existence, and the scope's Out list excludes other transports and explicit-signal protocols. Race fits as a specialist name.); VCP (VCP (Variable-structure Congestion-control Protocol, Xia et al. 2005) needs router-set ECN-style feedback and is a new transport protocol, not a TCP-stack algorithm. Only a disambiguation page supports it. Heisenbug is plausible for such an obscure research protocol.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/tcp-congestion-control-algorithm.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:18 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Agile-SD.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/tcp-congestion-control-algorithm.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:18 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): Generalized FAST TCP, XCP, VCP, MaxNet, HSTCP-LP, Limited Slow-Start, TCP ABE, HyStart++, TCP-FIT.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/tcp-congestion-control-algorithm.md: 3.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:28 UTC (Sonnet; precision check 2/3; flagged (stayed in the Inbox): Vegas+ [ 37 ] (Vegas+ is a real Vegas variant listed in a PMC survey table, but the answer string includes the citation marker '[ 37 ]', so it is not a clean name. Pass it without the marker as 'Vegas+'. Tier would be heisenbug-level.))

- Accepted into their suggested tiers as (auto), no source names them (2): D-TCP, C2TCP.
- Folded into an existing answer as an alias (1): BBRv1 -> BBR.
- Rejected to design/inbox-rejected/tcp-congestion-control-algorithm.md: 17.
- Left for you in the Inbox: 12 (11 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:35 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/tcp-congestion-control-algorithm.md: 0.
- Left for you in the Inbox: 13 (12 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 03:03 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 4/10; flagged (stayed in the Inbox): DECbit (DECbit is an early congestion avoidance scheme using router-set bits with a window adjustment, but it is not a TCP algorithm (designed for DECnet/ISO); out of scope.); Appropriate Byte Counting (RFC 3465 ABC is a cwnd-increase counting refinement of slow start/Reno, not a standalone named congestion control algorithm; borderline, treated as a mechanism.); Vegas-A [ 39 ] (Includes citation marker '[ 39 ]'; the entry is a Vegas variant listed in a survey table, not cleanly named here.); Vegas-V [ 40 ] (Includes citation marker '[ 40 ]'; Vegas variant from a survey table, not cleanly named here.); tcp_roccet.c (A source filename, not the algorithm name; the algorithm is ROCCET, so this is an alias/file form of that entry.); Vegas+ [ 37 ] (Citation-marked table string; the real name is Vegas+ (variant of Vegas), but this form carries a reference number and is a spelling variant; reject as listed.))

- Accepted into their suggested tiers as (auto), no source names them (4): Proportional Rate Reduction (PRR), Slow Start, Congestion Window Validation (RFC 7661), TCP Alternative Backoff (ABE).
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/tcp-congestion-control-algorithm.md: 2.
- Left for you in the Inbox: 7 (6 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:02 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 8/10, second sample 5/6; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): tcp_roccet.c (This is a source file name, not the algorithm name. ROCCET is a real Linux module (tcp_roccet), but the entry should be 'ROCCET', and this form is an abbreviation or filename of that entry.); Vegas-A [ 39 ] (Table citation fragment; 'Vegas-A' is a Vegas variant from the survey table, but the entry as listed includes the reference marker [ 39 ], so it is a prose fragment and not a clean name.); Vegas-V [ 40 ] (Source line is a table cell with a citation marker; 'Vegas-V' looks like a variant of TCP Vegas and is not a clearly established named algorithm, and the name as listed includes the reference number fragment.))

- Accepted into their suggested tiers as (auto), no source names them (13): DECbit, A-Reno, A2DTCP, BALIA, D2TCP, L2DCT, OLIA, TCP Africa, TCP LoLa, TCP Santa Cruz, TCP-Libra, TCP Peach, wVegas.
- Folded into an existing answer as an alias (2): Vegas+ [ 37 ] -> TCP Vegas, TCP-Fusion -> FAST TCP.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/tcp-congestion-control-algorithm.md: 0.
- Left for you in the Inbox: 6 (5 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:42 UTC (Sonnet; its 18 unsure to Opus, which answered 18; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): BBR Tsunami (Memory-only; I can't confirm a real algorithm named this (tcp_tsunami is not a known Linux module). Likely invented.); Appropriate Byte Counting (ABC (RFC 3465) is a window-increase modification counting bytes acked, not a distinctly named congestion control algorithm in the scope; it's a mechanism/RFC tweak applied to Reno. Evidence line is 'None'. Rejected as not a standalone algorithm.))

- Accepted into their suggested tiers as (auto), no source names them (42): 4CP, ABC, Astraea, Aurora, BBR nanqinlang, BBRplus, CARD, DX, DeepCC, EWTCP, ExLL, GEMINI, Indigo, JTCP, LEDBAT++, LIA, Layered TCP, MOCC, MPCC, NF-TCP, New-CWV, Nimbus, Orca, PCC Proteus, PERT, PowerTCP, PropRate, QTCP, RemyCC, SEARCH, Sage, Sync-TCP, TCP Brutal, TCP CERL, TCP DUAL, TCP Noordwijk, TCP Peach+, TCP-Bolt, Tri-S, Vegas-A, XMP, ecMTCP.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/tcp-congestion-control-algorithm.md: 2.
- Left for you in the Inbox: 7 (6 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): MPTCP LIA -> LIA.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/tcp-congestion-control-algorithm.md: 4.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
