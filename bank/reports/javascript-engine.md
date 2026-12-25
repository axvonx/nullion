# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: JavaScript, ECMAScript.

## javascript-engine

12 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| V8 | 0 | 11 | 25 | 0.80 | npe | counts | off-by-one | — |
| SpiderMonkey | 0 | 0 | 5 | 0.40 | off-by-one | judge | off-by-one | — |
| JScript | 0 | 1 | 0 | 0.40 | npe | judge | npe | — |
| JerryScript | 0 | 0 | 2 | 0.40 | womm | pin | leak | — |
| River Trail | 0 | 1 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| QuickJS | 0 | 0 | 1 | 0.25 | npe | judge | npe | — |
| Tamarin | 0 | 0 | 1 | 0.25 | heisenbug | judge | heisenbug | — |
| Rhino | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Nashorn | 0 | 0 | 0 | 0.00 | bitflip | pin | npe | — |
| Chakra ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QtScript ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Espruino ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## javascript-engine
_Name a JavaScript engine_

Works on my machine:
- [ ] Rhino
- [ ] Nashorn
- [ ] Espruino
- [ ] JScript
- [ ] JerryScript
- [ ] Chakra
- [ ] other: 

Bit Flip:
- [ ] Tamarin
- [ ] JScript .NET
- [ ] QtScript
- [ ] Chakra
- [ ] River Trail
- [ ] Espruino
- [ ] JerryScript
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 26 |
| harvest | done | 1 |
| filter | done | 60 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 10 |
| obvious | done | 12 |
| recall | failed | 103 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 03:00 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/javascript-engine.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Nashorn; Rhino, JerryScript): the owner vets them
- scripts/bank/obvious-draft/javascript-engine.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 21, pass B kept 19 of 3574 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | 41/41 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/javascript-engine-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 24/44 answers have a verified link (55%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 44 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 4 | 4 |
| Memory leak | 2 | 2 |
| Race condition | 10 | 10 |
| Heisenbug | 23 | 23 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## javascript-engine
_Name a JavaScript engine_

Works on my machine:
- [ ] Rhino
- [ ] Nashorn
- [ ] Espruino
- [ ] JScript
- [ ] JerryScript
- [ ] Chakra
- [ ] other: 

Bit Flip:
- [ ] Tamarin
- [ ] JScript .NET
- [ ] QtScript
- [ ] Chakra
- [ ] River Trail
- [ ] Espruino
- [ ] JerryScript
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 26 |
| harvest | done | 1 |
| filter | done | 60 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 10 |
| obvious | done | 12 |
| recall | done | 5 |
| dupes | done | 0 |
| links | done | 22 |
| precision | done | 20 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:20 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Escargot, Jsish, MicroQuickJS, Besen, Porffor.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/javascript-engine.md: 14.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/javascript-engine.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:30 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): 42tiny-js, Js2Py, Reeva, YavaShark, starlight, iv, Higgs, Flathead.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/javascript-engine.md: 7.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 02:13 UTC (Sonnet; its 8 unsure to Opus, which answered 4; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Jinter.
- Folded into an existing answer as an alias (1): QuickJS-WASI -> QuickJS.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/javascript-engine.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:34 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): DynJS, Ejscript, IronJS, ScriptEase, YantraJS.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/javascript-engine.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:45 UTC (Sonnet; its 8 unsure to Opus, which answered 6; precision check 8/10, second sample 5/8; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): JSRef (JSRef is a reference interpreter in the JSCert project, a Coq-verified formalization of the spec. It is a research artifact, but I'm not sure it is known as a standalone named engine, so rejected.); Brimstone (No source; Brimstone as a JavaScript engine is not something I can confirm exists. The Wikipedia page is only a disambiguation, so unsure and rejected.); ESMeta (ESMeta is a KAIST tool deriving analyzers/interpreters from the spec; it is a metalanguage toolchain, not a standalone named engine. No source evidence.); Photon (No known JS engine called Photon; the Wikipedia article is a namesake (physics). Not sure it exists.); Continuum (No JS engine named Continuum that I can confirm (Continuum was an ES6 engine in JS by Brandon Benvie; I'm unsure it counts as a notable named implementation). Only a disambiguation page, no source. Unsure, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (13): DMDScript, FESI, Hop.js, InScript, JE, Microvium, PrimJS, SEE, Sobek, Sval, Tachyon, es6draft, eval5.
- Folded into an existing answer as an alias (1): Static Hermes -> Hermes.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/javascript-engine.md: 8.
- Left for you in the Inbox: 12 (12 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:50 UTC (Sonnet; its 10 unsure to Opus, which answered 8; precision check 7/10, second sample 1/2; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): NGS JavaScript Interpreter (NGS is a separate scripting language; I cannot confirm a JavaScript interpreter by this name. Unsure, so reject.); Continuum (Continuum is a JS implementation I cannot confirm exists as an engine; the Wikipedia page is only a disambiguation. Unsure, so reject.); Bali (Bali is a Wikipedia namesake (island); the engine 'Bali' (Ladybird's/another JS engine) is not something I can confirm. Source lines show only 'None'. Unsure, so reject.); Photon (No source line names it and the Wikipedia 'Photon' article is a namesake (physics). I can't confirm a JavaScript engine called Photon exists, so I reject it.))

- Accepted into their suggested tiers as (auto), no source names them (8): Brimstone, JSRef, ArkCompiler JS Runtime, JSExplain, Managed JScript, MetaES, Quad Wheel, S5.
- Folded into an existing answer as an alias (2): SquirrelFish -> JavaScriptCore, Truffle/JS -> GraalJS.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/javascript-engine.md: 1.
- Left for you in the Inbox: 13 (13 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:20 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): NGS JavaScript.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/javascript-engine.md: 4.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
