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

### 2026-12-22 19:05 UTC (Sonnet; its 27 unsure to Opus, which answered 23; precision check 5/10, second sample 8/10; below 90%: every accepted line reviewed (76 more, 24 more flagged); flagged (stayed in the Inbox): Extraneous Fetching (No real source. It is an alias of Over-fetching, which is a data-access performance issue and not an established smell name.); Leaky Encapsulation (Memory only, no source. It is a generic description and I'm unsure it is a standard named smell.); Unrestricted IP address (Memory only. It is a security rule (Sonar-style) about binding to all IPs, a tool rule and not a design smell.); Data Transmission Without Compression (Memory only, no source. It is a performance/energy smell from mobile or web research, and I'm unsure it is a standard name, so rejected.); No Caching (Generic description of a missing feature (also called Missing Caching), not an established named smell.); Retry Storm (A named failure mode or operational anti-pattern in distributed systems, not a code structure smell. A source line lists it, but it is a runtime failure, not poor code structure.); Admin by Default (Not a recognized code smell; sounds like a security misconfiguration. No source, unsure it exists as a smell.); Chatty I/O (Azure performance anti-pattern (Chatty I/O) about runtime I/O behavior, not a code-structure smell.); Busy Database (Performance anti-pattern from the Azure Architecture Center catalogue, not a code-structure smell; out of scope of Fowler/Beck style smells.); Chain Indexing (Unclear, unsourced; the likely meaning (chained indexing in pandas) is a gotcha, not a named smell. Not confirmed to exist as a smell.); Busy Front End (Azure performance anti-pattern about runtime behavior, not poor code structure; out of scope.); Get Method Does Not Return (Describes a bug/lint check rather than a standard named smell; likely a tool rule; unsure it exists.); Does More Than It Says (Sounds like a descriptive phrase for misleading names, not an established named smell; unsure it exists.); Empty Password (Security smell/vulnerability (hard-coded or empty password), tool rule rather than a standard code-structure smell; not confidently a named smell.); Improper Instantiation (Not a recognised named smell; the source line is empty and the name is a vague description from memory.); In-Place APIs Misused (Not a recognised smell; the source line is empty and the name does not match any known catalogue entry.); Hardcoded Endpoints (Not an established named smell; a descriptive phrase from memory with no source.); Hard-coded Secret (Security weakness (CWE-798), a linter/security rule rather than a standard code smell in Fowler or the anti-pattern lists; no source; unsure it counts.); Monolithic Persistence (The source line is only 'None', so there is no evidence it exists as a named smell. The closest known term is 'Shared Persistence'. Unsure, so rejected.); Set Method Returns (No source; not a known smell. Sounds like a fragment or invented name.); Says More Than It Does (No source; not a recognized smell name I know. Sounds like a description of a misleading name, not a catalogued smell.); Suspicious comment (No source; a generic label, not a catalogued smell. Comments as Deodorant is the standard name and Suspicious comment would be an alias or fragment.); Scattered Functionality (Memory only; Scattered Parasitic Functionality is a known anti-pattern from Brown's AntiPatterns? Unsure; this exact name is not a standard entry, likely a variant of Shotgun Surgery.); Says One But Contains Many (No source; not a known catalogued smell. Reads as a descriptive phrase.); Unnecessary Iteration (No evidence it is a named smell; generic description of inefficiency, not a catalogued smell. Source line gave nothing.); Training / evaluation mode improper toggling (ML-code issue descriptive phrase, not a standard named smell I know; likely a description from a niche ML-smell paper, and the source line gives nothing. Unsure it exists as a name.); Use of HTTP without TLS (A security weakness or misconfiguration, not a code smell; no source names it as a smell.); Tag soup (Wikipedia article is about malformed HTML, not a code smell per se; not in Fowler/Beck or anti-pattern smell lists. Not a named design smell.); Wide Hierarchy (Not a recognized named smell from the catalogues; no source, unsure it exists as a standard name.); Wrong cuts (Not a known standard smell name; no source evidence, likely invented or obscure.); Use of weak cryptography algorithms (A security vulnerability or weakness, not a code-structure smell from Fowler/Beck or an anti-pattern list; no source.))

- Accepted into their suggested tiers as (auto), no source names them (65): Resource Optimism, Baklava Code, Broken Modularization, Classitis, Constructor Initialization, Cyclic Hierarchy, Deficient Encapsulation, Distributed Monolith, Div Soup, Duplicate Assert, Durable Wakelock, Empty Test, Excessive Setup, Functional Decomposition, God Component, Gradients Not Cleared Before Backward Propagation, Heavy AsyncTask, Hub-like Dependency, Hub-like Modularization, Hyperparameter Not Explicitly Set, Ignored Test, Imperative Abstraction, Inappropriate Service Intimacy, Init OnDraw, Insufficient Modularization, Internal Getter/Setter, Is Returns More Than a Boolean, Leaking Inner Class, Member Ignoring Method, Method Name and Return Type Are Opposite, Greedy Microservice, Missing Abstraction, Multicolumn Attributes, Multifaceted Abstraction, NaN Equivalence Comparison Misused, Name Suggests Boolean But Type Does Not, Nanoservice, No Low Memory Resolver, No Scaling Before Scaling-sensitive Operation, Overqualified Selectors, Pokémon Exception Handling, Poor Man's Search Engine, Prop Drilling, Randomness Uncontrolled, Rebellious Hierarchy, Redundant Assertion, Redundant Print, Shared Persistence, Sleepy Test, Smurf Naming Convention, Specificity Wars, Stovepipe Enterprise, Stringly typed, The Liar, The Local Hero, The Mockery, Undoing Styles, Unknown Test, Unstable dependency, Unutilized abstraction, Default Test, Dependent Test, Exception Handling, Magic Number Test, Verbose Test.
- Folded into an existing answer as an alias (1): Mysterious Name -> uncommunicative name.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/code-smell.md: 0.
- Left for you in the Inbox: 36 (36 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:41 UTC (Sonnet; its 24 unsure to Opus, which answered 15; precision check 9/10; flagged (stayed in the Inbox): Scattered Functionality (A truncation or variant of the real smell 'Scattered Parasitic Functionality' (Garcia et al.), so an alias rather than a separate entry.))

- Accepted into their suggested tiers as (auto), no source names them (59): Admin by Default, Busy Database, Busy Front End, Chain Indexing, Chatty I/O, Data Transmission Without Compression, Does More Than It Says, Empty Password, Extraneous Fetching, Get Method Does Not Return, Hard-coded Secret, Hardcoded Endpoints, Improper Instantiation, In-Place APIs Misused, Leaky Encapsulation, Monolithic Persistence, No Caching, Retry Storm, Says More Than It Does, Says One But Contains Many, Set Method Returns, Suspicious comment, Tag soup, Training / evaluation mode improper toggling, Unnecessary Iteration, Unrestricted IP address, Use of HTTP without TLS, Use of weak cryptography algorithms, Wide Hierarchy, Wrong cuts, Ambiguous Interface, Columns and DataType Not Explicitly Set, Connector Envy, Correction Cascades, Dead Experimental Codepaths, Dense Structure, Dynamic Atom Creation, Extraneous Connector, Feature Concentration, GenServer Envy, Generous Leftovers, Glue Code, HashMap Usage, Invalid IP Address Binding, Jumble, Megaservice, Missing Default Case, Multipath Hierarchy, No API Gateway, No API Versioning, Pipeline Jungles, Undeclared Consumers, Unexploited Encapsulation, Unnecessary Abstraction, Unnecessary Macros, Unrelated Multi-Clause Function, Unsupervised Process, Walking through a Minefield, Wobbly Service Interaction.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/code-smell.md: 4.
- Left for you in the Inbox: 11 (11 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/code-smell.md: 1.
- Left for you in the Inbox: 10 (10 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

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
