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
