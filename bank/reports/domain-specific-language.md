# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: language.

## domain-specific-language

341 candidates; 148 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Inform ⚠ counts said off-by-one | 8 | 4220 | 40106 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| ConTeXt ⚠ counts said off-by-one | 5 | 3874 | 31984 | 0.96 | heisenbug | judge (override) | heisenbug | — |
| Make | 9 | 936 | 28417 | 0.93 | off-by-one | counts | off-by-one | — |
| Natural ⚠ counts said npe | 1 | 16840 | 44037 | 0.86 | heisenbug | judge (override) | heisenbug | — |
| EXPRESS ⚠ counts said npe | 4 | 1249 | 11462 | 0.85 | heisenbug | judge (override) | heisenbug | — |
| SIGNAL ⚠ counts said npe | 6 | 493 | 11372 | 0.84 | heisenbug | judge (override) | heisenbug | — |
| Expect | 2 | 77 | 4635 | 0.64 | npe | counts | leak | — |
| CLIPS ⚠ counts said npe | 0 | 293 | 4719 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| RAPID ⚠ counts said npe | 0 | 179 | 4779 | 0.58 | heisenbug | judge (override) | heisenbug | — |
| SQL | 0 | 406 | 1343 | 0.57 | npe | counts | off-by-one | — |
| HTML ⚠ counts said leak | 6 | 19 | 371 | 0.55 | off-by-one | judge (override) | off-by-one | — |
| DOT | 5 | 27 | 315 | 0.55 | leak | counts | leak | — |
| CycL ⚠ counts said leak | 0 | 93 | 1405 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| PILOT ⚠ counts said leak | 0 | 134 | 851 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| SPARQL | 0 | 107 | 315 | 0.45 | leak | counts | race | — |
| regular expressions ⚠ counts said leak | 0 | 83 | 347 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| Solidity | 0 | 40 | 677 | 0.43 | leak | counts | npe | — |
| Verilog | 0 | 52 | 242 | 0.40 | leak | counts | npe | — |
| Datalog | 0 | 52 | 189 | 0.39 | leak | counts | race | — |
| Asymptote ⚠ counts said leak | 0 | 19 | 474 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| Blueprint ⚠ counts said leak | 0 | 21 | 370 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| PDDL ⚠ counts said leak | 0 | 23 | 190 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Graph Query Language | 0 | 43 | 73 | 0.35 | leak | counts | race | — |
| IDL | 0 | 18 | 202 | 0.35 | leak | counts | race | — |
| VHDL | 0 | 39 | 73 | 0.34 | leak | counts | npe | — |
| Markdown ⚠ counts said leak | 1 | 6 | 120 | 0.34 | off-by-one | judge (override) | off-by-one | — |
| Alloy ⚠ counts said leak | 0 | 24 | 91 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Object Constraint Language | 0 | 57 | 25 | 0.32 | leak | counts | race | — |
| Maple | 0 | 26 | 57 | 0.32 | race | counts | race | — |
| Cypher | 0 | 16 | 97 | 0.31 | race | counts | race | — |
| Game Description Language | 0 | 32 | 32 | 0.30 | race | counts | race | — |
| SDL | 0 | 42 | 22 | 0.30 | race | counts | heisenbug | — |
| LaTeX | 0 | 8 | 156 | 0.30 | race | counts | leak | — |
| Kconfig | 27 | 2 | 2 | 0.30 | race | counts | race | — |
| XQuery | 0 | 30 | 24 | 0.29 | race | counts | leak | — |
| Modelica | 0 | 30 | 24 | 0.29 | race | counts | heisenbug | — |
| Wolfram Language | 0 | 16 | 47 | 0.29 | race | counts | leak | — |
| AMPL | 0 | 6 | 145 | 0.29 | race | counts | race | — |
| XPath ⚠ counts said race | 0 | 15 | 44 | 0.28 | npe | judge (override) | npe | — |
| Lex | 0 | 13 | 48 | 0.28 | race | counts | leak | — |
| LINQ ⚠ counts said race | 0 | 28 | 18 | 0.28 | npe | judge (override) | npe | — |
| Query by Example | 0 | 19 | 27 | 0.27 | race | counts | race | — |
| SystemC | 0 | 19 | 25 | 0.27 | race | counts | leak | — |
| sed | 0 | 11 | 38 | 0.26 | race | counts | leak | — |
| TLA+ | 0 | 9 | 46 | 0.26 | race | counts | race | — |
| Lustre | 0 | 18 | 19 | 0.26 | race | counts | heisenbug | — |
| SystemVerilog | 0 | 6 | 68 | 0.26 | race | counts | leak | — |
| Lua | 0 | 9 | 40 | 0.25 | race | counts | race | — |
| Tcl | 0 | 12 | 27 | 0.25 | race | counts | leak | — |
| Sieve | 0 | 8 | 41 | 0.25 | race | counts | race | — |
| CSS ⚠ counts said race | 0 | 3 | 110 | 0.25 | off-by-one | judge (override) | off-by-one | — |
| SPICE | 0 | 4 | 75 | 0.24 | race | counts | leak | — |
| Vera | 0 | 7 | 41 | 0.24 | race | counts | heisenbug | — |
| COFFEE | 0 | 5 | 51 | 0.24 | race | counts | heisenbug | — |
| Java Modeling Language | 0 | 19 | 10 | 0.24 | race | counts | race | — |
| G-code ⚠ counts said race | 0 | 3 | 77 | 0.24 | npe | judge (override) | npe | — |
| Property Specification Language | 0 | 12 | 14 | 0.23 | race | counts | race | — |
| pic | 0 | 5 | 38 | 0.23 | race | counts | heisenbug | — |
| Robot Framework | 0 | 6 | 25 | 0.22 | heisenbug | counts | race | — |
| Chisel | 0 | 5 | 28 | 0.22 | heisenbug | counts | race | — |
| GraphQL ⚠ counts said heisenbug | 0 | 6 | 21 | 0.21 | npe | judge (override) | npe | — |
| MiniZinc | 0 | 5 | 25 | 0.21 | heisenbug | counts | race | — |
| TADS | 0 | 5 | 24 | 0.21 | heisenbug | counts | heisenbug | — |
| ELLA | 0 | 11 | 9 | 0.21 | heisenbug | counts | heisenbug | — |
| Stan | 0 | 4 | 29 | 0.21 | heisenbug | counts | race | — |
| Puppet ⚠ counts said heisenbug | 0 | 5 | 22 | 0.21 | npe | judge (override) | npe | — |
| XSLT ⚠ counts said heisenbug | 0 | 6 | 16 | 0.20 | leak | judge (override) | leak | — |
| OBJ | 0 | 6 | 15 | 0.20 | heisenbug | counts | heisenbug | — |
| Halide | 0 | 4 | 21 | 0.20 | heisenbug | counts | race | — |
| Gremlin | 0 | 5 | 14 | 0.19 | heisenbug | counts | race | — |
| DYNAMO | 0 | 6 | 11 | 0.19 | heisenbug | counts | heisenbug | — |
| Esterel | 0 | 7 | 9 | 0.19 | womm | pin | heisenbug | — |
| Larch | 0 | 15 | 3 | 0.19 | heisenbug | counts | heisenbug | — |
| QML ⚠ counts said heisenbug | 0 | 3 | 21 | 0.19 | npe | judge (override) | npe | — |
| Gherkin ⚠ counts said heisenbug | 0 | 3 | 19 | 0.18 | npe | judge (override) | npe | — |
| EAST-ADL | 0 | 5 | 10 | 0.18 | heisenbug | counts | race | — |
| Metamath | 0 | 3 | 17 | 0.18 | heisenbug | counts | race | — |
| LOTOS | 0 | 13 | 2 | 0.17 | heisenbug | counts | heisenbug | — |
| mCRL2 | 0 | 3 | 13 | 0.17 | heisenbug | counts | heisenbug | — |
| ANTLR | 0 | 2 | 18 | 0.17 | heisenbug | counts | race | — |
| Boa | 0 | 4 | 9 | 0.17 | heisenbug | judge | heisenbug | — |
| Stateflow | 0 | 3 | 12 | 0.17 | heisenbug | counts | race | — |
| ChucK | 0 | 7 | 4 | 0.16 | heisenbug | judge | heisenbug | — |
| QVT | 0 | 11 | 2 | 0.16 | heisenbug | counts | race | — |
| GAMS | 0 | 1 | 27 | 0.16 | heisenbug | counts | race | — |
| Attempto Controlled English | 0 | 2 | 14 | 0.16 | heisenbug | counts | race | — |
| ShEx | 0 | 2 | 13 | 0.15 | heisenbug | counts | heisenbug | — |
| Object-Z | 0 | 7 | 3 | 0.15 | heisenbug | judge | heisenbug | — |
| TOSCA | 0 | 3 | 8 | 0.15 | heisenbug | judge | heisenbug | — |
| Promela | 0 | 2 | 11 | 0.15 | heisenbug | counts | race | — |
| FAUST | 0 | 5 | 4 | 0.15 | race | judge | race | — |
| PostScript | 0 | 6 | 3 | 0.15 | leak | judge | leak | — |
| Object Query Language | 0 | 20 | 0 | 0.15 | heisenbug | counts | race | — |
| MediaWiki | 0 | 3 | 7 | 0.15 | leak | judge | leak | — |
| Soufflé | 0 | 2 | 10 | 0.15 | heisenbug | counts | heisenbug | — |
| CodeQL | 0 | 0 | 42 | 0.15 | heisenbug | counts | race | — |
| ABC notation | 0 | 1 | 17 | 0.15 | heisenbug | counts | race | — |
| GASP | 0 | 3 | 6 | 0.14 | heisenbug | judge | heisenbug | — |
| Rego | 0 | 2 | 9 | 0.14 | race | judge | race | — |
| F-logic | 0 | 5 | 3 | 0.14 | heisenbug | judge | heisenbug | — |
| POD | 0 | 0 | 35 | 0.14 | heisenbug | counts | heisenbug | — |
| Karel | 0 | 2 | 8 | 0.14 | heisenbug | judge | heisenbug | — |
| TMG | 0 | 1 | 12 | 0.13 | heisenbug | counts | heisenbug | — |
| Interaction Flow Modeling Language | 0 | 14 | 0 | 0.13 | heisenbug | counts | race | — |
| GSQL | 0 | 3 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| ABEL | 0 | 2 | 6 | 0.13 | race | judge | race | — |
| VCL | 0 | 2 | 6 | 0.13 | race | judge | race | — |
| Business Process Model and Notation ⚠ counts said heisenbug | 0 | 0 | 25 | 0.13 | leak | judge (override) | leak | — |
| NetLogo | 0 | 1 | 9 | 0.12 | heisenbug | judge | heisenbug | — |
| DATR | 0 | 2 | 5 | 0.12 | heisenbug | judge | heisenbug | — |
| Job Control Language ⚠ counts said heisenbug | 0 | 11 | 0 | 0.12 | leak | judge (override) | leak | — |
| Z notation | 0 | 4 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| Common Algebraic Specification Language | 0 | 4 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| Generative Modelling Language | 0 | 4 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| HCL | 0 | 1 | 8 | 0.12 | leak | judge | leak | — |
| Standard Generalized Markup Language ⚠ counts said heisenbug | 0 | 10 | 0 | 0.12 | leak | judge (override) | leak | — |
| Mermaid ⚠ counts said heisenbug | 0 | 0 | 19 | 0.12 | npe | judge (override) | npe | — |
| Handel-C | 0 | 2 | 4 | 0.12 | race | judge | race | — |
| Architecture Analysis & Design Language | 0 | 2 | 4 | 0.12 | race | judge | race | — |
| GPSS | 0 | 2 | 4 | 0.12 | heisenbug | judge | heisenbug | — |
| Stata | 0 | 1 | 7 | 0.11 | race | judge | race | — |
| AWK | 0 | 5 | 1 | 0.11 | npe | judge | npe | — |
| RAMIS | 0 | 3 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| Maxima | 0 | 0 | 16 | 0.11 | heisenbug | counts | race | — |
| TimeML | 0 | 1 | 6 | 0.11 | heisenbug | judge | heisenbug | — |
| Nyquist | 0 | 1 | 6 | 0.11 | heisenbug | judge | heisenbug | — |
| PromQL | 0 | 2 | 3 | 0.11 | race | judge | race | — |
| Pkl | 0 | 2 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| jq | 0 | 1 | 5 | 0.10 | npe | judge | npe | — |
| YARA | 0 | 1 | 5 | 0.10 | race | judge | race | — |
| PEPA | 0 | 1 | 5 | 0.10 | heisenbug | judge | heisenbug | — |
| Ox | 0 | 0 | 12 | 0.10 | heisenbug | counts | heisenbug | — |
| Nix | 0 | 1 | 4 | 0.10 | npe | judge | npe | — |
| Kermeta | 0 | 3 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| QUEL | 0 | 1 | 3 | 0.09 | race | judge | race | — |
| Jaql | 0 | 1 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| Murphi | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Gretl | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| PlusCal | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| KUKA Robot Language | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Fuzzy Control Language | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| ATLAS Transformation Language | 0 | 2 | 1 | 0.08 | race | judge | race | — |
| DataFlex | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| SpecC | 0 | 4 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Umple | 0 | 4 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| SIMSCRIPT | 0 | 4 | 0 | 0.08 | race | judge | race | — |
| LilyPond | 0 | 1 | 2 | 0.08 | leak | judge | leak | — |
| OpenSCAD | 0 | 0 | 5 | 0.07 | leak | judge | leak | — |
| Yacc | 0 | 0 | 5 | 0.07 | leak | judge | leak | — |
| Prototype Verification System | 0 | 0 | 5 | 0.07 | heisenbug | judge | heisenbug | — |
| Device Tree Source | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Industrial Variability Modeling Language | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| DAX | 0 | 0 | 4 | 0.06 | leak | judge | leak | — |
| SMV | 0 | 0 | 4 | 0.06 | heisenbug | judge | heisenbug | — |
| Abaqus | 0 | 0 | 4 | 0.06 | heisenbug | judge | heisenbug | — |
| PLEXIL | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Data Format Description Language | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| SIMCOS | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Cryptol | 0 | 1 | 1 | 0.06 | race | judge | race | — |
| CUPL | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| GLSL | 0 | 0 | 3 | 0.05 | npe | judge | npe | — |
| HLSL | 0 | 0 | 3 | 0.05 | npe | judge | npe | — |
| CMake | 0 | 0 | 3 | 0.05 | npe | judge | npe | — |
| Kusto Query Language | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| WQL | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| Vyper | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| NSIS | 0 | 0 | 3 | 0.05 | leak | judge | leak | — |
| Prova | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| Boundary Scan Description Language | 0 | 2 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Linden Scripting Language | 0 | 2 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Hierarchical Music Specification Language | 0 | 2 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Kyma | 0 | 2 | 0 | 0.05 | race | judge | race | — |
| Structured Audio Orchestra Language | 0 | 2 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Daplex | 0 | 2 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| XBase | 0 | 2 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Ninja | 0 | 0 | 2 | 0.04 | leak | judge | leak | — |
| Meson | 0 | 0 | 2 | 0.04 | leak | judge | leak | — |
| Csound | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| WML | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Praat | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| RTML | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| AHDL | 0 | 1 | 0 | 0.03 | leak | judge | leak | — |
| Lout | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| AHPL | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| HTSQL | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Chess Query Language | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Data Mining Extensions | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Interpress | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Citation Style Language | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| GDMO | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Structurizr DSL | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| XPointer | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Work Flow Language | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| META II | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| OMeta | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Advanced Continuous Simulation Language | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Meta-IV | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| CO-OPN | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Pig Latin | 0 | 1 | 0 | 0.03 | leak | judge | leak | — |
| DocBook | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| AsciiDoc | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| WGSL | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| TableGen | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| JSX | 0 | 0 | 1 | 0.03 | npe | judge | npe | — |
| Common Expression Language | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| SystemRDL | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| PALASM | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| MultiDimensional eXpressions | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| SAS language | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Treetop | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| DTrace | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| EViews | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Soong | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| E verification language | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| JSONPath | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Extended ML | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| HAL/S | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Cadence SKILL | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| QuakeC | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Synopsys Design Constraints ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Verifpal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gnuplot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| troff ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Texinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mallard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| reStructuredText ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Org mode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chatito ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| POV-Ray ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Godot shading language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Augmented Backus-Naur Form ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Starlark | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| BitBake ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jsonnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JMESPath ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JSLT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enterprise Control Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Averest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XUL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Astronomical Data Query Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Facebook Query Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jakarta Persistence Query Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISBL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XProc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Printer Command Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Printer Job Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP-GL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ragel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Syntax Definition Formalism ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Translational Backus-Naur form ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Perfect Developer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game Oriented Assembly Lisp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AppleScript ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SINDA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRASYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NASTRAN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PARI/GP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ChordPro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| METAFONT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RenderMan Interface Bytestream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slang shading language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motif UIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Not Quite C ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coco/R ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NGINX configuration ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GYP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PRQL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TrafficScript ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bpftrace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dhall | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| MuPAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macaulay2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NCAR Command Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maya Embedded Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GDScript ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| scdoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sisu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MetaPost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GNU poke | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| OmniMark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenEdge ABL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WinBatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Register transfer notation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HILO HDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XSL Formatting Objects ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sawzall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yahoo Query Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jakarta Expression Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OGNL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MVEL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Contextual Query Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Computable Document Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edge Side Includes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enterprise Mashup Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hewlett-Packard Raster Transfer Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ESC/P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Personal Printer Data Stream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Intelligent Printer Data Stream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Refined Printing Command Stream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Variable Data Intelligent Postscript Printware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TREE-META ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compiler Description Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Franca IDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Web IDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Binary Format Description language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Extensible Forms Description Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ChatScript ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROSE modeling language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Petriscript ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tefkat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KM3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIATRA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CSMP III ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rigorous Approach to Industrial Software Engineering ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spacecraft command language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geometric Description Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Design By Numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HyperTalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HyperFun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StarLogo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Music Macro Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MUSIC-N ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BEFLIX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IMacros ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nessus Attack Scripting Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abbreviated Test Language for All Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DOORS Extension Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Net.Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ColdFusion Markup Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Informix-4GL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Forté 4GL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LINC 4GL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SheerPower4GL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mark IV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AutoIt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mIRC scripting language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MIVA Script ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cerner CCL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SVG path syntax ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Business System 12 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TreeDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): HTML (counts said leak, now off-by-one), Markdown (counts said leak, now off-by-one), GraphQL (counts said heisenbug, now npe), Mermaid (counts said heisenbug, now npe), QML (counts said heisenbug, now npe), XSLT (counts said heisenbug, now leak), Gherkin (counts said heisenbug, now npe), SIGNAL (counts said npe, now heisenbug), LINQ (counts said race, now npe), XPath (counts said race, now npe), Alloy (counts said leak, now heisenbug), RAPID (counts said npe, now heisenbug), CSS (counts said race, now off-by-one), Asymptote (counts said leak, now heisenbug), Blueprint (counts said leak, now heisenbug), Inform (counts said off-by-one, now heisenbug), G-code (counts said race, now npe), regular expressions (counts said leak, now off-by-one), PDDL (counts said leak, now heisenbug), ConTeXt (counts said off-by-one, now heisenbug), Natural (counts said npe, now heisenbug), Standard Generalized Markup Language (counts said heisenbug, now leak), Job Control Language (counts said heisenbug, now leak), CycL (counts said leak, now heisenbug), CLIPS (counts said npe, now heisenbug), Business Process Model and Notation (counts said heisenbug, now leak), EXPRESS (counts said npe, now heisenbug), PILOT (counts said leak, now heisenbug), Puppet (counts said heisenbug, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

18/20 sampled answers are members (90%); 15/20 also have an acceptable tier. Not members: Yacc (Borderline. Yacc names a parser-generator program, and its grammar input format is not separately named as a language by experts. Under the scope, programs are out. Tier would be moot.), Object-Z (An object-oriented extension of Z notation. The scope says dialects and extensions count only as the parent name, so it is an alias of Z notation, not a new entry.).

## Pipeline report

Generated 2026-11-28 21:32 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/domain-specific-language.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (GNU poke; Starlark, Dhall, Esterel): the owner vets them
- scripts/bank/obvious-draft/domain-specific-language.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 351, pass B kept 229 of 2500 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | 51/60 real probe answers playable (85%); 0 Inbox-only, 9 added to the Inbox; misses: XAML, Bluespec, nML, SCons, CUE, EBNF, PEG, Metal Shading Language, RenderMan Shading Language (design/recall/domain-specific-language-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 199/335 answers have a verified link (59%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 15/20 with acceptable tier |
| answer count | PASS | 335 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 19 | 19 |
| Memory leak | 42 | 42 |
| Race condition | 67 | 67 |
| Heisenbug | 198 | 198 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 17.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## domain-specific-language
_Name a domain-specific language_

Works on my machine:
- [ ] Yacc
- [ ] Lex
- [ ] Expect
- [ ] Dhall
- [ ] Esterel
- [ ] Promela
- [ ] Datalog
- [ ] Starlark
- [ ] PostScript
- [ ] Jsonnet
- [ ] TimeML
- [ ] Citation Style Language
- [ ] DATR
- [ ] TreeDL
- [ ] other: 

Bit Flip:
- [ ] Not Quite C
- [ ] Linden Scripting Language
- [ ] Boa
- [ ] GNU poke
- [ ] Murphi
- [ ] Chatito
- [ ] HAL/S
- [ ] TACL
- [ ] Petriscript
- [ ] Averest
- [ ] Promela
- [ ] Syntax Definition Formalism
- [ ] Industrial Variability Modeling Language
- [ ] DATR
- [ ] TimeML
- [ ] TreeDL
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 60 |
| harvest | done | 13 |
| filter | done | 252 |
| compare | done | 0 |
| escalate | done | 236 |
| merge | done | 14 |
| obvious | done | 48 |
| recall | done | 49 |
| dupes | done | 0 |
| links | done | 72 |
| precision | done | 35 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:13 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (13): WML, XSL Formatting Objects, Binary Format Description language, Extensible Forms Description Language, XAML, Bluespec, nML, SCons, CUE, EBNF, PEG, Metal Shading Language, RenderMan Shading Language.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/domain-specific-language.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:09 UTC (Sonnet; precision check 5/6; flagged (stayed in the Inbox): m4 (m4 is a general-purpose macro processor, not a language built for one domain, so it falls under the scope's general-purpose exclusion. The vim line only shows a syntax file exists. The tier is specialist-level in any case.))

- Accepted into their suggested tiers as (auto), no source names them (5): TeX, Typst, BNF, Cg, Glade XML.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/domain-specific-language.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:16 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (65): Work Flow Language, BBCode, 1C:Enterprise, ABAP, AIMMS, APT, ARB assembly language, Adobe Graphics Assembly Language, AutoHotkey, AutoLISP, C/AL, CHILL, CLIST, CMS EXEC, CMS Pipelines, CWIC, Constraint Handling Rules, Control Language (CL), Cuneiform, DIGITAL Command Language (DCL), EXEC 2, Easytrieve, FOCUS, Gelato Shading Language, GrGen, Graphics Layout Engine, RPG, JASS, Jess, LZX, LSE, Lola, MAXScript, MOFM2T, Max/MSP, NXT-G, OPS5, ObjectPAL, Open Shading Language, OptimJ, PLEX, PV-WAVE, PlayStation Shader Language, Pure Data, RDQL, SNOBOL, Simulink, StreamSQL, SuperCollider, TACL, TUTOR, TorqueScript, Triton, UnrealScript, VEE, VisSim, vvvv, WOQL, X++, bc, dBase, Distributed Application Specification Language, Klerer-May System, MAPPER, XOD.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/domain-specific-language.md: 2.
- Left for you in the Inbox: 45 (42 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:13 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Sterling/Informatics (Listed only on the Wikipedia list of languages by type, with no article or documentation in the evidence, and I cannot confirm it is a real, named DSL. Unsure it exists, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (17): Futhark, MyHDL, ZPL, XPL, Atom, Keysight VEE, Turtle, Abstract-Type and Scheme-Definition Language, Apple Media Tool, BANCStar, Emios, POSXML, psake, Relevance Language, Robot Battle, TACPOL, PROV-N.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/domain-specific-language.md: 4.
- Left for you in the Inbox: 52 (48 unsure, 4 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (132): RTML, m4, Authorware, Calcpad, Drools, ECMAScript for XML (E4X), GameMaker Language, IEC 61131-3, Lasso, MOO, Quartz Composer, WebDNA, Pencil Code, Comet, QL, APMonitor, ARC Macro Language, ALFA, AsmL, Access query language, ADL, Pixel Bender, Antescofo, ArchiMate, Arden Syntax, Assertion Definition Language, Axum, Battle Management Language, Brook, BPML, CPL, CCSL, CWL, Concise Command Language, Configuration Menu Language, CoreASM, Dexterity, Dialog Control Language, DSSSL, E-LOTOS, ETamil, EXAPT, Electronic Commerce Modeling Language, EPAL, EEML, Filetab, FreeFem++, Frenetic, Function Block Diagram, GNU MathProg, GOLOG, GRASS, GReAT, Gesture Description Language, Goal-oriented Requirements Language, Grammatical Framework, Gri, IDEF1X, IFPS, Ixi lang, JAPE, JSONiq, JavaFX Script, Kinetic Rule Language, Knowledge Interchange Format, LISA, Legal Knowledge Interchange Format, Less, LibreLogo, Lifecycle Modeling Language, Lightweight Imaging Device Interface Language, Lingo, LinkML, Liquidsoap, Little b, MOF Model to Text Transformation Language, MapBasic, Molecular Query Language, Namespace-based Validation Dispatching Language, Namespace Routing Language, Network Definition Language, NeuroML, OpenQASM, Optimization Programming Language, P4, PGF/TikZ, PLaSM, P, Pan, Praspel, QUIKSCRIPT, Q#, RAML, RascalMPL, RTcmix, Rebeca, Rich Representation Language, RTTTL, Rosetta-lang, RPSL, SA-C, SQR, Schematron, SecPAL, SADL, SWRL, SWSL, ShapeJS, SRGS, STX, Structured Text, Stylus, Superlog, TNSDL, TTCN, TidalCycles, ToneScript, TL1, Tritium, UIML, Universal Test Specification Language, WIDL, WebML, OWL, WSCL, WSDL, WordBASIC, Wright, XPIDL, YANG, YAWL, Zebra Programming Language.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/domain-specific-language.md: 6.
- Left for you in the Inbox: 46 (42 unsure, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:13 UTC (Sonnet; its 31 unsure to Opus, which answered 26; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): CA-IDEAL, Clarion, Grasshopper, OpenEdge Advanced Business Language, webMethods Flow, Collaborative human interpreter, Programmable Macro Language, BPEL, Biological Dynamics Markup Language, Data Access Language, Energy Systems Language, Kodu, STELLA, Substation Configuration Language, SysML, UML-RSDS, VDML.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/domain-specific-language.md: 18.
- Left for you in the Inbox: 11 (7 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:23 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 7/8; flagged (stayed in the Inbox): Justfile (A just command runner's recipe file; the name denotes a file (like Makefile instance/Dockerfile), though the notation is 'just' syntax. Unsure it counts as a named language; treated as an instance/file name.))

- Accepted into their suggested tiers as (auto), no source names them (7): Gradle Groovy DSL, HiveQL, KCL, Nickel, qmake, Textile, VDM.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/domain-specific-language.md: 2.
- Left for you in the Inbox: 11 (7 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:42 UTC (Sonnet; its 15 unsure to Opus, which answered 14; precision check 9/10; flagged (stayed in the Inbox): Justfile (A Justfile is a particular file; the language is 'just' command runner syntax, a Makefile-like notation. Name refers to an instance/file, like Dockerfile-style, but Dockerfile was ruled in; still, 'just' is the tool name, so Justfile is a file name. Reject.))

- Accepted into their suggested tiers as (auto), no source names them (85): Action Code Script, Alda, Antimony, Bicep, BioNetGen Language, Bitcoin Script, BlockDiag, CSSL, Caddyfile, Cadence, Cairo, Cedar, ChoiceScript, Circom, Clarity, D2, DBML, DMIS, Dynatrace Query Language, ESQL, Earthfile, Event Query Language, FEEL, Fe, FetchXML, Flux, Harlowe, Huff, InfluxQL, Ink, JQL, Kappa, LIGO, LogQL, LogsQL, LookML, Marlowe, MetricsQL, Michelson, Move, NRQL, Nextflow, Noir, Nomnoml, PDL2, Papyrus, Pikchr, Polar, Power Fx, Power Query M, PuzzleScript, Ren'Py, SCUMM, SIMAN, SLAM II, SOQL, SOSL, Scilla, Sentinel, Sigma, Snakemake, Snort rules language, Splunk Search Processing Language, Strudel, Suricata rules, Sway, TraceQL, Twee, URScript, VAL, Vega-Lite, Workflow Description Language, YARA-L, Yul, ZIL, Zeek scripting language, ActDiag, Bytefield, Erd, nwdiag, packetdiag, rackdiag, seqdiag, Vega, WaveDrom.
- Folded into an existing answer as an alias (1): Graphviz -> DOT.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/domain-specific-language.md: 5.
- Left for you in the Inbox: 14 (10 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:19 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Gradle.
- Folded into an existing answer as an alias (2): EQL -> Event Query Language, SPL -> Splunk Search Processing Language.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/domain-specific-language.md: 1.
- Left for you in the Inbox: 10 (6 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
