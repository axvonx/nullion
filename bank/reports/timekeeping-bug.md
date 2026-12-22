# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: bug.

## timekeeping-bug

10 candidates; 8 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| GPS week number rollover ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Year 2000 problem ⚠ no evidence | 0 | 8 | 1 | 0.00 | off-by-one | judge | off-by-one | — |
| Year 2038 problem ⚠ no evidence | 0 | 1 | 0 | 0.00 | npe | judge | npe | — |
| Y2K22 bug ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| 2012 leap second ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zune leap-year freeze | 0 | 0 | 0 | 0.00 | womm | pin | off-by-one | — |
| Windows NT 49.7-day rollover | 0 | 0 | 0 | 0.00 | bitflip | pin | leak | — |
| Cloudflare 2017 leap second ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Patriot missile failure at Dhahran ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NTP era rollover 2036 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## timekeeping-bug
_Name a timekeeping bug_

Works on my machine:
- [ ] Zune leap-year freeze
- [ ] Windows NT 49.7-day rollover
- [ ] GPS week number rollover
- [ ] other: 

Bit Flip:
- [ ] Cloudflare 2017 leap second
- [ ] Patriot missile Dhahran failure
- [ ] Y2K22 bug
- [ ] Patriot missile failure at Dhahran
- [ ] NTP era rollover 2036
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 13 |
| filter | done | 20 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 12 |
| aliases | done | 9 |
| recall | failed | 109 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## timekeeping-bug
_Name a timekeeping bug_

Works on my machine:
- [ ] Zune leap-year freeze
- [ ] Windows NT 49.7-day rollover
- [ ] GPS week number rollover
- [ ] other: 

Bit Flip:
- [ ] Cloudflare 2017 leap second
- [ ] Patriot missile Dhahran failure
- [ ] Y2K22 bug
- [ ] Patriot missile failure at Dhahran
- [ ] NTP era rollover 2036
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 13 |
| filter | done | 20 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 12 |
| aliases | done | 9 |
| recall | failed | 104 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## timekeeping-bug
_Name a timekeeping bug_

Works on my machine:
- [ ] Zune leap-year freeze
- [ ] Windows NT 49.7-day rollover
- [ ] GPS week number rollover
- [ ] other: 

Bit Flip:
- [ ] Cloudflare 2017 leap second
- [ ] Patriot missile Dhahran failure
- [ ] Y2K22 bug
- [ ] Patriot missile failure at Dhahran
- [ ] NTP era rollover 2036
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 13 |
| filter | done | 20 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 12 |
| aliases | done | 9 |
| recall | failed | 59 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## timekeeping-bug
_Name a timekeeping bug_

Works on my machine:
- [ ] Zune leap-year freeze
- [ ] Windows NT 49.7-day rollover
- [ ] GPS week number rollover
- [ ] other: 

Bit Flip:
- [ ] Cloudflare 2017 leap second
- [ ] Patriot missile Dhahran failure
- [ ] Y2K22 bug
- [ ] Patriot missile failure at Dhahran
- [ ] NTP era rollover 2036
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 13 |
| filter | done | 20 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 12 |
| aliases | done | 9 |
| recall | failed | 6 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:22 UTC (Sonnet; precision check 4/5; flagged (stayed in the Inbox): 2106 problem (Not confirmed as a separately named bug. It is the unsigned 32-bit time wrap in 2106, a variant of the Y2038 family, and I am unsure the name is used in its own right. No source line supports it.))

- Accepted into their suggested tiers as (auto), no source names them (4): Year 10,000 problem, NTP era rollover, Boeing 787 248-day bug, Excel 1900 leap year bug.
- Folded into an existing answer as an alias (2): 1999 GPS week rollover -> GPS week number rollover, 2019 GPS week rollover -> GPS week number rollover.
- Rejected to design/inbox-rejected/timekeeping-bug.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): 2106 problem.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/timekeeping-bug.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:18 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Year 2010 problem (No source line names it, and the only Wikipedia hit is the Year 2000 problem article, which is a namesake rather than evidence of a separate 2010 bug. I know of no named 2010 date bug, so existence is unconfirmed. Even if it existed, a date-field rollover would not be a race-condition tier.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/timekeeping-bug.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:16 UTC (Sonnet; precision check 7/8; flagged (stayed in the Inbox): 2015 leap second (Only a model-memory suggestion with no source. It is a single occurrence of leap-second handling, and I am not sure it is a named bug the way the 2012 leap second is.))

- Accepted into their suggested tiers as (auto), no source names them (7): Year 2010 problem, HFS+ 2040 date rollover, Year 0 problem, Year 1000 problem, Year 1582 problem, Year 1900 problem, Year 2100 problem.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/timekeeping-bug.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:25 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): PlayStation 3 leap year bug.
- Folded into an existing answer as an alias (1): Zune 30 leap-year freeze -> Zune leap-year freeze.
- Rejected to design/inbox-rejected/timekeeping-bug.md: 36.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): 2015 leap second, Years 32,768 and 65,536 problems, Japanese calendar era bug, Year 2011 problem.
- Folded into an existing answer as an alias (1): leap second -> 2012 leap second.
- Rejected to design/inbox-rejected/timekeeping-bug.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:46 UTC (Sonnet; its 3 unsure to Opus, which answered 3; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/timekeeping-bug.md: 5.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:05 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): 19100 bug, 9/9/99 problem, Airbus A350 149-hour bug, Azure leap day outage, HFS 2040 problem, Honda clock 2022 bug, ISO week-year bug, Qantas Amadeus leap second outage, Year 2000 leap year problem, Year 2262 problem, jiffies wraparound.
- Folded into an existing answer as an alias (2): Cassandra TTL 2038 problem -> Year 2038 problem, MySQL TIMESTAMP 2038 limit -> Year 2038 problem.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/timekeeping-bug.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

11/12 sampled answers are members (92%); 9/12 also have an acceptable tier. Not members: NTP era rollover (Duplicate of the NTP era rollover 2036 entry. It names the same family with the year dropped, so it is a variant of an existing answer.).

## Pipeline report

Generated 2026-11-30 22:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/timekeeping-bug.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Windows NT 49.7-day rollover; Zune leap-year freeze): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 9, pass B kept 10 of 1083 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | head 12/13 common and mid probe answers playable (92%); all depths 15/17 (88%); 2 Inbox-only, 0 added to the Inbox; misses: 2106 problem, 2015 leap second (design/recall/timekeeping-bug-probe.md) |
| link coverage | WARN | 4/14 answers have an article (0 found now) (29%); score.py looks up the rest itself |
| precision | PASS | 11/12 sampled answers are members (92%), 9/12 with acceptable tier |
| answer count | WARN | 14 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 3 | 3 |
| Memory leak | 4 | 4 |
| Race condition | 3 | 3 |
| Heisenbug | 1 | 1 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

Source gaps (report only, adopting a source is the owner's call): 2 listed answers the bank lacks; 4 proposed sources exist (design/source-audit/timekeeping-bug.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Windows NT 49.7-day rollover**: A 32-bit millisecond tick counter wraps after about 49.7 days, a real and checkable oddity that almost nobody would name unprompted.
- **Works on my machine: Zune leap-year freeze**: On December 31, 2008, Zune 30 players froze because a leap-year loop never terminated, a story programmers still retell as a famous oddity.

Contenders:

- Bit Flip: GPS week number rollover: The 1024-week counter wrap is real and verifiable, but fewer players know it than the other rollover events.
- Bit Flip: NTP era rollover 2036: NTP's 32-bit seconds counter wraps in 2036, a real but less storied rollover that is still fairly well known among engineers.
- Bit Flip: Cloudflare 2017 leap second: A leap-second bug that took down DNS services, a real incident whose details are known mainly to specialists.
- Works on my machine: Patriot missile failure at Dhahran: Clock drift from accumulated runtime error caused a missed intercept with 28 deaths, a dramatic story often retold, though more of a cautionary tale than a show-off pick.
- Works on my machine: Year 2000 problem: Y2K is the most famous time bug, but it is mainstream rather than a clever pick for a show-off.
- Works on my machine: Year 2038 problem: The 32-bit time_t overflow is a well-known in-joke among developers, though it is more widely recognized than a true oddity.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## timekeeping-bug
_Name a timekeeping bug_

Works on my machine:
- [ ] Zune leap-year freeze
- [ ] Windows NT 49.7-day rollover
- [ ] GPS week number rollover
- [ ] other: 

Bit Flip:
- [ ] Cloudflare 2017 leap second
- [ ] Patriot missile Dhahran failure
- [ ] Y2K22 bug
- [ ] Patriot missile failure at Dhahran
- [ ] NTP era rollover 2036
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 13 |
| filter | done | 20 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 12 |
| aliases | done | 11 |
| recall | done | 0 |
| links | done | 0 |
| precision | done | 20 |
| search | done | 0 |
| report | running |  |
