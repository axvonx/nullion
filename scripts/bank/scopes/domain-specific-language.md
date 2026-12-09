# Scope: Name a domain-specific language
id: domain-specific-language · by: claude (draft: the owner may veto any line)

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

## Out
- General-purpose languages: Python, C, Java, Rust, Go, even when used for one domain (R for statistics, MATLAB for signal processing).
- Libraries, frameworks and APIs that are merely written in a host language (pandas, Django ORM, SQLAlchemy, the Boost.Spirit library itself).
- Individual programs, scripts or files: a particular Makefile, a Dockerfile, a playbook.yml, a .tf file, a single regex pattern.
- Dialects, versions and instances of one notation: PL/SQL, T-SQL, SQL:2016, HTML5, Verilog-2001 each count as the parent name only. (Judges should treat dialect names as aliases of the parent.)
- File formats and serialization schemas that carry data rather than instructions: JSON, YAML, TOML, XML, CSV, protobuf IDL.
- Config keys, directives and command-line flags within a notation.

## Examples
- off-by-one: SQL, HTML, Make, regex, Markdown
- npe: Verilog, GraphQL, Puppet, Nix, Gherkin
- leak: PostScript, Tcl, sed, LaTeX, Jsonnet
- race: Datalog, Starlark, AMPL, SVG path syntax, Lua
- heisenbug: Lustre, Esterel, Alloy, Dhall, Modelica

## Rulings
- 2026-12-09 · Dockerfile is in · by: align (two Sonnet calls agreed) · owner may veto
