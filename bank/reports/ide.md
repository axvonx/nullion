# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: IDE, integrated development environment, Studio, Builder, Creator.

## ide

25 candidates; 13 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Processing ⚠ counts said off-by-one | 143 | 89 | 1555 | 1.00 | leak | judge (override) | leak | — |
| Visual Studio | 3 | 67 | 93 | 1.00 | off-by-one | counts | off-by-one | — |
| Eclipse | 2 | 36 | 47 | 0.91 | off-by-one | counts | off-by-one | — |
| Visual Studio Code | 2 | 16 | 77 | 0.87 | npe | counts | off-by-one | — |
| Android Studio | 0 | 10 | 9 | 0.48 | leak | counts | npe | — |
| Arduino IDE | 0 | 5 | 10 | 0.42 | leak | counts | npe | — |
| Code::Blocks | 4 | 0 | 4 | 0.35 | womm | pin | npe | — |
| IntelliJ IDEA ⚠ counts said race | 0 | 0 | 21 | 0.28 | off-by-one | judge (override) | off-by-one | — |
| Pharo | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Squeak | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| KDevelop | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| Lazarus | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Geany | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| GNOME Builder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EiffelStudio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DrJava ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pyzo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xwpe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ninja-IDE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spyder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| juCi++ | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| CPEditor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anjuta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Think C ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Symbolics Genera ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Processing (counts said off-by-one, now leak), IntelliJ IDEA (counts said race, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## ide
_Name an IDE_

Works on my machine:
- [ ] Geany
- [ ] DrJava
- [ ] GNOME Builder
- [ ] Lazarus
- [ ] Code::Blocks
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Think C
- [ ] Squeak
- [ ] Processing
- [ ] EiffelStudio
- [ ] Spyder
- [ ] Visual Studio
- [ ] other: 

Bit Flip:
- [ ] EiffelStudio
- [ ] juCi++
- [ ] CPEditor
- [ ] GNOME Builder
- [ ] DrJava
- [ ] Geany
- [ ] Lazarus
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Symbolics Genera
- [ ] Pharo
- [ ] Squeak
- [ ] Processing
- [ ] Spyder
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 454 |
| harvest | done | 8 |
| filter | done | 116 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 9 |
| obvious | done | 27 |
| recall | failed | 57 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## ide
_Name an IDE_

Works on my machine:
- [ ] Geany
- [ ] DrJava
- [ ] GNOME Builder
- [ ] Lazarus
- [ ] Code::Blocks
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Think C
- [ ] Squeak
- [ ] Processing
- [ ] EiffelStudio
- [ ] Spyder
- [ ] Visual Studio
- [ ] other: 

Bit Flip:
- [ ] EiffelStudio
- [ ] juCi++
- [ ] CPEditor
- [ ] GNOME Builder
- [ ] DrJava
- [ ] Geany
- [ ] Lazarus
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Symbolics Genera
- [ ] Pharo
- [ ] Squeak
- [ ] Processing
- [ ] Spyder
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 454 |
| harvest | done | 8 |
| filter | done | 116 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 9 |
| obvious | done | 27 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 9 |
| precision | pending |  |
| report | pending |  |

## ide
_Name an IDE_

Works on my machine:
- [ ] Geany
- [ ] DrJava
- [ ] GNOME Builder
- [ ] Lazarus
- [ ] Code::Blocks
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Think C
- [ ] Squeak
- [ ] Processing
- [ ] EiffelStudio
- [ ] Spyder
- [ ] Visual Studio
- [ ] other: 

Bit Flip:
- [ ] EiffelStudio
- [ ] juCi++
- [ ] CPEditor
- [ ] GNOME Builder
- [ ] DrJava
- [ ] Geany
- [ ] Lazarus
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Symbolics Genera
- [ ] Pharo
- [ ] Squeak
- [ ] Processing
- [ ] Spyder
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 454 |
| harvest | done | 8 |
| filter | done | 116 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 9 |
| obvious | done | 27 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 557 |
| precision | pending |  |
| report | pending |  |

## ide
_Name an IDE_

Works on my machine:
- [ ] Geany
- [ ] DrJava
- [ ] GNOME Builder
- [ ] Lazarus
- [ ] Code::Blocks
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Think C
- [ ] Squeak
- [ ] Processing
- [ ] EiffelStudio
- [ ] Spyder
- [ ] Visual Studio
- [ ] other: 

Bit Flip:
- [ ] EiffelStudio
- [ ] juCi++
- [ ] CPEditor
- [ ] GNOME Builder
- [ ] DrJava
- [ ] Geany
- [ ] Lazarus
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Symbolics Genera
- [ ] Pharo
- [ ] Squeak
- [ ] Processing
- [ ] Spyder
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 454 |
| harvest | done | 8 |
| filter | done | 116 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 9 |
| obvious | done | 27 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 544 |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 19:44 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/ide.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (juCi++; Geany, Lazarus, Code::Blocks): the owner vets them
- scripts/bank/obvious-draft/ide.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 26, pass B kept 33 of 8176 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/ide-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 53/70 answers have a verified link (76%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 70 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 20 | 20 |
| Memory leak | 5 | 5 |
| Race condition | 17 | 17 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## ide
_Name an IDE_

Works on my machine:
- [ ] Geany
- [ ] DrJava
- [ ] GNOME Builder
- [ ] Lazarus
- [ ] Code::Blocks
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Think C
- [ ] Squeak
- [ ] Processing
- [ ] EiffelStudio
- [ ] Spyder
- [ ] Visual Studio
- [ ] other: 

Bit Flip:
- [ ] EiffelStudio
- [ ] juCi++
- [ ] CPEditor
- [ ] GNOME Builder
- [ ] DrJava
- [ ] Geany
- [ ] Lazarus
- [ ] Anjuta
- [ ] Xwpe
- [ ] Pyzo
- [ ] Symbolics Genera
- [ ] Pharo
- [ ] Squeak
- [ ] Processing
- [ ] Spyder
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 454 |
| harvest | done | 8 |
| filter | done | 116 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 9 |
| obvious | done | 27 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 35 |
| precision | done | 17 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:27 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (121): Absoft Pro Fortran, Adobe Flash Builder, Alice, Allegro Common Lisp, AppCode, Appcelerator Studio, Apple Dylan, Aptana Studio, BASIC-256, Basic4GL, Basic4android, Basic4ppc, Borland C++, Bricx Command Center, CODESYS, CodeCharge Studio, CodeSandbox, Codeanywhere, CodeLobster, DataGrip, DataSpell, Decoda, Dev-Pascal, DevEco Studio, DrRacket, Eclipse Che, Eclipse Theia, Eric, Visual Studio Express for Desktop, Visual Studio Express for Web, Visual Studio Express for Windows, Firebase Studio, FlashDevelop, Free Pascal IDE, FutureBASIC, GLBasic, Gambas, GeneXus, GitHub Codespaces, Google Antigravity, Greenfoot, HiAsm, JCreator, Komodo IDE, LabVIEW, LabWindows/CVI, LiClipse, Liberty BASIC, Light Table, LispWorks, LiveCode, MSEide, Microsoft Small Basic, Microsoft Visual C++, MoSync, MonoD, Morfik, Mule Studio, MyEclipse, NS Basic, Omnis Studio, Open Roberta, Open Watcom, OptimalJ, Oracle Developer Studio, PBASIC Stamp Editor, PHPEclipse, PHPEdit, PIDA, Padre, PascalABC.NET, Pelles C IDE, Poplog, PowerBuilder, FDT, PureBasic, PyScripter, QDevelop, QuickBASIC, QuickC, QuickPascal, RadRails, Rapid PHP Editor, RapidQ, Raptor, RustRover, SASM, Scratch, SharpDevelop, Simply Fortran, SlickEdit, SoftBench, SourceLair, Sun Java Studio Creator, Swift Playgrounds, Turbo C++, Turbo Delphi, U++ TheIDE, VX-REXX, Virtual Pascal, Visual Basic, Visual Basic Express, Visual C# Express, Visual C++ Express, Visual Café, Visual Eiffel, Visual InterDev, Visual J# Express, Visual J++, Visual LANSA, Visual Prolog, Visual Studio Community, VisualAge, VisualFBEditor, Wing IDE, Xojo, Zend Studio, ZeroBrane Studio, jGRASP, CA-Realizer, Cubic IDE.
- Folded into an existing answer as an alias (1): Genera -> Symbolics Genera.
- Rejected to design/inbox-rejected/ide.md: 10.
- Left for you in the Inbox: 34 (34 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:17 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): D for Xcode (A plugin for Xcode adding D language support, not a standalone IDE. The scope spec excludes plugins and extensions.))

- Accepted into their suggested tiers as (auto), no source names them (40): CoCalc, CodeWright, Eclipse CDT, Etoys, Flowcode, Hackety Hack, Kojo, MIT App Inventor, Oracle Solaris Studio, Rational R1000, SmallBASIC, Snap!, Toad for Oracle, Understand, Uniface, VisualFBEditor / WinFBE, Zed, CSPro, DialogOS, Actor-Lab, Adobe ColdFusion Builder, AgentCubes, AgentSheets, BlackBox Component Builder, CPN-AMI, Catrobat, FastTrack Automation Studio, IBM Rational Business Developer, IBM Rational Software Architect, Illumination Software Creator, Kodu Game Lab, MCU 8051 IDE, Microsoft Robotics Developer Studio, IBM Rational Application Developer, SAP NetWeaver Developer Studio, StarLogo, Visual Logic, Visual Studio Express for Windows Phone, Visual Web Developer Express, Xerox Development Environment.
- Folded into an existing answer as an alias (3): IntelliJ IDEA Community Edition -> IntelliJ IDEA, IntelliJ IDEA Ultimate Edition -> IntelliJ IDEA, Metrowerks CodeWarrior Pro for Java -> CodeWarrior.
- Rejected to design/inbox-rejected/ide.md: 5.
- Left for you in the Inbox: 16 (16 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:24 UTC (Sonnet; precision check 7/10, second sample 9/10; flagged (stayed in the Inbox): IBM Rational Software Modeler (A UML modeling tool, not an editor with build and debug; listed in the IDE category but it is not an IDE for programming.); Rodin Platform (Eclipse-based modelling and proof tool for Event-B; a formal-methods tool, not a programming IDE with build and debug.); Adobe Dreamweaver (Dreamweaver is a web design/HTML editor, though listed on the Wikipedia IDE list; borderline. Listed on the Wikipedia IDE list and comparison, so accept as a named product; tier leak is slightly high, race fits better.); CodePen (Online social code playground/front-end editor, not generally an IDE; listed on the Wikipedia IDE list but it is a browser snippet sandbox rather than a project IDE with build/debug. Borderline, rejected.))

- Accepted into their suggested tiers as (auto), no source names them (35): JDoodle, Oracle Forms, ToonTalk, ASP.NET Web Matrix, Architect, Carbide.c++, Codea, Dashcode, DataFlex, EasyEclipse, GPHPEdit, Keysight VEE, LANSA, LINQPad, Macintosh Common Lisp, Macintosh Programmer's Workshop, Maestro I, MetaCard, Visual Studio Express, Microsoft WebMatrix, MolIDE, Oracle SQL Developer, PL/SQL Developer, PeopleTools, Project Builder, QB64, RKWard, Script Debugger, Strongtalk, TeXnicCenter, TeXstudio, Text Adventure Development System, Turbo C Sharp, Visual Smalltalk Enterprise, XMLSpy.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/ide.md: 4.
- Left for you in the Inbox: 26 (26 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:13 UTC (Sonnet; its 18 unsure to Opus, which answered 18; precision check 9/10; flagged (stayed in the Inbox): Eclipse JDT (Java Development Tools is a plugin/component of Eclipse, not a separate IDE; out per plugins/components rule.))

- Accepted into their suggested tiers as (auto), no source names them (19): Adobe Dreamweaver, CodePen, GAMA Platform, Google Cloud Shell, ScratchJr, Turtlestitch, Ada Programming Support Environment, AppleScript Editor, Impromptu, Oracle Enterprise Pack for Eclipse, PSeInt, PythonAnywhere, Revolution, RoboMind, Smile, Stagecast Creator, Visual Objects, Xilinx ISE, Zembly.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ide.md: 6.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:31 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Positron, SEGGER Embedded Studio, StackBlitz, Think Pascal.
- Folded into an existing answer as an alias (1): Eclipse JDT -> Eclipse.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ide.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:44 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (33): AIDE, Clarion, Codenvy, CrossWorks, Glitch, JetBrains Fleet, Kiro, Koding, Lapce, MCUXpresso IDE, Momentics, Mu, PSoC Creator, PearAI, Quartus Prime, Simplicity Studio, Smalltalk/V, Studio 5000, TIA Portal, Tizen Studio, Trae, Turbo Basic, TwinCAT, Visual FoxPro, VisualAge Smalltalk, Vivado, Void, WeChat DevTools, WebSphere Studio Application Developer, WinDev, Wind River Workbench, Windsurf, e² studio.
- Folded into an existing answer as an alias (1): Visual C++ 6.0 -> Microsoft Visual C++.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ide.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
