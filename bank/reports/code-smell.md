# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## code-smell

42 candidates; 30 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Hard Code | 31 | 25 | 387 | 0.99 | off-by-one | counts | npe | — |
| Combinatorial Explosion ⚠ counts said off-by-one | 1 | 46 | 312 | 0.93 | heisenbug | judge (override) | heisenbug | — |
| Manual Intervention ⚠ counts said off-by-one | 5 | 12 | 552 | 0.90 | heisenbug | judge (override) | heisenbug | — |
| Hidden Dependencies ⚠ counts said npe | 0 | 28 | 43 | 0.66 | race | judge (override) | race | — |
| Insider Trading ⚠ counts said npe | 0 | 46 | 19 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| Conditional Complexity ⚠ counts said npe | 0 | 18 | 40 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| Slow Tests | 2 | 2 | 7 | 0.48 | heisenbug | judge | heisenbug | — |
| Vertical Separation ⚠ counts said leak | 0 | 9 | 17 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| Assertion Roulette | 0 | 6 | 7 | 0.38 | heisenbug | judge | heisenbug | — |
| Status Variable | 2 | 0 | 6 | 0.34 | heisenbug | judge | heisenbug | — |
| Analysis Paralysis | 0 | 4 | 5 | 0.32 | leak | judge | leak | — |
| Inconsistent Names | 0 | 1 | 16 | 0.28 | race | counts | race | — |
| Imperative Loops | 0 | 2 | 4 | 0.24 | heisenbug | judge | heisenbug | — |
| What Comment | 0 | 1 | 3 | 0.18 | heisenbug | judge | heisenbug | — |
| Obscured Intent | 0 | 0 | 4 | 0.11 | heisenbug | judge | heisenbug | — |
| Fragile Test | 0 | 0 | 2 | 0.08 | race | judge | race | — |
| Obscure Test | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Buggy Tests | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Conditional Test Logic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erratic Test ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Test Code Duplication ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Developers Not Writing Tests ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frequent Debugging ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hard-to-Test Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Test Logic in Production ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Base Class Depends on Subclass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Binary Operator in Name ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boolean Blindness ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dubious Abstraction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fallacious Comment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fallacious Method Name ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inappropriate Static ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Indecent Exposure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tramp Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Type Embedded in Name ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| High Test Maintenance Cost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Uncommunicative Name ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Complicated Boolean Expression ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Complicated Regex Expression ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fate over Action ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oddball Solution ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Required Setup or Teardown Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Manual Intervention (counts said off-by-one, now heisenbug), Hidden Dependencies (counts said npe, now race), Insider Trading (counts said npe, now heisenbug), Conditional Complexity (counts said npe, now heisenbug), Combinatorial Explosion (counts said off-by-one, now heisenbug), Vertical Separation (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: abstraction inversion, action at a distance, alternative classes with different interfaces, anemic domain model, big ball of mud, boat anchor, call super, callback hell, constant interface, continuous obsolescence, data clumps, database-as-ipc, dead code, divergent change, duplicated code, error hiding, feature envy, flag argument, global data, golden hammer, incomplete library class, inner-platform effect, interface bloat, large class, lava flow, lazy class, long method, long parameter list, magic number, magic pushbutton, magic string, message chains, middle man, mock trainwreck, mutable data, object orgy, parallel inheritance hierarchies, poltergeist, primitive obsession, refused bequest, sequential coupling, shotgun surgery, spaghetti code, speculative generality, stovepipe system, temporary field, yo-yo problem

## code-smell
_Name a code smell_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 2 |
| obvious | done | 0 |
| recall | failed | 3 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## code-smell
_Name a code smell_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 2 |
| obvious | done | 0 |
| recall | failed | 3 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## code-smell
_Name a code smell_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 2 |
| obvious | done | 0 |
| recall | failed | 3 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:51 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (18): Reinvent the Wheel, Hard Code, Data Class, Inappropriate Intimacy, Ravioli Code, Lasagna Code, Spaghetti Query, Comments as Deodorant, Eager Test, Mystery Guest, General Fixture, Sensitive Equality, Naive Trees, Index Shotgun, Ambiguous Groups, Implicit Columns, Metadata Tribbles, Jaywalking.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/code-smell.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:13 UTC (Sonnet; precision check 2/4; flagged (stayed in the Inbox): Fear of the Unknown (A psychological concept (the Wikipedia article is about fear, not code). Not a named code smell, so it is out of scope. Heisenbug is also wrong for a non-member.); Input Kluge (No source line and no article. Unsure it exists as a named smell, so false. Heisenbug is not a plausible tier for an unverified term.))

- Accepted into their suggested tiers as (auto), no source names them (2): Swiss Army Knife, Fragile Fixture.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/code-smell.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:41 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Input Kludge.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/code-smell.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:12 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Input Kluge, Ambiguous Viewpoint, Busy waiting, Coding by Exception, Magic Strings, Object Cesspool, Premature Optimization.
- Folded into an existing answer as an alias (1): Comments -> comments as deodorant.
- Rejected to design/inbox-rejected/code-smell.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:49 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Clever Code, Programming by permutation, Reinventing the square wheel.
- Folded into an existing answer as an alias (1): Copy-and-paste programming -> copy-paste programming.
- Rejected to design/inbox-rejected/code-smell.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:35 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Circular Dependency.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/code-smell.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:08 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Lazy Test, Indirect Testing.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/code-smell.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:14 UTC (Sonnet; its 2 unsure to Opus, which answered 1; precision check 7/8; flagged (stayed in the Inbox): Resource Optimism (Not recognized as a code smell or published anti-pattern; no source evidence, and I am unsure it exists.))

- Accepted into their suggested tiers as (auto), no source names them (7): BaseBean, Entity-Attribute-Value, Gold Plating, Keyless Entry, N+1 Query Problem, Polymorphic Associations, Soft Code.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/code-smell.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

18/20 sampled answers are members (90%); 13/20 also have an acceptable tier. Not members: Reinvent the Wheel (No source line names it. The only evidence is a Wikipedia article on the general idiom, which may be a namesake, so existence as a named smell is not confirmed.), Jaywalking (No source line names it. The only evidence is a Wikipedia article that may be a namesake, so existence as a code smell is not confirmed.).

## Pipeline report

Generated 2026-11-30 22:54 UTC by scripts/bank/pipeline.py (stages built by pipeline v0 (unversioned) + v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/code-smell.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 30, pass B kept 38 of 106 harvested lines |
| obvious coverage | PASS | 15/15 obvious answers accepted |
| head recall | PASS | head 36/36 common and mid probe answers playable (100%); all depths 51/56 (91%); 1 Inbox-only, 4 added to the Inbox; misses: Fear of the Unknown, Swiss Army Knife, Lazy Test, Indirect Testing, Fragile Fixture (design/recall/code-smell-probe.md) |
| link coverage | WARN | 20/109 answers have an article (0 found now) (18%); score.py looks up the rest itself |
| precision | PASS | 18/20 sampled answers are members (90%), 13/20 with acceptable tier |
| answer count | PASS | 109 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 11 | 11 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 29 | 29 |
| Memory leak | 4 | 4 |
| Race condition | 1 | 1 |
| Heisenbug | 62 | 62 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 6.

Source gaps (report only, adopting a source is the owner's call): 7 listed answers the bank lacks; 13 proposed sources exist (design/source-audit/code-smell.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## code-smell
_Name a code smell_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 2 |
| aliases | done | 18 |
| recall | done | 121 |
| links | done | 0 |
| precision | done | 29 |
| search | done | 0 |
| report | running |  |
