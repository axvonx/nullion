# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Python.

## python-builtin

142 candidates; 95 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| set | 4 | 43 | 1618 | 0.93 | off-by-one | counts | npe | — |
| type | 3 | 106 | 915 | 0.93 | off-by-one | counts | off-by-one | — |
| all | 5 | 14 | 1449 | 0.85 | npe | counts | npe | — |
| object | 1 | 75 | 809 | 0.84 | npe | counts | npe | — |
| complex | 1 | 50 | 1509 | 0.84 | npe | counts | npe | — |
| open | 0 | 361 | 2588 | 0.80 | npe | counts | leak | — |
| format | 6 | 17 | 421 | 0.80 | npe | counts | npe | — |
| compile | 1 | 47 | 436 | 0.77 | npe | counts | leak | — |
| map | 0 | 56 | 463 | 0.71 | npe | counts | npe | — |
| locals | 0 | 40 | 613 | 0.69 | npe | counts | leak | — |
| __debug__ | 2 | 18 | 179 | 0.68 | bitflip | pin | heisenbug | — |
| input | 1 | 10 | 797 | 0.66 | npe | counts | off-by-one | — |
| property | 0 | 30 | 441 | 0.65 | npe | counts | npe | — |
| any | 1 | 5 | 721 | 0.60 | npe | counts | npe | — |
| list | 4 | 4 | 141 | 0.60 | npe | counts | off-by-one | — |
| range | 1 | 4 | 763 | 0.59 | npe | counts | off-by-one | — |
| iter | 0 | 11 | 466 | 0.57 | npe | counts | npe | — |
| id | 1 | 13 | 85 | 0.56 | npe | counts | npe | — |
| globals | 0 | 14 | 276 | 0.56 | leak | counts | leak | — |
| print ⚠ counts said leak | 5 | 4 | 36 | 0.55 | off-by-one | judge (override) | off-by-one | — |
| filter | 0 | 10 | 260 | 0.53 | leak | counts | npe | — |
| sorted | 1 | 6 | 50 | 0.47 | leak | counts | npe | — |
| next | 0 | 5 | 198 | 0.45 | leak | counts | npe | — |
| True ⚠ counts said leak | 2 | 1 | 98 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| False ⚠ counts said leak | 1 | 1 | 118 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| max ⚠ counts said leak | 1 | 2 | 31 | 0.37 | off-by-one | judge (override) | off-by-one | — |
| Exception | 0 | 2 | 108 | 0.36 | leak | counts | npe | — |
| enumerate | 0 | 3 | 60 | 0.35 | leak | counts | leak | — |
| slice | 0 | 4 | 37 | 0.35 | leak | counts | leak | — |
| round | 0 | 2 | 84 | 0.34 | leak | counts | npe | — |
| reversed | 0 | 2 | 84 | 0.34 | leak | counts | npe | — |
| eval | 0 | 5 | 25 | 0.34 | leak | counts | leak | — |
| Warning | 1 | 2 | 18 | 0.34 | leak | counts | npe | — |
| bytes | 2 | 0 | 47 | 0.33 | leak | counts | npe | — |
| bin | 0 | 4 | 24 | 0.32 | leak | counts | npe | — |
| abs ⚠ counts said leak | 0 | 5 | 17 | 0.32 | off-by-one | judge (override) | off-by-one | — |
| sum ⚠ counts said race | 0 | 1 | 64 | 0.29 | off-by-one | judge (override) | off-by-one | — |
| len ⚠ counts said race | 0 | 1 | 30 | 0.25 | off-by-one | judge (override) | off-by-one | — |
| min ⚠ counts said race | 1 | 0 | 20 | 0.24 | off-by-one | judge (override) | off-by-one | — |
| super ⚠ counts said race | 0 | 1 | 24 | 0.24 | npe | judge (override) | npe | — |
| None ⚠ counts said race | 0 | 0 | 65 | 0.23 | npe | judge (override) | npe | — |
| exec | 2 | 0 | 5 | 0.22 | leak | judge | leak | — |
| dir | 4 | 0 | 1 | 0.22 | npe | judge | npe | — |
| float ⚠ counts said heisenbug | 0 | 0 | 47 | 0.21 | off-by-one | judge (override) | off-by-one | — |
| callable ⚠ counts said heisenbug | 0 | 1 | 13 | 0.21 | npe | judge (override) | npe | — |
| hash ⚠ counts said heisenbug | 0 | 0 | 42 | 0.21 | npe | judge (override) | npe | — |
| breakpoint | 0 | 1 | 7 | 0.18 | race | judge | race | — |
| oct | 0 | 1 | 4 | 0.15 | npe | judge | npe | — |
| tuple ⚠ counts said heisenbug | 0 | 0 | 10 | 0.13 | npe | judge (override) | npe | — |
| zip | 0 | 0 | 8 | 0.12 | off-by-one | judge | off-by-one | — |
| vars | 0 | 0 | 3 | 0.08 | leak | judge | leak | — |
| dict | 0 | 0 | 2 | 0.06 | npe | judge | npe | — |
| pow | 0 | 0 | 2 | 0.06 | npe | judge | npe | — |
| hex | 0 | 0 | 2 | 0.06 | npe | judge | npe | — |
| ascii | 0 | 0 | 2 | 0.06 | npe | judge | npe | — |
| bool | 0 | 0 | 1 | 0.04 | off-by-one | judge | off-by-one | — |
| ord | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| chr | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| TypeError | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| ModuleNotFoundError | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| OSError | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| int ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| str ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| isinstance ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| repr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| getattr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| hasattr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| memoryview ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| staticmethod ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| classmethod ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| divmod ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| delattr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| setattr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| issubclass ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| bytearray ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| KeyError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| StopIteration ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BaseException ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ValueError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| IndexError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AttributeError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| NameError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ZeroDivisionError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| NotImplementedError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AssertionError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RuntimeError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SyntaxError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ImportError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FileNotFoundError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FileExistsError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PermissionError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConnectionError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TimeoutError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UnicodeDecodeError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UnicodeEncodeError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UnicodeError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MemoryError ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RecursionError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeneratorExit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SystemExit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| KeyboardInterrupt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LookupError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ArithmeticError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UserWarning ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DeprecationWarning ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RuntimeWarning ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| aiter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NotImplemented ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ExceptionGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ResourceWarning ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PendingDeprecationWarning ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| StopAsyncIteration ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UnboundLocalError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ReferenceError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BufferError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ellipsis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| frozenset ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BaseExceptionGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EncodingWarning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PythonFinalizationError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TabError ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BytesWarning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ImportWarning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FutureWarning ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SyntaxWarning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnicodeWarning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnicodeTranslateError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConnectionAbortedError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConnectionResetError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConnectionRefusedError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BrokenPipeError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ChildProcessError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProcessLookupError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InterruptedError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BlockingIOError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IsADirectoryError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NotADirectoryError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FloatingPointError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IndentationError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SystemError ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EOFError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OverflowError ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): print (counts said leak, now off-by-one), len (counts said race, now off-by-one), float (counts said heisenbug, now off-by-one), max (counts said leak, now off-by-one), min (counts said race, now off-by-one), sum (counts said race, now off-by-one), abs (counts said leak, now off-by-one), None (counts said race, now npe), True (counts said leak, now off-by-one), False (counts said leak, now off-by-one), tuple (counts said heisenbug, now npe), super (counts said race, now npe), callable (counts said heisenbug, now npe), hash (counts said heisenbug, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 15/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-07 00:07 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/python-builtin.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (__debug__; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/python-builtin.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 140, pass B kept 142 of 312 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 14/14 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 76/78 (97%); 1 Inbox-only, 1 added to the Inbox; misses: any, anext (design/recall/python-builtin-probe.md) |
| link coverage | WARN | 24/141 answers have an article (24 found now) (17%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 15/20 with acceptable tier |
| answer count | PASS | 141 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | javascript-builtin: 18/141 (13%) already score there, e.g. len, bool, max, min, abs |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 14 | 14 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 53 | 53 |
| Memory leak | 50 | 50 |
| Race condition | 6 | 6 |
| Heisenbug | 17 | 17 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

Source gaps (report only, adopting a source is the owner's call): 2 listed answers the bank lacks; 10 proposed sources exist (design/source-audit/python-builtin.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: __debug__**: oddity: __debug__ is the only non-keyword name that is a SyntaxError to assign to, and running Python with -O sets it to False and compiles away `if __debug__:` blocks and asserts.
- **Works on my machine: none**: the sceptic dropped every proposed pick (below)
- Works on my machine, dropped by the sceptic: NotImplemented: Strongest case against: it is a mid-depth built-in constant that Python players who know operator overloading type sincerely, and the NotImplemented vs NotImplementedError mix-up is a known gotcha rather than a widely recognised in-joke or shibboleth, so it has no nameable reputation as THE clever answer; the case held.

Contenders:

- Bit Flip: Ellipsis: first: Ellipsis and extended slicing were added to Python at the request of the Numeric (NumPy's predecessor) community for multidimensional array slicing such as a[..., 0].
- Works on my machine: Ellipsis: Some insiders name the ... literal to show they know it is a singleton object, but few players have a reputation for doing so.
- Works on my machine: memoryview: Experts bring up the buffer protocol to signal low-level knowledge, but it is too mainstream to be a clear in-joke.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## python-builtin
_Name a Python built-in_

Works on my machine:
- [ ] memoryview
- [ ] frozenset
- [ ] NotImplemented
- [ ] Ellipsis
- [ ] __debug__
- [ ] other: 

Bit Flip:
- [ ] __debug__
- [ ] BaseExceptionGroup
- [ ] PythonFinalizationError
- [ ] EncodingWarning
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 0 |
| filter | done | 43 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 65 |
| aliases | done | 32 |
| recall | done | 81 |
| links | done | 0 |
| precision | done | 16 |
| search | done | 7 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): any, anext.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/python-builtin.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).
