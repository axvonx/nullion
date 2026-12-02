# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: CAD, computer-aided design.

## cad-software

129 candidates; 107 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Autodesk Fusion | 0 | 26 | 95 | 0.80 | npe | counts | npe | — |
| Electric ⚠ counts said npe | 0 | 20 | 38 | 0.80 | race | judge (override) | race | — |
| TARGET ⚠ counts said npe | 0 | 9 | 191 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| FreeCAD ⚠ counts said leak | 0 | 2 | 11 | 0.46 | off-by-one | judge (override) | off-by-one | — |
| SolidWorks ⚠ counts said leak | 0 | 1 | 10 | 0.38 | off-by-one | judge (override) | off-by-one | — |
| CATIA | 0 | 1 | 4 | 0.30 | npe | judge | npe | — |
| Open Cascade Technology | 0 | 1 | 4 | 0.30 | race | judge | race | — |
| FastCAD | 0 | 2 | 1 | 0.27 | race | judge | race | — |
| AutoCAD | 0 | 1 | 2 | 0.24 | off-by-one | judge | off-by-one | — |
| ICAD | 0 | 1 | 2 | 0.24 | heisenbug | judge | heisenbug | — |
| Euclid | 0 | 1 | 1 | 0.20 | heisenbug | judge | heisenbug | — |
| Magic | 0 | 1 | 1 | 0.20 | race | judge | race | — |
| OpenSCAD | 0 | 0 | 5 | 0.20 | npe | judge | npe | — |
| Grasshopper 3D | 0 | 0 | 5 | 0.20 | race | judge | race | — |
| Autodesk Inventor | 0 | 0 | 3 | 0.15 | npe | judge | npe | — |
| CADAM | 0 | 1 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Caddie | 0 | 1 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| MEDUSA4 | 0 | 1 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Proteus Design Suite | 0 | 1 | 0 | 0.12 | race | judge | race | — |
| QCAD | 0 | 1 | 0 | 0.12 | race | judge | race | — |
| Computervision | 0 | 1 | 0 | 0.12 | race | judge | race | — |
| HiCAD | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Tinkercad | 0 | 0 | 1 | 0.08 | npe | judge | npe | — |
| Reflex | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| ACIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alibre Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Altium Designer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Archicad ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ArtiosCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AutoSketch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Autodesk Revit ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Autodesk Alias ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Autotrax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AVEVA PDMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BRL-CAD | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| BricsCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| C3D Toolkit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CADKEY ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CADSTAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cadwork ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cimatron ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Claris CAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CircuitMaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CorelCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Creo Parametric ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DAC-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DataCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DesignSpark Mechanical ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DesignSpark PCB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DipTrace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EAGLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EasyEDA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Form-Z ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FreePCB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fritzing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gEDA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GstarCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| I-DEAS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ICEM Surf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IntelliCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IRONCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KeyCreator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KiCad ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| LeoCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LibreCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MacDraft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mastercam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MicroStation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NI Ultiboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NI Multisim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Onshape ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OrCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| P-CAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Parasolid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pcb-rnd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PowerCADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pro/DESKTOP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pulsonix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rhinoceros 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Romulus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ShapeManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shapr3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Siemens NX ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SketchUp ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Solid Edge ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SolidThinking ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SolveSpace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SpaceClaim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Specctra ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sweet Home 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| T-FLEX CAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tekla Structures ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TopoR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TurboCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UNISURF | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Upverter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vectorworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VariCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VisualARQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WorkNC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XCircuit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZWCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tebis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GenerativeComponents ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chief Architect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cobalt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RUCAPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sonata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Geometric Kernel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MPDS4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CR-5000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CR-8000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FORAN System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LTspice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Advanced Design System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gable CAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AutoCAD Architecture ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RattleCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Autodesk 123D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ASD OptiPlant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenVSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Applicon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCALD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digigraphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Archimedes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visioncivil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ColorCAM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delcam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Electric (counts said npe, now race), FreeCAD (counts said leak, now off-by-one), SolidWorks (counts said leak, now off-by-one), TARGET (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## cad-software
_Name a CAD program_

Works on my machine:
- [ ] SolveSpace
- [ ] Parasolid
- [ ] gEDA
- [ ] BRL-CAD
- [ ] OpenSCAD
- [ ] Open Cascade Technology
- [ ] Tinkercad
- [ ] ACIS
- [ ] other: 

Bit Flip:
- [ ] DAC-1
- [ ] Romulus
- [ ] UNISURF
- [ ] SCALD
- [ ] Digigraphics
- [ ] Cobalt
- [ ] MPDS4
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 10 |
| filter | done | 52 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 17 |
| aliases | done | 33 |
| recall | failed | 61 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## cad-software
_Name a CAD program_

Works on my machine:
- [ ] SolveSpace
- [ ] Parasolid
- [ ] gEDA
- [ ] BRL-CAD
- [ ] OpenSCAD
- [ ] Open Cascade Technology
- [ ] Tinkercad
- [ ] ACIS
- [ ] other: 

Bit Flip:
- [ ] DAC-1
- [ ] Romulus
- [ ] UNISURF
- [ ] SCALD
- [ ] Digigraphics
- [ ] Cobalt
- [ ] MPDS4
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 10 |
| filter | done | 52 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 17 |
| aliases | done | 33 |
| recall | failed | 36 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-02 23:44 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (UNISURF; BRL-CAD): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 149, pass B kept 150 of 1592 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | head 27/36 well-known probe answers playable (75%, bar 75% for claude-sonnet-5-5); all depths 50/78 (64%); 28 Inbox-only, 0 added to the Inbox; misses: DraftSight, progeCAD, CoCreate, CadQuery, build123d, CQ-editor, ImplicitCAD, OpenJSCAD, Allplan, BlenderBIM, Allegro, Cadence Virtuoso ... (design/recall/cad-software-probe.md) |
| link coverage | PASS | 122/124 answers have an article (122 found now) (98%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 124 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 12 | 12 |
| Race condition | 66 | 66 |
| Heisenbug | 31 | 31 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 50.

Source gaps (report only, adopting a source is the owner's call): 29 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/cad-software.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: UNISURF**: Pierre Bézier's late-1960s Renault surface-design system, where Bézier curves were first used in CAD; it is real and well documented, but almost nobody would type it.
- **Works on my machine: BRL-CAD** (insider): Mike Muuss's US Army Ballistic Research Lab solid-modeling system dates to 1979 and is open-sourced, and insiders cite it as the oldest still-active open-source CAD to show they know the field's roots.

Contenders:

- Bit Flip: Romulus: Shape Data's 1970s system was the first commercial B-rep solid modeler and the ancestor of Parasolid, but it is deep history that almost no one would type.
- Bit Flip: Digigraphics: Itek's early-1960s light-pen CAD system is real and little known, so it is a very unlikely answer.
- Bit Flip: SCALD: Stanford's Structured Computer-Aided Logic Design system, later used by Valid Logic, is a verifiable but near-forgotten EDA ancestor.
- Works on my machine: Magic: Berkeley's VLSI layout editor, famed in chip-design circles for being the tool Ousterhout built before Tcl, so chip people type it to signal depth, but its in-joke reputation is thin.
- Works on my machine: SolveSpace: The tiny, elegant open-source parametric modeler is a hacker favorite, but HN readers may type it sincerely so it may not pass the sincerity test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cad-software
_Name a CAD program_

Works on my machine:
- [ ] SolveSpace
- [ ] Parasolid
- [ ] gEDA
- [ ] BRL-CAD
- [ ] OpenSCAD
- [ ] Open Cascade Technology
- [ ] Tinkercad
- [ ] ACIS
- [ ] other: 

Bit Flip:
- [ ] DAC-1
- [ ] Romulus
- [ ] UNISURF
- [ ] SCALD
- [ ] Digigraphics
- [ ] Cobalt
- [ ] MPDS4
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 10 |
| filter | done | 52 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 17 |
| aliases | done | 33 |
| recall | done | 38 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 0 |
| report | running |  |
