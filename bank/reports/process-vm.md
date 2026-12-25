# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: bytecode, virtual machine, VM.

## process-vm

74 candidates; 39 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| JVM | 1 | 303 | 71 | 1.00 | off-by-one | counts | off-by-one | — |
| eBPF ⚠ counts said off-by-one | 2 | 8 | 15 | 0.93 | leak | judge (override) | leak | — |
| HotSpot | 0 | 13 | 8 | 0.74 | npe | counts | npe | — |
| Dalvik | 0 | 25 | 8 | 0.74 | npe | counts | npe | — |
| CLR | 2 | 6 | 3 | 0.71 | off-by-one | judge | off-by-one | — |
| BEAM | 0 | 3 | 9 | 0.57 | off-by-one | judge | off-by-one | — |
| PyPy | 0 | 3 | 9 | 0.57 | leak | judge | leak | — |
| CPython | 0 | 2 | 12 | 0.57 | npe | counts | off-by-one | — |
| V8 | 0 | 4 | 6 | 0.55 | npe | judge | npe | — |
| Lua | 0 | 4 | 3 | 0.46 | off-by-one | judge | off-by-one | — |
| GraalVM | 0 | 2 | 3 | 0.38 | leak | judge | leak | — |
| Dis | 1 | 0 | 2 | 0.37 | heisenbug | judge | heisenbug | — |
| Mono | 0 | 1 | 3 | 0.32 | leak | judge | leak | — |
| Da Vinci Machine | 0 | 3 | 1 | 0.32 | heisenbug | judge | heisenbug | — |
| MicroPython | 0 | 1 | 2 | 0.28 | leak | judge | leak | — |
| Tamarin | 0 | 1 | 2 | 0.28 | heisenbug | judge | heisenbug | — |
| Jikes RVM | 0 | 2 | 1 | 0.27 | heisenbug | judge | heisenbug | — |
| SpiderMonkey | 0 | 0 | 3 | 0.22 | leak | judge | leak | — |
| Apache Harmony | 0 | 1 | 1 | 0.21 | heisenbug | judge | heisenbug | — |
| Squirrel | 0 | 3 | 0 | 0.21 | race | judge | race | — |
| K virtual machine | 0 | 0 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| Squawk virtual machine | 0 | 2 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Tcl | 0 | 2 | 0 | 0.17 | race | judge | race | — |
| Android Runtime | 0 | 0 | 1 | 0.11 | npe | judge | npe | — |
| LuaJIT | 0 | 0 | 1 | 0.11 | leak | judge | leak | — |
| Espruino | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| Warren Abstract Machine | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| HHVM | 0 | 1 | 0 | 0.11 | leak | judge | leak | — |
| OpenJ9 | 0 | 1 | 0 | 0.11 | race | judge | race | — |
| Kaffe | 0 | 1 | 0 | 0.11 | race | judge | race | — |
| Parrot virtual machine | 0 | 1 | 0 | 0.11 | womm | pin | heisenbug | — |
| Maxine Virtual Machine | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| SableVM | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| TakaTuka | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| TinyVM | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Rhino ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CircuitPython ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CHIP-8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CLISP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rubinius ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stackless Python ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JRockit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Z-machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JamVM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IKVM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chakra ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JerryScript ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MoarVM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NekoVM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| P-code machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Glulx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dalvik Turbo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JamaicaVM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LeJOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Transterpreter | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| SECD machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jupiter JVM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mac OS Runtime for Java ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Java Virtual Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mika VM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NanoVM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SuperWaba ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wonka VM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unladen Swallow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zend Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ocamlrun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wren ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SCUMM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Move VM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| classic BPF ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GNU Guile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SWEET16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jinitiator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AML interpreter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): eBPF (counts said off-by-one, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## process-vm
_Name a bytecode virtual machine_

Works on my machine:
- [ ] Parrot virtual machine
- [ ] Z-machine
- [ ] Kaffe
- [ ] Dalvik
- [ ] other: 

Bit Flip:
- [ ] Transterpreter
- [ ] Squawk virtual machine
- [ ] Wonka VM
- [ ] AML interpreter
- [ ] SWEET16
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 13 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 15 |
| aliases | done | 12 |
| recall | failed | 63 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## process-vm
_Name a bytecode virtual machine_

Works on my machine:
- [ ] Parrot virtual machine
- [ ] Z-machine
- [ ] Kaffe
- [ ] Dalvik
- [ ] other: 

Bit Flip:
- [ ] Transterpreter
- [ ] Squawk virtual machine
- [ ] Wonka VM
- [ ] AML interpreter
- [ ] SWEET16
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 13 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 15 |
| aliases | done | 12 |
| recall | failed | 2 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## process-vm
_Name a bytecode virtual machine_

Works on my machine:
- [ ] Parrot virtual machine
- [ ] Z-machine
- [ ] Kaffe
- [ ] Dalvik
- [ ] other: 

Bit Flip:
- [ ] Transterpreter
- [ ] Squawk virtual machine
- [ ] Wonka VM
- [ ] AML interpreter
- [ ] SWEET16
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 13 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 15 |
| aliases | done | 12 |
| recall | failed | 44 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## process-vm
_Name a bytecode virtual machine_

Works on my machine:
- [ ] Parrot virtual machine
- [ ] Z-machine
- [ ] Kaffe
- [ ] Dalvik
- [ ] other: 

Bit Flip:
- [ ] Transterpreter
- [ ] Squawk virtual machine
- [ ] Wonka VM
- [ ] AML interpreter
- [ ] SWEET16
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 13 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 15 |
| aliases | done | 12 |
| recall | done | 60 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 3 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/process-vm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Transterpreter; Parrot virtual machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 67, pass B kept 66 of 498 harvested lines |
| obvious coverage | PASS | 23/23 obvious answers accepted |
| head recall | PASS | head 25/28 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 47/77 (61%); 30 Inbox-only, 0 added to the Inbox; misses: Zing, mruby, Emacs Lisp bytecode, Ignition, QuickJS, Hermes, Duktape, LLInt, Squeak, Pharo, Racket BC, Cog ... (design/recall/process-vm-probe.md) |
| link coverage | PASS | 62/81 answers have an article (0 found now) (77%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 81 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | programming-language: 14/81 (17%) already score there, e.g. lua, webassembly, android runtime, graalvm, chip-8 |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 12 | 12 |
| Race condition | 21 | 21 |
| Heisenbug | 31 | 31 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 33.

Source gaps (report only, adopting a source is the owner's call): 31 listed answers the bank lacks; 15 proposed sources exist (design/source-audit/process-vm.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Transterpreter**: A real occam-pi bytecode VM from the University of Kent for concurrency research and small robots, which almost no one would type.
- **Works on my machine: Parrot virtual machine** (joke): Showoffs type it for the Perl 6 VM that was long hyped and then eclipsed, a name tied to the Monty Python dead parrot gag and the 2001 O'Reilly April Fools' Python/Perl merger.

Contenders:

- Bit Flip: SWEET16: Wozniak's 16-bit interpreter in the Apple II Integer BASIC ROM is a real, verifiable and little-known mini-VM, but hobbyist retro circles do know it.
- Bit Flip: Squawk virtual machine: Sun's mostly-Java-in-Java VM for Sun SPOT and small devices is real and obscure, though Java insiders may have heard of it.
- Bit Flip: Wonka VM: Acunia's embedded JVM is real but very obscure and hard to verify beyond a few old references.
- Works on my machine: Z-machine: Infocom's portable text-adventure VM is a deep cut that hackers and interactive-fiction fans cite, but it is a fairly well-known answer and may count as sincere.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## process-vm
_Name a bytecode virtual machine_

Works on my machine:
- [ ] Parrot virtual machine
- [ ] Z-machine
- [ ] Kaffe
- [ ] Dalvik
- [ ] other: 

Bit Flip:
- [ ] Transterpreter
- [ ] Squawk virtual machine
- [ ] Wonka VM
- [ ] AML interpreter
- [ ] SWEET16
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 13 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 15 |
| aliases | done | 12 |
| recall | done | 12 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:26 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (48): Emacs Lisp bytecode, mruby, V8's Ignition, QuickJS, Hermes, Duktape, LLInt, Squeak, Racket BC, Pharo, Self, Smalltalk-80, Wasmer, WasmEdge, wasm3, wasmi, WAMR, uBPF, rbpf, Solana sBPF, Algorand AVM, TON Virtual Machine, Cairo VM, Java Card VM, Guile VM, Zing, Cog, wazero, eBPF for Windows, Pawn AMX, .NET nanoFramework, TADS VM, Apple SWEET16, Blackdown Java, CACAO, Portable.NET, Inferno, MSJVM, Nashorn, P-Code, Scheme 48, Spin interpreter, Sun CVM, TIMI, VMKit, Waba, XS, O-code machine.
- Folded into an existing answer as an alias (4): HotSpot JVM -> HotSpot, .NET -> CLR, .NET Core -> CoreCLR, .NET Framework -> CLR.
- Rejected to design/inbox-rejected/process-vm.md: 7.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:45 UTC (Sonnet; precision check 4/5; flagged (stayed in the Inbox): SWI-Prolog (SWI-Prolog is a Prolog system whose runtime uses a VM, but the name is mainly the language implementation. The source (a comparison of application virtualization) is weak evidence, and the scope favors naming the VM, not the language system. Reject.))

- Accepted into their suggested tiers as (auto), no source names them (4): Squeak Cog, Azul Platform Prime, LibJS, UCSD Pascal P-machine.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/process-vm.md: 0.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:28 UTC (Sonnet; precision check 7/9; flagged (stayed in the Inbox): Adobe Flash Player (The Flash Player is a browser plugin/runtime; the bytecode VM is AVM2/Tamarin, which is the named entry. Flash Player is a product, so it is an alias/wrong kind.); IronPython (IronPython is a Python implementation on the .NET CLR that compiles to CIL and has no VM of its own. It is a language implementation rather than a bytecode VM, so it is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (7): Microsoft P-code, HotRuby, IJVM, Jython, MagLev, phoneME, Strongtalk.
- Folded into an existing answer as an alias (1): MRI -> YARV.
- Rejected to design/inbox-rejected/process-vm.md: 2.
- Left for you in the Inbox: 14 (14 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:48 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 2/5; flagged (stayed in the Inbox): SQLite (SQLite is a database engine. It does have an internal bytecode VM (VDBE), but the answer names the database rather than the VM, so it is out of scope as listed.); Genetix (Genetix is a Wikipedia article in Category:Virtual machines, but the evidence shows only a generic 'Virtual machine' line and no sign it runs bytecode. It is not shown to be a bytecode VM.); StoffelVM [ 3 ] (The name carries a footnote marker '[ 3 ]', a spelling variant of 'StoffelVM'. The listed form is not a clean answer name. I cannot confirm the project's details beyond the source line.))

- Accepted into their suggested tiers as (auto), no source names them (2): Adobe Flash Player, SWI-Prolog.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/process-vm.md: 8.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Smalltalk VM -> Smalltalk-80.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/process-vm.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:48 UTC (Sonnet; its 24 unsure to Opus, which answered 18; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (63): .NET Micro Framework, Adventure Game Interpreter, AngelScript, Another World VM, AtomVM, Berry, Bitcoin Script interpreter, Boa, Categorical Abstract Machine, Chicory, Cintcode, DTrace DIF virtual machine, EFI Byte Code, EraVM, Escargot, FuelVM, G-machine, GameMonkey Script, GraalWasm, Gravity, Harbour, HashLink, Intcode, Janet, Kiesel, Luau, Mozart, NeoVM, Nova, Open Firmware FCode, Papyrus VM, py-evm, Quake III VM, QuakeC VM, QuickJS-NG, RarVM, SCI, SQLite VDBE, SUPER-CHIP, Sierra Creative Interpreter, TrueType bytecode interpreter, Umka, UnrealScript VM, Uxn, YAP, evmone, mruby/c, nftables VM, revm, Carakan, EOSVM, FDVM, QtScript, Spacemesh Virtual Machine, Swam, TWVM, VMIR, WAKit, WAVM, Wagon, Warpy, Wizard Research Engine, py-wasm.
- Folded into an existing answer as an alias (1): ZINC Abstract Machine -> ocamlrun.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/process-vm.md: 15.
- Left for you in the Inbox: 13 (13 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:21 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): GDScript VM.
- Folded into an existing answer as an alias (2): AGI -> Adventure Game Interpreter, EFI Byte Code virtual machine -> EFI Byte Code.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/process-vm.md: 3.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
