# Scope: Name a domain-specific language
id: domain-specific-language · by: claude (draft: the owner may veto any line)
subtitle: One-field language; not general-purpose, not a data format; no generic labels

A language built for one problem domain rather than general-purpose programming: a notation a specific field uses to describe, query, configure or build its own things. Covers named languages (SQL, HTML, Verilog), notations for a domain's tasks (regex, Makefile syntax, Gherkin) and the named DSLs their communities use (Ansible playbooks, Terraform HCL, Puppet manifests). Counts whether the language is a standard, a product's own notation, or an academic one, as long as experts name it as a language.

## Sub-kinds
- hardware description: Verilog, VHDL, SystemVerilog, Chisel, Bluespec, nML
- query: SQL, GraphQL, SPARQL, Cypher, XQuery, Datalog, LINQ, Prolog-style query notation
- markup and document: HTML, LaTeX, Markdown, reStructuredText, AsciiDoc, troff/groff macros, DocBook
- build and make: Make, CMake language, Bazel Starlark, Ninja, Gradle's Groovy DSL, Meson, SCons
- configuration and infrastructure: HCL (Terraform), Puppet manifests, Ansible YAML playbooks, Nix expression language, Dhall, Jsonnet, CUE
- pattern and text: regex, sed, awk, AWK-style scripting, Gherkin, Augmented Backus-Naur Form (ABNF), EBNF as a metalanguage, PEG grammar notation
- mathematics and modelling: Mathematica's Wolfram Language, AMPL, GAMS, Modelica, Z notation, TLA+, Alloy
- graphics and shading: GLSL, HLSL, Metal Shading Language, PostScript, RenderMan Shading Language, SVG path syntax
- reactive and UI: QML, JSX (as a DSL), XAML, Glade XML, SwiftUI result builders, Lustre, Esterel
- hardware and scripting embedded in tools: Tcl, Expect, AppleScript, Lua as a scripting DSL for nginx and Redis, VCL (Varnish), NGINX config, Hive QL

## In
- Named languages whose main purpose is one domain, including standards (SQL, Verilog, HTML, PostScript) and product-specific notations (HCL, Starlark, Nix).
- Named notations and syntaxes a community calls a language, such as regex, Gherkin, ABNF, PEG.
- Named DSLs embedded in a host language when the community names them (JSX, Gradle's Groovy DSL, SwiftUI result builders).
- Academic and research DSLs that experts name as languages (Lustre, Esterel, Alloy).
- Dockerfile (align 2026-12-09: Named notation like Makefile, which is already listed; players name it as a language.)
- XACML (align 2026-12-14: Named access-control policy language; fits DSL like ALFA, EPAL already in.)
- FXML (align 2026-12-14: UI markup language like XAML, QML, Glade XML already in.)
- ShaderLab (align 2026-12-14: Unity shader declaration language; shading languages already in.)
- Ladder Diagram (align 2026-12-14: Best-known PLC language; siblings Structured Text and FBD are listed.)
- Kaitai Struct (align 2026-12-14: Binary format description language like Binary Format Description language, DFDL.)
- SMT-LIB (align 2026-12-14: Domain-specific solver input language like MiniZinc, PDDL.)
- CFEngine (align 2026-12-14: Configuration language like Puppet, Pan already in.)
- SATySFi (align 2026-12-14: Typesetting language like LaTeX, Typst, TeX already in.)
- Logica (align 2026-12-14: Datalog-style logic query language like Datalog, Soufflé.)
- EdgeQL (align 2026-12-14: Query language like Cypher, GraphQL, SQL.)
- Sequential Function Chart (align 2026-12-14: Named IEC 61131-3 PLC notation, like listed Function Block Diagram.)
- DATATRIEVE (align 2026-12-14: DEC query and report language like Easytrieve, FOCUS.)
- XUpdate (align 2026-12-14: XML update language like XQuery, XSLT already in.)
- Continuous Function Chart (align 2026-12-14: Graphical process-control notation like Function Block Diagram.)
- EasyLanguage (align 2026-12-14: Trading strategy language; domain-specific like MetaTrader-style notations.)
- Digital Asset Modeling Language (align 2026-12-14: Smart contract DSL like Solidity, Vyper already in.)
- Business Intelligence Markup Language (align 2026-12-14: Markup DSL like other XML-based domain languages.)
- Table Producing Language (align 2026-12-14: Report/table DSL like SQR, Easytrieve.)
- Sass (align 2026-12-14: Stylesheet DSL sibling of Less and Stylus, both already listed.)
- ANSYS Parametric Design Language (align 2026-12-14: Simulation scripting DSL like Abaqus, NASTRAN.)
- Eltron Programming Language (align 2026-12-14: Printer language like ZPL, Printer Command Language.)
- CRN++ (align 2026-12-14: Chemical reaction network DSL, domain-specific.)
- Mosel (align 2026-12-14: Optimization modeling language like AMPL, GAMS.)
- Publicodes (align 2026-12-14: Declarative domain-specific rules language.)
- Yarn Spinner (align 2026-12-14: Dialogue scripting language for games, domain-specific.)
- IDQL (align 2026-12-14: Identity query language, a query DSL.)
- Instruction List (align 2026-12-14: Named IEC 61131-3 PLC language; Structured Text and FBD already listed.)
- Grap (align 2026-12-14: Graph-drawing language like pic, Gnuplot.)
- YAML: a markup and configuration language, as the ✓ "markup and query" chip promises. (owner, 2026-12-28)

## Out
- General-purpose languages: Python, C, Java, Rust, Go, even when used for one domain (R for statistics, MATLAB for signal processing). Not a fit: languages built to write arbitrary programs in any domain, or generic category phrases rather than a specific language. A language limited to one narrow domain (queries, config, PLC logic, schemas) does fit, e.g. ladder logic, SPARQL-Generate, GNU Awk.
- Libraries, frameworks and APIs that are merely written in a host language (pandas, Django ORM, SQLAlchemy, the Boost.Spirit library itself).
- Individual programs, scripts or files: a particular Makefile, a Dockerfile, a playbook.yml, a .tf file, a single regex pattern.
- Dialects, versions and instances of one notation: PL/SQL, T-SQL, SQL:2016, HTML5, Verilog-2001 each count as the parent name only. (Judges should treat dialect names as aliases of the parent.)
- File formats and serialization schemas that carry data rather than instructions: JSON, TOML, XML, CSV, protobuf IDL.
- Config keys, directives and command-line flags within a notation.

## Examples
- off-by-one: SQL, HTML, Make, regex, Markdown
- npe: Verilog, GraphQL, Puppet, Nix, Gherkin
- leak: PostScript, Tcl, sed, LaTeX, Jsonnet
- race: Datalog, Starlark, AMPL, SVG path syntax, Lua
- heisenbug: Lustre, Esterel, Alloy, Dhall, Modelica

## Rulings
- 2026-12-09 · Dockerfile is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · XACML is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · FXML is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · ShaderLab is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Ladder Diagram is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Kaitai Struct is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · SMT-LIB is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · CFEngine is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · SATySFi is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Logica is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · EdgeQL is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Sequential Function Chart is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · DATATRIEVE is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · XUpdate is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Continuous Function Chart is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · EasyLanguage is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Digital Asset Modeling Language is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Business Intelligence Markup Language is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Table Producing Language is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Sass is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · ANSYS Parametric Design Language is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Eltron Programming Language is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · CRN++ is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Mosel is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Publicodes is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Yarn Spinner is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · IDQL is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Instruction List is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Grap is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · page description markup language is a other, not one answer: out until the redirect exists · by: align · owner may veto
- 2026-12-14 · the Out line on programming-language tests the property, not the label (GitHub #9; was: "General-purpose languages: Python, C, Java, Rust, Go, even when used for one domain (R for statistics, MATLAB for signal processing).") · by: align (Sonnet, from the hybrids' rulings) · owner may veto

## Levels
- page description markup language: other → redirect (not built yet; no guess spent)
