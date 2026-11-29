# Source audit: code-formatter (Name a code formatter)

Status draft, 142 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Language-official formatters · ~5 in bank · 9 verified missing

Missing: zig fmt, dart format, mix format, gleam format, crystal tool format, dotnet format, deno fmt, ruff format, go vet

- ✗ local `src/rust/src/tools/rustfmt`: no such path under ~/nullion-corpora
- ✗ github `crystal-lang/crystal src/compiler/crystal/tools/format.cr`: gh api: gh: Not Found (HTTP 404)
- ✗ github `gleam-lang/gleam compiler-core/src/format.rs`: gh api: gh: Not Found (HTTP 404)

## Data and query formatters · ~18 in bank · 9 verified missing

Missing: buf format, xmllint --format, dhall format, cue fmt, jq, sqlparse, json_pp, pkl format, yq

- ~ github `cue-lang/cue cmd/cue/cmd`: 57 entries, 0 already in the bank, 57 new (shares almost nothing with the bank: probably not a list of this category). New: add, cmd, common, completion, cuetestscript test, custom, def, dynamic encoding test, environment help gen, eval
- ~ github `stedolan/jq src`: 47 entries, 0 already in the bank, 47 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (jq). New: builtin, builtin, builtin, bytecode, bytecode, compile, compile, exec stack, execute, inject errors
- ~ github `bufbuild/buf private/buf/bufformat`: 6 entries, 0 already in the bank, 6 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (buf format). New: bufformat, deprecate, deprecate test, formatter test, testdata, usage.gen

## Functional-language formatters · ~18 in bank · 5 verified missing

Missing: floskell, FSharpier, refmt, gleam format, mix format

- ✗ github `gleam-lang/gleam compiler-core/src/format.rs`: gh api: gh: Not Found (HTTP 404)
- ✗ github `ocaml-ppx/ocamlformat src`: gh api: gh: Not Found (HTTP 404)

## Beautifiers · ~8 in bank · 5 verified missing

Missing: HTML Tidy, Pretty Diff, PHP_Beautifier, CSSTidy, Beautifier.js

- ~ github `htacg/tidy-html5 src`: 58 entries, 0 already in the bank, 58 new (shares almost nothing with the bank: probably not a list of this category). New: access, access, alloc, attrdict, attrdict, attrs, attrs, buffio, charsets, charsets

## JVM and other language formatters · ~25 in bank · 4 verified missing

Missing: Jalopy, Elixir mix format, npm-groovy-lint, Checkstyle --fix

- ~ github `nicklockwood/SwiftFormat Sources`: 27 entries, 2 already in the bank, 25 new (shares almost nothing with the bank: probably not a list of this category). New: Arguments, CommandLine, Declaration, DeclarationType, EnumAssociable, FormatRule, Formatter, FormattingHelpers, GitFileInfo, GithubActionsLogReporter
- ~ github `JuliaEditorSupport/JuliaFormatter.jl src`: 22 entries, 1 already in the bank, 21 new (shares almost nothing with the bank: probably not a list of this category). New: align, app, argparse, config, copied from documenter, document, format, format docstring, fst, internal
- ~ github `elixir-lang/elixir lib/mix/lib/mix/tasks`: 55 entries, 0 already in the bank, 55 new (shares almost nothing with the bank: probably not a list of this category). New: app.config, app.start, app.tree, archive.build, archive.check, archive, archive.install, archive.uninstall, clean, cmd

## Multi-language formatters · ~6 in bank · 3 verified missing

Missing: Topiary, Rome, Atom Beautify

- ~ github `tweag/topiary topiary-queries/queries`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: bash, css, json, markdown, menhir, nickel, ocaml, ocaml interface, ocamllex, openscad
- ~ github `prettier/prettier src/language-js`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: comments, embed, index, languages.evaluate, location, massage ast, options, parentheses, parse, pragma

## Build and config formatters · ~12 in bank · 3 verified missing

Missing: packer fmt, nomad fmt, meson format

- ~ github `hashicorp/hcl hclwrite`: 29 entries, 0 already in the bank, 29 new (shares almost nothing with the bank: probably not a list of this category). New: ast, attribute, attribute test, block, block test, body, body test, expression, expression test, function call expr
- ~ github `hashicorp/packer command`: 49 entries, 0 already in the bank, 49 new (shares almost nothing with the bank: probably not a list of this category). New: build, build cancellation test, build cleanup script test, build parallel test, build sensitive multiline test, build test, build timeout test, build windows test, cli, command test

## Configurable C-family formatters · ~4 in bank · 2 verified missing

Missing: Lindent, Eclipse CDT Code Formatter

- ✗ local `src/llvm/clang/tools/clang-format`: no such path under ~/nullion-corpora
- ✓ github `uncrustify/uncrustify src`: 122 entries, 5 already in the bank, 117 new. New: .kateconfig, ChunkStack, ChunkStack, ListManager, add space table, align, args, args, backup, backup
- ~ local `kernel/linux-src/scripts`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig.include, Kconfig.toolchain, kconfig, gcc plugins
