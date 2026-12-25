# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: file format, 3D.

## 3d-model-file-format

54 candidates; 21 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| 3DS | 61 | 109144 | 48656 | 1.00 | off-by-one | counts | npe | — |
| ASE ⚠ counts said off-by-one | 11 | 775 | 28393 | 1.00 | race | judge (override) | race | — |
| OFF ⚠ counts said off-by-one | 7 | 130 | 1847 | 0.93 | race | judge (override) | race | — |
| RAW ⚠ counts said npe | 5 | 72 | 1133 | 0.84 | heisenbug | judge (override) | heisenbug | — |
| STEP | 0 | 181 | 3818 | 0.79 | npe | counts | npe | — |
| BLEND | 1 | 96 | 614 | 0.72 | npe | counts | npe | — |
| M3D ⚠ counts said npe | 0 | 196 | 304 | 0.68 | heisenbug | judge (override) | heisenbug | — |
| X3D | 1 | 26 | 20 | 0.46 | leak | counts | leak | — |
| VRML | 0 | 37 | 7 | 0.38 | womm | pin | — | — |
| STL ⚠ counts said leak | 0 | 6 | 40 | 0.33 | off-by-one | judge (override) | off-by-one | — |
| USD ⚠ counts said race | 0 | 5 | 33 | 0.31 | npe | judge (override) | npe | — |
| IFC | 0 | 14 | 6 | 0.30 | race | counts | leak | — |
| OBJ ⚠ counts said race | 0 | 3 | 19 | 0.25 | off-by-one | judge (override) | off-by-one | — |
| MDC | 0 | 6 | 2 | 0.20 | heisenbug | judge | heisenbug | — |
| C4D | 0 | 5 | 2 | 0.19 | leak | judge | leak | — |
| MS3D | 0 | 5 | 2 | 0.19 | race | judge | race | — |
| CSM | 0 | 1 | 9 | 0.16 | heisenbug | judge | heisenbug | — |
| MDL | 0 | 2 | 4 | 0.16 | leak | judge | leak | — |
| glTF | 0 | 3 | 1 | 0.14 | off-by-one | judge | off-by-one | — |
| DXF | 0 | 2 | 2 | 0.14 | npe | judge | npe | — |
| BVH ⚠ counts said heisenbug | 0 | 0 | 14 | 0.13 | leak | judge (override) | leak | — |
| COLLADA | 0 | 4 | 0 | 0.12 | npe | judge | npe | — |
| AC3D | 0 | 2 | 1 | 0.12 | race | judge | race | — |
| HMP | 0 | 0 | 9 | 0.11 | heisenbug | judge | heisenbug | — |
| PLY | 0 | 0 | 9 | 0.11 | npe | judge | npe | — |
| SMD | 0 | 0 | 6 | 0.09 | race | judge | race | — |
| NFF | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Q3D | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| SIB | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| TER | 0 | 0 | 4 | 0.08 | race | judge | race | — |
| COB | 0 | 0 | 3 | 0.07 | heisenbug | judge | heisenbug | — |
| IQM | 0 | 0 | 3 | 0.07 | heisenbug | judge | heisenbug | — |
| LWS | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| AMF | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| B3D | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| IrrMesh | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| MD5 | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| 3MF | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| MD2 | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| PMX | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Assbin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Assjson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Assxml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FBX ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| LWO ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MD3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MD4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NDO | 0 | 0 | 0 | 0.00 | bitflip | pin | — | — |
| OpenGEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Q3BSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DirectX X ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| XGL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ogre XML ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unreal 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): ASE (counts said off-by-one, now race), BVH (counts said heisenbug, now leak), M3D (counts said npe, now heisenbug), OFF (counts said off-by-one, now race), OBJ (counts said race, now off-by-one), STL (counts said leak, now off-by-one), USD (counts said race, now npe), RAW (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: MD4 (could not verify a 3D format named MD4).

## Re-source report

2026-11-30 08:41 UTC, scripts/bank/resource.py (pipeline v1, 4ac4f77+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 60 -> 60 (0 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 62): 35 -> 35 playable. Still missed (no source names them; add by hand if they belong): U3D, XYZ, Parasolid, PRC, BREP, VTK, GTS, OpenCTM, ACIS SAT, CityGML, NIF, Unreal T3D, 3D Tiles, 3DXML, JT, OpenSceneGraph, Open Inventor, XSI, OpenFlight, 3DMF, LXO, MD5ANIM, ASF/AMC, C3D, OGRE skeleton, Unreal PSA/PSK, HTR.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 4,799 tokens in, 16,341 out; 90 s wall (scope 19s, memory 68s, sources 3s).

### Added, by tier

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (6): JT, IPT, U3D, GTS, DWF, Rhinoceros 3DM.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/3d-model-file-format.md: 2.
- Left for you in the Inbox: 10.

### 2026-12-01 03:10 UTC (Sonnet; precision check 5/6; flagged (stayed in the Inbox): BIP (No source line, and the disambiguation page does not establish a 3D model format. I cannot confirm one exists, so it is out.))

- Accepted into their suggested tiers as (auto), no source names them (5): Draco, E57, PRC, RVM, VDA-FS.
- Folded into an existing answer as an alias (1): Rhino 3DM -> 3DM.
- Rejected to design/inbox-rejected/3d-model-file-format.md: 1.
- Left for you in the Inbox: 3 (2 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:37 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): XSI, GR2.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/3d-model-file-format.md: 0.
- Left for you in the Inbox: 3 (2 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:25 UTC (Sonnet; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): RFA (Revit Family file is a BIM component/family format from Autodesk Revit; it is not primarily a 3D model interchange format, though it holds parametric geometry. Evidence is only a disambiguation page, so I'm unsure it counts as a named 3D model format.); LightWave (LightWave is the software; its formats are LWO (object) and LWS (scene), and LWO is already a scope example. The Wikipedia article is about the program, so this is a program name, not a format.); WINGS 3D (Wings3D is a modelling program, out of scope; its native format is .wings, and the answer names the software, not the format.))

- Accepted into their suggested tiers as (auto), no source names them (52): 3DMF, 3DXML, Blockbench BBMODEL, Bryce BR3, CATPart, CGR, DFF, DUF, FCStd, OpenFlight, Inventor Assembly (IAM), Open Inventor (IV), J3O, LXO, M3G, MDD, MDX, Metasequoia MQO, NIF, NSBTA, OGF, PSA, PSK, PSKX, S3O, SH3D, SKP, SLDASM, SLDPRT, SVF, T3D, TMD, VMD, VOX, VRM, W3D, DirectX XOF, Parasolid X_T, Ogre Mesh, Nexus, LXF, BRRES, CATProduct, OpenCTM, Cal3D, Caligari Object, LDraw, Parasolid, QuickDraw 3D Metafile, RWX, Universal 3D, XVL.
- Folded into an existing answer as an alias (3): dotXSI -> XSI, VRML97 -> VRML, ASCII Drawing Interchange file format -> DXF.
- Rejected to design/inbox-rejected/3d-model-file-format.md: 5.
- Left for you in the Inbox: 71 (68 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:02 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (12): BIP, LDR, NWD, PC2, RBXM, TSCN, Generative Modelling Language, BAM, EGG, MD5CAMERA, Browser Extensible Display Format, Panda3D EGG.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/3d-model-file-format.md: 28.
- Left for you in the Inbox: 75 (72 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): DGN, HIP, CityGML.
- Folded into an existing answer as an alias (1): AutoCAD DXF -> DXF.
- Rejected to design/inbox-rejected/3d-model-file-format.md: 2.
- Left for you in the Inbox: 77 (74 unsure, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:25 UTC (Sonnet; its 61 unsure to Opus, which answered 55; precision check 7/10, second sample 6/10; below 90%: every accepted line reviewed (29 more, 9 more flagged); flagged (stayed in the Inbox): VUE (VUE is a 3D scene creation software (E-on); its file is .vue but the name here is the program, and no evidence of a format list.); ACIS (ACIS is a geometric modeling kernel (library), though it uses .sat files; the name refers to the kernel, not a file format.); ANIMSET_INGAME (Source engine animation set file extension from fileinfo listing; an obscure extension of a game tool, not a commonly named format; not clearly a model format.); PTX (Listed under 3D graphics, but PTX is Leica/Cyclone point cloud scan data and is an ambiguous name; it stores scanned points rather than a model or scene format. Borderline, rejected on unsure grounds.); MRML (MRML is the Multimedia Retrieval Markup Language (image retrieval), and no source lists it as a 3D format. Wikipedia hit is a namesake.); ANIM (No source line; the name is too generic and I can't confirm a 3D format with this name. Likely animation-related but unverified.); SCDOC (No source line, and I can't confirm a 3D model format with this name. Unsure it exists.); PHY (Source Engine .phy is a collision model file, but the answer is a generic abbreviation with no evidence; unsure it counts as a named format.); BREP (Boundary representation is a modelling technique, not a file format; no source line names it as a format.); SKL (No source line; generic skeleton extension used by various tools, not a clear named 3D format.); PTS (Listed on Wikipedia under 3D graphics, but PTS is a point cloud text format (Leica/generic points), not clearly a model format; disambiguation only. Rejected as uncertain.); GEO (No evidence in sources; GEO is ambiguous (Houdini .geo exists but unconfirmed here); unsure, so reject. Memory leak tier too low-implausible.); MSH (No source line; generic mesh extension used by many programs (Gmsh, Ogre), not a single named format; unsure.); ASM (No source line; ASM is Autodesk Inventor/ACIS assembly extension, not a recognized 3D model format name; unsure it qualifies. Tier also wrong.); ARPROJPKG (Apple AR project package (Reality Composer project bundle), a project container rather than a named geometry format; doubtful as an answer.); LVL (Generic extension used for level files in many games; Wikipedia hit is a disambiguation page, not a distinct named 3D model format.))

- Accepted into their suggested tiers as (auto), no source names them (33): DSF, F3D, Inventor Presentation (IPN), RFA, RVT, SDF, SVF2, TILT, VPD, VTX, VVD, eDrawings Assembly (EASM), eDrawings Part (EPRT), Intergraph Standard File Formats, MAP, NUD, NWF, POV, PRT, RBXL, RBXMX, SBFRES, WMB, AREXPORT, IQBLOCKS, MIFRAMES, MIOBJECT, PRIMITIVES, SC4Model, 3DML, XMT, PLOT3D, XVRML.
- Folded into an existing answer as an alias (3): MD5 Anim -> MD5, LightWave -> LWO, ISO 10303-21 -> STEP.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/3d-model-file-format.md: 14.
- Left for you in the Inbox: 27 (24 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:09 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): ASF/AMC, BGEO, DMX, HTR, M2, PCD, SMF, TRC, VTK.
- Folded into an existing answer as an alias (1): X3DB -> X3D.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/3d-model-file-format.md: 1.
- Left for you in the Inbox: 27 (24 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:01 UTC (Sonnet; its 158 unsure to Opus, which answered 79; precision check 9/10; flagged (stayed in the Inbox): PLN (Listed on Wikipedia, but PLN is ArchiCAD's plan/project file (building information model project). That is a CAD project file rather than a dedicated 3D model format, and the evidence is a bare list entry with a namesake disambiguation page. Unsure it fits the scope.))

- Accepted into their suggested tiers as (auto), no source names them (87): BREP, SCDOC, VUE, ASM, PTS, PTX, RBXLX, PEZ, USX, LAWRENCE, MELWORLD, MIPARTICLE, 3D Tiles, 3DMLW, ACIS SAT, Arnold ASS, Abaqus INP, BFRES, BMD, BVA, COPC, CityJSON, Exodus II, Gmsh MSH, I3S, KVX, LAS, mental ray MI, Medit, Minecraft schematic, Mitsuba XML, Nastran BDF, OpenVDB, Qubicle QB, RIB, Reality, SPZ, SU2 mesh, Source MDL, UGRID, VRMA, VRscene, VTU, XDMF, ZTL, binvox, pbrt, 3DV, AN8, ASC, ASF, BCRES, BLOCK.GBX, CKD, CORE3D, DGK, DMT, DPM, DWB, FMZ, GLM, IOB, ITEM.GBX, JAS, JMESH, MIMODEL, MM3D, P3D, PSMODEL, RLF, SCN, SHAPR, SOLID.GBX, TCW, VWX, X_B, Z3D, ZBMX, AVS UCD, Exodus, H5M, HMF, MDPA, MED, Netgen, PERMAS, tetgen.
- Folded into an existing answer as an alias (1): SKB -> SKP.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/3d-model-file-format.md: 176.
- Left for you in the Inbox: 97 (92 unsure, 0 proposed aliases, 5 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (4): OFF (Object File Format) -> OFF, PRIMITIVES_PROCESSED -> PRIMITIVES, LAZ -> LAS, 3D Studio (3DS) -> 3DS.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/3d-model-file-format.md: 10.
- Left for you in the Inbox: 83 (80 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
