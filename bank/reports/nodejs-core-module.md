# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Node.js, module, require.

## nodejs-core-module

51 candidates; 19 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| process | 331 | 2456 | 54049 | 1.00 | off-by-one | counts | npe | — |
| module ⚠ counts said off-by-one | 3944 | 47556 | 56003 | 1.00 | leak | judge (override) | leak | — |
| test | 275 | 1190 | 29144 | 0.99 | bitflip | pin | leak | — |
| domain ⚠ counts said off-by-one | 68 | 1104 | 33441 | 0.94 | heisenbug | judge (override) | heisenbug | — |
| util | 109 | 275 | 25758 | 0.87 | npe | counts | npe | — |
| path | 152 | 296 | 10477 | 0.85 | npe | counts | off-by-one | — |
| events | 216 | 275 | 7468 | 0.85 | npe | counts | off-by-one | — |
| net | 96 | 304 | 4512 | 0.80 | npe | counts | leak | — |
| stream | 91 | 194 | 7111 | 0.79 | npe | counts | npe | — |
| cluster ⚠ counts said npe | 17 | 392 | 7302 | 0.78 | race | judge (override) | race | — |
| buffer | 280 | 157 | 1254 | 0.75 | npe | counts | leak | — |
| constants ⚠ counts said npe | 23 | 190 | 5999 | 0.74 | heisenbug | judge (override) | heisenbug | — |
| http | 100 | 4 | 26790 | 0.64 | npe | counts | off-by-one | — |
| https | 100 | 4 | 26790 | 0.64 | npe | counts | npe | — |
| assert | 15 | 25 | 582 | 0.52 | leak | counts | npe | — |
| os ⚠ counts said leak | 47 | 10 | 467 | 0.50 | off-by-one | judge (override) | off-by-one | — |
| crypto | 37 | 21 | 167 | 0.50 | leak | counts | npe | — |
| vm | 94 | 5 | 275 | 0.47 | leak | counts | leak | — |
| tls | 15 | 14 | 276 | 0.46 | leak | counts | race | — |
| fs ⚠ counts said leak | 79 | 5 | 162 | 0.45 | off-by-one | judge (override) | off-by-one | — |
| dns | 10 | 13 | 235 | 0.44 | leak | counts | race | — |
| sea ⚠ counts said leak | 0 | 29 | 398 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| sys ⚠ counts said leak | 431 | 2 | 51 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| url | 12 | 0 | 1417 | 0.37 | leak | counts | npe | — |
| timers | 49 | 2 | 54 | 0.35 | leak | counts | leak | — |
| console ⚠ counts said race | 25 | 1 | 51 | 0.30 | npe | judge (override) | npe | — |
| inspector | 1 | 6 | 66 | 0.30 | race | counts | race | — |
| v8 ⚠ counts said heisenbug | 0 | 1 | 33 | 0.17 | leak | judge (override) | leak | — |
| sqlite | 0 | 0 | 55 | 0.15 | heisenbug | counts | heisenbug | — |
| trace_events | 8 | 0 | 4 | 0.14 | heisenbug | judge | heisenbug | — |
| worker_threads ⚠ counts said heisenbug | 1 | 0 | 11 | 0.12 | leak | judge (override) | leak | — |
| tty | 12 | 0 | 1 | 0.11 | heisenbug | counts | race | — |
| zlib | 2 | 0 | 6 | 0.11 | leak | judge | leak | — |
| child_process | 1 | 0 | 4 | 0.09 | npe | judge | npe | — |
| repl | 0 | 0 | 7 | 0.08 | race | judge | race | — |
| _http_server | 0 | 0 | 7 | 0.08 | heisenbug | judge | heisenbug | — |
| wasi | 0 | 0 | 6 | 0.07 | heisenbug | judge | heisenbug | — |
| _http_agent | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| readline | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| dgram | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| punycode | 0 | 0 | 1 | 0.03 | womm | pin | heisenbug | — |
| _http_client | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| _http_common | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| http2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| querystring ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| string_decoder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| perf_hooks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| async_hooks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| diagnostics_channel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| _http_incoming ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| _http_outgoing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): fs (counts said leak, now off-by-one), os (counts said leak, now off-by-one), console (counts said race, now npe), module (counts said off-by-one, now leak), v8 (counts said heisenbug, now leak), worker_threads (counts said heisenbug, now leak), cluster (counts said npe, now race), sea (counts said leak, now heisenbug), domain (counts said off-by-one, now heisenbug), sys (counts said leak, now heisenbug), constants (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 09:30 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/nodejs-core-module.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (test; punycode): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/nodejs-core-module.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 51, pass B kept 51 of 107 harvested lines |
| obvious coverage | PASS | 18/18 obvious answers accepted |
| head recall | PASS | head 17/17 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 51/59 (86%); 0 Inbox-only, 8 added to the Inbox; misses: _stream_readable, _stream_writable, _stream_duplex, _stream_transform, _stream_passthrough, _stream_wrap, _tls_common, _tls_wrap (design/recall/nodejs-core-module-probe.md) |
| link coverage | WARN | 1/51 answers have an article (1 found now) (2%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 51 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | go-stdlib-package: 8/51 (16%) already score there, e.g. os, path, http, net, crypto; python-stdlib-module: 7/51 (14%) already score there, e.g. os, http, zlib, readline, tty; java-stdlib-class: 6/51 (12%) already score there, e.g. process, path, stream, console, url |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 13 | 13 |
| Race condition | 7 | 7 |
| Heisenbug | 15 | 15 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 8.

Source gaps (report only, adopting a source is the owner's call): 8 listed answers the bank lacks; 21 proposed sources exist (design/source-audit/nodejs-core-module.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: test**: first: node:test, added in Node.js 18.0.0, was the first core module that loads only through the node: scheme, because 'test' was already an npm package name and require('test') would resolve to that package.
- **Works on my machine: punycode** (insider): Node veterans bring it up because its DEP0040 deprecation warning shows up in everyone's console via transitive dependencies, though it is still a built-in module.

Contenders:

- Bit Flip: domain: cautionary: The domain module was deprecated in the io.js/Node 1.x era as a flawed error-handling design, yet it still ships with no replacement a decade later.
- Works on my machine: domain: Veterans cite it as the module deprecated since 2015 that was never removed, but it is probably typed sincerely too often to count as a show-off pick.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## nodejs-core-module
_Name a Node.js core module_

Works on my machine:
- [ ] punycode
- [ ] domain
- [ ] sys
- [ ] other: 

Bit Flip:
- [ ] wasi
- [ ] _http_incoming
- [ ] trace_events
- [ ] _http_outgoing
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 21 |
| harvest | done | 1 |
| filter | done | 19 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 39 |
| aliases | done | 5 |
| recall | done | 51 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): _stream_readable, _stream_writable, _stream_duplex, _stream_transform, _stream_passthrough, _stream_wrap.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/nodejs-core-module.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:14 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): _tls_common, _tls_wrap, _linklist, freelist, quic, smalloc.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/nodejs-core-module.md: 4.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
