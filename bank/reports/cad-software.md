# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: CAD, computer-aided design.

## cad-software

132 candidates; 107 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Fusion 360 | 0 | 26 | 95 | 0.80 | npe | counts | npe | — |
| Electric ⚠ counts said npe | 0 | 20 | 38 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| TARGET 3001 ⚠ counts said npe | 0 | 9 | 191 | 0.76 | heisenbug | judge (override) | heisenbug | — |
| OrthoGraph ⚠ counts said npe | 0 | 12 | 16 | 0.71 | heisenbug | judge (override) | heisenbug | — |
| FreeCAD ⚠ counts said leak | 0 | 2 | 11 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| SolidWorks ⚠ counts said leak | 0 | 1 | 10 | 0.37 | off-by-one | judge (override) | off-by-one | — |
| C3D Toolkit | 0 | 1 | 8 | 0.35 | race | judge | race | — |
| PDMS | 0 | 3 | 1 | 0.29 | race | judge | race | — |
| OpenCASCADE | 0 | 1 | 4 | 0.28 | race | judge | race | — |
| CATIA | 0 | 1 | 4 | 0.28 | npe | judge | npe | — |
| FastCAD | 0 | 2 | 1 | 0.25 | race | judge | race | — |
| AutoCAD | 0 | 1 | 2 | 0.23 | off-by-one | judge | off-by-one | — |
| ICAD | 0 | 1 | 2 | 0.23 | heisenbug | judge | heisenbug | — |
| Grasshopper 3D | 0 | 0 | 5 | 0.20 | leak | judge | leak | — |
| OpenSCAD | 0 | 0 | 5 | 0.20 | npe | judge | npe | — |
| Euclid | 0 | 1 | 1 | 0.18 | heisenbug | judge | heisenbug | — |
| Magic | 0 | 1 | 1 | 0.18 | race | judge | race | — |
| Inventor | 0 | 0 | 3 | 0.15 | npe | judge | npe | — |
| Rhino | 0 | 0 | 2 | 0.12 | leak | judge | leak | — |
| CADAM | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Caddie | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Medusa | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Proteus Design Suite | 0 | 1 | 0 | 0.11 | race | judge | race | — |
| QCAD | 0 | 1 | 0 | 0.11 | leak | judge | leak | — |
| HiCAD | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| NX | 0 | 0 | 1 | 0.08 | npe | judge | npe | — |
| Tinkercad | 0 | 0 | 1 | 0.08 | npe | judge | npe | — |
| Reflex | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Sketchpad | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| ACIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alibre Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Altium Designer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ArchiCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Archimedes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArtiosCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AutoCAD Architecture ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AutoSketch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Revit ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Alias ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Autotrax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRL-CAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BricsCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LeoCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CADKEY ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CADSTAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cadwork ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chief Architect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cimatron ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Claris CAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CorelCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Creo ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DAC-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DataCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DesignSpark Mechanical ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DesignSpark PCB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digital Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DipTrace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eagle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EasyEDA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Form-Z ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FreePCB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fritzing ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gEDA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GenerativeComponents ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GstarCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| I-DEAS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICEM Surf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IntelliCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IRONCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KeyCreator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KiCad ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| LibreCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MacDraft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroStation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mastercam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NI Ultiboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MPDS4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OrCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Onshape ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OpenVSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| P-CAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pcb-rnd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PowerCADD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pro/DESKTOP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pulsonix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Romulus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Russian Geometric Kernel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ShapeManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shapr3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SketchUp ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Solid Edge ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SolidThinking ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SolveSpace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SpaceClaim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sweet Home 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| T-FLEX CAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tebis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tekla Structures ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TopoR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TurboCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UNISURF | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Upverter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VariCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vectorworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VisualARQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XCircuit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZWCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cobalt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FORAN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gable CAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sonata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RUCAPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WorkNC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CircuitMaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digital Geometric Kernel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allplan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FINE MEP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Autodesk 123D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RattleCAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASD OptiPlant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LTspice ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NI Multisim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Parasolid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SCALD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Specctra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digigraphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CR-8000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CR-5000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Advanced Design System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Salome ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TransMagic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ABViewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Electric (counts said npe, now heisenbug), FreeCAD (counts said leak, now off-by-one), SolidWorks (counts said leak, now off-by-one), TARGET 3001 (counts said npe, now heisenbug), OrthoGraph (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:41 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- 1 aliases claimed by two candidates were kept on one only: Russian Geometric Kernel (of C3D Toolkit, kept by Russian Geometric Kernel)
- Bit Flip / Works on my machine are PRELIMINARY (UNISURF; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 175, pass B kept 179 of 1663 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | head 13/16 well-known probe answers playable (81%, bar 80% for claude-sonnet-5-5); all depths 52/80 (65%); 21 Inbox-only, 7 added to the Inbox; misses: DraftSight, CadQuery, build123d, CQ-editor, ImplicitCAD, OpenJSCAD, BlenderBIM, Revit Structure, Allegro, CGAL, Manifold, truck ... (design/recall/cad-software-probe.md) |
| link coverage | PASS | 113/129 answers have an article (113 found now) (88%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 129 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 17 | 17 |
| Race condition | 43 | 43 |
| Heisenbug | 55 | 55 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 51.

Source gaps (report only, adopting a source is the owner's call): 28 listed answers the bank lacks; 19 proposed sources exist (design/source-audit/cad-software.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: UNISURF**: Pierre Bézier's 1960s Renault surface-design system is real and well documented, but almost nobody would type it.
- **Works on my machine: none**: No candidate passes all three tests: the famous names are sincere answers, and the deep cuts (Parasolid, gEDA, SolveSpace) are specialist knowledge without a nameable in-joke reputation.

Contenders:

- Bit Flip: SCALD: Stanford's Structured Computer Aided Logic Design system, later used at Valid Logic, is a real but nearly forgotten EDA ancestor.
- Bit Flip: Romulus: The 1970s Shape Data solid modeler was an ancestor of Parasolid, so it is verifiable but almost no one would think of it.
- Bit Flip: DAC-1: GM and IBM's 1960s Design Augmented by Computers is a landmark system, but it is more recalled by historians than typed.
- Works on my machine: BRL-CAD: Mike Muuss's US Army solid modeler, from 1979 and among the oldest open-source projects, is a hacker-lore deep cut, but it is close to specialist trivia.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cad-software
_Name a CAD program_

Works on my machine:
- [ ] SolveSpace
- [ ] BRL-CAD
- [ ] Parasolid
- [ ] Open Cascade Technology
- [ ] gEDA
- [ ] OpenSCAD
- [ ] Tinkercad
- [ ] other: 

Bit Flip:
- [ ] Sketchpad
- [ ] UNISURF
- [ ] DAC-1
- [ ] SCALD
- [ ] Caddie Professional
- [ ] Romulus
- [ ] Medusa
- [ ] ShapeManager
- [ ] MEDUSA4
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 10 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 12 |
| aliases | done | 23 |
| recall | done | 72 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:27 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (90): DraftSight, CadQuery, build123d, ImplicitCAD, BlenderBIM, Allegro, CGAL, Manifold, FeatureCAM, HSMWorks, Civil 3D, SmartPlant 3D, PADL-2, Moi3D, CAD Sketcher, Modelur, Creo Elements/Direct Drafting, progeCAD, CoCreate, CQ-editor, OpenJSCAD, Vectorworks Architect, Revit Structure, LibrePCB, Horizon EDA, Cadence Virtuoso, truck, SMLib, Abaqus/CAE, PowerMill, SolidCAM, AutoCAD Map 3D, OpenRoads, AVEVA E3D, IGDS, Plasticity, Salome, TransMagic, ABViewer, libfive, GibbsCAM, OpenRoads Designer, AutoCAD Plant 3D, ANVIL, SelfCAD, ADEM, Ashlar-Vellum, AutoCAD Electrical, AutoTURN, BAZIS, BoardStation, BrickLink Studio, C3D Modeler, CAESES, Creo Elements/Direct, FREE!ship, IRIT, K3 kernel, K3-Furniture, Kubotek Kosmos, LIRA, LEGO Digital Designer, Micro-Cap, NTP Truboprovod, Oregano, PSpice, Protel, QUCS, Renga, SOLIDS++, SOLIDWORKS Electrical, Valentina, XTrackCAD, ZW3D, gCAD3D, KTechLab, nanoCAD, LIRA-CAD, 123D Circuits, Flux.ai, KOMPAS-3D, Live Home 3D, MagicPlan, OpenROAD, PCon.planner, Silvaco, WorkNC-CAD, Xpedition, atopile, CircuitLogix.
- Folded into an existing answer as an alias (2): Fusion 360 CAM -> Fusion 360, CATIA V4 -> CATIA.
- Rejected to design/inbox-rejected/cad-software.md: 2.
- Left for you in the Inbox: 30 (29 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:07 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Design Compiler (Synopsys logic synthesis tool with no CAD front end; scope excludes synthesis flows without a CAD front end.))

- Accepted into their suggested tiers as (auto), no source names them (10): Computervision, Applicon, COMOS, Cadence Innovus, FreeRouting, Mecabricks, Motor-CAD, Quartus Prime, Vivado, Xilinx ISE.
- Folded into an existing answer as an alias (1): CATIA V1 -> CATIA.
- Rejected to design/inbox-rejected/cad-software.md: 0.
- Left for you in the Inbox: 19 (18 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:12 UTC (Sonnet; precision check 3/6; flagged (stayed in the Inbox): CLO3D (CLO3D is a 3D garment/fashion design tool (CLO, Marvelous Designer); not engineering CAD of precise physical models in the spec's sub-kinds, closer to art/animation. No source line; judged from memory.); ZEISS Reverse Engineering (Reverse-engineering/inspection software for scan-to-CAD; not clearly a CAD program and no source evidence; unsure it exists as a distinct product name.); Qucs-S (Qucs-S is a circuit simulator GUI for SPICE engines (Quite Universal Circuit Simulator); spec excludes pure simulation tools, though it has a schematic editor. Listed in EDA comparison, but primarily simulation.))

- Accepted into their suggested tiers as (auto), no source names them (3): TINA, NI Ultiboard and Multisim, tscircuit.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cad-software.md: 0.
- Left for you in the Inbox: 20 (19 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:26 UTC (Sonnet; precision check 8/10, second sample 6/10; flagged (stayed in the Inbox): 3D Slash (Block-based 3D modeling for beginners and 3D printing. It is listed in the CAD category, but it is a casual voxel-style modeling tool rather than precise engineering design. The scope's Tinkercad precedent argues for member, so this is borderline; leaning false because it lacks precise modeling.); Qucs-S (Qucs-S is a circuit simulator GUI over SPICE engines. The scope excludes pure simulation tools without modeling, although it has a schematic editor. Listed on the EDA comparison page, but it is mainly simulation.); CityEngine (Procedural 3D city generator for urban visualization, not precise engineered CAD; the source line is only '3D modeling software' and it is not in the CAD category.); KOMPAS-Builder (No evidence; the real product is KOMPAS-3D (CAD) and 'KOMPAS-Builder' is not a known name, so likely invented or a variant; unsure it exists.); CLO3D (CLO is 3D garment/fashion design software (apparel simulation), not engineering CAD of precise physical models; no source line; unsure it fits scope.); TINA-TI (TINA-TI is a SPICE-based circuit simulator from TI (TINA-TI listed in EDA comparison); pure simulation, out of scope, and a variant of TINA.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cad-software.md: 2.
- Left for you in the Inbox: 49 (48 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:24 UTC (Sonnet; its 25 unsure to Opus, which answered 25; precision check 8/10, second sample 6/10; below 90%: every accepted line reviewed (11 more, 4 more flagged); flagged (stayed in the Inbox): ZEISS Reverse Engineering (No source line; it is a point-cloud/mesh reverse-engineering and inspection software, not clearly a CAD program, and unsure it exists as a named product.); Zemax (Optical design and ray-tracing simulation software; listed only in the CAE category, not CAD; closer to analysis tool out of scope.); Scan2CAD (In Wikipedia CAD category, but it is a raster-to-vector conversion tool, not a program for designing models; borderline. Treated as a converter, not CAD. Tier would be race at best.); STAAD (Structural analysis and design software (CAE), primarily analysis rather than precise drawing/modeling; out as pure analysis tool. Tier would be race.); CLO3D (No source evidence; CLO3D (CLO) is 3D garment/fashion design and simulation software, not CAD for precise models of physical engineered things in the scope; a fashion/art-oriented tool. Tier also off.); DriveWorks (Design automation add-on for SOLIDWORKS (configurator/rules engine), not itself a CAD program; borderline, treated as an add-on tool. Tier would be heisenbug-ish.); 3D Slash (Block-based 3D modeling tool for beginners, closer to a toy/art tool than precise engineering CAD, though listed in the Wikipedia CAD category; similar to Tinkercad it could count, but it is weak. Leaning out.); Gmsh (Finite-element mesh generator; although it has a built-in CAD-ish geometry module, it is primarily a CAE meshing tool, i.e. analysis pre-processing rather than a CAD program.); Materialise Mimics (Listed in the Wikipedia CAD category, but Mimics is medical image segmentation/3D reconstruction software, not a tool for designing precise models of physical things; borderline, leaning out of scope.); KOMPAS-Builder (No source line; I can't confirm a product by this name exists (KOMPAS-3D is the real Russian CAD, this looks like a variant or invention).))

- Accepted into their suggested tiers as (auto), no source names them (21): Delcam, EEsof, Tecnomatix, Verilog-to-Routing, 3DLDF, 3D Home Architect, 3D Kitchen, ANSA, ASi-Profile, Amapi, Autokon, CAD Overlay, CoolSPICE, Geomagic, Graphisoft MEP Modeler, Makers Empire 3D, PCB-Investigator, Photopia Optical Design Software, SmartCAM, T-Square, VGACAD.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cad-software.md: 17.
- Left for you in the Inbox: 11 (10 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:02 UTC (Sonnet; its 34 unsure to Opus, which answered 29; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): CLO3D (Clo3D is 3D garment/fashion design software, not CAD for precise models of physical engineered things in the scope; listed on Wikipedia CAD history page but it is apparel simulation/art-leaning. Reject.); ATMOS (Listed on Wikipedia CAD history/kernel pages, but ATMOS there is a historical system with no verifiable identity as a CAD program; the article is a disambiguation. Unsure, reject.))

- Accepted into their suggested tiers as (auto), no source names them (68): KOMPAS-Builder, ZEISS Reverse Engineering, Advance Steel, Applicon BRAVO, Arcol, AutoCAD Mechanical, Autodesk Forma, Bentley OpenPlant, CADMATIC, CADWorx, CADian, CAXA, Cascade Studio, Chili3D, Convergence Geometric Modeler, Curv, Dune 3D, EPLAN Electric P8, Fornjot, Fujitsu ICAD, Generic CADD, Gerber AccuMark, Granite, Jw_cad, KLayout, ManifoldCAD, MatrixGold, Maxsurf, NAPA, Ondsel ES, OpenBuildings Designer, OpenPlant Modeler, Optitex, PDGS, Replicad, SDS/2, STRIM, Seamly2D, ShipConstructor, Sketchpad III, Snaptrude, SolidPython, Tanner L-Edit, VersaCAD, Xschem, Zoo Design Studio, exocad, gdsfactory, nTop, pythonOCC, 3DEXPERIENCE, APM Engine, APM Studio, Astree/Foucault2, CR-2000, Calma, Delta Design, ESPRIT, European Solid Modeller (ESM), Alias FreeStyle, OSLO, PRONTO, RSDC APM, STEPEngine, SolidFace, SteamCAD, Teigha Platform, Flux.
- Folded into an existing answer as an alias (1): FINE -> FINE MEP.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cad-software.md: 20.
- Left for you in the Inbox: 14 (13 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:09 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cad-software.md: 8.
- Left for you in the Inbox: 6 (5 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
