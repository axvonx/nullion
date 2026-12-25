# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: markup.

## markup-language

175 candidates; 121 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| XML | 2 | 111 | 51 | 0.94 | off-by-one | counts | off-by-one | — |
| HTML | 8 | 6 | 33 | 0.88 | off-by-one | counts | off-by-one | — |
| ConTeXt ⚠ counts said npe | 0 | 8 | 46 | 0.72 | race | judge (override) | race | — |
| LaTeX | 4 | 2 | 19 | 0.70 | npe | counts | off-by-one | — |
| SGML | 2 | 15 | 1 | 0.62 | npe | counts | leak | — |
| SBML ⚠ counts said leak | 0 | 17 | 3 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| SCRIPT | 0 | 4 | 13 | 0.53 | leak | counts | race | — |
| MathML | 0 | 5 | 7 | 0.49 | race | judge | race | — |
| Markdown | 1 | 1 | 9 | 0.45 | off-by-one | judge | off-by-one | — |
| TEI | 0 | 4 | 5 | 0.44 | heisenbug | judge | heisenbug | — |
| SSML | 0 | 4 | 3 | 0.39 | race | judge | race | — |
| Geography Markup Language | 0 | 13 | 0 | 0.38 | leak | counts | race | — |
| SVG | 2 | 2 | 1 | 0.37 | off-by-one | judge | off-by-one | — |
| RuleML | 0 | 6 | 1 | 0.36 | heisenbug | judge | heisenbug | — |
| AIML | 0 | 3 | 3 | 0.36 | race | judge | race | — |
| TeX | 0 | 3 | 2 | 0.32 | npe | judge | npe | — |
| Chemical Markup Language | 0 | 4 | 1 | 0.31 | heisenbug | judge | heisenbug | — |
| ATML | 0 | 2 | 2 | 0.28 | heisenbug | judge | heisenbug | — |
| UIML | 0 | 2 | 2 | 0.28 | heisenbug | judge | heisenbug | — |
| SED-ML | 0 | 6 | 0 | 0.28 | heisenbug | judge | heisenbug | — |
| Predictive Model Markup Language | 0 | 3 | 1 | 0.28 | heisenbug | judge | heisenbug | — |
| reStructuredText | 8 | 0 | 0 | 0.20 | npe | judge | npe | — |
| Atom | 0 | 0 | 4 | 0.18 | npe | judge | npe | — |
| KML | 0 | 1 | 1 | 0.18 | leak | judge | leak | — |
| OMDoc | 0 | 1 | 1 | 0.18 | heisenbug | judge | heisenbug | — |
| DITA | 0 | 2 | 0 | 0.16 | race | judge | race | — |
| MediaWiki | 0 | 0 | 3 | 0.16 | leak | judge | leak | — |
| Texinfo | 2 | 0 | 0 | 0.14 | race | judge | race | — |
| TimeML | 0 | 0 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| OpenMath | 0 | 1 | 0 | 0.10 | race | judge | race | — |
| VRML | 0 | 1 | 0 | 0.10 | race | judge | race | — |
| HDML | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| RSS | 0 | 1 | 0 | 0.10 | npe | judge | npe | — |
| GraphML | 0 | 1 | 0 | 0.10 | race | judge | race | — |
| Akoma Ntoso | 0 | 1 | 0 | 0.10 | race | judge | race | — |
| Augmented Reality Markup Language | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Biological Dynamics Markup Language | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Broadcast Markup Language | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| DCML | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Directory Services Markup Language | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| GeoSciML | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| LOGML | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| MSML | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Music Markup Language | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| R2ML | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| RailML | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| DocBook | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| AsciiDoc | 0 | 0 | 1 | 0.08 | npe | judge | npe | — |
| Typst | 0 | 0 | 1 | 0.08 | npe | judge | npe | — |
| MusicXML | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| VoiceXML | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| WML | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| AutomationML | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Creole ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Org-mode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DokuWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BBCode ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Textile ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| troff | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| POD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nroff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Djot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Txt2tags ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AsciiMath ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XForms ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XUL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TikiWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vimwiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZimWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Muse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Setext | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Texy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MakeDoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SiSU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UDO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fountain ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ruby Document format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RTF ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RUNOFF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scribe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mdoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Information Presentation Facility | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| JATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mallard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinuxDoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HyTime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Generalized Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DTBook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Graffiti Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OPML ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FB2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CellML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Continuous Media Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Haddock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Simple Outline XML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enriched text ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Roff ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Xdime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OOXML ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenDocument ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vimdoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3DML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3DMLW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3DXML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ADDML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AES31 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AIXM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ANPA-1312 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AdsML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AecXML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AgcXML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Analyzed Layout and Text Object ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Attention Profiling Mark-up Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Binary Application Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Business Intelligence Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Business Process Modeling Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Channel Definition Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CityGML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Classification Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Collaborative Application Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Common Compiler Feedback Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DARPA Agent Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DGML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Document Definition Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DisplayML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EDXL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Encoded Archival Description ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enterprise Mashup Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XAML ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Extensible Forms Description Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Extensible MPEG-4 Textual Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FIXatdl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FXG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FXML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FpML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HHCode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hypertext Application Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| International Development Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internationalization Tag Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LandXML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Legal XML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LexML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Assistance Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Music Encoding Initiative ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nested Context Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| News Industry Text Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OAXAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open Scripture Information Standard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenDRIVE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PPML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Precision Graphics Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Provenance Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QuakeML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RIF-CS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RoadXML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SAMI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Speech Application Language Tags ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SrcML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SensorML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SyncML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Theological Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TransducerML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Universal Business Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UsiXML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virtual Human Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XGMML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XSL Formatting Objects ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XDXF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): ConTeXt (counts said npe, now race), SBML (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## markup-language
_Name a markup language_

Works on my machine:
- [ ] Scribe
- [ ] Setext
- [ ] UDO
- [ ] troff
- [ ] Texinfo
- [ ] other: 

Bit Flip:
- [ ] Information Presentation Facility
- [ ] Fountain
- [ ] Enriched text
- [ ] RUNOFF
- [ ] Scribe
- [ ] mdoc
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 55 |
| harvest | done | 1 |
| filter | done | 165 |
| compare | done | 0 |
| escalate | done | 76 |
| merge | done | 11 |
| obvious | done | 23 |
| recall | failed | 76 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## markup-language
_Name a markup language_

Works on my machine:
- [ ] Scribe
- [ ] Setext
- [ ] UDO
- [ ] troff
- [ ] Texinfo
- [ ] other: 

Bit Flip:
- [ ] Information Presentation Facility
- [ ] Fountain
- [ ] Enriched text
- [ ] RUNOFF
- [ ] Scribe
- [ ] mdoc
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 55 |
| harvest | done | 1 |
| filter | done | 165 |
| compare | done | 0 |
| escalate | done | 76 |
| merge | done | 11 |
| obvious | done | 23 |
| recall | done | 6 |
| dupes | done | 0 |
| links | done | 50 |
| precision | failed | 21 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 17:15 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/markup-language.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Information Presentation Facility; Setext, troff): the owner vets them
- scripts/bank/obvious-draft/markup-language.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 89, pass B kept 169 of 1110 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted; skipped: troff (its names match 2 different answers) |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses: ditroff (design/recall/markup-language-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 95/192 answers have a verified link (49%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 191 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 9 | 9 |
| Race condition | 39 | 39 |
| Heisenbug | 123 | 123 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## markup-language
_Name a markup language_

Works on my machine:
- [ ] Scribe
- [ ] Setext
- [ ] UDO
- [ ] troff
- [ ] Texinfo
- [ ] other: 

Bit Flip:
- [ ] Information Presentation Facility
- [ ] Fountain
- [ ] Enriched text
- [ ] RUNOFF
- [ ] Scribe
- [ ] mdoc
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 55 |
| harvest | done | 1 |
| filter | done | 165 |
| compare | done | 0 |
| escalate | done | 76 |
| merge | done | 11 |
| obvious | done | 23 |
| recall | done | 6 |
| dupes | done | 0 |
| links | done | 50 |
| precision | done | 17 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:14 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): SCRIPT (The cited Wikipedia category lines name ECMAScript for XML and Encapsulated PostScript, not SCRIPT. The only other evidence is the 'Script' disambiguation page, which the evidence itself says may be a namesake, and nothing shows SCRIPT as a named markup language. The bare word is also too generic to count without a specific source. The Memory leak tier would only fit a known mainframe formatter, which this evidence does not establish.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/markup-language.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:12 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): GPX.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/markup-language.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:24 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (34): SCRIPT, AmigaGuide, Aozora Bunko, BulletML, C-HTML, CFML, DrawingML, EmotionML, GestureML, GuideML, Halibut, IPF, InkML, Jira Formatting Notation, Maker Interchange Format, PresentationML, Rd, Remote Telescope Markup Language, S1000D, Scribble, SpreadsheetML, TeXmacs, Unified Office Format, WordprocessingML, XBEL, XBL, XBRL, XHTML Basic, XOXO, EtText, FHTML, GolfML, Grutatext, Skriv.
- Folded into an existing answer as an alias (1): HTML5 -> HTML.
- Rejected to design/inbox-rejected/markup-language.md: 0.
- Left for you in the Inbox: 17 (17 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:15 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): MIF, RDF/XML, RTML, UOF, ReportML, Time Management Markup Language.
- Folded into an existing answer as an alias (2): MyST Markdown -> Markdown, Markdown Extra -> Markdown.
- Rejected to design/inbox-rejected/markup-language.md: 3.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:23 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (47): Compact HTML, Office Open XML PresentationML, OBML, AnIML, BeerXML, CCXML, ChordPro, Commodity Product Markup Language, Common Alerting Protocol, Compiled Wireless Markup Language, DFXML, EML, Edge Side Includes, Electronic Commerce Modeling Language, XCCDF, FicML, Fuzzy Markup Language, GXL, IMS VDEX, IPTC 7901, ISO-TimeML, Interscript, JSML, JSDL, MARIA XML, MSCML, NLSML, NeuroML, PNML, PhyloXML, PLS, RDFa, RDDL, SABLE, SAML, SCXML, Strategy Markup Language, TeXML, TTML, TrigML, VTML, WTVML, WXXM, WITSML, XACML, XML Events, XrML.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/markup-language.md: 1.
- Left for you in the Inbox: 16 (16 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:15 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 8/10, second sample 3/3; flagged (stayed in the Inbox): WSDL (WSDL is an XML-based interface description language, which is a description language for service interfaces rather than document markup; but the scope counts XML vocabularies holding structured data as markup languages, so it is borderline. Ruling: accept per XML vocabulary rule.); RFT (Likely Rich Text Format (RTF) or a namesake; 'RFT' is a disambiguation page and not a clearly named markup language. Unsure it exists as such, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (11): Microsoft Office 2003 XML formats, SKiCal, Universal Document Output, Xupl, MCDL, QML, SPML, SHOE, SPL, WADL, Xml:tm.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/markup-language.md: 3.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:39 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): WSDL, PmWiki markup, eqn, mrkdwn.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/markup-language.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:46 UTC (Sonnet; its 20 unsure to Opus, which answered 20; precision check 8/10, second sample 8/10; below 90%: every accepted line reviewed (27 more, 6 more flagged); flagged (stayed in the Inbox): Unity rich text (This is a set of tags in Unity's UI, not a named language. It reads as a generic description of a feature, and the entry is not an established markup language name.); OpenLaszlo (OpenLaszlo is a platform and framework, and its language is LZX, so this is a tool rather than a markup language. It is listed in Wikipedia's Category:Markup languages, but the entry is a framework name. Ruling it out is borderline.); WebVTT (WebVTT is a subtitle/caption text track format with cue timing and tags, closer to a data format than a markup language, and it is listed under subtitle file formats. Its inline cue tags are minor, so it falls outside the markup scope.); MiniMessage (Adventure's MiniMessage is a text-formatting tag syntax for Minecraft chat components within a library, with no independent specification. It is more of a library feature than a named markup language, and no real source lists it.); EDoc (EDoc is an Erlang documentation generator tool using tags in comments; a tool, not a named markup language. No source evidence.); KDoc (KDoc is Kotlin's documentation comment format and tool, closer to in-source doc comments (like Javadoc); not clearly a named markup language, and no source evidence. Unsure, so false.); Rich console markup (A BBCode-like syntax inside one Python library (Rich), not an independently named language. It is a library-specific binding, and it is also a descriptive phrase.); Spectre.Console markup (Library-specific console styling syntax inside one .NET library, not an independently named language. A tool-bound syntax like Rich markup.); XML documentation comments (A feature of C# (doc comments in source using XML tags), not a named markup language. It is a syntax extension inside a programming language.); XAL (No evidence it exists as a markup language: the only Wikipedia match is a namesake (Oirat language). I'm unsure it is real, and it could be an extensible-address-language or other variant, so I'm rejecting it.))

- Accepted into their suggested tiers as (auto), no source names them (37): DIGITAL Standard Runoff, Ddoc, EBU-TT, EMMA, Epytext, JSDoc, LZX, MXML, Markdoc, MoinMoin markup, NeXML, NewsML, Norg, PHPDoc, PUB, Pango markup, Pollen, Quarkdown, QuickHelp, RealText, SRGS, Scaladoc, Skribilo, TSDoc, Trac WikiFormatting, TwiML, UseModWiki markup, VAX DOCUMENT, WXML, Wikidot syntax, XRC, Yodl, ZUML, mzML, ARINC 661, Curl, HeaderDoc.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/markup-language.md: 6.
- Left for you in the Inbox: 12 (11 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:51 UTC (Sonnet; its 16 unsure to Opus, which answered 16; precision check 7/10, second sample 7/10; below 90%: every accepted line reviewed (7 more, 1 more flagged); flagged (stayed in the Inbox): Oddmuse markup (Oddmuse is a wiki engine; its markup is not clearly a separately named language, and unsure it is called that. Tool name rather than markup language.); Rich console markup (BBCode-like styling syntax of a Python library (Rich); a library feature/binding, not a named standalone markup language; also a descriptive phrase.); WebVTT (Subtitle/caption file format with cue text tags; a data/timed-text format, not a named markup language in scope. Wikipedia only lists it under subtitle formats.); XAL (The only article found is about the Oirat language, a namesake. XAL as an XML vocabulary (eXtensible Address Language, OASIS xAL) exists, but nothing here confirms it, so I cannot be sure it is the subject.); Spectre.Console markup (It is a console styling syntax inside a .NET library (a binding of a library feature), not an independently specified markup language. No source evidence; I'm unsure it counts.); XML documentation comments (This is a C# feature, a generic description of XML-formatted doc comments, not a named language. The tags are individual elements, and the mechanism is an XML vocabulary within a programming language.); Unity rich text (A feature of Unity/TMP text rendering with tags, not a distinct named language; it is a tool-specific binding of generic markup and was kept from memory only. Not clearly a named markup language.))

- Accepted into their suggested tiers as (auto), no source names them (20): EDoc, KDoc, MiniMessage, Blueprint, COLLADA, Cooklang, Foswiki TML, IBM GML, PhpWiki markup, Pillar, TMX, USFM, UXML, Universal Subtitle Format, WaterML, Waterloo SCRIPT, XLIFF, XWiki syntax, scdoc, tbl.
- Folded into an existing answer as an alias (1): RakuDoc -> POD.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/markup-language.md: 1.
- Left for you in the Inbox: 10 (9 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:21 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/markup-language.md: 9.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
